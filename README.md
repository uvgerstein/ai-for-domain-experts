# AI for Domain Experts

Make AI coding assistants communicate like you're not a developer, because you're not, but you're an expert in your own field.

---

AI coding tools were designed by developers, for developers. If you're not one, they still talk to you like you are. They assume you know what a "dependency" is, why a "hook" matters, what "async" means. They jump into code before explaining what they're doing. They make decisions without telling you there were options.

This repository gives you a ready-to-paste instruction block that fixes that. Paste it once into your AI tool, and it will default to your language — plain English, visual plans, real-world analogies, no jargon — for every session after that.

**No commands to remember. No skill to invoke. Just paste it once.**

---

## Who this is for

You understand the problem better than most developers. You have taste, domain knowledge, and a clear vision of what you're trying to build. But the moment the AI starts talking technical, you're lost. I know this because It happened to me too many times.

This is for:
- Designers who want to build, not just design
- Product managers turning ideas into prototypes
- Marketers automating their own workflows
- Musicians, artists, educators, founders
- Anyone who brings expertise that isn't software development

---

## Three ways to use this

---

### 1. Paste in the chat
The quickest way to get started. Copy `about-me-for-ai.txt` and paste it at the start of any new chat before describing your task.

⚠️ **Note:** AI tools don't carry memory between chats. Once you close the chat, the instructions are gone and you'll need to paste them again next time.

→ [Copy about-me-for-ai.txt](./about-me-for-ai.txt)

---

### 2. Paste in your tool's settings
A one-time setup that applies automatically to every session — no need to paste anything each time.

⚠️ **Caveat:** This is a global setting, meaning it applies to everything you do in that tool, not just coding projects. If you also use the same AI tool for writing emails, brainstorming, or other tasks, it will always respond in non-dev mode. That may or may not be what you want.

→ [Cursor](./tools/cursor-rules.md) · [Claude](./tools/claude.md) · [Codex](./tools/codex.md)

---

### 3. Save as a file in your project folder *(most powerful)*
Download `about-me-for-ai.txt` and drop it into your project folder. At the start of each session, paste this single line into the chat:

> *"Read about-me-for-ai.txt in this folder and use it as your guide for how to communicate with me on this project."*

The AI reads the file and applies it for the whole session. The instructions live with the project — specific, portable, and reusable across sessions without touching your global settings.

→ [Download about-me-for-ai.txt](./about-me-for-ai.txt)

---

## What's in this repo

- **[`about-me-for-ai.txt`](./about-me-for-ai.txt)** — the instruction block, plain text, ready to paste or download
- **[`tools/`](./tools/)** — step-by-step setup for Cursor, Claude, and Codex (for option 2)
- **[`prompts.md`](./prompts.md)** — go-to prompts for when you need the AI to slow down or explain itself mid-session

---

## The Big Idea

This resource makes you and the AI develop a shared language which you both understand and agree upon, so your expertise can do the work it's supposed to do.

Domain experts are adopting AI tools to do their work. These tools were built mainly to solve coding problems. But you're not a developer, you can't write Swift or Python code to save your life. 
However, You do know what good looks like in your field and what excellent looks like, and that's where you want to get. You know what the user actually needs. You know when something is wrong even if you can't say why in code terms.


---

## About

Built by [Yuvi Gerstein](https://www.linkedin.com/in/yuvigerstein) — Musician, maker and builder with AI tools, Music Director at Simply Guitar. This new world of AI building excites me just as playing the guitar used to when I was a kid. It's the ultimate toy, but with infinite possibilities. 

My one goal is to help people embrace this new future we're living in with a little less fear and more joy.

Contributions welcome — see [`CONTRIBUTING.md`](./CONTRIBUTING.md).
