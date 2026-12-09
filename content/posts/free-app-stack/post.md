---
title: Your Whole App Stack Costs $0
date: 2026-12-09
series: skill-roadmap
tags: [free-tools, ai-coding, vercel, supabase, playwright, sentry]
summary: You can build, host, store data for, test and monitor an app without paying for any of it. Here is the free stack step by step, the limits to read before you rely on it, and the one upgrade worth paying for.
linkedin: https://lnkd.in/p/gN2Tgz_U
instagram: https://www.instagram.com/reel/Dgvf3OwB2A6/
youtube: https://youtube.com/shorts/aJW8tetDBTg
---

A lot of people have an app idea and never start because they think it needs money. It mostly needs time. In December 2026, free tiers cover every stage of a small app: building, hosting, data, testing and monitoring. This post walks through one free stack, the limits worth knowing before you depend on it, and the single thing I think is worth paying for.

## Step 1: Build with AI, save to GitHub

Three free tools get you from idea to working code.

- **An AI assistant.** Describe the feature in plain words and ask for a first draft. The free tiers of Claude, ChatGPT and Gemini are enough to start.
- **VS Code.** A free editor with extensions, a built-in terminal and Git support.
- **GitHub.** The free plan gives you unlimited public and private repositories, so every change is saved and can be undone.

As a tester, I add one rule here: read every AI-written change the way you would review a junior's pull request before you commit it. A first draft is not a finished feature.

## Step 2: Host it free on Vercel

Vercel's Hobby plan is free. Connect your GitHub repo once and every push to the main branch goes live. Each pull request also gets its own preview link, which is a gift for testing before you merge, and HTTPS is set up for you.

There is one rule to read before you build on it: Vercel's fair use guidelines restrict Hobby to non-commercial, personal use. If you plan to sell, take payments or build for a client, you need the Pro plan. GitHub Pages (for public repos) and Cloudflare Pages are other free options for static sites.

## Step 3: Store data free on Supabase

Supabase gives you a real Postgres database plus auth and file storage. The free plan includes:

- **500 MB** of database size per project
- **50,000** monthly active users
- **2** active free projects at a time

The catch: free projects pause after **one week of inactivity**. That is fine for a side project you are actively building, but plan for it if people rely on the app.

## Step 4: Test it like a tester

This is the step most tutorials skip, and the one where testers have an edge.

- **Playwright** is free and open source. It runs end-to-end tests in Chromium, Firefox and WebKit.
- **GitHub Actions** runs those tests on every push. Standard runners are free and unlimited on public repositories, and the free plan includes 2,000 minutes a month for private ones.
- **Sentry** catches errors in the live app. Its free Developer plan covers 5,000 errors a month for one user.

Start small. Write one test for login and one for the main flow. Every time a bug reaches users, add a test that would have caught it.

## The one upgrade: Pro AI

Everything above is free. The one thing I would pay for is a Pro plan for your AI assistant.

Free AI is good to start with and fine for small fixes, but the limits arrive fast once you build whole features. Claude Pro costs $20 a month, or $17 a month billed yearly, and gives at least five times the usage per session of the free plan, along with Claude Code, a coding agent. ChatGPT Plus is also $20 a month.

Why it pays off for a tester: cleaner code from the start means fewer bugs to find, file and fix later.

## Takeaway

Your idea does not need a budget. It needs a weekend and a free stack:

1. **Build** with AI, VS Code and GitHub.
2. **Host** on Vercel and **store data** on Supabase.
3. **Test** with Playwright on GitHub Actions and **watch errors** with Sentry.

Read the free-tier rules before you depend on them, and pay for Pro AI when the free limits slow you down.

Stuck at any step? Comment HELP on the LinkedIn post or the reel and I will send you the full guide.

## Sources

- [GitHub Docs: GitHub's plans (unlimited public and private repositories on GitHub Free)](https://docs.github.com/en/enterprise-server@3.20/get-started/learning-about-github/githubs-plans)
- [GitHub Docs: About billing for GitHub Actions (free on public repos, 2,000 minutes on GitHub Free)](https://docs.github.com/en/billing/managing-billing-for-github-actions/about-billing-for-github-actions)
- [Vercel Docs: Hobby plan](https://vercel.com/docs/plans/hobby)
- [Vercel Docs: Fair use guidelines (Hobby is non-commercial, personal use only)](https://vercel.com/docs/limits/fair-use-guidelines)
- [Supabase pricing (500 MB database, 50,000 MAUs, pause after 1 week of inactivity, 2 active projects)](https://supabase.com/pricing)
- [Sentry pricing (free Developer plan)](https://sentry.io/pricing/)
- [Sentry pricing breakdown: Developer plan includes 5,000 errors a month for 1 user](https://www.bugsink.com/blog/sentry-pricing-explained/)
- [Anthropic: Claude pricing (Pro at $20 a month, $17 billed yearly)](https://www.anthropic.com/pricing)
- [Grey: Claude plans compared (Pro gives at least 5x the free plan's usage per session and includes Claude Code)](https://grey.co/ar-dz/blog/claude-ai-subscription-pricing-pro-max-and-team-plans-compared-for-2026)
