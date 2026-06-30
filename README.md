# AI for Domain Experts

Make AI coding tools explain themselves in plain English.

These tools often talk like you are a developer. This repo helps you tell them: explain the plan, avoid jargon, and let me make the important decisions.

You do not need the terminal. You do not need to know code. Copy one file, paste it into your AI tool, and start working.

## Best Way To Start

1. Open [`about-me-for-ai.txt`](./about-me-for-ai.txt)
2. Replace the text in brackets with your field
3. Copy the whole file
4. Paste it into your tool's instructions

Setup guides:

- [Claude](./tools/claude.md)
- [Codex](./tools/codex.md)
- [Cursor](./tools/cursor-rules.md)

## Another Easy Option

Paste [`about-me-for-ai.txt`](./about-me-for-ai.txt) at the start of a new chat.

This is fastest, but you need to do it again in each new chat.

## Project Folder Option

For one specific project, add one of these files to the project folder:

- [`AGENTS.md`](./AGENTS.md) for Codex and Cursor
- [`CLAUDE.md`](./CLAUDE.md) for Claude Code

Then start a chat and say:

> Read the instruction file in this folder and follow it.

## Helpful Prompts

Use [`prompts.md`](./prompts.md) when the AI gets too technical or moves too fast.

## About

Built by [Yuvi Gerstein](https://www.linkedin.com/in/yuvigerstein), a musician and maker, music director at [Simply](https://www.hellosimply.com/), building with AI tools.

Contributions welcome. See [`CONTRIBUTING.md`](./CONTRIBUTING.md).
