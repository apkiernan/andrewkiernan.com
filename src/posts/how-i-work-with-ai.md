---
title: "How I Work with AI"
description: "How I actually use AI in day-to-day engineering — where it's genuinely strong, where it quietly falls short, and the expensive mistake I keep watching companies make with full automation."
date_posted: "2026-06-25"
published: false
slug: "how-i-work-with-ai"
cover_photo: "/posts/absolutvision-82TpEld0_e4-unsplash.jpg"
---

<!--
DRAFT SCAFFOLD. Flip `published: true` and swap `cover_photo` for dedicated art before shipping.
Voice target: practical, honest, problem-first, lightly self-deprecating — same as the go-vs-rust and fp-ts posts.
The bones and the thesis are here; the TODO markers are where your specific examples and war stories go.
Throughline to keep tight: AI is a force multiplier for a human in the loop, and a liability the moment
you take the human out. The strong/weak sections build the case; the "mistake companies make" section spends it.
-->

It is no secret that a lot of people are using AI tools in their day-to-day development work. I am no different. I use AI heavily every day, however in the spectrum of AI converts I would probably say I am still leaning a bit on the "skeptical" side. Not so much in that I don't think it can write code faster than I can, but in that I am not ready to relinquish all control over a codebase and a system/platform. I think if you are having agentic AI workflows that churn out code, test that code, and ship that code to production, you are in for a no-good very bad day.

In my eyes, the best use of AI as it currently stands is in the same space that _any_ developer tool that has been created to this point has occupied - it makes the developer's job easier and allows them to focus on the problems and not the code. However that does not mean writing lengthy spec documents to hand off to Claude or Codex to "one shot." In my experience they rarely do, and trying to debug and prompt your way out of a one shot attempt can take as long, if not longer, than if you had just written it yourself.

I use AI every day I write code. Not as a novelty, not to have a take for LinkedIn — it's just part of the toolset now, the same way a debugger or a good editor is. So I want to be specific about how I actually use it: where it earns its place, where it quietly lets me down, and the one mistake I keep watching companies make with it.

The short version: AI is a phenomenal force multiplier when there's a competent human in the loop, and a liability the moment you try to take that human out. Most of the value — and most of the failure — comes down to that single line.

## How I actually use it

<!-- TODO: ground this in your real daily workflow. Be concrete — tools, tasks, the unglamorous stuff. Candidate beats:
  - The first-draft engine: scaffolding, boilerplate, the tedious 80% of a function I'd write the same way every time.
  - Rubber-duck that talks back: explaining a thorny bug out loud and having it ask the right next question.
  - Translation layer: reading code in a language/framework I don't live in (the Rust/Go cross-pollination angle).
  - Test generation and edge-case enumeration — it's good at "what did you forget to handle."
  - Throwaway tooling: one-off scripts, migrations, the small apps I'd never bother to build by hand (tie to the OpenClaw post).
-->

The pattern across all of these: **I stay the editor, it stays the intern.** Fast, tireless, occasionally brilliant, and never trusted to ship unsupervised. <!-- TODO: a concrete example where you accepted ~70% of the output and the last 30% was the whole job. -->

## Where it's genuinely strong

These are the places I reach for it without hesitating:

- **The blank page.** Getting from nothing to a rough first draft of a function, a test file, a config. <!-- TODO: example. -->
- **Breadth I don't have.** Surface-level fluency in a stack I touch twice a year — enough to be dangerous in the good way, with me checking the details. <!-- TODO: example, e.g. a Rust pattern or an unfamiliar API. -->
- **Tedium with a clear spec.** Mechanical refactors, renames, boilerplate, "do this same transform 40 times." <!-- TODO: example. -->
- **Thinking out loud.** Naming things, weighing two approaches, finding the question I should've asked. <!-- TODO: example. -->

The common thread: these are tasks where I can **instantly recognize a correct answer**. That's the tell. AI is strong exactly where verification is cheap.

## Where it falls short

And it's weak exactly where verification is expensive. That's not a coincidence — it's the same line drawn from the other side.

- **Confident wrongness.** It will hand you a plausible, well-formatted, completely wrong answer with the same tone it uses for correct ones. <!-- TODO: a specific time this bit you — the bug that looked right and cost you an hour. -->
- **No real model of the system.** It doesn't know your codebase's actual constraints, the load-bearing weirdness, the reason that "obvious" refactor is a landmine. <!-- TODO: example of context it couldn't have had. -->
- **The long tail of judgment.** The 30% that's actually the job — the trade-offs, the "should we even build this," the taste. <!-- TODO: example. -->
- **It optimizes for plausible, not correct.** It's trained to produce the most likely-looking answer, which is a different target than the right one. Most of the time those overlap. The gap between them is where the expensive mistakes live.

None of this makes it useless. It makes it an intern, not a senior engineer. The failure mode isn't the tool — it's misjudging which one you're holding.

## The mistake companies are making

Here's the part I'm less neutral about, and where I'll admit my view comes from the outside looking in.

I don't sit in the rooms where companies decide their AI automation strategy. I don't have organizational input on fully automated pipelines — the "AI writes it, AI reviews it, AI merges it" dream. But I'm increasingly convinced that's exactly where the biggest pain points are, and that the rush to remove the human is the single most expensive mistake being made right now.

<!-- TODO: build the argument carefully — this is the spine of the post. Beats to develop:
  - The core error: treating AI as a replacement for the engineer rather than an amplifier of one.
  - Why full automation fails precisely where AI is weakest: verification is expensive at the system level,
    so you've automated the cheap part (generation) and removed the expensive part (judgment).
  - The seductive economics — it LOOKS like you can cut headcount; the bill arrives later as incidents,
    eroded codebases, and knowledge nobody on the team actually holds anymore.
  - The "nobody understands the code" problem: when AI writes it and AI reviews it, the org's understanding
    of its own system quietly goes to zero. That debt is invisible until something breaks at 2am.
  - The junior-pipeline problem: if AI does all the work juniors used to learn on, where do your seniors
    come from in five years? You're eating your own seed corn.
  - Be fair to the other side: some processes SHOULD be automated, and "human in the loop" can become an
    excuse for not adopting anything. Name where automation is genuinely fine (low-stakes, cheap-to-verify,
    reversible) vs. where removing the human is reckless.
-->

The companies getting real value aren't the ones racing to take humans out of the loop. They're the ones using AI to make their good engineers dramatically more productive — and keeping those engineers firmly in the loop, owning the result. The ones chasing full automation are optimizing the part that was never the bottleneck and removing the part that was load-bearing.

<!-- TODO: a sharper line to close the section — the thing you'd actually say to a VP of Eng who wants to automate the whole pipeline. -->

## The takeaway

<!-- TODO: 2-3 sentence close. Thesis to land: AI is the best junior engineer you've ever worked with and the
worst senior engineer — use it as the former, never mistake it for the latter. The companies that win keep a
human accountable for the output; the ones that lose are about to learn why, expensively. Tie back to the
opening "force multiplier vs. liability" line. -->
