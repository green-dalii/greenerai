---
title: 'Distilling a bilingual voice into 8.46 MB — and catching the metrics that lied'
dek: 'The motivation was simple: no ~8 MB Mandarin-English TTS existed, and upstream Paradee did not support Chinese. Here is what went into compressing Kokoro-82M into a 7.885M int8 ONNX model, plus the calibration work that overturned our own naturalness metric and caught a 4× tone regression.'
category: Engineering
tags:
  - Speech
  - Distillation
  - Calibration
publishedAt: 2026-11-15
pullquote: 'Shrinking the weights was only half the work. The harder half was discovering when our own instruments were measuring the wrong thing.'
featured: false
---

> **Open release:** Paradee-zh is published under Apache-2.0. Code and weights live on [GitHub](https://github.com/green-dalii/paradee-zh) and [Hugging Face](https://huggingface.co/greenerdalii/paradee-zh-8m-bilingual), with an offline browser demo and seven-chapter walkthrough at [green-dalii.github.io/paradee-zh](https://green-dalii.github.io/paradee-zh/).

Paradee-zh did not start from a market roadmap. It started from simple curiosity: there was no open-source Mandarin-English TTS under 10 MB, and upstream [Paradee](https://github.com/sahilmahendrakar/paradee) — which distilled Kokoro-82M into roughly 8M parameters — supported English, Hindi, French, and Spanish (one language per utterance), not Chinese or intra-sentence code-switching.

We wanted to see whether the same ~8M parameter budget could run on a single CPU thread and speak Mandarin, English, and Chinese sentences with inline English words using one continuous Mandarin voice.

The shipped `v1.2.1` artifact is a single **8.46 MB (8,462,409 bytes, 7.885M parameters)** int8 ONNX graph. On one CPU thread (Apple M1 Pro, unloaded), it runs at **35–37× real time** (53–55× on two threads), computing a five-second utterance in roughly 140 ms with byte-identical output on repeated calls — and runs offline in a browser via WebAssembly.

## Credit and the real deployment bill

Two facts belong up front before looking at benchmarks.

**The architecture is upstream Paradee’s.** We inherited its two-half split (`text_side` predicting duration, F0, energy, and phoneme features; `decoder` turning features into 24 kHz audio), its ~8M parameter budget, and its teacher-distillation recipe under Apache-2.0. We warm-started from Paradee v1.3 (`text_side.pt` + `decoder.pt`) rather than training the decoder from scratch. Our work was everything required to make Mandarin and intra-sentence code-switching work: distilling from `Kokoro-82M-v1.1-zh` (`zf_023` Mandarin + `af_heart` English) over **24,022 utterances (45.46 hours)** on a unified 178-slot vocabulary (105 shared symbol IDs, zero English OOV), Tone-3 repair, int8 export, and runtime packaging.

**An 8.46 MB graph does not mean an 8.46 MB deployment.** Paradee-zh is not an end-to-end text model; text first passes through G2P frontends (`pypinyin` + `jieba` for Mandarin, `misaki` for English). In the full Python runtime, weights plus ONNX Runtime and frontend data take **138.8 MiB** on disk and **567 MB** peak RAM for pure Mandarin (down from 953 MB before `v1.2.1` made the English frontend lazy-loaded). If a target device cannot afford that frontend cost, calling `synth_phonemes()` directly trims dependencies to `onnxruntime` and `numpy`. In the browser WASM demo, the ONNX graph stays 8.46 MB while JS G2P dictionaries load on demand (6.43 MB gzip ZH, 2.58 MB gzip EN).

## Six release gates and two rejected detours

On our 600-utterance held-out set (200 Mandarin, 200 English, 200 code-switch, unseen in training), intelligibility matched or beat the 82M teacher:

- Mandarin CER (Paraformer-zh): **8.49%** vs teacher 8.84%
- English WER (Whisper large-v3): **3.31%** vs teacher 3.45%
- Code-switch CER (Whisper): **3.79%** vs teacher 5.75%, with English word recall **0.8467** vs teacher 0.7983
- Speaker similarity to teacher (CAM++): **0.9445**

![600-utterance held-out comparison: intelligibility error rates and UTMOS22 scores for the 8M student vs the 82M teacher](../../../assets/images/blog/paradee/fig_heldout_vs_teacher.png)

Two detours that looked obvious on paper failed on disk and remain documented as rejected in the repository: `stage 3` (retraining the decoder on student-predicted features to close cascade mismatch) and experiment `R2` (short GAN fine-tuning of the decoder). Both degraded DTW and code-switch CER (+1.16 pp, English UTMOS down to 4.1975).

The improvements that survived release gates were plainer: switching the Mandarin voice to `zf_023` in `v1.1`; retraining the text side in `v1.2` to cut Tone-3-judged-as-Tone-4 curve error from **17.90% to 5.79%** (audio-side 2.28% → 0.97%), while explicitly refusing to claim “better sounding” because small-sample blind listening did not clear our pre-registered audibility bar; and `v1.2.1`, which kept weights byte-identical while cutting pure-Mandarin peak RAM from 953 to 567 MB and trimming long-sentence join dead air from 810 to 150 ms.

## The plot twist: calibrating the metric we trusted

Since launch, our model card printed one prominent caveat: on **UTMOS22**, our 8M student trailed the 82M teacher by **0.38 MOS** (3.57 vs 3.95).

In early December 2026, we calibrated UTMOS against real human Mandarin recordings (AISHELL-3) and 31 blind human listening judgments — and the metric collapsed under inspection:

1. **UTMOS scored real human Mandarin (`2.478`) lower than our 8M synthetic model (`3.593`) and teacher (`3.924`).** MOS regressors trained largely on clean TTS outputs penalize the 22–25 dB higher room-noise floor of real speech, and on our stack UTMOS correlated at `r = +0.977` with silence duration.
2. On 4-way blind listening choices, UTMOS agreed with human ears only **35.5%** of the time (random chance = 25%, `p = 0.21`). In direct blind A/B between the 8M student and 82M teacher, listeners split **3:3**.

The `0.38` difference was a real instrument reading, but treating it as an established human naturalness gap was not supported.

To build a ruler that cannot invert real humans and synthetic audio, we set up **SPEAR** — cosine distance to real human speech in Whisper encoder space. Even there, self-audits caught two of our own measurement bugs first: zero-padding to 3,000 frames tied distance tightly to duration (`corr = +0.965`), and sentence content dominated the embedding space by **22.8×**, invalidating any cross-text comparison between Wikipedia test lines and AISHELL-3 clips. Once we pulled official AISHELL-3 transcripts and synthesized the exact same 40 sentences across systems, the signal became clean.

## Closing the short-utterance gap — and hitting a subtler wall

Splitting those content-matched results by length exposed a gap every earlier benchmark had missed. On 16–22 character sentences, our 8M model was already tied with the 82M teacher (`Δ = −0.00012`); **nearly the entire gap sat in utterances of 15 characters or fewer.** Checking the training corpus explained why: lines of `≤7` characters made up just **0.80%** of our 24,022 training utterances versus **17.5%** in human reference speech. We had been evaluating mostly on the lengths we trained on.

We synthesized 4,000 short utterances from AISHELL-3 transcripts (3.07 hours, zero OOV) and ran a 2,000-step decoder continuation (`v2`). Early numbers looked decisive: the short-utterance SPEAR gap to the teacher vanished (`Δ +0.00001`), long sentences showed zero regression, graph size stayed 8.46 MB at 38.9× real time on one thread, and net UTMOS rose `+0.1291`.

Before shipping, a tone check caught both an evaluation bug and a genuine mechanism failure. First, our existing `tone_check.py` only inspected text-side F0 curves and never read decoder wavs at all — making it structurally blind to decoder changes. Switching to audio-side measurement (`audio_tone_check.py`) revealed that **Tone-3 error jumped 4×, from 2.96% to 11.96%.**

Tracing the cause was illuminating. Short utterances have fewer syllables and narrower pitch spans, so their relative onset pitch sits higher even in teacher audio (not a corpus bug). During continuation, the decoder generalized that higher onset across all lengths. Comparing baseline and `v2` on the exact same text-side output showed bit-identical `f0_student` inputs (`100/100`) producing double the falling Tone-3 shapes (`28% → 56%`) in rendered audio. Cutting short utterances to one-quarter (`4,000 → 1,000`) made Tone-3 error worse (`14.60%`) — ruling out a simple dosage fix and showing the decoder had shifted its F0-to-waveform rendering law under the mixed data distribution.

That is why the `v1.2.1` neural weights remain untouched today. What changed dramatically is the runtime around them: we shipped **`v2.0.0`, a zero-dependency pure Rust native runtime**.

Earlier we noted honestly that the full Python pipeline took 374.7 MiB on disk and 567 MB peak RAM (1,570 MB on bilingual batches) because of `pypinyin`, `jieba`, `spaCy`, and `onnxruntime`. In `v2.0.0` (`native/`), both the bilingual G2P frontend and the inference graph now run in pure Rust: **16.7 MiB full-stack on disk** (`8.14 MB` zero-copy `.p8m` weights + `7.83 MB` mmap `paradee_g2p.bin` + `1.49 MB` CLI / `1.41 MB` C ABI), with **zero Python, zero ONNX Runtime, zero `espeak-ng`, and zero GPL**. Single-core speed on M1 Pro reaches **76.6× real time** (**50.4×** pure cross-platform Rust), with a **15.4 ms** cold load, **37.7 ms** cold-start streaming first packet, **55.6 MB** peak RSS, C ABI headers, and a zero-dependency stdlib Python wrapper.

Compressing a bilingual voice into 8.46 MB was a fun systems puzzle; the part that actually sharpened our engineering was catching our own instruments lying, holding back a checkpoint when the tone check pushed back, and rewriting the whole deployment stack down to 16.7 MiB of dependency-free native code.
