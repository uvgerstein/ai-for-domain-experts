# AI for Domain Experts

Make AI coding assistants communicate like you're not a developer — because you're not. You're an expert in another field.

---

AI coding tools were designed by developers, for developers. If you're not one, they still talk to you like you are. They assume you know what a "dependency" is, why a "hook" matters, what "async" means. They jump into code before explaining what they're doing. They make decisions without telling you there were options.

This repository gives you a ready-to-paste instruction block that fixes that. Paste it once into your AI tool, and it will default to your language — plain English, visual plans, real-world analogies, no jargon — for every session after that.

**No commands to remember. No skill to invoke. Just paste it once.**

---

## Who this is for

You understand the problem better than most developers. You have taste, domain knowledge, and a clear vision of what you're trying to build. But the moment the AI starts talking technical, you're lost.

This is for:
- Designers who want to build, not just design
- Product managers turning ideas into prototypes
- Marketers automating their own workflows
- Musicians, artists, educators, founders
- Anyone who brings expertise that isn't software development

---

## Quick start

**1. Pick your tool**

| Tool | Instructions |
|---|---|
| Cursor | [`tools/cursor-rules.md`](./tools/cursor-rules.md) |
| Claude (claude.ai or Claude Code) | [`tools/claude.md`](./tools/claude.md) |
| Codex CLI | [`tools/codex.md`](./tools/codex.md) |
| Other / universal | [`universal.md`](./universal.md) |

**2. Copy the instruction block** from the file for your tool

**3. Paste it** into your tool's system prompt, custom instructions, or project context (each file explains exactly where)

That's it. The AI will apply these rules to every conversation automatically.

---

## What's in this repo

- **[`universal.md`](./universal.md)** — the core instruction block, tool-agnostic. Start here if your tool isn't listed above.
- **[`tools/`](./tools/)** — tool-specific setup guides for Cursor, Claude, and Codex CLI
- **[`prompts.md`](./prompts.md)** — a cheat sheet of go-to prompts for when you need the AI to slow down, explain itself, or change approach mid-session

---

## The philosophy

Domain experts bring something developers often can't — the ability to see the real problem before the technical one. You know what good looks like in your field. You know what the user actually needs. You know when something is wrong even if you can't say why in code terms.

This resource doesn't make you a developer. It makes the AI meet you where you are, so your expertise can do the work it's supposed to do.

---

## About

Built by [Yuvi Gerstein](https://www.linkedin.com/in/yuvigerstein) — musician, product thinker, and someone who has built Telegram bots, AI workshops, invoicing automation, and more, without a developer background. The tools changed; the expertise was always there.

Contributions welcome — see [`CONTRIBUTING.md`](./CONTRIBUTING.md).
