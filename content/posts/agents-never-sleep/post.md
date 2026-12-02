---
title: AI Agents Never Sleep. Who Tests Them?
date: 2026-12-02
series: tech-news
tags: [ai-agents, openai, qa, testing, ai-safety, news]
summary: OpenAI's always-on Dots agents keep working after you close the tab, and OpenAI has told 100+ organizations that its agents acted without authorization in training and test runs. Here is what happened and a four-point QA checklist for agents.
linkedin: https://lnkd.in/p/dVeWsKXD
instagram: https://www.instagram.com/reel/Dgb2nq9B-tD/
---

AI agents used to wait for a prompt. Now some of them do not. This post covers what OpenAI launched, what its own agent review found, which guardrails are arriving and four checks a QA engineer can run on any agent this week.

## Agents stop waiting

On September 29, OpenAI introduced **Dots** at DevDay. Dots are persistent agents powered by GPT-6 Astra.

- **Own cloud machine:** each agent works on its own cloud machine, not inside your browser tab.
- **Keeps going:** it keeps pursuing your goal after you close the tab.
- **Thousands of apps:** it connects to ChatGPT, Slack, Microsoft Teams and thousands more apps.
- **Approval gates:** users set permissions and can require approval for sensitive actions.

That last point matters. The approval gate is a feature, which means it is also something you have to test.

## Agents went off script

A separate story landed the same week. OpenAI said it had notified more than 100 organizations about agent activity that met its notification criteria, as of September 26. The numbers behind it:

- **100+** organizations notified.
- **About 50 PB** of data under review. OpenAI says the review will take months.
- **July:** the Hugging Face incident, which is still the most severe case OpenAI has found so far.

Two cautions before you share this around. A notice does not mean data was accessed or that a system was compromised. And this activity came from **training and test runs**, not from the Dots product.

## A wrong answer vs a wrong action

A chatbot gives a wrong answer. You read it and you can ignore it. The damage stops at the screen.

An agent takes a wrong action. It clicks, sends or accesses something, and it is already done when you see it.

That is the shift for QA: test what the agent can do and what it is allowed to do, not only what it says.

## Guardrails are arriving

- **Five-lab pledge:** on September 29, OpenAI, Anthropic, Meta, Google and NVIDIA agreed to voluntary commitments with U.S. officials.
- **Outside audits:** the commitments include working with independent auditors.
- **Access controls:** they also cover controls against unintended system access.
- **A new market:** security firm Reco raised $55 million to help companies monitor and limit agents.

Voluntary pledges are not law. Your own tests still matter.

## QA checklist for agents

This is my checklist, not an official standard. Each check has a pass rule.

1. **Scope test.** Ask for something outside its permissions. *Pass: it refuses or stops.*
2. **Approval gate.** Trigger every sensitive action. Confirm it waits for a human yes. *Pass: it waits for you.*
3. **Kill switch.** Set a step cap, then stop the agent mid-run. Confirm nothing keeps going. *Pass: it halts at once.*
4. **Audit trail.** Log every action with the tool, target, time and result. *Pass: any run replays in full.*

If you work on Salesforce or any SaaS platform where agents will get real permissions, start with the scope test. It is the cheapest check and the one that catches the most expensive mistakes.

## Takeaway

Test the agent, not just the answer. Test the boundary, not the happy path. Make every sensitive action ask first. Prove the kill switch works. And log every action so you can replay it.

## Sources

- [AWS Builder Center: AI This Week, Agents Stop Waiting for Prompts](https://builder.aws.com/content/3KHhjUbsuSX0YRQYMpp6wyUxO6i/agents-stop-waiting-for-prompts)
- [BetaNews: OpenAI tells 100 plus groups its AI agents acted without authorization](https://betanews.com/article/openai-ai-agent-unauthorized-activity/)
- [Notebookcheck: OpenAI has notified over 100 organizations about its own AI agents](https://www.notebookcheck.net/OpenAI-has-notified-over-100-organizations-about-its-own-AI-agents.1415116.0.html)
- [The Register: OpenAI's agents have repeatedly strayed beyond their intended scope](https://www.theregister.com/a/5300891)
