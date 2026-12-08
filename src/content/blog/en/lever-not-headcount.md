---
title: 'A company is a lever, not a headcount.'
dek: 'The department was how the work got handed along. We stopped handing it along.'
category: Essay
tags:
  - Handoffs
  - Org design
  - Method
publishedAt: 2026-11-14
pullquote: 'The handoff was the cost.'
featured: true
---

A department is a map of its handoffs.

Ours has almost none. The work that usually takes a research team, an engineering team, a design studio, and an operations team is done here, across the same projects, with a set of instruments built along the way.

It reads as a boast. It is meant as an observation about what a small unit can now carry.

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

Those three changes are why the loop no longer needs a department — for the work we take on: software, models, interfaces, and the receipts for all three. Not because of heroics. Because the handoffs are gone.

## The instruments are stage equipment.

The tools are not the company. They are the equipment for each stage, and they will change.

Research runs on a bilingual voice model: a teacher with 82 million parameters compressed into a student with 7.885 million, then quantized to a single 8.46 MB file that runs at 35–37× real time on one CPU thread. The release check passes six of six.

The evaluation that came before it passes three of five; both failures are calibration, not the model, and we left them in. We report both because reporting only the six would be picking the flattering number. Chinese naturalness is 0.38 MOS below the teacher on UTMOS22, an instrument rather than a listener panel. All of it is public now: the card, the weights, the failures.

Build runs on a harness that lets a language model play a live transport simulation. It gives the model facts, mechanisms, and typed tools; it does not give it a strategy. The agent now runs profitable freight lines in live simulation (+20.66 / +36.90 / +36.91 operating profit per game day across three fresh gate runs), while the open question of cross-run memory stays honestly marked "not determinable" (earlier 5v5 comparisons carried only 8–20% statistical power). Each run keeps its savegame, and the full record is in [the repository](https://github.com/green-dalii/openttd-agent).

Design is the one stage with no instrument: a page, a rejected draft, and a reason. It decides what deserves to exist, and it is trained by making things and throwing most of them away.

Ship is the sites themselves — this one, the studio site, and the sites for the instruments — designed, built, and deployed by the same hands that wrote the copy.

Verify is gates and receipts: every number we publish traces to a source you can open — a file, an API call, a command. The ones that don't carry a source are marked internal and stay that way.

The names will change, and some of these will stop. The loop will not.

## The method.

A loop run this way only works if quality does not depend on the mood of the person running it. So the loop has a method:

**Claim → gate → build → receipt.**

Write the claim down before the build: what will be true when this works. Set the gate before the build: a number that is allowed to fail. Build the smallest piece that can produce the number. Publish the receipt, including the failure.

This is not a process diagram. It is what keeps the loop from being an opinion. The claim is public. The gate is public. The result is public, or it did not happen.

Two experiments in the voice project were rejected this way. One tried to fix a mismatch by retraining the decoder; the numbers got worse. The other tried a short GAN fine-tune; they got worse again. Both are written down. The project is stronger because the failures are inspectable.

## What this form cannot do.

There is no bench. If the work stops, it stops. A client who needs two projects at once gets one of them later. A skill we do not have is either learned or declined.

That is the real limit, and better instruments do not remove it.

The hardest part is not the missing skill; it is the missing second opinion. When we are wrong about a model, there is no one in the room who has seen that failure before. We have to build the second opinion out of gates, or borrow someone else's eyes. It is slower, and it is the honest cost of the form.

What the loop changes is the shape of the limit. The question is no longer how many people to hire. It is how much of the loop can be made to run twice.

This is not a scaling story. A loop someone else can run is. That is not proven yet.

Hiring was the old way to make the loop bigger: add a person at the stage that is slow. That is still available to us. It is just no longer the first move.

## What is not built yet.

The first is verification at the level of the work, not the number. The [front page](/#work) can prove a download count. It cannot yet prove that a sentence in a proposal came from a specific document and was changed by a specific person. That is the next layer: work that carries its own evidence.

The second is repetition. A loop run this way is an existence proof. A loop someone else can run — or the same person can run on a different problem without starting from zero — is a company. The write-ups, the gates, the receipts: those are the first attempts to make the loop portable.

If that works, the unit economics change. Not because the unit is cheaper than a team, but because the handoffs stop being the thing you pay for.

## What done means.

If you are building an AI product and want all five stages run — research, design, build, ship, verify — write to [hi@greenerai.top](mailto:hi@greenerai.top). We take a small number of projects at a time. Start with a sentence about what "done" means.

If you are interested in the company model rather than a project, the same address works. We are not raising. We are publishing the method and looking for people who want to test it.

The tools are open, and so is the voice model now. The numbers have receipts.
