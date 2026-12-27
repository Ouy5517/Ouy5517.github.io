# Ouy5517 Embodied AI & Humanoid Motion Control Portfolio Refactor Design

**Date:** 2026-12-27
**Repository:** `Ouy5517/Ouy5517.github.io`
**Status:** Ready for Review

---

## 1. Overview & Objectives

This refactoring transforms `Ouy5517.github.io` from an early general-purpose blog into a dedicated personal homepage for an **Embodied AI & Humanoid Motion Control Algorithm Developer** (**Ouy5517 / 咕咕嘎嘎**, Shanghai University of Sport — Data Science & Big Data Technology).

### Core Goals
1. **Faithful Dala Aesthetic Adaptation:** Rebuild the entire frontend visual language around the *"constellation floating on black velvet"* design system — pure `#000000` void canvas, zero boxed cards/borders/shadows, sculptural weight-400 oversized typography with `-0.04em` tracking, ultra-light weight-200 body copy, singular `#8052ff` Electric Iris pill CTAs, `#ffb829` Saffron Spark amber emphasis, `#15846e` Deep Verdant brand gradient stop, and a generative animated outlined-triangle particle constellation.
2. **Accurate Content Alignment with GitHub Profile (`Ouy5517/Ouy5517`) & Public Repositories:** Showcase verified Booster T1 (23-DoF) / T2 (31-DoF) humanoid RL locomotion, whole-body motion imitation, Sim2Real deployment, differential IK retargeting, Zero-ROS C++17 7v7 multi-agent runtime, and capability-aware tactical RL benchmarks with localized simulation playback assets (`public/assets/research/`), alongside updated public open-source repositories (`project4_multi_agent`, `cumcm-paper-writing`, `nut65-driver`, `ventriloc-local-music-converter`).
3. **Bilingual Research Voice:** Use `Ouy5517` as primary brand mark (preserving "咕咕嘎嘎" attribution in About/Footer), pairing sculptural English headlines, uppercase navigation, and amber section labels with deep Chinese technical exposition and verified benchmark metrics.
4. **Full Route, Automation & Regression Preservation:** Keep `/articles`, `/articles/:slug`, `/archive`, `/tools`, `/tools/qq-music-converter`, `/admin`, RSS/sitemap generation, GitHub Pages direct-route publishing, 6-hour GitHub project sync, and all existing automated tests (`github-pages-deploy`, `github-project-sync`, `qq-music-toolbox`) 100% functional while de-emphasizing the toolbox from the homepage (moving its entry cleanly to the footer and preserving direct routes).

---

## 2. Visual Design System & Token Contract

All styling is implemented in modular native CSS without introducing heavy third-party CSS or 3D frameworks.

### 2.1 Color Tokens (`src/styles/tokens.css`)

| Token | Hex | Usage Contract |
| :--- | :--- | :--- |
| `--color-void` | `#000000` | Universal canvas for every page and section. Never substitute dark gray panels or surface fills. |
| `--color-bone-white` | `#ffffff` | Headlines, primary body copy, active nav links, primary icon fills. |
| `--color-ash-gray` | `#9a9a9a` | Inactive nav links, ghost text buttons, subtle secondary metadata. |
| `--color-silver-mist` | `#bdbdbd` | Tertiary body copy, captions, metric descriptions. |
| `--color-electric-iris` | `#8052ff` | **Exclusively** for filled primary pill buttons, triangular logo mark, active `8px` carousel indicator dots, and subtle focal role tags. Never used for large section backgrounds; never place multiple filled violet buttons in proximity. |
| `--color-saffron-spark` | `#ffb829` | Uppercase eyebrow labels (`14px`, weight `600`), emphasized benchmark numbers, accent text links, keyboard focus rings. |
| `--color-deep-verdant` | `#15846e` | Secondary logo gradient stop (`#8052ff → #15846e`) and chromatic particle palette. |

### 2.2 Typography Rules
- **Font Stack:** `'PPNeueMontreal', 'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', ui-sans-serif, system-ui, sans-serif`.
- **Self-Hosted Webfont:** Bundle `@fontsource/inter` (`200`, `400`, `600`, `700` weights) locally via Vite so typography renders crisply and instantaneously on GitHub Pages (including mainland China networks) without external CDN blocking.
- **OpenType Features:** `font-feature-settings: "ss01" on;`.
- **Weight Discipline (Scale Over Weight):**
  - Display & Section Headings (`24px`–`113px`): strictly `font-weight: 400` (never bold).
  - Body Copy (`18px`, `line-height: 1.5`): `font-weight: 200` (ultra-light) for airy reading on `#000000`; inside long-form technical Markdown articles, ensure smooth antialiasing and clear contrast for CJK paragraphs and technical formulas.
  - Navigation & Eyebrow Labels (`14px`, `line-height: 1.2`, uppercase): `font-weight: 600`, `letter-spacing: 0.35px` (`0.025em`).
- **Responsive Type Scale:**
  - `--text-display`: `clamp(48px, 7.6vw, 113px)`, `line-height: 1.05`, `letter-spacing: -0.04em` (`-4.52px` at `113px`).
  - `--text-heading-lg`: `clamp(40px, 5.4vw, 78px)`, `line-height: 1.08`, `letter-spacing: -0.04em` (`-3.12px` at `78px`).
  - `--text-heading`: `clamp(32px, 3.5vw, 48px)`, `line-height: 1.1`, `letter-spacing: -0.035em` (`-1.68px` at `48px`).
  - `--text-heading-sm`: `clamp(28px, 3vw, 42px)`, `line-height: 1.15`, `letter-spacing: -0.04em` (`-1.68px` at `42px`).
  - `--text-subheading`: `clamp(24px, 2.5vw, 36px)`, `line-height: 1.2`.
  - `--text-heading-xs`: `27px`, `line-height: 1.1`.
  - `--text-heading-2xs`: `24px`, `line-height: 1.25`, `letter-spacing: -0.48px`.
  - `--text-body`: `18px`, `line-height: 1.5`.
  - `--text-nav-label`: `14px`, `line-height: 1.2`, `letter-spacing: 0.35px`.
  - `--text-caption`: `12px`, `line-height: 1.5`.

### 2.3 Spacing, Radii & Elevation
- **Base Unit:** `6px` (`--spacing-6` through `--spacing-120`).
- **Page Max Width:** `1280px` centered (`--page-max-width: 1280px`).
- **Section Vertical Rhythm:** `84px`–`120px` generous vertical separation on desktop (`60px`–`72px` on mobile).
- **Border Radius:** `24px` (`--radius-3xl`) for media viewports, portrait crops, and nav menus; `22.5px` / `9999px` pill for primary CTA buttons and subtle inline tags.
- **Zero Elevation & Zero Box Containers:** No `box-shadow`, no gray card backgrounds, no visible container borders on showcase sections. Floating typography, `24px`-cropped media, and generous negative space establish all hierarchy.

### 2.4 Signature Particle System
1. **Hero Constellation (`src/components/ConstellationCanvas.jsx`):**
   - Sole hero visual on the right half of the asymmetric Hero split (no photography, UI screenshots, or 3D meshes in Hero).
   - HTML5 2D Canvas rendering ~1,900–2,200 tiny **outlined triangular glyphs** (`1px–1.5px` stroke, sharp edges, zero grayscale) in vivid chromatic spectrum (`#8052ff`, `#ffb829`, `#15846e`, `#e040fb`, `#38bdf8`, `#a78bfa`).
   - Smoothly morphs between 3 embodied-AI particle topologies selectable via minimal `8px` `#8052ff` carousel dots (and gently auto-cycling every 12s when not manually locked):
     1. **Neural Policy Brain** — organic dual-hemisphere neural cloud (homage to Dala's brain constellation, symbolizing RL policies and world models).
     2. **Humanoid Kinetic Form** — dynamic stylized bipedal locomotion/stride silhouette (symbolizing Booster T1 23-DoF / T2 31-DoF whole-body control).
     3. **Sim2Real Manifold** — multi-ring swirling trajectory attractor (symbolizing domain randomization, parity gates, and 7v7 multi-agent coordination).
   - Features subtle pointer parallax, `dpr` capped at `2` for consistent 60fps, `ResizeObserver` sizing, `IntersectionObserver` pause when offscreen, and static single-frame rendering when `prefers-reduced-motion: reduce` is active.
2. **Ambient Particle Field (`src/components/AmbientParticles.jsx`):**
   - Fixed low-opacity background canvas (`z-index: 0`, `pointer-events: none`) scattering ~65–85 small outlined chromatic triangles drifting slowly through the outer void across the page without competing with foreground copy or videos. Respects `prefers-reduced-motion`.

---

## 3. Information Architecture & Content Specification

### 3.1 Navigation & Footer
- **SiteHeader (`src/components/SiteHeader.jsx`):** Transparent on `#000000`, zero borders or backdrop blur.
  - Left: `BrandMark` (sharp angular triangular SVG fragment with `#8052ff → #15846e` gradient + `Ouy5517` wordmark in `14px` `#ffffff`).
  - Center/Right: Uppercase ghost text links (`RESEARCH` → `#research`, `PIPELINE` → `#architecture`, `PROJECTS` → `#projects`, `ARTICLES` → `/articles`, `ABOUT` → `#about`) in `14px / 600`, `#9a9a9a` inactive and `#ffffff` active/hover.
  - Far Right: Singular filled violet pill CTA (`CONTACT`, `#8052ff`, scrolls smoothly to `#about` contact block).
  - Mobile (`<= 860px`): Minimal hamburger toggle opening a pure-black full-width overlay menu.
- **SiteFooter (`src/components/SiteFooter.jsx`):** Minimal void footer at page bottom: `© 2026 Ouy5517 · 咕咕嘎嘎` on left; ghost links `Articles`, `Tools` (retaining direct discoverability of `/tools` without cluttering the homepage), `RSS`, `GitHub`, and `Back to Top` on right.

### 3.2 Homepage Sections (`src/pages/HomePage.jsx`)
Follows Dala's spacious asymmetric two-column zigzag cadence (`1280px` max-width):

1. **Hero (`#top`) — Left Copy / Right Constellation:**
   - Amber Eyebrow: `EMBODIED AI · HUMANOID MOTION CONTROL`
   - Display Headline (`78–113px / 400`): `Embodied motion, built for reality.`
   - Body Copy (`18px / 200`, max-width `480px`): Introduces **Ouy5517** (上海体育大学双一流·数据科学与大数据技术本科生), specializing in Booster T1 (23-DoF) / T2 (31-DoF) full-stack RL locomotion, whole-body motion imitation (AMP / World Model / BeyondMimic), Sim2Sim/Sim2Real deployment, and hierarchical multi-agent tactical control.
   - Action Row: One filled `#8052ff` violet pill (`EXPLORE RESEARCH`, scrolls to `#research`) paired with one bare ghost link (`READ TECH NOTES →`, navigates to `/articles`).
   - Right Stage: `ConstellationCanvas` + 3 minimal `8px` violet carousel dots labeling active topology.

2. **Research Pillar 01 (`#research`) — Left Text / Right Media Stage (Zigzag):**
   - Eyebrow: `01 · LOCOMOTION & AGILITY · PRIVATE STACK`
   - Headline (`42–48px / 400`): `Agile gait, directional kicking & omnidirectional recovery.`
   - Body Copy: Summarizes Booster T1/T2 50 Hz proprioceptive asymmetric PPO, 128D LSGAN-GP AMP, full Sim2Real domain randomization (`μ ∈ [0.4, 2.5]`, CoM/PD/latency perturbations, `17.2 Nm` ankle safety guard), contact impulse audit, and ONNX numerical parity gate (`max err 7.87×10⁻⁶`).
   - Floating Benchmark Readouts (amber numbers + silver captions, zero boxes):
     - `4.11 m/s` — T2 AMP v2 峰值冲刺（20 ms 延迟 `4.4 m/s → 0` 稳停）
     - `99.976%` — T1 四朝向全向起身（MJLab `4095/4096`）
     - `12.75 m/s` — T1 助跑变向踢球峰速（`MAE 3.87°` · `100%` 站稳）
     - `99.8%` — L3 物理障碍绕桩带球控球率（`11.12 s` · 0 碰撞）
   - Right `MediaShowcase` (`24px` radius, `8px` violet dots + inline slide title switcher) covering 7 localized clips:
     - `t2-walk-amp-sprint-v2.mp4` — Booster T2 多源仿生 AMP v2 高速冲刺
     - `t1-walk-rcss-v2.mp4` — Booster T1 全向敏捷步态（RCSS Walk v2）
     - `t1-kick-rcss-r3-1.mp4` — Booster T1 双脚自适应全向踢球（KickRL R3.1）
     - `t1-pass-rcss-pr1.mp4` — Booster T1 精准地滚传球（PassRL PR1）
     - `t1-dribble-rcss-dr2.mp4` — Booster T1 物理连续带球与急转（DribbleRL DR2）
     - `t1-dribble-obstacles.mp4` — Booster T1 L3 物理障碍绕桩带球
     - `t1-getup-rl.gif` — Booster T1 四方向全向 RL 起身（with ghost link to full technical post `/articles/humanoid-t1-getup-rl`）

3. **Research Pillar 02 (`#imitation`) — Left Media Stage / Right Text (Zigzag Reverse):**
   - Left `MediaShowcase` covering 2 localized clips:
     - `t2-morphmimic-sim2sim.gif` — Booster T2 世界模型动作模仿（MorphMimic Sim2Sim, 20 ms）
     - `t1-dancedb-retargeting.gif` — DanceDB → Booster T1 微分 IK 重定向（三机同台 50 Hz）
   - Right Copy:
     - Eyebrow: `02 · WHOLE-BODY IMITATION & RETARGETING`
     - Headline: `World-model imitation & 50 Hz differential IK.`
     - Body Copy: Covers MorphMimic shared world-model tracking across 37 SOMA MoCap clips with T2 torque-speed/parallel-joint alignment & ROS 2 `policy.onnx`, BeyondMimic + PPO adaptive failure-bin dance tracking (`8192` envs on RTX 4070 SUPER), and Mink differential IK retargeting (`+0.027 m` sole clearance) with FastAPI + Three.js 3D workbench.
     - Floating Benchmark Readouts:
       - `0.95 / 0.97` — 37 条动捕平均 / 中位回报（水平漂移 `0.06 m`）
       - `32.68 s` — Isaac Lab 长时舞蹈 0 跌倒（位置误差 `1.3 cm`）
       - `21,955` — 帧 50 Hz 标准化轨迹（工作台 `14/14` E2E 通过）

4. **Research Pillar 03 (`#tactics`) — Left Text / Right Media Stage (Zigzag):**
   - Left Copy:
     - Eyebrow: `03 · MULTI-AGENT SYSTEMS & TACTICAL RL`
     - Headline: `Zero-ROS C++17 runtime & capability-aware tactics.`
     - Body Copy: Covers Zero-ROS C++17 `RCSSServerMJ` FIFA 7v7 client refactoring (stateful Behavior Tree, Kalman ball tracking, 0.5 m A*, 9-byte TDMA, `SIGHUP` hot-reload) and `MaskedHybridActorCritic` tactical RL driven by 91D/220D `SkillProfile` capability embeddings from measured locomotion/kick/pass/getup logs.
     - Floating Benchmark Readouts:
       - `0.084 ms` — Pure-CPU ONNX `p99` 推理延迟
       - `50.0%` — 240 局总胜率（规则基线 `24.6%` · 非法动作 `0.00%`）
       - `+17.5 pp` — 未见底层能力零样本泛化增益
       - `88 / 88` — CTest 0 警告通过（外场 `p95` 提速 `+75.4%`）
   - Right `MediaShowcase` covering 2 localized visuals:
     - `soccer_tactics_ui.png` — 能力感知型 7v7 分层战术 RL 推演平台
     - `soccer_tactics_benchmark.png` — 240 局多底层能力消融实验基准柱状图

5. **End-to-End Architecture & Core Tech Stack (`#architecture`) — Asymmetric Two-Column Split:**
   - Left Column: Eyebrow `PIPELINE · SIM-TO-REAL ARCHITECTURE`, Headline `From motion priors to real-time torque.`, followed by a borderless 4-stage vertical sequence (`01 Motion & Capability Priors` → `02 GPU Parallel RL & World Model` → `03 Audit & Parity Gate` → `04 Real-Time Deployment & Brain`).
   - Right Column: Borderless 3-group technical stack index (`RL & Motion Control`, `Simulation & Deployment`, `Systems & Engineering`) reflecting every core framework and algorithm from `Ouy5517/Ouy5517`.

6. **Open-Source Repositories (`#projects`) — Borderless Typographic Index:**
   - Eyebrow: `OPEN SOURCE · SYNCED WITH GITHUB`
   - Headline: `Public codebases & engineering tools.` + ghost link `VIEW ALL ON GITHUB →`.
   - Driven by `src/content/projects/*.md` (all 4 files opted into `githubSync: true` with explicit `order` field):
     1. `project4_multi_agent` (`order: 1`) — Booster T1 多机器人足球协同决策系统
     2. `cumcm-paper-writing` (`order: 2`) — 数学建模论文写作 Agent Skill
     3. `nut65-driver` (`order: 3`) — Weikav NUT65 桌面配置与单键灯效工具
     4. `ventriloc-local-music-converter` (`order: 4`) — 基于 Frida 的 QQ 音乐本地解密转换器
   - Obsolete `vibe-coding-web-frontend-test.md` is removed so the public repository list reflects current engineering quality.
   - Each repository renders as a clean floating two-column row (no box/border/shadow): repository display title & slug, description + engineering detail, amber/silver GitHub sync stats (`★`, `Fork`, updated date), inline stack labels, and ghost `VIEW REPO →` link.

7. **Featured Technical Writing (`#articles`) — Flagship Highlight + Compact List:**
   - Eyebrow: `TECHNICAL NOTES · FIELD LOGS`
   - Headline: `Engineering deep dives.` + ghost link `ALL ARTICLES →` (`/articles`).
   - Flagship Feature: Highlights `humanoid-t1-getup-rl` (《重塑跌倒恢复：基于 GPU 并行物理仿真与外力课程的人形机器人全向强化学习起身实践》, 24 min read, with training & result video indicator) in an asymmetric two-column spotlight.
   - Compact Index: Clean borderless typographic rows for the remaining articles linking directly to `/articles/:slug`.

8. **About & Contact (`#about`) — Dala Portrait Lockup + Direct Contact:**
   - Left Column (Dala Team Member Card pattern): Pure-black floating `24px`-rounded portrait (`/assets/avatar-cat.png`, zero border/overlay), `#8052ff` `12px` uppercase role tag `HUMANOID RL & MOTION CONTROL · SUS`, `27px` white name `Ouy5517 · 咕咕嘎嘎`, inline social glyphs (GitHub, Email).
   - Right Column: Eyebrow `ABOUT & COLLABORATION`, Headline `Building reliable embodied control.`, concise bio including the repository visibility note (explaining why ongoing humanoid RL training pipelines are private while benchmarks/demos are public), and singular `#8052ff` violet pill button `EMAIL ME` (`mailto:2081992898@qq.com`) alongside ghost links to GitHub & RSS. The fake static email subscription form is removed (YAGNI).

### 3.3 Sub-pages (Unified Void Visual System)
- **`/articles` & `/archive` (`src/pages/ArticleLibraryPage.jsx`):** Pure-black header + typographic hero, borderless underline/minimal search input retaining `⌘K` and `/` keyboard shortcuts, subtle active/inactive category & tag filter controls, floating article index, and year-grouped archive rows.
- **`/articles/:slug` (`src/pages/ArticlePage.jsx`):** Pure-black scholarly reading experience with `24px`-cropped cover & simulation videos (`ArticleVideos`), ReactMarkdown + GFM + KaTeX + highlight.js code blocks with copy button, sticky sidebar ToC (`ON THIS PAGE`), and previous/next article navigation.
- **`/tools` & `/tools/qq-music-converter` (`src/toolbox/ToolboxPage.jsx`, `src/toolbox/QQMusicConverterPage.jsx`):** Restyled to pure `#000000` canvas, `#8052ff` primary action button, `#ffb829` eyebrow/status accents, and crisp `24px` radii with zero box shadows. **All exported component names, text strings, polling behavior, file validation, and ARIA semantics (`role="status"`, `role="progressbar"`, `role="alert"`) remain 100% preserved** so `tests/qq-music-toolbox.test.mjs` passes unmodified.
- **`NotFoundPage` (`src/pages/NotFoundPage.jsx`):** Minimal void 404 screen with singular `#8052ff` pill CTA back to `/`.

---

## 4. Data Flow, Assets & Module Architecture

### 4.1 Directory Layout

```text
public/
  assets/
    research/
      t1-walk-rcss-v2.mp4
      t2-walk-amp-sprint-v2.mp4
      t1-kick-rcss-r3-1.mp4
      t1-pass-rcss-pr1.mp4
      t1-dribble-rcss-dr2.mp4
      t1-dribble-obstacles.mp4
      t1-getup-rl.gif
      t2-morphmimic-sim2sim.gif
      t1-dancedb-retargeting.gif
      soccer_tactics_ui.png
      soccer_tactics_benchmark.png
src/
  components/
    AmbientParticles.jsx
    ArrowLink.jsx
    BrandMark.jsx
    ConstellationCanvas.jsx
    MediaShowcase.jsx
    SiteFooter.jsx
    SiteHeader.jsx
  content/
    content.js
    parse-value.js
    research.js
    posts/*.md
    projects/
      project4-multi-agent.md
      cumcm-paper-writing.md
      nut65-driver.md
      ventriloc-local-music-converter.md
  pages/
    ArticleLibraryPage.jsx
    ArticlePage.jsx
    HomePage.jsx
    NotFoundPage.jsx
  styles/
    index.css
    tokens.css
    layout.css
    home.css
    articles.css
    toolbox.css
  toolbox/
    jobPolling.js
    qqMusic.js
    QQMusicConverterPage.jsx
    ToolboxPage.jsx
  App.jsx
  main.jsx
```

### 4.2 Dual-Track Content Isolation
- **Private Research (`src/content/research.js`):** Pure ES module exporting `profile`, `researchPillars`, `architectureStages`, and `techStack`. Never touched by `scripts/sync-github-projects.mjs`, avoiding GitHub API 404/403 failures on private repositories.
- **Public Repositories (`src/content/projects/*.md`):** Loaded eagerly by `src/content/content.js` via `import.meta.glob`, sorted by numeric `order` (ascending) then `githubUpdated` (descending). Updated automatically by `.github/workflows/sync-github-projects.yml` every 6 hours without altering editorial fields (`title`, `detail`, `stack`, `order`, `body`).
- **SEO & Static Route Generation:**
  - `index.html`: Updated `<title>`, meta description, `og:site_name`, and `theme-color: #000000`.
  - `scripts/generate-site-assets.mjs`: Updated RSS channel title (`Ouy5517 · 具身智能与人形机器人运控`) and description while preserving every URL route in `sitemap.xml` (`/`, `/articles`, `/tools`, `/tools/qq-music-converter`, `/articles/:slug`).
  - `scripts/prepare-github-pages.mjs`: Untouched; continues generating byte-identical `404.html` and direct HTTP 200 route directories in `dist/`.

---

## 5. Error Handling, Performance & Accessibility

1. **SSR & Headless Safety:** All DOM/Canvas/Media/Window observers (`ResizeObserver`, `IntersectionObserver`, `matchMedia`, `requestAnimationFrame`) execute strictly inside `useEffect` hooks so Node-based Vite SSR tests (`renderToStaticMarkup`) succeed without browser globals.
2. **Canvas & Video Resource Discipline:**
   - `ConstellationCanvas` caps `devicePixelRatio` at `2`, pauses its animation loop when scrolled offscreen via `IntersectionObserver`, and cancels animation frames on unmount.
   - `MediaShowcase` loads inactive videos lazily (`preload="metadata"`), pauses `<video>` playback automatically when scrolled out of view or switched to another slide, and renders graceful captions + manual play/pause toggle (`aria-pressed`) for full control.
3. **Reduced Motion:** Both `ConstellationCanvas` and `AmbientParticles` honor `window.matchMedia("(prefers-reduced-motion: reduce)")` by drawing a single crisp static frame with zero animation loop.
4. **Keyboard & Focus Visibility:** Every interactive control (nav links, pill CTAs, `8px` carousel dots, video toggles, article search) has high-contrast `#ffb829` `:focus-visible` outlines and explicit accessible names (`aria-label`).
5. **Documentation Contract Preservation:** Any updates to `README.md` keep every documented clause required by `tests/github-project-sync.test.mjs` and `tests/qq-music-toolbox.test.mjs`.

---

## 6. Testing & Verification Plan

1. **Dependency Setup:** Run `npm install` and add `@fontsource/inter`.
2. **Existing Regression Suites (must pass 100%):**
   - `tests/github-pages-deploy.test.mjs`
   - `tests/github-project-sync.test.mjs`
   - `tests/qq-music-toolbox.test.mjs`
3. **New Refactoring Verification Suite (`tests/portfolio-refactor.test.mjs`, wired into `package.json` `npm test`):**
   - Asserts every localized media asset path referenced in `src/content/research.js` exists as a non-empty file under `public/assets/research/`.
   - Asserts all 4 project documents in `src/content/projects/*.md` opt into `githubSync: true`, resolve valid GitHub repositories via `extractRepository`, and omit obsolete demo repos.
   - Performs Vite SSR `renderToStaticMarkup` smoke tests on `HomePage`, `ArticleLibraryPage`, `ArticlePage` (for `humanoid-t1-getup-rl`), and `NotFoundPage`, verifying key Ouy5517 research headings, benchmarks, and zero runtime errors.
   - Verifies `index.html` and `src/styles/tokens.css` declare `#000000`, `#8052ff`, `#ffb829`, and `#15846e`.
4. **Production Build Verification:** Run `npm run build` (`prebuild → vite build → postbuild`) and verify `dist/index.html`, `dist/404.html`, `dist/sitemap.xml`, `dist/feed.xml`, `dist/articles/index.html`, and `dist/tools/qq-music-converter/index.html`.
5. **Live Browser Visual Audit:** Launch `npm run preview` and inspect desktop (`1440×900`) and mobile (`390×844`) layouts across `/`, `/articles`, `/articles/humanoid-t1-getup-rl`, `/tools`, and `/tools/qq-music-converter` to verify void purity, constellation rendering, typography hierarchy, video playback, and zero console errors.
