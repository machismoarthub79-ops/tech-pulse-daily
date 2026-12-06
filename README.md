# Tech Pulse Daily

A blog for LinkedIn carousel posts. Each post becomes a page with the original slides, the full write-up, and a shareable link. Built as a static site with no dependencies and deployed with GitHub Pages.

## Add a post

```bash
npm run new -- my-post-slug
```

This creates `content/posts/my-post-slug/` with a `post.md` and an empty `slides/` folder.

1. Edit `post.md`. The text under the front matter supports headings, lists, bold, italic, links, quotes and code.
2. Export your carousel slides as images and put them in `slides/` named `01.png`, `02.png` and so on. PNG, JPG, WebP and SVG all work.
3. Set `linkedin:` to the post URL if you want a "View on LinkedIn" button, `instagram:` to the reel URL for a "Watch the reel" button, and `youtube:` to the Shorts URL for a "Watch on YouTube" button.
4. Set `series:` to one of the ids in `site.config.json`.

Front matter fields: `title`, `date` (YYYY-MM-DD), `series`, `tags`, `summary`, `linkedin`, `instagram`, `youtube`, and `draft: true` to hide a post.

## Skills page

`/skills/` shows one tile per skill folder in the skills repo set in `site.config.json` (`skillsRepo`). Each folder under `skills/` with a `SKILL.md` (`name` and `description` in its front matter) becomes a tile, and the mascot pose is picked from the skill's text.

```bash
node scripts/sync-skills.mjs   # refresh content/skills.json from GitHub
```

The deploy workflow runs the sync before every build. Run it yourself and commit `content/skills.json` if you want the snapshot updated. Pose rules live in `MASCOT_RULES` in `build.mjs`.

## Mascot poses

`src/assets/mascot/poses/` holds 29 poses, shown with `mascot('poses/<id>', 'css-class')` in `build.mjs`. `content/mascot-poses.json` lists each pose with tags and a use hint. The full source library (`content/mascot/mascot_poses_library.json`) and the contact sheet next to it are kept for reference and are not published.

## Preview locally

```bash
npm run dev
```

Opens a preview at http://localhost:4173/. Needs Node 18 or newer.

## Publish with GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Merge to `main`. The workflow in `.github/workflows/pages.yml` builds the site and deploys it.

The site appears at `https://<username>.github.io/<repo-name>/`.

## Customize

- `site.config.json`: site title, tagline, author, LinkedIn and Instagram URLs and series (name, description, accent color).
- `src/assets/style.css`: colors and layout. The palette matches the carousel design system.
- `src/assets/bg.js`: the animated background. It respects reduced-motion settings.

## Project layout

```
content/posts/<slug>/post.md   post text and front matter
content/posts/<slug>/slides/   slide images
src/assets/                    CSS and JavaScript
build.mjs                      static site generator
scripts/                       new-post and dev server helpers
```
