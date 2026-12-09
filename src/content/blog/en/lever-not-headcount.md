---
title: 'Why the weights and the pixels belong in the same room'
dek: 'Most AI teams ship ugly demos; most design studios stop at the API boundary. Here is what changed when we collapsed both practices into one small house — and what our open-source work taught us along the way.'
category: Essay
tags:
  - Craft
  - AI Systems
  - Studio
publishedAt: 2026-11-14
pullquote: 'When the person compressing the weights is the same person kerning the headline, the seam disappears.'
featured: true
---

Spend an hour clicking through recent AI product launches and you start noticing a strange, symmetrical failure.

On one side sit deep engineering teams who built something genuinely impressive — a clever agent harness, a fast model, a novel retrieval layer — and then wrapped it in an interface that looks like an unfinished admin panel from 2016. Everything is a grey box, a streaming wall of text, and a disclaimer.

On the other side sit acclaimed design studios producing breathtaking landing pages and Figma prototypes for AI products they have never actually run against a real model. The typography glows, the motion curves purr — until engineering tries to wire up real inference latency, probabilistic failures, and rate limits, and the entire interaction collapses into a spinner.

We built **Greener-Dalii** because we got tired of watching great engineering get flattened by clumsy interfaces, and great design get shattered by contact with real models.

## The hidden tax of the handoff

In a traditional company, the split isn't an accident; it's the floor plan. Research writes a memo and tosses it over to design. Design exports a static Figma file and tosses it over to frontend. Backend wires up an API and tosses it over to QA.

Every wall between those rooms charges a tax. Context gets flattened into tickets. Subtle intuitions about what a model can do in 140 milliseconds — or where it reliably hallucinates — never reach the designer shaping the screen. By the time a user touches the finished product, nobody in the building actually felt the whole loop from end to end.

For decades, you had no choice: every stage required a separate department because every stage was slow and expensive. Today, three things have quietly shifted beneath our feet. First, rough generation is nearly free — you can test six real interactive directions in code before a traditional team finishes scheduling a design review. Second, coordination can live inside software harnesses instead of endless status meetings. Third, small tools let a tight team verify its own assumptions in the open.

The point isn't working harder or celebrating smallness for its own sake. It's noticing that when the handoff disappears, the material changes. You start designing *with* the physics of the model instead of painting over them.

## Four ways we pressure-tested this on ourselves

Before pitching an "AI-native workflow" to anyone else, we wanted artifacts anyone could download, inspect, break, or run on their own machine.

**1. Speech that lives inside the interface ([Paradee-zh](https://github.com/green-dalii/paradee-zh)).**  
Distilling an 82M bilingual TTS teacher into a single 8.46 MB int8 ONNX file (7.885M params) running 35–37× real time on one CPU thread wasn't just a compression exercise. It was an interface decision: once voice takes 140ms locally with zero network round-trip, you can treat speech as a tactile UI material. And because honest engineering matters more than flattering charts, we published the −0.38 MOS Mandarin naturalness gap on UTMOS22 right alongside the weights.

**2. Knowing when a model is overthinking ([Shift-Router](https://shiftrouter.greenerai.top)).**  
Watching coding agents burn frontier reasoning tokens to fix a broken Markdown link felt absurd — almost as absurd as watching a 20-minute refactor die because an upstream provider threw an HTTP 429. So we wrote a zero-dependency, 710 KB probabilistic router (`2,156` downloads in the last 30 days across `pi-shift-router` and `dsh-shift-router`) that weighs each turn in milliseconds, keeping routine edits fast, escalating genuine complexity, and failing over mid-turn without dropping context.

**3. Knowledge that keeps its receipts ([Karpathy LLM Wiki](https://llmwiki.greenerai.top)).**  
People don't actually want an AI that paraphrases their life's notes into confident, untraceable prose. They want synthesis that stays anchored to their own words. Our open-source Obsidian plugin (`76,894` community downloads, `837★`) compiles local Markdown vaults into an interactive wiki where every generated claim points straight back to the exact source line.

**4. Knowing when the math says "stop" ([OpenTTD Agent](https://github.com/green-dalii/openttd-agent)).**  
Most agent demos stop at the cherry-picked highlight reel. In our live OpenTTD transport simulation harness — where an LLM receives raw game facts and typed tools with zero scripted strategy — the agent has verified profitable autonomous freight lines (`+14.13/day` over 151 days, and `+20.66`, `+36.90`, `+36.91` profit per day across three fresh gate runs). Yet when we tested whether cross-run memory improves performance on paired seeds, 4 pairs ran and 2 arrived valid (`+8.11` and `+8.59/day`) with a paired coefficient of variation of `1.12`. Do the power math and you find a sobering truth: reliably confirming a +20% lift under that variance requires roughly **500 pairs (~1.25 billion tokens)**, while the industry's favorite 5v5 benchmark carries just **8–20% statistical power**. So we published the verdict as **"not determinable."** Refusing to sell noise as a breakthrough is part of the craft.

## What this shape can — and cannot — do

Working as a unified engineering-and-design house isn't magic, and it comes with real edges.

We don't have an endless bench. We can't run ten client engagements in parallel, and we have zero interest in growing into an agency that sells hours through layers of account managers. When you work with us, the person arguing with you about typography and interaction physics on Tuesday morning is the exact person profiling inference latency on Tuesday afternoon.

The hardest trade-off in a tight studio is guarding against tunnel vision — making sure there is always a sharp second perspective in the room. That is why we lean so heavily on open-source releases, hard evaluation gates, and letting real users poke holes in our work. Shipping in public is the fastest cure for falling in love with your own ideas.

## If you're building something worth caring about

Whether you need a core workflow rebuilt around what models can actually do today, a custom edge model or agent harness, or a product experience designed and engineered as one indivisible piece — write directly to [hi@greenerai.top](mailto:hi@greenerai.top). Tell us what feels heavier than it should, and what an extraordinary version of it would feel like.
