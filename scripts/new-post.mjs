// Scaffold a new post. Usage: npm run new -- my-post-slug
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = (process.argv[2] || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
if (!slug) {
  console.error('Give a slug. Example: npm run new -- ai-hallucinations-in-testing');
  process.exit(1);
}

const dir = path.join(root, 'content', 'posts', slug);
try { await access(dir); console.error(`Already exists: ${dir}`); process.exit(1); } catch {}

await mkdir(path.join(dir, 'slides'), { recursive: true });
const today = new Date().toISOString().slice(0, 10);
await writeFile(path.join(dir, 'post.md'), `---
title: Your post title
date: ${today}
series: salesforce-qa-ai
tags: [salesforce, qa, ai]
summary: One or two sentences shown on the post card and in link previews.
linkedin:
instagram:
youtube:
---

Paste the LinkedIn caption or write the full article here.

## A heading

- Bullet points work
- So do **bold**, *italic*, \`code\` and [links](https://example.com)
`);
console.log(`Created content/posts/${slug}/
  1. Edit post.md
  2. Drop slide images into slides/ named 01.png, 02.png, ... (png, jpg, webp or svg)
  3. Set linkedin: to the post URL (optional)
  4. Run: npm run dev`);
