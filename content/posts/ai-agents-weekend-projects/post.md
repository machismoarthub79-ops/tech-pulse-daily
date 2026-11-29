---
title: 4 AI Agents You Can Ship This Weekend for $0
date: 2026-11-29
series: skill-roadmap
tags: [ai-agents, github-actions, playwright, gemini, qa, free-tools]
summary: Four unusual agent projects, two for beginners and two for intermediate builders, each run end to end on free tiers with no server and no chatbot clone.
linkedin: https://lnkd.in/p/gEs-9mPx
---

Most "build an AI agent" tutorials end with a chatbot that answers questions about a PDF. That is a fine first step, but it does not teach you what makes an agent useful: a loop, a few tools, a trigger and a guardrail. This post gives you four small projects that do real work for a QA or engineering team, and every one of them runs on free tiers.

Pick one, build it over a weekend, and you will understand agents better than from ten demos.

Prefer to watch? The 50-second reel is on [Instagram](https://www.instagram.com/reel/DgVj7UnKVRr/). The original carousel is on [LinkedIn](https://lnkd.in/p/gEs-9mPx).

## What an agent actually is

An agent is a loop with four parts:

1. **Think**: the model reads the goal and the current state.
2. **Pick a tool**: it chooses one function from a short list you gave it.
3. **Act**: your code runs that function.
4. **Observe**: the result goes back to the model, and the loop repeats until the goal is met or a step cap stops it.

Everything else is plumbing. The projects below differ only in the trigger, the tools and the guardrail.

## The $0 agent stack

- **Brain: Gemini or Groq free tier.** When you hit the limit you get an HTTP 429 error, not a bill.
- **Runtime: GitHub Actions.** Free for public repos on standard runners, and it gives you cron and event triggers.
- **Memory: a JSON or SQLite file committed to the repo.** Git is the database. No server to run.
- **Face: a Telegram bot, PR comments or a GitHub Pages page.** No frontend to build.

Three rules keep this stack free and safe:

- Keep the repo public and store every key in **Actions Secrets**, never in code.
- Give every agent a **step cap**, so a confused loop cannot run all night.
- Add a **human gate**, such as a pull request someone has to merge.

Free tiers change, so check the current limits before you rely on them. One trap to avoid: some hosting that looks free, such as compute Spaces on Hugging Face, now needs a paid plan. Static pages on GitHub Pages stay free.


## Project 1 (beginner): Release Note Radar

**The problem.** A Salesforce or SaaS release ships, and nobody knows which of your regression tests it might break. People skim release notes, miss the one line that matters and find out in production.

**The agent.** Once a week it reads the release notes, compares them against your list of tests and messages you only if something needs a re-run.

**How to build it**

1. **Trigger.** A weekly cron in GitHub Actions.

```yaml
on:
  schedule:
    - cron: "0 13 * * 1"   # every Monday
  workflow_dispatch:        # lets you run it by hand while testing
```

2. **Fetch.** A short Python script pulls the release notes page as plain text with `requests` and strips the HTML.
3. **Think.** Keep a `tests.md` file with one line per test: its name, the feature it covers and the page or object it touches. Send the model the release notes and `tests.md`, and ask for a JSON list of tests that the changes could affect, each with a one-sentence reason.
4. **Alert.** If the list is empty, do nothing. If it is not, post it to a Telegram bot.

```python
import os, requests

def notify(text: str) -> None:
    token, chat = os.environ["TG_TOKEN"], os.environ["TG_CHAT"]
    requests.post(
        f"https://api.telegram.org/bot{token}/sendMessage",
        json={"chat_id": chat, "text": text},
        timeout=30,
    )
```

**Why it is a good first agent.** It has one tool (send a message), one clear trigger and a built-in quality check: you can read the release notes yourself and see whether it was right. It is also about 60 lines of code and costs nothing per month.

**Make it better.** Store the last release you processed in a small JSON file and commit it, so the agent never alerts on the same notes twice.


## Project 2 (beginner): Bug Bouncer

**The problem.** A new issue says "login broken". The engineer who picks it up spends twenty minutes asking which browser, which account and what the error was.

**The agent.** It reads every new issue the moment it is opened and decides one thing: is this report complete?

- **Vague report:** it asks specific questions in a comment and stops. It does not guess.
- **Complete report:** it adds a label and writes clean reproduction steps.

**How to build it**

1. **Trigger.** An issue event.

```yaml
on:
  issues:
    types: [opened]
permissions:
  issues: write
```

2. **Prompt.** Tell the model what a complete bug report contains: steps to reproduce, expected result, actual result and environment. Ask it to return JSON with a `complete` flag, a list of `missing` fields and, if complete, the `repro_steps`.
3. **Two tools only.** `add_comment` and `add_label`, both thin wrappers around the GitHub REST API using the built-in `GITHUB_TOKEN`.
4. **Test it.** Open ten issues yourself: five vague, five complete. Fix the prompt until it gets all ten right.

**The twist that makes it good.** Most triage bots label everything with confidence. This one is built to say "I do not know yet" and ask. That single decision, asking instead of guessing, is what makes people trust an agent.

**Make it better.** Add a third tool that searches existing issues and links likely duplicates.


## Project 3 (intermediate): Self-Healing Locators

**The problem.** A developer renames a button, a Playwright test fails on a locator timeout, and someone loses an hour fixing a selector.

**The agent.** When CI fails on a locator, the agent finds a working replacement, proves it works and opens a pull request. A human merges it.

**How to build it**

1. **Catch.** Add a step that runs only on failure. It saves the error message, the failing test name and a snapshot of the page DOM at the point of failure.
2. **Heal loop.** Give the agent two tools. `get_dom` returns the saved DOM, or a section of it. `try_selector(selector)` runs `page.locator(selector).count()` against the page and returns the number of matches. The rule that matters: **a selector is only accepted if it matches exactly one element.** Zero means wrong, and two or more means ambiguous. The agent keeps trying until it finds one, or it hits the cap of five attempts and gives up.
3. **Ship the fix.** Use a pull request action to open a PR that changes the locator in the test file. The agent never pushes to `main`.

```yaml
permissions:
  contents: write
  pull-requests: write
```

You also need to enable "Allow GitHub Actions to create and approve pull requests" in the repository settings.

**Why the proof step matters.** Without `try_selector`, the model will confidently invent a selector that looks right and matches nothing. With it, every claim is checked against the real page. This is the most important pattern in agent design: let the model propose, and let a tool verify.

**Guardrails.** Max five tries, pull request only, a human reviews every change, and the PR description includes the old locator, the new one and the match count.


## Project 4 (intermediate): The Story Council

**The problem.** User stories reach QA with vague acceptance criteria, and the missing cases are found during testing instead of before it.

**The agent.** Three roles review each story before work starts:

- **PM** writes the acceptance criteria.
- **Dev** flags the technically hard parts and risky edge cases.
- **QA** turns the criteria into test cases and holds the **veto**. If the story is not testable, QA sends it back.

**How to build it**

1. **Trigger.** A push to a `/stories` folder.

```yaml
on:
  push:
    paths:
      - "stories/**"
```

2. **Three prompts, one loop.** Run PM, then Dev, then QA. Each role sees the story and the discussion so far. If QA vetoes, the PM revises and the loop repeats, with a hard cap of **three rounds**.
3. **Memory.** Each round is appended to a JSON file, so every role can see what was already argued. Committed to the repo, it doubles as an audit trail.
4. **Output.** A markdown file with the final acceptance criteria and test cases, committed back or posted as a comment.

**Why it is the hardest one.** Three agents that talk to each other can agree too easily or argue forever. The veto gives the loop a real stopping rule, and the round cap gives it a safety net. Learning to design those two things is worth the whole weekend.


## Which one should you build first

- **The quickest win, under two hours:** Release Note Radar.
- **Tool calling with real side effects:** Bug Bouncer.
- **Verify-before-act design:** Self-Healing Locators.
- **Multi-agent loops:** The Story Council.

My advice is to build the Radar or the Bouncer first. Move to the Council once the loop clicks.

## Checklist before you ship

- Repo is public and every key is in Actions Secrets.
- Every agent has a step cap.
- Every action that changes something goes through a pull request or a human.
- You have tested with at least ten real inputs, including bad ones.
- You know the free-tier limits and what happens when you hit them.

## Over to you

Pick one of the four, ship it by Sunday and tell me which you chose. If you build one, post it and tag me. I reshare the best ones.
