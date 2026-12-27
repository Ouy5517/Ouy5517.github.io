# RL Experience-Sharing Articles Update Plan

> **For agentic workers:** Execute task-by-task with TDD verification, clean commits, and final build + browser verification.

**Goal:** Publish 4 concise RL experience-sharing articles grounded in `Ouy5517/Ouy5517` verified benchmarks, archive 4 legacy non-RL posts as drafts, generalize `ArticleMedia` for video/GIF/PNG playback, wire cross-links from homepage research pillars, and verify tests/build/SEO assets.

**Architecture:** Flat Front Matter media fields (`demoPrimarySrc`..`demoSecondaryCaption`) compatible with `src/content/content.js` and `scripts/generate-site-assets.mjs`, dynamic `categories` derived from published posts, generalized `ArticleMedia` component in `src/pages/ArticlePage.jsx` keeping full `trainingVideo`/`resultVideo` compatibility, and updated SSR/asset regression tests.

**Tech Stack:** React 19, Vite 6, ReactMarkdown, KaTeX, Node `node:test`.

---

### Task 1: Draft 4 RL Experience Articles & Set 4 Legacy Posts to Draft
- Create:
  - `src/content/posts/2026-12-14-amp-locomotion-and-sim2real-alignment.md`
  - `src/content/posts/2026-12-18-humanoid-kick-pass-dribble-curriculum.md`
  - `src/content/posts/2026-12-22-motion-retargeting-and-world-model-imitation.md`
  - `src/content/posts/2026-12-26-capability-aware-tactical-rl.md`
- Modify (`draft: true`):
  - `src/content/posts/2026-08-02-tcp-congestion-control.md`
  - `src/content/posts/2026-08-09-typed-content-model.md`
  - `src/content/posts/2026-08-16-scroll-video-frontend.md`
  - `src/content/posts/2026-08-20-markdown-writing-guide.md`

### Task 2: Generalize `ArticleMedia`, Derive Dynamic `categories`, & Cross-Link Research Pillars
- Modify: `src/pages/ArticlePage.jsx`, `src/styles/articles.css`, `src/content/content.js`, `src/content/research.js`, `src/components/MediaShowcase.jsx`.

### Task 3: Update Tests, Regenerate SEO/RSS Assets, Verify Build & Live Preview
- Modify: `tests/portfolio-refactor.test.mjs`, `public/feed.xml`, `public/sitemap.xml`, `public/robots.txt`.
- Run: `npm test` + `SITE_URL=https://ouy5517.github.io npm run build` + live preview spot-check.
