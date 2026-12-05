---
title: Fewer Custom Agents, More Skills
date: 2026-12-05
series: tech-news
tags: [ai-agents, agent-skills, anthropic, claude, ai-engineering, news]
summary: Anthropic engineers say the industry should stop building a new agent for every job and package expertise as skills instead. Here is what a skill is, how it loads, why agents are not dead, and four rules for structuring your own.
linkedin: https://lnkd.in/p/gP6D2Bdm
instagram: https://www.instagram.com/reel/DglIVz7K6OG/
youtube: https://youtube.com/shorts/BnvMyo6r2Dw
---

Everyone is racing to build more agents. Two Anthropic engineers say that is the wrong move. Barry Zhang and Mahesh Murag argued at the AI Engineer Code Summit that you need one general agent and a library of skills, not a new custom agent for every job. This post covers what a skill is, how it loads, why agents are not dead, and four rules for structuring your own.

## One agent, many skills

In the talk, Zhang said agents across different domains are more alike than people expected. The agent underneath is more universal than we thought, so the difference between a finance agent and a legal agent is the expertise you give it, not a different agent.

- **1 general agent:** the same agent loop works across domains.
- **N skills on top:** domain know-how and reusable workflows, loaded when a task needs them.
- **Thousands of skills in five weeks:** Business Insider reported in December 2025 that users had built thousands of skills in the first five weeks after launch.
- **Fortune 100 playbooks:** Murag said Fortune 100 companies use skills to teach agents their organizational best practices.

## A skill is just a folder

A skill is a directory with one required file, `SKILL.md`. Anthropic's talk also describes it as an organized folder of procedural knowledge that can hold instructions, scripts and supporting files.

```
pdf-processing/
  SKILL.md       required
  scripts/       code to run
  references/    docs on need
  assets/        templates
```

Two fields are required in the `SKILL.md` front matter. The `name` can be up to 64 characters. The `description` can be up to 1,024 characters and should say what the skill does and when to use it. Because skills are plain files, you can keep them in Git or share them through Drive. The simplest skill is a single Markdown file.

## Load only what you need

Skills use progressive disclosure, so installing many of them does not fill the context window.

1. **Level 1, metadata:** the name and description load at startup, about 100 tokens per skill.
2. **Level 2, the body:** the `SKILL.md` steps load when the task matches, under 5,000 tokens.
3. **Level 3, bundled files:** scripts, references and assets cost nothing until the agent reads them.

## Agents are not dead

The headline version of this story says Anthropic called agents a waste of time. That is not what the talk argues. Skills run inside a general agent. Zhang and Murag use a computing analogy:

- **The model is the processor.**
- **The agent runtime is the operating system.**
- **Skills are the applications.**

They also separate two jobs. MCP provides connectivity, meaning what the agent can reach. Skills provide expertise, meaning what the agent knows how to do with those connections. You still need the agent. You just stop rebuilding it for every use case.

## Structure it properly

This checklist is my own, built on Anthropic's skill authoring guidance. It is not an official standard.

1. **One skill, one job.** Split big workflows and name each skill in lowercase with hyphens.
2. **Write a sharp description.** Say what the skill does and when to use it. The agent picks skills by this line, and it has a 1,024 character limit.
3. **Keep `SKILL.md` lean.** Anthropic's guidance is to keep the body under 500 lines and push detail into `references/` so it loads only when needed.
4. **Script the repeat work.** In the talk, Zhang described watching Claude rewrite the same Python script over and over. If your agent does that, ask it to save the script inside the skill.

## Takeaway

Stop rebuilding. Start packaging. Build one general agent, package each repeat job as a folder with a `SKILL.md`, and keep the descriptions sharp and the files lean. Agents still do the work. Skills give them the expertise, one folder at a time.

## Sources

- [Business Insider via AOL: Anthropic researchers say the industry should stop building tons of AI agents](https://www.aol.com/articles/anthropic-researchers-industry-stop-building-072858045.html)
- [AI Engineer: Don't Build Agents, Build Skills Instead, Barry Zhang and Mahesh Murag](https://www.ai.engineer/talks/CEvIs9y1uog-agent-skills)
- [Anthropic Engineering: Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [Claude Docs: Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Claude Docs: Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Agent Skills specification](https://agentskills.io/specification)
