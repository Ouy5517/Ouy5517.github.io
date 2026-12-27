# RL Experience-Sharing Articles Update Design

**Date:** 2026-12-27
**Repository:** `Ouy5517/Ouy5517.github.io`
**Status:** Ready for Review

---

## 1. Goal & Scope

Replace the blog's early non-RL posts with a cohesive, 5-article **Embodied AI & Humanoid RL** knowledge collection aligned with the public benchmarks and architecture on `Ouy5517/Ouy5517`, without disclosing private codebase internals.

### Key Decisions
1. **Four New Concise Experience-Sharing Articles (`category: 经验分享`, 6–7 min read each):** Practical, engineer-to-engineer RL thinking notes structured around *failure modes → core RL design levers → verified benchmarks & pitfalls checklist* (1,800–2,600 Chinese characters each, focused KaTeX formulas and concise summary tables, not long textbooks).
2. **Archive 4 Legacy Non-RL Posts via `draft: true`:** Preserve file history in `src/content/posts/` while removing them from published `posts`, `/articles`, `public/feed.xml`, and `public/sitemap.xml`:
   - `2026-08-02-tcp-congestion-control.md`
   - `2026-08-09-typed-content-model.md`
   - `2026-08-16-scroll-video-frontend.md`
   - `2026-08-20-markdown-writing-guide.md`
3. **Retain Flagship Post:** Keep `2026-08-20-humanoid-t1-getup-rl.md` (`category: 技术实践`, 24 min read) as the featured deep dive.

---

## 2. Article Lineup & Media Mapping

| Filename | Slug | Date | Category / Time | Demo Media (Localized under `/assets/research/`) |
| :--- | :--- | :--- | :--- | :--- |
| `2026-12-26-capability-aware-tactical-rl.md` | `capability-aware-tactical-rl` | `2026.12.26` | `经验分享` · 6 min | `soccer_tactics_ui.png`, `soccer_tactics_benchmark.png` |
| `2026-12-22-motion-retargeting-and-world-model-imitation.md` | `motion-retargeting-and-world-model-imitation` | `2026.12.22` | `经验分享` · 6 min | `t2-morphmimic-sim2sim.gif`, `t1-dancedb-retargeting.gif` |
| `2026-12-18-humanoid-kick-pass-dribble-curriculum.md` | `humanoid-kick-pass-dribble-curriculum` | `2026.12.18` | `经验分享` · 7 min | `t1-kick-rcss-r3-1.mp4`, `t1-dribble-obstacles.mp4` |
| `2026-12-14-amp-locomotion-and-sim2real-alignment.md` | `amp-locomotion-and-sim2real-alignment` | `2026.12.14` | `经验分享` · 7 min | `t2-walk-amp-sprint-v2.mp4`, `t1-walk-rcss-v2.mp4` |
| `2026-08-20-humanoid-t1-getup-rl.md` (existing) | `humanoid-t1-getup-rl` | `2026.08.20` | `技术实践` · 24 min | `getup-training-process.mp4`, `getup-training-result.mp4` |

### Cover Images
- Use existing visual covers (`/assets/card-periwinkle.png`, `/assets/card-violet.png`, `/assets/card-orchid.png`, or `/assets/research/soccer_tactics_ui.png` where appropriate) consistent with `src/content/content.js` defaults.

---

## 3. Frontend & Cross-Link Enhancements

### 3.1 Generalized `ArticleMedia` in `src/pages/ArticlePage.jsx`
- Extend `ArticleVideos` into `ArticleMedia` using flat Front Matter scalars compatible with `src/content/content.js` (`parseMarkdown`) and `scripts/generate-site-assets.mjs`:
  - `demoPrimarySrc`, `demoPrimaryLabel`, `demoPrimaryTitle`, `demoPrimaryCaption`
  - `demoSecondarySrc`, `demoSecondaryLabel`, `demoSecondaryTitle`, `demoSecondaryCaption`
  - Optional section copy: `demoSectionTitle`, `demoSectionSubtitle`
- Retain 100% backward compatibility with `trainingVideo` and `resultVideo` used by `humanoid-t1-getup-rl.md`.
- Render `.mp4` sources with `<video controls preload="metadata" playsInline>` and `.gif`/`.png`/`.jpg`/`.webp` sources with `<img loading="lazy" />` inside the existing `24px`-rounded pure-black `.article-video-frame` container (adding `object-fit: contain` / clean aspect presentation in `src/styles/articles.css`).

### 3.2 Homepage Research Pillar Cross-Links (`src/content/research.js`)
Wire `articleSlug` onto representative media slides across all 3 pillars so `MediaShowcase` surfaces direct `"阅读深度实践长文"` / `"阅读经验分享笔记"` links:
- Pillar 01: `t2-amp-sprint` & `t1-rcss-walk` → `amp-locomotion-and-sim2real-alignment`; `t1-kick-rl`, `t1-pass-rl`, `t1-dribble-dr2`, `t1-dribble-obstacles` → `humanoid-kick-pass-dribble-curriculum`; `t1-getup-rl` → `humanoid-t1-getup-rl`.
- Pillar 02: `t2-morphmimic` & `t1-dancedb-retargeting` → `motion-retargeting-and-world-model-imitation`.
- Pillar 03: `soccer-tactics-ui` & `soccer-tactics-benchmark` → `capability-aware-tactical-rl`.
- Update `MediaShowcase.jsx` link copy cleanly to `"阅读相关笔记"` (fits both long-form practice and concise experience notes).

### 3.3 Categories Cleanup (`src/content/content.js`)
- Derive `categories` cleanly from published posts (`["全部", ...new Set(posts.map((post) => post.category).filter(Boolean))]`) so empty categories (e.g. `杂项` once TCP post is drafted) never show as 0-result filter chips.

---

## 4. Verification & Test Updates

Update `tests/portfolio-refactor.test.mjs`:
1. Assert `posts` contains exactly the 5 published RL articles (`humanoid-t1-getup-rl` + the 4 new experience notes) and excludes all 4 drafted legacy posts.
2. Assert every `articleSlug` declared in `src/content/research.js` resolves via `findPost(slug)` and every `demoPrimarySrc` / `demoSecondarySrc` exists on disk under `public/`.
3. Keep all code-block (`<pre>` nesting, clean language toolbar badge) and TOC (fenced code skipping & duplicate slug deduplication) SSR regression checks active by testing directly against the live published RL notes (which include syntax-highlighted YAML/Python/text fenced snippets) and a unit fixture for duplicate/fenced headings.
4. Run full `npm test` and `SITE_URL=https://ouy5517.github.io npm run build`, verifying regenerated `public/feed.xml` and `public/sitemap.xml` list exactly the 5 RL posts and zero drafted posts.
