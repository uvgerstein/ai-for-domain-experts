# AI for Non-Developer Builders

You're not the problem.
The AI just keeps talking to you like you're a developer. Yuck!

This repository gives the AI better instructions.
Paste them once and it will explain the plan, avoid scary jargon, and ask before important decisions.

For creators, product people, designers, marketers, musicians, founders, operators, content leads, and anyone building with AI.

If you are a founder, product person, designer, marketer, musician, operator, content lead, or creative builder, this helps the AI stop talking to you like a developer.

## Start Here

1. Open [`about-me-for-ai.txt`](./about-me-for-ai.txt)
2. Copy everything inside
3. Paste it into your AI tool's custom instructions
4. Start a new chat

That is it.

## Do I Need To Know Code?

No.

You only need to copy one file and paste it into your AI tool's instructions. The goal is to make the AI explain its work in language you can actually use.

## Which File Do I Need?

| If you want... | Use this |
| --- | --- |
| The easiest setup | [`about-me-for-ai.txt`](./about-me-for-ai.txt) |
| A longer version | [`universal.md`](./universal.md) |
| Codex or Cursor to follow project rules | [`AGENTS.md`](./AGENTS.md) |
| Claude Code to follow project rules | [`CLAUDE.md`](./CLAUDE.md) |
| Quick rescue prompts | [`prompts.md`](./prompts.md) |

These files are just instruction files. They tell the AI how to talk to you and how to slow down before making changes.

## Where To Paste It

- [Claude](./tools/claude.md)
- [Codex](./tools/codex.md)
- [Cursor](./tools/cursor-rules.md)

## Optional: Tell It What You Do

You can add one sentence about your work before you paste.

Examples:

- I am a product manager.
- I am a brand designer.
- I run marketing at a startup.
- I am a musician building creative tools.
- I am a founder building internal workflows.

This helps the AI choose better examples, but the instructions still work without it.

## When The AI Gets Too Technical

Use [`prompts.md`](./prompts.md) to slow it down or take back control.

## If You Use The Same Project Often

If you are working inside one project folder, you can also use:

- [`AGENTS.md`](./AGENTS.md) for Codex and Cursor
- [`CLAUDE.md`](./CLAUDE.md) for Claude Code

If you do not know what a project folder is, skip this.

## Before and After

This changes how the AI talks back to you.

Without these instructions, the AI might say:

> "Add the package, update the env vars, patch the config, and rerun the build."

With these instructions, the AI should say:

> "No worries. I need to do three small setup steps: add one extra tool, write down the app's settings, and check that everything still runs. Think of it like adding a new pedal to a guitar setup: first we plug it in, then we set the knobs, then we play a chord to make sure it sounds right."

Same work. Much easier to understand.

## What People Say

"I thought I was the problem. This made me realize it's not me, it's how I prepare the AI to talk to me." Alon G.

"I was intimidated using the Codex app. Pasting this into the instructions helps me talk to my AI as a colleague, not a scary dev person." Julia H.

"It sounds so simple, but it actually changes the way it feels to build something." David R.

## About

Built by [Yuvi Gerstein](https://www.linkedin.com/in/yuvigerstein), a musician and maker, music director at [Simply](https://www.hellosimply.com/), building with AI tools.

Contributions welcome. See [`CONTRIBUTING.md`](./CONTRIBUTING.md).
