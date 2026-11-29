---
title: Sample post: review AI-written tests before you trust them
date: 2026-11-28
series: salesforce-qa-ai
tags: [salesforce, testing, ai]
summary: A placeholder showing a post without slides. Delete it or replace it with a real one.
linkedin:
---

This is a sample post with no slide images, so it shows the text-only layout. Delete the `content/posts/sample-ai-test-review` folder when you add your own.

## Three checks that catch most problems

1. **Does the test assert something real?** A test that only clicks through a page proves little.
2. **Does it use data you control?** Tests that depend on existing org data break without warning.
3. **Would it fail if the feature broke?** Break the feature on purpose and run the test once.

## Why it matters

AI can write a test quickly. It cannot tell you whether the test protects the right behavior. That judgment stays with the person reviewing it.
