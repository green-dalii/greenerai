---
title: 'A company is a lever, not a headcount.'
dek: 'The department was a way to run the loop with people at every stage. We run it with one person and a set of instruments.'
category: Essay
tags:
  - Leverage
  - Know · Taste · Do
  - Method
publishedAt: 2026-11-14
pullquote: 'The handoff was the cost.'
featured: true
---

On paper, we should not exist.

One person, no department, no bench. The work that usually takes a research team, an engineering team, a design studio, and an operations team is done here by the same person, across the same projects, with a set of instruments built along the way.

It reads as a boast. It is meant as an observation about what one person can now carry.

## The cost.

A department is not a collection of people. It is a map of its handoffs.

A researcher hands off to a designer. The designer hands off to a builder. The builder hands off to whoever ships it, and someone else is supposed to check it. Each boundary has a price: context compressed into a document, a meeting, or a ticket; time spent waiting; the truth of the work retold by someone who did not do it.

The org chart is that map. A manager's job, in large part, is to keep the handoffs from failing.

This is not a complaint about bureaucracy. It is an explanation of why the department existed: the loop was too large for one person, so it was cut into pieces small enough for specialists, and the pieces were glued together with process.

## The loop.

The work has a shape:

**Research → design → build → ship → verify → back to research.**

Most firms are good at one or two stages and borrow the rest — a studio for design, a dev shop for build, a lab for research. Then the parts are handed along, and the handoffs become the company.

We run the whole loop. That is the claim, and it is what gets tested.

It is a loop, not a waterfall. Verification is not the last step; it decides whether the next research question is worth asking. A failed gate is a result. A shipped thing nobody can check is a liability.

The point is not to work more. A lever does not replace the hand; it changes how much the hand can move.

Know, taste, do: the three things the loop draws on. None of them is evidence. Verify is.

## What changed.

For most of the last century, every stage of the loop was expensive. Every stage needed people who did nothing else: researchers for research, a studio for design, engineers for build, operators for ship. Verify needed a separate team, because the people who built the thing should not be the ones to check it.

The cost of the handoffs was the cost of the company.

Three costs collapsed at once.

Generation became cheap. A model can produce a plausible first draft of almost anything in seconds, cheap enough to throw away. The work did not disappear. A great deal of the labor did.

Coordination became encodable. Context can live in a tool instead of a handoff document. A harness can hold the protocol, the constraints, and the memory that used to pass between people.

Verification became something a stranger could do. A claim can carry its source; a run can carry its log. The person who built the thing can publish evidence a stranger can inspect.

Those three changes are why one person can run the loop — for the work we take on: software, models, interfaces, and the receipts for all three. Not because the person is a hero. Because the handoffs are gone.

## The instruments are stage equipment.

The tools are not the company. They are the equipment for each stage, and they will change.

Research runs on a bilingual voice model: a teacher with 82 million parameters compressed into a student with 7.885 million, then quantized to a single 8.46 MB file that runs at 33.2× real time on one CPU thread. The release check passes six of six.

The evaluation that came before it passes three of five; both failures are calibration, not the model, and we left them in. We report both because reporting only the six would be picking the flattering number. Chinese naturalness is 0.22 MOS below the teacher. None of this is open yet; the card and the weights go out together.

Build runs on a harness that lets a slow language model play a live simulation. It gives the model facts, mechanisms, and a protocol; it does not give it a strategy. The experiments are pre-registered, the statistical power is reported, and it is low — 8–20% in the earlier comparisons. About 70% of 500-second runs deliver nothing. There is no profitable policy yet. Each run keeps its savegame, and the negative results are in [the repository](https://github.com/green-dalii/openttd-agent).

Design is the one stage with no instrument: a page, a rejected draft, and a reason. Taste is not a tool. It decides what deserves to exist, and it is trained by making things and throwing most of them away.

Ship is the sites themselves — this one, the studio site, and the sites for the instruments — designed, built, and deployed by the person who wrote the copy.

Verify is gates and receipts: every number we publish traces to a source you can open — a file, an API call, a command. The ones that don't carry a source are marked internal and stay that way.

The names will change, and some of these will stop. The loop will not.

## The method.

A loop run by one person only works if quality does not depend on the person's mood. So the loop has a method:

**Claim → gate → build → receipt.**

Write the claim down before the build: what will be true when this works. Set the gate before the build: a number that is allowed to fail. Build the smallest end-to-end slice that can produce the number. Publish the receipt, including the failure.

This is not a process diagram. It is what keeps a one-person loop from being an opinion. The claim is public. The gate is public. The result is public, or it did not happen.

Two experiments in the voice project were rejected this way. One tried to fix a mismatch by retraining the decoder; the numbers got worse. The other tried a short GAN fine-tune; they got worse again. Both are written down. The project is stronger because the failures are inspectable.

## What one person cannot do.

I am the one person in the loop. The studio and this track are the same person, not a team described as one. There is no bench. If I get sick, the work stops. A client who needs two projects at once gets one of them later. A skill I do not have is either learned or declined.

That is the real limit, and better instruments do not remove it.

The hardest part is not the missing skill; it is the missing second opinion. When I am wrong about a model, there is no one in the room who has seen that failure before. I have to build the second opinion out of gates, or borrow someone else's eyes. It is slower, and it is the honest cost of the form.

What the loop changes is the shape of the limit. The question is no longer how many people to hire. It is how much of the loop can be made to run twice.

One person is not a scaling story. A loop someone else can run is. That is not proven yet.

Hiring was the old way to make the loop bigger: add a person at the stage that is slow. That is still available to us. It is just no longer the first move.

## What is not built yet.

The first is verification at the level of the work, not the number. The [front page](/#proof) can prove a download count. It cannot yet prove that a sentence in a proposal came from a specific document and was changed by a specific person. That is the next layer: work that carries its own evidence.

The second is repetition. A loop run by one person is an existence proof. A loop someone else can run — or the same person can run on a different problem without starting from zero — is a company. The write-ups, the gates, the receipts: those are the first attempts to make the loop portable.

If that works, the unit economics change. Not because one person is cheaper than a team, but because the handoffs stop being the thing you pay for.

## What done means.

If you are building an AI product and want all five stages run — research, design, build, ship, verify — write to [hi@greenerai.top](mailto:hi@greenerai.top). We take a small number of projects at a time. Start with a sentence about what "done" means.

If you are interested in the company model rather than a project, the same address works. We are not raising. We are publishing the method and looking for people who want to test it.

The tools are open, the voice model is not yet. The numbers have receipts.
