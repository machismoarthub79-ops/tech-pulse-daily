---
title: AI Writes Code Fast. Who Checks It?
date: 2026-12-04
series: tech-news
tags: [ai-coding, qa, testing, gartner, mabl, datadog, news]
summary: AI coding agents make code cheap to write, but verification is not keeping pace. Gartner, mabl and Tricentis data show the gap, Datadog is betting on agents that test, and here are four checks to run before you merge AI code.
linkedin: https://lnkd.in/p/gtQmuwzj
instagram: https://www.instagram.com/reel/DgiZ9y7qoyc/
---

AI can now write code in seconds. Checking that code is still slow, manual and uneven. This post pulls together fresh data from Gartner, mabl, Tricentis and Datadog, then ends with four checks you can run before you merge AI-written code.

## Speed is up. Trust is split.

mabl surveyed nearly 1,000 software professionals for its 2026 State of Quality Engineering Report. Among teams using AI coding agents, opinion is nearly even.

- **41%** say AI improved code quality.
- **37%** say code ships faster but at lower quality.
- **35%** say customers, not internal testing, find most production bugs. That is the same share as the year before.
- **20%** of the work week goes to manually verifying AI-generated tests.

The report's own conclusion is that the difference comes down to the quality foundation a team already has.

## Faster tests are not better tests

On 27 August 2026, Gartner published guidance on using AI coding agents for software testing. The summary is short: agents help teams write tests faster, but without governance they produce inconsistent results and shallow coverage. Gartner warns of a growing gap between test volume and test effectiveness.

In other words, a bigger test suite is not the same as a safer product.

## Untested code still ships

The Tricentis 2026 Quality Transformation Report found that 60% of businesses still regularly ship untested code into production. The year before it was 63%, so the number barely moved.

Early AI adopters in the same report named where AI helped most:

- **37%** enhanced quality and risk detection.
- **36%** enhanced accuracy and consistency.
- **32%** improved test automation coverage.

## Datadog bets on agents that test

On 28 January 2026, Datadog announced it had acquired Propolis, an autonomous QA testing platform built around goal-based testing. Per Datadog's announcement:

- **Goal-based tests:** check whether users reach their outcome, not just whether a click works.
- **Synthetic users:** swarms of agents explore the app and find real user journeys.
- **Self-healing:** tests update themselves to keep coverage current.
- **Production context:** the plan is to combine it with Datadog traces, logs and real user monitoring data.

The sources do not disclose deal terms or a product timeline, so treat this as a direction, not a finished product.

## Four checks before you merge AI code

This is my checklist, not an industry standard.

1. **Read the diff.** A human reviews every AI change.
2. **Test the goal.** Cover user outcomes, not just lines of code.
3. **Track escapes.** Count the bugs customers find before you do.
4. **Set governance.** Agree rules for prompts, tests and sign-off.

The short version: AI drafts, humans approve.

## Takeaway

AI will keep writing more code. The teams that win will verify it just as fast. Own the AI code, test user goals and measure what customers find before you do.

## Sources

- [mabl: The 2026 State of Quality Engineering Report](https://www.mabl.com/reports/2026-state-of-quality-engineering-report)
- [Gartner: Best Practices for Using AI Coding Agents for Software Testing, 27 Aug 2026](https://www.gartner.com/en/documents/8316453)
- [Tricentis: 2026 Quality Transformation Report](https://sapinsider.org/wp-content/uploads/2026/06/2026-Tricentis-Quality-Transformation-Report.pdf)
- [Datadog: Datadog acquires Propolis](https://www.datadoghq.com/blog/datadog-acquires-propolis/)
