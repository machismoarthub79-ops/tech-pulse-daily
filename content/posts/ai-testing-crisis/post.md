---
title: AI Is Making Your Testers Dumber. Here Is the Data.
date: 2026-12-06
series: salesforce-qa-ai
tags: [ai-testing, qa, critical-thinking, automation-bias, ai-incidents]
summary: Higher AI use goes with lower critical thinking, routine work is where testers keep their judgment sharp, and one reported case shows what happens when a team stops checking. Here is the evidence and a checklist to keep your testing skills sharp.
linkedin: https://lnkd.in/p/gyPmr-Zf
instagram: https://www.instagram.com/reel/Dgn2UJAKNFi/
youtube: https://youtube.com/shorts/zJr20clys6g
---

AI makes testing faster. It can also make testers worse at the exact work AI takes over. This post pulls together research on AI use and critical thinking, the automation bias that follows, the rise in reported AI incidents, and one cautionary case that cost a reported $6M. It ends with a checklist to keep your judgment sharp.

## AI use and critical thinking move in opposite directions

A 2025 study by Michael Gerlich of SBS Swiss Business School surveyed 666 people across age groups and education levels, and interviewed 50 of them. It found a significant negative correlation between frequent AI tool use and critical thinking scores, mediated by cognitive offloading. Younger participants showed higher dependence on AI tools and lower critical thinking scores.

Two cautions. The study is about the general population, not testers, and a correlation does not prove cause. It is still a clear warning for any role where judgment is the job.

## Automation bias: routine work is where judgment stays sharp

In 1983, Lisanne Bainbridge described the irony of automation. When you automate routine tasks and leave the exceptions to people, you take away the routine practice that keeps their judgment strong.

Microsoft Research and Carnegie Mellon found the same pattern in a CHI 2025 survey of 319 knowledge workers. Higher confidence in generative AI went with less critical thinking. Higher self-confidence went with more. Workers often skipped critical thinking when they lacked the skills to inspect AI output.

For testing, that splits into two risks:

- **Over-familiar testers** assume AI handles the routine flawlessly, get complacent and miss nuances.
- **Under-familiar testers** lack the domain depth to question AI output, so they trust it and errors reach production.

## AI creates new bugs that a green build will not show

The AI Incident Database recorded 233 AI-related incidents in 2024, a record high and a 56.4% increase over 2023, according to the Stanford AI Index 2025. The 2026 AI Index later reported 362 incidents in 2025.

Many of these failures do not crash anything, so the old "green build means safe" model misses them. Teams now need to test for:

- **Hallucination:** confidently wrong output that pass/fail checks cannot detect.
- **Bias:** outputs that treat groups differently, invisible to plain automation.
- **Data drift:** behavior that shifts as data changes, so one clean run proves little.
- **Guardrails:** safety limits that need human judgment to evaluate.

## The $6M cautionary case

QA Financial reported in April 2026 that an unnamed firm disbanded its 12-person QA team and replaced it with an AI testing system to save about $1.2M a year. An erroneous discount code then set product prices to zero, and the reported loss was about $6M in revenue. The controls reported as missing included output handling, input validation, and staged rollouts.

The company is not named and the figures come from reported accounts, so treat this as a cautionary case, not audited data. The lesson holds either way: no human judgment at decision points, no clear owner for quality, and no one to catch what the AI missed.

## How to stay sharp

This is my checklist, not an industry standard.

1. **Augment, do not abdicate.** Use AI to remove toil. Keep a human at every decision that affects production risk, business logic or customers.
2. **Practice on purpose.** Rotate testers through manual exploratory sessions every week.
3. **Validate AI output.** Review it like a junior tester's work, with a senior check before you accept it.
4. **Learn AI failure modes.** Study hallucination, bias and drift, which traditional QA training skips.
5. **Own decision points.** AI proposes, humans decide. Every risk call needs a named human approver.

## Takeaway

AI does not make bad testers. Blind trust does. Nobody stops testing critically because they stopped caring. They stop because AI made it easy not to. The fix is to make judgment a habit on purpose.

## Sources

- [Gerlich, M. AI Tools in Society: Impacts on Cognitive Offloading and the Future of Critical Thinking. Societies, 2025](https://doi.org/10.3390/soc15010006)
- [Lee et al., Microsoft Research and Carnegie Mellon: The Impact of Generative AI on Critical Thinking, CHI 2025](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/)
- [Stanford HAI: AI Index 2025, Responsible AI](https://hai.stanford.edu/ai-index/2025-ai-index-report/responsible-ai)
- [Help Net Security: Stanford 2026 AI Index, AI adoption is outpacing the safeguards around it](https://www.helpnetsecurity.com/2026/04/14/ai-adoption-safety-transparency-report/)
- [Resultsense: Bank replaces 12-person QA team with AI and books $6m loss, citing QA Financial, 15 Apr 2026](https://www.resultsense.com/news/2026-04-15-ai-qa-team-replacement-6m-loss-banks/)
- Bainbridge, L. Ironies of Automation, Automatica, 1983
