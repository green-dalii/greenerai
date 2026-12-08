---
title: 'A voice that fits in 8 MB.'
dek: 'We compressed a bilingual TTS teacher into 8.46 MB. It runs at 35–37× real time on one CPU thread. It is open now, Apache-2.0. This is what we learned building it small.'
category: Field note
tags:
  - TTS
  - Compression
  - On-device
publishedAt: 2026-11-15
pullquote: 'A voice model small enough to live in the product.'
featured: false
---

> **Updated 2026-12-04.** Paradee-zh is public: code and weights on [GitHub](https://github.com/green-dalii/paradee-zh) and [Hugging Face](https://huggingface.co/greenerdalii/paradee-zh-8m-bilingual), Apache-2.0, with a seven-chapter guide at [green-dalii.github.io/paradee-zh](https://green-dalii.github.io/paradee-zh/). The figures below are from the release card.

A good voice model usually lives on a server. That is fine until the product needs to work offline, on a cheap device, or under a latency budget a round trip cannot meet. Then the voice has to move.

This is a note about moving one. The model is Paradee-zh: a bilingual Chinese/English text-to-speech model, including sentences that switch languages mid-clause. The release artifact is one int8 ONNX file, 8.46 MB. The parameter count is 7.885 million. The teacher it was distilled from has 82 million. On one CPU thread it runs at 35–37× real time.

None of those numbers is the point by itself. The point is the constraint: a voice small enough to live inside the product, not behind an API.

## Why small.

A server-side voice gives you quality and choice. It also gives you a dependency. Every sentence waits for a network, costs a request, and leaves a copy of the user's text somewhere else. For a product that speaks, that is often the wrong trade.

Small changes the shape of the product. The voice can run on a laptop, a browser tab, a kiosk, a machine with no GPU. It can be bundled with the app instead of rented. It can be tested like any other asset: a file with a hash, not a service with a status page.

The hard part is not making a small model. It is making a small model that is still worth listening to.

## What it took.

This was a distillation, not a training run from scratch. A teacher with 82 million parameters generated a corpus; a student with 7.885 million learned from it. The corpus was 24,022 lines, about 45 hours of audio, in Chinese, English, and mixed sentences. The student was then quantized to int8: 34.78 MB of weights became an 8.46 MB file.

Most of the time went into evaluation. The gates were set before the build: size, speed, intelligibility, naturalness, speaker similarity, and mixed-language recall. The release check passes six of six. The broader evaluation passes three of five; two of those failures are calibration problems in the gate, not the model, and we left them in the record. Chinese naturalness is 0.38 MOS below the teacher on UTMOS22 — an instrument, not a listener panel. That gap is real.

Two experiments failed outright. One tried to fix a mismatch by retraining the decoder; the numbers got worse. One tried a short GAN fine-tune; they got worse again. Both are written down. The model that shipped is the one that survived the gates, not the most interesting one.

## The mixed sentence.

The mixed sentence is the interesting case. Chinese TTS systems often treat English words as out of vocabulary: the model either drops them or reads them with a Chinese accent. Paradee-zh uses one 178-slot vocabulary for both languages, so a sentence like “这个 PR 我下午再 review 一下” stays one utterance.

On the mixed-read channel, English word recall is 0.8067 against the teacher's 0.7667. That is one place the student is better, and it comes from the data and the decoder, not from the student beating the teacher overall. The Chinese gap above is still the honest headline.

## What is left.

Pronunciation. Chinese has characters whose sound changes with context, and a small model has less room to memorize the exceptions. The next pass is a pronunciation layer, not a bigger model.

Release. The weights and the model card are public now, Apache-2.0, on GitHub and Hugging Face. The numbers above go with them, including the 0.38 MOS gap and the two failed experiments. A model card without the failures is a brochure.

## Why this is a leverage story.

A voice is an interface. If it has to live on a server, it belongs to a platform; if it fits in 8.46 MB, it belongs to the product. That is the same move as the rest of the work here: take a capability that used to require a department, and compress it until the product can hold it.

If you are building something that needs a voice — an app, a device, a tool that reads — write to us. We take a small number of projects at a time. Start with what the voice has to do, and what “good enough” sounds like.
