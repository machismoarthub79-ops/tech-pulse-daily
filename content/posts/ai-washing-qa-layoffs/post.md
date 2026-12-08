---
title: 3 Things Are Squeezing QA. AI Is Not #1.
date: 2026-12-07
series: salesforce-qa-ai
tags: [ai-washing, qa, layoffs, ai-testing, tech-careers]
linkedin: https://lnkd.in/p/dDbm5gbZ
instagram: https://www.instagram.com/reel/DgrLT1MqsRk/
youtube: https://youtube.com/shorts/VcYl07ITu0g
summary: Companies cite AI for record layoffs, yet only 1% of laid-off workers say AI played a role. Here is a countdown of the three real pressures on QA, from AI mandates to a flood of AI-written code to budget cuts in an AI costume, plus a Gallup twist for people who skip AI.
---

My last post looked at one reported case where a team replaced QA with an AI system and it went wrong. This follow-up asks the bigger question. When a company says AI is the reason for layoffs, is that actually why? Here is a countdown of three pressures squeezing QA right now, and a twist at the end.

## The claim and the data

Challenger, Gray & Christmas tracks the reasons employers give when they announce job cuts. Through November 2026, employers cited AI for 142,393 US job cuts, about 21% of all announced cuts. That is already well above the 54,836 cuts attributed to AI in all of 2025.

Gallup asked the people who were actually laid off. Only 1% thought AI played a role in their job loss.

Two cautions. Challenger counts the reason an employer states in an announcement, so "cited AI" is not the same as "caused by AI". And Gallup reports how workers see their own layoff, which can differ from what a company decides behind closed doors. Put together, the gap is still worth a closer look.

## #3: Use AI, go faster

The first pressure is the mandate. Teams are told to adopt AI tools and ship faster. The Stack Overflow 2025 developer survey, as summarized by one QA analysis, shows why that is uneasy:

- 84% of developers use or plan to use AI tools.
- Only 33% trust that the output is accurate.
- 66% say the output is "almost right, but not quite".
- 45% say debugging AI-written code takes longer than writing it themselves.

The mandate says go faster. Trust in the output is not there yet. I read these figures through a secondary source, so check the survey itself before quoting them.

## #2: The code flood

The second pressure is volume. Two 2025 reports, from Greptile and CodeRabbit, point the same way.

Greptile's State of AI Coding report found average developer output rose 76%, from about 4,450 to 7,839 lines of code per month.

CodeRabbit analyzed 470 open-source pull requests, 320 co-written with AI and 150 human-only, and found:

- AI-written pull requests had about 1.7 times more issues, 10.83 per PR against 6.45.
- Logic and correctness issues were about 75% more common.

Both are vendor reports on limited samples, so treat them as a signal, not a law. The point still holds: more code is shipping, and someone has to test all of it.

## #1: Budget cuts in an AI costume

Here is the reveal. Andy Challenger of Challenger, Gray & Christmas said that regardless of whether AI is replacing individual jobs, the money for those roles is going to AI. The budget moves even when the work does not.

Glassdoor's chief economist Daniel Zhao went further. As reported by CNBC, he called CEOs who blame AI for layoffs lazy, since a company saying AI is the reason does not mean it is the actual reason. This pattern has a name: AI washing.

The wider market is not collapsing either. Challenger's July report noted hiring was up 25% over the previous year, and described AI as shifting the labor market, not dismantling it.

## Bonus twist: skipping AI carries risk

Gallup's February 2026 survey of more than 23,000 US workers found something many people did not expect:

- Among tech workers, those who use AI less than monthly had a predicted layoff probability of about 18%, against about 6% for those who use it at least monthly. That is roughly three times higher.
- 62% of laid-off workers were AI non-users, meaning they used it once a year or less. Among currently employed workers the share was 50%.
- The pattern held after adjusting for age, education, industry and time since the layoff.

This is correlation, not proof that using AI protects your job. But it points one way: the risk for testers is more likely being left behind than being replaced.

## Takeaway

AI is not the villain, and it is not innocent. Mandates, a flood of AI-written code and budget cuts are what squeeze QA. Three habits help:

1. **Use AI weekly, not yearly.** Make it a regular part of how you test.
2. **Test AI-written code harder.** Treat it like a junior's pull request, with a senior review.
3. **Ask whether it is AI or just budget.** Before accepting a layoff story, check who says so and why.

Test the AI, too.

## Sources

- [Challenger, Gray & Christmas November 2026 job cuts: AI cited for 142,393 cuts in 2026 (summary by FourWeekMBA)](https://fourweekmba.com/ai-blamed-for-20992-us-job-cuts-in-november-28-of-total/)
- [HCAMag: AI blamed for 121,401 job cuts through October 2026, with the 54,836 full-year 2025 figure](https://www.hcamag.com/us/specialization/transformation/ai-blamed-for-121401-job-cuts-but-the-labor-data-isnt-buying-it/594129)
- [Fast Company: CEOs blame AI for layoffs, workers disagree (Gallup, 1% of laid-off workers)](https://www.fastcompany.com/91560409/ceos-blame-ai-for-layoffs-workers-disagree)
- [Fox Business: Workers who do not use AI are more likely to be laid off, Gallup finds](https://foxbusiness.com/economy/ai-adoption-job-security)
- [Bloomberg via The Star: Tech workers who do not embrace AI face triple the layoff risk](https://www.thestar.com.my/tech/tech-news/2026/06/19/tech-workers-who-dont-embrace-ai-face-triple-the-layoff-risk-gallup-finds)
- [Pearly Quality: Is QA dying? The real squeeze is not layoffs (Stack Overflow 2025 figures)](https://pearlyquality.hu/articles/is-qa-dying-ai/)
- [CodeRabbit: State of AI vs Human Code Generation report, Dec 2025 (1.7x more issues, 75% more logic issues)](https://www.coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report)
- [eFinancialCareers: Greptile State of AI Coding 2025, lines of code per developer up 76%](https://www.efinancialcareers.com/news/developers-are-doubling-their-code-output-with-ai-is-that-a-bad-thing)
- [CBS News: AI is the leading reason cited for layoffs, Challenger report, April 2026](https://www.cbsnews.com/news/ai-layoffs-job-cuts-challenger-report-april-2026/)
- [Challenger report: hiring up 25% over last year, AI shifting the labor market (July 2026)](https://www.challengergray.com/?p=28706)
- [DEV Community: AI caused 100,000 tech layoffs in 2026, or did it? (Glassdoor economist, via CNBC)](https://dev.to/kawsarlog/ai-caused-100000-tech-layoffs-in-2026-or-did-it-1mbc)
