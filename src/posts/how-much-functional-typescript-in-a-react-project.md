---
title: "How Much Functional TypeScript Belongs in a React Project?"
description: "I went all-in on fp-ts, then pivoted away. Here's where functional patterns earn their keep in a React codebase — and where they cost more than they pay."
date_posted: "2026-06-23"
published: false
slug: "how-much-functional-typescript-in-a-react-project"
cover_photo: "/posts/absolutvision-82TpEld0_e4-unsplash.jpg"
---

<!--
DRAFT SCAFFOLD. Flip `published: true` and swap `cover_photo` for dedicated art before shipping.
Angle: not a recantation — a dosage essay. You were the fp-ts evangelist; now you use less, on purpose.
This pairs with and links back to the earlier fp-ts post.
-->

A few years ago I was the person on the team pushing functional programming in TypeScript. I wrote a whole post about [a footgun I kept hitting with fp-ts `Task`s](/blog/remembering-your-fp-ts-task-with-async-await/) — which, in hindsight, was an early sign. When a library makes it _that_ easy to silently forget to run your own code, that's data.

These days I reach for heavy FP machinery far less. This isn't a recantation. Functional patterns made my code better, and I still use them every day. It's a post about **dosage** — where functional TypeScript clearly earns its keep in a React project, and where it quietly costs more than it pays.

## What pulled me in (and still does)

<!-- TODO: be fair to FP first; the post is more credible if you steelman it. Points:
  - Purity and immutability genuinely reduce bugs.
  - `Option`/`Either` over `null` and thrown exceptions — errors as values you can't ignore.
  - Composition: small functions that snap together.
-->

## Where it earned its keep

These are the patterns I kept:

- **Errors as values at the boundaries.** `Either`/`Result` where things actually fail — API calls, parsing, validation — instead of exceptions thrown three layers down. <!-- TODO: tiny before/after. -->
- **Parsing, not validating.** Narrowing untrusted input into trustworthy types at the edge of the system. <!-- TODO: example, e.g. an API response → domain type. -->
- **Plain immutable data transformation.** `map`/`filter`/`reduce` and pure helpers — the parts of FP that are just _good code_. <!-- TODO: example. -->

## Where it cost more than it paid

This is the part I'd have argued with my past self about:

- **The onboarding tax.** <!-- TODO: a teammate (or future-you) staring at a `ReaderTaskEither` stack. The codebase became a dialect only a few people spoke. -->
- **`pipe()` soup.** <!-- TODO: the point where a pipeline got harder to read than the imperative version it replaced. -->
- **Fighting React's grain.** React's model is effects, hooks, and mutation-at-the-edges. <!-- TODO: where the functional core met `useEffect`/`useState` and the seams got ugly. -->
- **The Task footgun.** The very [bug I wrote about earlier](/blog/remembering-your-fp-ts-task-with-async-await/) — a whole class of "I built the computation but never ran it" mistakes that a more direct style just doesn't have.
- **Debuggability.** <!-- TODO: stack traces through combinators vs. a plain async function you can step through. -->

## The dosage I landed on

<!-- TODO: the prescription. Rough cut: -->

- **Keep:** immutability, pure functions, `Option`/`Either` (or a small `Result`) at system boundaries.
- **Drop:** the heavy machinery — do-notation, deep `ReaderTaskEither` stacks, point-free everything.
- **Default:** plain `async/await` and ordinary functions in the React layer; save the functional core for the data and the edges.

The rule of thumb: **use FP where it removes a category of bug, not where it signals sophistication.**

## A before / after

<!-- TODO: one concrete refactor. Show a moderately heavy fp-ts pipeline, then the leaner version you'd write now, and name exactly what got better (and what you gave up). -->

```typescript
// Before: the fp-ts version
// TODO: paste a representative pipe(...) chain

// After: the version I'd write today
// TODO: the leaner equivalent — note what's clearer and what's lost
```

## Heuristics for your team

<!-- TODO: make it portable so it's useful to readers, not just a memoir. Candidate rules:
  - If a junior can't read it in 30 seconds, the abstraction is for you, not the code.
  - Errors-as-values at boundaries: yes. Monad transformers in component code: probably no.
  - Match the host language's grain — React is not Haskell, and that's fine.
-->

## The takeaway

Functional programming is seasoning, not the meal. <!-- TODO: close by tying back to the opening — the evangelist who learned that the goal was never "more FP," it was "fewer bugs," and those aren't the same line past a certain point. -->
