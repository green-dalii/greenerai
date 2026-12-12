---
title: 'From 374 MB to 16.7 MiB: how Paradee-zh v2.0.0 became a zero-dependency Rust engine'
dek: 'Our v1.2.1 weights were 8.46 MB, yet a clean install took 374.7 MiB on disk and 567 MB of RAM. Here is how we kept the exact same neural weights, dropped Python, ONNX Runtime, and GPL dependencies, shrank the whole stack to 16.7 MiB, and pushed single-core speed to 76.6× real time.'
category: Engineering
tags:
  - Speech
  - Rust
  - On-Device
publishedAt: 2026-12-11
pullquote: 'Shrinking the weights is only half the story. What decides whether a model actually belongs on-device is the runtime dragged behind it.'
featured: true
---

> **Open release:** The `Paradee-zh v2.0.0` pure Rust native runtime is merged on `main` under **Apache-2.0** (zero GPL across code, dictionaries, and weights). See the repository on [GitHub](https://github.com/green-dalii/paradee-zh) and runtime notes in [`native/README.md`](https://github.com/green-dalii/paradee-zh/blob/main/native/README.md).

After shipping `Paradee-zh v1.2.1`, one thing kept bothering us.

On paper, we could honestly say the model was **8.46 MB** and ran at **35–37× real time** on one CPU thread. That was true for the `.onnx` file — but the moment someone actually ran `pip install`, the real bill showed up:

- A clean Python install took **374.7 MiB** on disk (138.8 MiB even counting only runtime pieces);
- Peak memory hit **567 MB** for pure Mandarin and **1,570 MB** across a 400-sentence bilingual batch;
- Cold start took roughly **2.4 seconds** before the first sentence finished;
- English out-of-vocabulary fallback pulled in `espeak-ng` under **GPL-3.0**, blocking straightforward embedding in many commercial or closed-source apps.

It felt like bragging about an 8-kilogram engine while leaving out the 370-kilogram trailer required to turn the key.

So `v2.0.0` had one blunt rule: **do not retrain a single neural weight**. Replace everything around the weights so the entire bilingual stack — weights, dictionaries, inference engine, and audio synthesis — fits under **20 MB** on disk, runs under **60 MB** RAM for single sentences, starts in milliseconds, and carries **zero Python, zero ONNX Runtime, and zero GPL**.

The result landed at **16.7 MiB full-stack**, **76.6× real time on one CPU core** (**50.4×** in 100% pure cross-platform Rust), **37.7 ms cold-start streaming first packet**, and **30.5–55.6 MB** single-sentence peak RSS. Here are the four concrete steps that got it there.

![Paradee-zh v2.0.0 Pure-Rust Native vs v1.2.1 Python+ONNX overview: 22.4x smaller disk, 16.1x less RAM, 17x faster load, and 2.2x faster 1-thread speed](../../../assets/images/blog/paradee/fig_v2_overview.png)

## 1. Hitting a wall first: why we dropped generic inference frameworks

When leaving Python, the obvious instinct is to plug the existing `.onnx` file into an off-the-shelf C++ or Rust runtime. We ran a clean feasibility spike (Spike S0) on two popular paths first, and both failed hard gates immediately:

- **`sherpa-onnx`** still bundles tens of megabytes of C++ `onnxruntime`, and adapting to its pipeline meant losing `jieba` part-of-speech tagging, our deterministic noise seed, and word-level timestamps.
- **Pure-Rust `tract-onnx`** failed three hard gates on day one: even with fat LTO and symbol stripping, the bare probe binary was **11.0 MB** (nearly 3× our 4 MB engine budget); peak RAM hit **79.8 MB** before graph analysis finished; and symbolic shape inference stalled on PyTorch's position-encoding `Range`.

Running into that wall clarified the real problem. Generic inference engines are heavy because they have to compile hundreds of arbitrary operators for unknown models. Paradee-8M is a fixed, known architecture. Across the whole network, it uses only **7 layer types**: `Embedding`, `Linear`, `Conv1d`, `ConvTranspose1d`, `BiLSTM`, `MHA`, and `AdaLayerNorm / AdaIN1d`.

Instead of carrying a multi-megabyte compiler for 500 operators, we wrote a bespoke ~700-line Rust engine (`paradee-infer`). On macOS it links directly to system `Accelerate` at zero binary cost; on Linux, Windows, and WebAssembly it switches cleanly to pure-Rust `matrixmultiply`. We packed the weights into a 64-byte-aligned `.p8m` format for zero-copy `mmap` loading: at **8.14 MB**, it is 326 KB smaller than `.onnx` and cuts int8 quantization error in half thanks to per-row scaling on linear and LSTM layers.

The stripped inference core compiles to **911 KB**. Even the full standalone CLI (`paradee-cli`, including bilingual G2P and DSP) is only **1.49 MB**.

## 2. Compressing 567 MB of dictionaries into one 7.83 MB file

Readers outside systems work often ask how plain word-to-pronunciation dictionaries can eat half a gigabyte of RAM.

The culprit isn't the words — it's the containers. Every entry in a Python `dict` (or a browser JavaScript `Map`) carries hundreds of bytes of object headers and pointers. Four hundred thousand `pypinyin` phrases times ~500 bytes each burns over 200 MB before `jieba` or English even load, and parsing text/JSON into heap objects eats two seconds on startup.

Yet during TTS inference, dictionaries are **strictly read-only**. You look up words; you never mutate them.

In `v2.0.0`, a build script compiles every table into a single read-only binary database, **`paradee_g2p.bin` (7.83 MB)**, with **zero pruning** across all **1,075,820 entries**:

- All **411,967** `pypinyin` phrases and 41,923 characters (standard toned Mandarin has only 1,459 syllables, so 2 bytes encode any syllable);
- All **349,045** `jieba` words, frequencies, part-of-speech tags, and HMM tables;
- **178,815** English lexicon entries from `misaki`;
- **135,993** precomputed English out-of-vocabulary pronunciations — removing `espeak-ng` and its GPL-3.0 license from runtime completely.

Entries are front-coded and compressed in **4 KB blocks**. At startup the OS maps the file via `mmap` in **15.4 ms cold (5.8 ms warm)** and decompresses only the 4 KB blocks actually touched. No heap objects, single-digit megabytes resident.

Tested against the production Python frontend across **16,200 Mandarin sentences**, the Rust G2P matched **16,200 / 16,200 (100.00%)** character-for-character — and **340 / 340 (100.00%)** on our B1 polyphone gold set.

![Paradee-zh v2.0.0 disk footprint and peak RSS comparison: 374.7 MiB down to 16.7 MiB, bilingual batch RSS from 1,570 MB down to 97.8 MB](../../../assets/images/blog/paradee/fig_footprint.png)

## 3. Pulling audio DSP out of the neural graph

In `v1.2.1`, the ONNX graph did more than predict pitch and acoustic frames: it also built giant harmonic sine tables and ran STFT convolutions *inside* the neural network. On a normal sentence, a single `[1, 64, S]` sine tensor transiently allocated **36.25 MB** alongside 44 trig nodes and transposed convolutions.

In `v2.0.0`, we cut the neural graph cleanly at the 80 Hz frame boundary and handed waveform synthesis to a dedicated Rust DSP crate (`paradee-dsp`):

- An **O(1) Dirichlet-kernel `sine_bank`** replaces brute-force 64-harmonic summation;
- In-place `realfft` processes `12.5 ms` frames with overlap-add.

The entire vocoder working buffer shrinks to **under 64 KB** — small enough to stay inside CPU L1 cache. The DSP stage alone runs at **~300× real time** on one core and naturally unlocks sentence-level streaming (`--stream-pcm`), delivering the first 24 kHz PCM audio packet **37.7 ms** after a cold process launch.

## 4. The final scoreboard — including one small discrepancy

Measured on the public 400-utterance bilingual benchmark (200 Mandarin, 100 English, 100 code-switch; 2,065 seconds of audio) on the same Apple M1 Pro with the same ASR instruments:

| Metric | `v1.2.1` (Python + ORT, 2T) | `v2.0.0` (Rust, 1T Accelerate) | `v2.0.0` (Pure Rust, 1T) | Change |
|---|---:|---:|---:|---|
| Full-stack disk | `374.7 MiB` (138.8 MiB runtime) | **`16.7 MiB`** | **`16.7 MiB`** | **22.4× smaller** |
| Model load | `260 ms` (~2.4 s first call) | **`15.4 ms`** (warm 5.8 ms) | **`5.8 ms`** | **17× faster** |
| Peak RSS (400-utt / single) | `1,570 MB` / `567 MB` | **`97.8 MB`** / **`30.5–55.6 MB`** | **`99.2 MB`** | **10–16× lower** |
| Throughput | `47.0×` (2 threads) | **`76.6×`** (1 thread) | **`50.4×`** (1 thread) | **Faster on half the threads** |
| English WER ↓ | `0.16%` | **`0.16%`** | — | Tied |
| Code-switch CER ↓ | `3.70%` | **`3.36%`** | — | **Better (−0.34 pp)** |
| Code-switch EN recall ↑ | `0.877` | **`0.899`** | — | **Better (+2.2 pp)** |
| Mandarin CER ↓ | `1.36%` | `1.64%` | — | `+0.28 pp` (see below) |
| License | Includes GPL-3.0 (`espeak-ng`) | **Pure Apache-2.0 (0 GPL)** | **Pure Apache-2.0** | Clean |

![Public 400-sentence horizontal comparison: full-stack disk size vs Mandarin CER and speed, placing Paradee v2.0 Rust at 16.7 MiB and 76.6x RT](../../../assets/images/blog/paradee/fig_horizontal.png)

**About that +0.28 pp Mandarin CER shift (1.36% → 1.64%):** we audited all 200 sentences line by line rather than glossing over it. **192 of 200** ASR transcripts were character-for-character identical. Only 8 sentences differed by a single character — one 4-character utterance alone accounted for nearly half the gap (+0.125 pp), and the rest were homophones or erhua edges sitting inside normal excitation-noise variance (±0.3 pp) between per-row int8 `.p8m` and the older ONNX graph. On the same run, code-switch CER improved by 0.34 pp, English-term recall rose 2.2 pp, and Golden-34 Mandarin CER beat `v1.2.1` by 0.49 pp.

## What this actually unlocks

Beyond cutting disk, memory, and cold start by an order of magnitude, `v2.0.0` changes how the model can be embedded:

- **Standalone CLI (`1.49 MB`)**: supports raw PCM streaming (`--stream-pcm`), word/character timestamps (`--timestamps`), the B1 polyphone layer (`--b1`), and tolerant sanitization (`--tolerant`, logging every dropped item explicitly so words are never silently lost).
- **Drop-in C ABI (`1.41 MB`)**: `libparadee_ffi` (`include/paradee.h`) works from C, C++, Swift, Kotlin, or Go — and even Python callers no longer need `pip install`, running via `scripts/paradee_native.py` on bare system `/usr/bin/python3` with stdlib `ctypes` alone.
- **Browser path intact**: the `v1.2.1` 8.46 MB int8 ONNX web demo stays live, while the native engine's `from_bytes` memory loaders are already wired for a much smaller pure-Rust WebAssembly build next.

Compressing a neural voice into 8.46 MB was a fun modeling puzzle. Stripping away the 370-megabyte scaffolding around it so it actually feels native on ordinary hardware is what made `v2.0.0` worth building.
