---
title: 'Shrinking a voice until it weighs less than two photographs'
dek: 'How we distilled an 82-million-parameter bilingual TTS model into a single 8.46 MB file that speaks in 138 milliseconds on one CPU thread — plus the two detours that failed and the 0.38 MOS trade-off we left on page one.'
category: Engineering
tags:
  - Speech
  - Distillation
  - On-device
publishedAt: 2026-11-15
pullquote: 'A voice behind a billing meter belongs to a platform. A voice in 8.46 MB belongs to the craft.'
featured: false
---

> **Open release (2026-12-04).** Paradee-zh is published under Apache-2.0 — weights and code on [GitHub](https://github.com/green-dalii/paradee-zh) and [Hugging Face](https://huggingface.co/greenerdalii/paradee-zh-8m-bilingual), alongside a [seven-chapter visual walkthrough and live browser demo](https://green-dalii.github.io/paradee-zh/).

The moment a train dives into a river tunnel is the most honest benchmark a voice product will ever face.

Most apps do not actually have a voice; they rent one. Wiring up a cloud TTS endpoint takes an afternoon, and it sounds dazzling on a conference-room speaker. Take it into the street, though, and the seams start showing. Drop to one bar of signal and the sentence freezes mid-syllable. Ask it to read a private journal entry aloud and every word leaves your machine for someone else’s wire. Worst of all is the half-second network pause — brief on a stopwatch, yet just long enough to turn an intimate exchange into a slightly awkward walkie-talkie call.

We wanted to know what changes when a voice stops being a utility bill and starts weighing less than two photos on your phone — bundled quietly beside the stylesheets and fonts, speaking instantly with zero network calls and no GPU in sight.

That curiosity became **Paradee-zh**: an 82-million-parameter Mandarin-English neural speech teacher distilled down to **7.885 million parameters** and quantized into a single **8.46 MB** int8 ONNX artifact. On one ordinary CPU thread, it synthesizes at **35–37× real time** — meaning five full seconds of bilingual speech finish computing in roughly 138 milliseconds.

Your finger hasn’t even left the key when the voice arrives.

## Crossing 10 MB changes the species of the object

Engineers usually talk about model compression as a way to shave cloud spend. For anyone who cares about how software actually *feels*, dropping below ten megabytes changes what category of thing a voice is.

At 8.46 MB, speech stops acting like an external service with an uptime page and starts acting like a typeface. You can cache it inside a browser tab, ship it inside an offline kiosk, or run it on a fanless laptop on a flight. You can hash the artifact in CI and get byte-identical PCM audio on every CPU runner.

Making a speech model small is trivial if you don’t mind sounding like a 2004 dashboard GPS. The entire craft lies in keeping a human breath inside 8.46 megabytes.

## From 82M to 7.885M: six iron gates and two dead ends

Instead of scraping noisy wild audio from scratch, we leaned on clean knowledge distillation. An 82-million-parameter teacher synthesized a consistent 45-hour corpus — 24,022 utterances spanning pure Mandarin, pure English, and natural mid-sentence bilingual switches.

Our 7.885M student learned straight from that acoustic distribution, converging at 34.78 MB in float32 before int8 quantization folded it down to 8.46 MB.

What ate the calendar wasn’t the training loop; it was refusing to fool ourselves. Before keeping a single checkpoint, we welded six release gates into the pipeline: footprint, single-thread speed, intelligibility, naturalness, speaker similarity, and code-switch recall. The shipped model passes all six. On a broader five-check diagnostic suite it passes three of five — the two misses traced back to miscalibrated legacy harness thresholds rather than model regressions, and we left both untouched in the public log anyway.

Two detours that looked brilliant on the whiteboard blew up completely on disk. First, we retrained the decoder hoping to close an acoustic mismatch; every score slid downhill. Next, we ran a short GAN fine-tune hoping to add sheen; the numbers fell a second time. Both failed branches remain in the repository. What ships is never the cleverest idea from Monday morning — it is the sole checkpoint that survives Friday’s gates.

## The bilingual seam where voices usually break

Most “bilingual” speech pipelines quietly cheat. They split the sentence by script, ship the Mandarin half to engine A and the English half to engine B, then glue the two waveforms back together. Human ears catch the scar instantly: the room tone jumps, the cadence hiccups, or the English word emerges wrapped in stiff synthetic static.

People who actually think in both languages never pause at the border. Saying *"下周二下午三点，Figma 里的 dark mode 再过一遍"* happens in one continuous breath, one unbroken prosodic curve.

Paradee-zh runs both languages through a single unified vocabulary and one acoustic pass — no sentence splitting and no handoff between engines. On our code-switch evaluation channel, the 8M student lands at **3.79% CER** (beating the teacher’s 5.75%) and **0.8067 English word recall** (teacher 0.7667). Pure English reaches **3.31% WER** (teacher 3.45%) and pure Mandarin reaches **8.49% CER** (teacher 8.84%).

## The 0.38 MOS scar we printed on page one

If we stopped right here, this essay would read like a glossy launch brochure — which is precisely why we won’t.

Physics always collects its fee. On **UTMOS22** — an automated acoustic naturalness instrument, with no human blind listening panel run yet — the 8.46 MB student’s Mandarin naturalness still trails the 82M teacher by **0.38 MOS**. Put headphones on and listen to long Mandarin prose side by side, and you can hear where the tighter capacity irons out a layer of delicate prosodic texture.

The other honest rough edge is Chinese polyphones — characters whose reading shifts with context. Under eight million parameters, there is simply less room to memorize rare lexical exceptions by brute force. The answer isn’t bloating the weights back to 80 MB; it is pairing the acoustic model with a tiny, surgical pronunciation layer upstream.

The weights, the code, the two failed detours, and that 0.38 MOS gap all sit right on page one of the public model card. A model card that hides its trade-offs isn’t engineering documentation — it’s a flyer.

If you are building something tactile that deserves a voice of its own — a web instrument, a local reader, an offline device, or any product where privacy and half-second delays actually matter — try the live browser demo first. And if you need a custom on-device model shaped around your exact constraints, write directly to [hi@greenerai.top](mailto:hi@greenerai.top).
