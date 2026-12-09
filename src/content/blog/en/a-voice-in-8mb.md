---
title: 'Fitting a bilingual voice into 8.46 megabytes'
dek: 'What happens when you stop renting speech from a cloud endpoint and distill an 82-million-parameter TTS model down to a single ONNX file that runs 35× faster than real time on one CPU thread.'
category: Engineering
tags:
  - Speech
  - Distillation
  - On-device
publishedAt: 2026-11-15
pullquote: 'A voice behind an API belongs to a platform. A voice in 8.46 MB belongs to the product.'
featured: false
---

> **Release note (2026-12-04).** Paradee-zh is open under Apache-2.0 — weights and code on [GitHub](https://github.com/green-dalii/paradee-zh) and [Hugging Face](https://huggingface.co/greenerdalii/paradee-zh-8m-bilingual), alongside a [seven-chapter technical walkthrough](https://green-dalii.github.io/paradee-zh/) and an in-browser live demo.

Every product team hits the same quiet wall the first time it adds speech.

You wire up a cloud TTS API in an afternoon, the demo sounds remarkably lifelike, and everyone nods. Then you take it into the real world. A user opens the app on a train with patchy signal and the voice freezes mid-sentence. Someone reads a private note aloud and you realize every word just crossed a third-party wire. Or you try to build a responsive voice interface and discover that 450 milliseconds of network round-trip is just long enough to make a conversation feel subtly dead.

We wanted to know what a voice feels like when it lives *inside* the glass — bundled right beside the CSS and the fonts, deterministic down to the byte, with zero network calls and no GPU required.

The result is **Paradee-zh**: a bilingual Mandarin and English neural TTS model compressed from an 82-million-parameter teacher down to **7.885 million parameters** and quantized into a single **8.46 MB** int8 ONNX file. On one ordinary CPU thread, it synthesizes audio at **35–37× real time** — meaning five full seconds of speech finish computing in roughly 140 milliseconds.

## Why size changes the architecture, not just the bill

Shrinking a model by an order of magnitude is usually framed as a cost-saving trick. In practice, crossing the 10-megabyte threshold changes what kind of software you are allowed to build.

At 8.46 MB, a voice stops behaving like an external service and starts behaving like a typeface. You can ship it inside a browser cache, a desktop binary, an offline kiosk, or an edge device with no fan. You don't monitor an uptime page or juggle rate-limit retries; you hash a file and run the exact same deterministic inference on every build machine.

Making a small speech model is easy. Making one small enough to disappear into an app bundle *without* sounding like a 2004 GPS unit is where all the real work lives.

## How we compressed 82M down to 7.885M

Rather than training from scratch on messy public datasets, we leaned on knowledge distillation. An 82-million-parameter teacher synthesized a clean, consistent 45-hour training corpus — 24,022 utterances spanning pure Mandarin, pure English, and natural mid-sentence bilingual switches.

Our 7.885M student learned directly from that distribution. Once the student converged at 34.78 MB in float32, int8 quantization folded it down to 8.46 MB.

What surprised us wasn't the training loop; it was how much of the calendar went into refusing to fool ourselves. Before we kept any checkpoint, we locked six release gates covering footprint, single-thread speed, intelligibility, naturalness, speaker similarity, and code-switch recall. The final release passes all six. On a broader diagnostic suite it passes three of five — the two misses turned out to be threshold calibration flaws in the harness rather than regressions in the model, and we left both intact in the public record anyway.

Two tempting detours blew up completely. First, we tried retraining the decoder to close an acoustic mismatch; every metric slid backward. Next, we ran a short GAN fine-tune hoping to polish crispness; the numbers got worse a second time. Both dead ends sit right there in the repository logs. The checkpoint we shipped wasn't the cleverest idea on our whiteboard — it was the one that survived the gates.

## The bilingual seam is where models usually break

Most bilingual TTS pipelines cheat. They detect a language boundary, cut the sentence in half, send the English fragment to one model and the Mandarin fragment to another, and stitch the audio back together. You can always hear the scar: the room tone shifts, the pacing stumbles, or the English word comes out wrapped in a heavy synthetic accent.

People who actually work across both languages don't pause between vocabularies. Someone looking at a design build says: *"这版 typography 的节奏对了，把 shader 再调轻两档。"* — one breath, one prosodic arc.

Paradee-zh handles both languages inside a single unified **178-slot vocabulary**, so mid-sentence switches flow through the exact same acoustic pass. On our code-switch evaluation channel, the 8M student achieves **3.79% CER** (against the teacher's 5.75%) and **0.8067 English word recall** (against the teacher's 0.7667). Pure English lands at **3.31% WER** (teacher 3.45%) and pure Mandarin at **8.49% CER** (teacher 8.84%).

## The honest trade-off we didn't hide

Those numbers look flattering if you stop reading there, which is exactly why you shouldn't.

On **UTMOS22** — an automated acoustic naturalness instrument, not a human blind listening panel — the student's Mandarin naturalness still trails the 82M teacher by **0.38 MOS**. If you listen closely to long Mandarin prose side by side, you can hear where the smaller capacity smooths over subtle prosodic texture.

The other remaining rough edge is Chinese polyphones — characters whose pronunciation flips with context. An 8-million-parameter student simply has less capacity to memorize every rare lexical exception. The right fix isn't inflating the weights back up to 80 MB; it's pairing the acoustic model with a lightweight, surgical pronunciation layer upstream.

We put all of this — the weights, the code, the 0.38 MOS gap, and the two failed fine-tuning detours — straight onto the public model card. A model card that edits out its trade-offs isn't documentation; it's a brochure.

## Where this belongs

If you are building something tactile that ought to speak — a local instrument, an interactive web experience, a reader, or a hardware device where latency and privacy actually matter — grab the weights and try them in a browser tab first. And if you want a custom voice or on-device model shaped around your product's exact constraints, write to us at [hi@greenerai.top](mailto:hi@greenerai.top).
