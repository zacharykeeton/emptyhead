---
title: Buy the repo, not the app
date: 2026-11-29
tags: [software, ai, business]
---

The fitness app I built works perfectly for one user: me. That's probably why I keep using it. It makes me wonder whether software is heading toward **hyper-personalization**: why make something general when everyone can have exactly what they want?

So how do you share or sell software in that world? Some guesses:

**Sell the repo, once.** Like the old model of buying software outright: "You like my app? Pay me once, clone the repo, and have your own LLM adapt it."

**Price it against the cost of rebuilding it.** The buyer's real question is build versus buy. Show them: this took X hours and Y dollars in tokens, and you can have it for less. What I'd pay for is proof of quality: good architecture, tests, hardening. That's the part my own LLM can't easily vouch for.

**Sell features, maybe as prompts.** After you clone, your copy drifts. Upstream code may stop merging cleanly, so maybe what gets sold is a **feature spec or a prompt** for about 99 cents, and your own LLM builds it into your version.

**Let forks contribute back.** People who clone and add their own features could offer them to everyone else using the original, and earn a commission. The creator and the community both become sources of new features.

Hosting and other conveniences are probably where the ongoing revenue lies. I haven't worked out the logistics, but the shape seems right: **a shared core, with a personal version for everyone.**
