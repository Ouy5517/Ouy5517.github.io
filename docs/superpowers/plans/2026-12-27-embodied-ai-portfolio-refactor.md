# Ouy5517 Embodied AI & Humanoid Motion Control Portfolio Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor `Ouy5517.github.io` into a pure-black Dala-aesthetic Embodied AI & Humanoid Motion Control portfolio showcasing verified Booster T1/T2 benchmarks, localized simulation media, interactive outlined-triangle particle constellation, refreshed open-source repositories, and void-styled blog/toolbox routes.

**Architecture:** Modular React 19 + Vite 6 SPA backed by dual-track content — `src/content/research.js` for private embodied-AI research tracks and localized `public/assets/research/` playback media, and `src/content/projects/*.md` + `src/content/posts/*.md` for GitHub-synced public repositories and Markdown/KaTeX technical notes. Styling uses modular native CSS tokens (`src/styles/*`) with self-hosted `@fontsource/inter` and zero boxed cards, shadows, or gray surfaces; Hero & background visuals use SSR-safe 2D Canvas outlined-triangle particle systems.

**Tech Stack:** React 19, Vite 6, Native CSS Custom Properties, `@fontsource/inter`, `@phosphor-icons/react`, `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `rehype-highlight`, Node 22+ `node:test`.

## Global Constraints

- Pure black `#000000` (`--color-void`) canvas for every page and section; zero dark gray cards, zero container borders, zero `box-shadow` elevation on showcase sections.
- `#8052ff` (`--color-electric-iris`) reserved exclusively for singular filled primary pill CTAs (`22.5px` radius, `14.4px 16px` padding), triangular logo mark, active `8px` carousel dots, and subtle focal role tags — never section backgrounds, never adjacent filled violet buttons.
- `#ffb829` (`--color-saffron-spark`) for `14px` uppercase eyebrow labels (`font-weight: 600`, `letter-spacing: 0.35px`), benchmark numbers, accent text links, and `:focus-visible` focus rings; `#15846e` (`--color-deep-verdant`) for logo gradient stop and particle palette.
- Typography: `PPNeueMontreal` with self-hosted `@fontsource/inter` (`200`, `400`, `600`, `700`) and clean CJK sans fallback; OpenType `"ss01" on`; ALL headlines (`24px`–`113px`) strictly `font-weight: 400` with `-0.04em` negative tracking at `42px+`; body copy `18px` `font-weight: 200` (`line-height: 1.5`).
- Bilingual research identity: `Ouy5517` primary brand mark (keeping `咕咕嘎嘎` attribution in About/Footer), English sculptural headlines/nav/eyebrows paired with deep Chinese technical exposition and metrics.
- Full backward compatibility: preserve `/articles`, `/articles/:slug`, `/archive`, `/tools`, `/tools/qq-music-converter`, `/admin`, `scripts/prepare-github-pages.mjs`, `scripts/sync-github-projects.mjs`, and 100% pass rate on `tests/github-pages-deploy.test.mjs`, `tests/github-project-sync.test.mjs`, and `tests/qq-music-toolbox.test.mjs`.
- Git commits on this workspace use `-c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com"`.
- Shell environment is Windows PowerShell 5.1 (avoid `&&` / `||`; chain with `;` and check `$LASTEXITCODE`).

---

### Task 1: Dependencies, Localized Research Media Assets & Research Data Module

**Files:**
- Modify: `package.json` (add `@fontsource/inter` and install dependencies)
- Create: `public/assets/research/t1-walk-rcss-v2.mp4`
- Create: `public/assets/research/t2-walk-amp-sprint-v2.mp4`
- Create: `public/assets/research/t1-kick-rcss-r3-1.mp4`
- Create: `public/assets/research/t1-pass-rcss-pr1.mp4`
- Create: `public/assets/research/t1-dribble-rcss-dr2.mp4`
- Create: `public/assets/research/t1-dribble-obstacles.mp4`
- Create: `public/assets/research/t1-getup-rl.gif`
- Create: `public/assets/research/t2-morphmimic-sim2sim.gif`
- Create: `public/assets/research/t1-dancedb-retargeting.gif`
- Create: `public/assets/research/soccer_tactics_ui.png`
- Create: `public/assets/research/soccer_tactics_benchmark.png`
- Create: `src/content/research.js`
- Create: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: Media assets hosted in `https://raw.githubusercontent.com/Ouy5517/Ouy5517/main/assets/*`.
- Produces (`src/content/research.js`):
  - `profile`: `{ handle, alias, role, affiliation, major, email, githubUrl, blogUrl, avatar, heroEyebrow, heroTitleLines, heroSummary, aboutHeadline, aboutSummary, visibilityNote }`
  - `heroConstellationModes`: `Array<{ id: "brain" | "humanoid" | "manifold", label: string, caption: string }>`
  - `researchPillars`: `Array<{ id: string, index: string, eyebrow: string, headline: string, privateRepos: string, summary: string, metrics: Array<{ value: string, label: string }>, media: Array<{ id: string, type: "video" | "image", src: string, label: string, title: string, caption: string, articleSlug?: string }>, layout: "text-left" | "media-left" }>`
  - `architectureStages`: `Array<{ step: string, title: string, subtitle: string, details: string[] }>`
  - `techStack`: `Array<{ domain: string, items: string[] }>`

- [ ] **Step 1: Install existing packages and add `@fontsource/inter`**

Run in PowerShell:
```powershell
npm install; if ($LASTEXITCODE -eq 0) { npm install @fontsource/inter }
```
Expected: `node_modules` installed cleanly, `@fontsource/inter` added to `package.json` dependencies, and `npm test` passes all existing 3 test suites.

- [ ] **Step 2: Download all 11 verified simulation media assets to `public/assets/research/`**

Run in PowerShell:
```powershell
New-Item -ItemType Directory -Force -Path "public/assets/research" | Out-Null
$assets = @(
  "t1-walk-rcss-v2.mp4",
  "t2-walk-amp-sprint-v2.mp4",
  "t1-kick-rcss-r3-1.mp4",
  "t1-pass-rcss-pr1.mp4",
  "t1-dribble-rcss-dr2.mp4",
  "t1-dribble-obstacles.mp4",
  "t1-getup-rl.gif",
  "t2-morphmimic-sim2sim.gif",
  "t1-dancedb-retargeting.gif",
  "soccer_tactics_ui.png",
  "soccer_tactics_benchmark.png"
)
foreach ($name in $assets) {
  $url = "https://raw.githubusercontent.com/Ouy5517/Ouy5517/main/assets/$name"
  $dest = "public/assets/research/$name"
  Invoke-WebRequest -Uri $url -OutFile $dest -Headers @{ "User-Agent" = "Ouy5517-Portfolio-Builder" }
  Write-Output "Downloaded $name ($((Get-Item $dest).Length) bytes)"
}
```
Expected: All 11 files downloaded cleanly with non-zero byte lengths.

- [ ] **Step 3: Write failing test for research data model & localized assets**

Create `tests/portfolio-refactor.test.mjs`:
```js
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  architectureStages,
  heroConstellationModes,
  profile,
  researchPillars,
  techStack,
} from "../src/content/research.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("exports complete embodied AI profile, 3 research pillars, 4 pipeline stages, and 3 tech domains", () => {
  assert.equal(profile.handle, "Ouy5517");
  assert.equal(profile.alias, "咕咕嘎嘎");
  assert.equal(profile.email, "2081992898@qq.com");
  assert.equal(heroConstellationModes.length, 3);
  assert.deepEqual(
    heroConstellationModes.map((mode) => mode.id),
    ["brain", "humanoid", "manifold"],
  );
  assert.equal(researchPillars.length, 3);
  assert.equal(architectureStages.length, 4);
  assert.equal(techStack.length, 3);
});

test("every simulation media asset referenced in research.js exists in public/assets/research", () => {
  const mediaItems = researchPillars.flatMap((pillar) => pillar.media);
  assert.equal(mediaItems.length, 11);
  for (const item of mediaItems) {
    assert.match(item.src, /^\/assets\/research\//);
    const absolutePath = path.join(root, "public", item.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(absolutePath), `missing media asset: ${item.src}`);
    assert.ok(fs.statSync(absolutePath).size > 10_000, `media asset looks empty: ${item.src}`);
  }
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `../src/content/research.js`.

- [ ] **Step 5: Implement `src/content/research.js`**

Create `src/content/research.js`:
```js
export const profile = {
  handle: "Ouy5517",
  alias: "咕咕嘎嘎",
  role: "HUMANOID RL & MOTION CONTROL · SUS",
  affiliation: "上海体育大学（双一流）",
  major: "数据科学与大数据技术 · 本科",
  email: "2081992898@qq.com",
  githubUrl: "https://github.com/Ouy5517",
  blogUrl: "https://ouy5517.github.io",
  avatar: "/assets/avatar-cat.png",
  heroEyebrow: "EMBODIED AI · HUMANOID MOTION CONTROL",
  heroTitleLines: ["Embodied motion,", "built for reality."],
  heroSummary:
    "我是 Ouy5517，上海体育大学（双一流）数据科学与大数据技术本科生。专注 Booster T1 (23-DoF) / T2 (31-DoF) 人形机器人全栈强化学习运控、全身动作模仿（AMP / World Model / BeyondMimic）、Sim2Sim/Sim2Real 部署与分层多智能体战术决策。",
  aboutHeadline: "Building reliable embodied control.",
  aboutSummary:
    "聚焦具身智能运动控制算法与实时系统落地：从动捕微分 IK 重定向、GPU 并行强化学习与多阶段课程，到接触冲量审计、ONNX 数值一致性门禁与 ROS 2 / C++17 实时部署，力求每一项控制策略都经得起跨仿真器与真机级延迟的检验。",
  visibilityNote:
    "说明：正在迭代中的人形机器人 RL 训练管线与核心运控研究仓库目前保持私有（Private）；下方呈现经原生 MuJoCo、RCSSServerMJ 与 ROS 2 部署验证的系统架构、基准数据及仿真回放。",
};

export const heroConstellationModes = [
  {
    id: "brain",
    label: "Neural Policy",
    caption: "World Model · Asymmetric PPO · LSGAN-GP AMP",
  },
  {
    id: "humanoid",
    label: "Humanoid Form",
    caption: "Booster T1 (23-DoF) · T2 (31-DoF) Whole-Body Control",
  },
  {
    id: "manifold",
    label: "Sim2Real Manifold",
    caption: "Domain Randomization · 7v7 Tactical Coordination",
  },
];

export const researchPillars = [
  {
    id: "research",
    index: "01",
    eyebrow: "01 · LOCOMOTION & AGILITY · PRIVATE STACK",
    headline: "Agile gait, directional kicking & omnidirectional recovery.",
    privateRepos: "booster-loco · booster · booster_sim2real",
    layout: "text-left",
    summary:
      "围绕 Booster T1（23-DoF，21 主动行走关节）与 T2（31-DoF）构建 50 Hz 纯本体历史观测（74×10 = 740D）不对称 Actor-Critic、128D LSGAN-GP AMP 仿生判别器与严格 XZ 镜像对称约束；覆盖地面摩擦 μ ∈ [0.4, 2.5]、质心与 PD 增益漂移、25/50 Hz 视觉与控制延迟、抗推力扰动及踝关节 17.2 Nm 安全力矩保护，通过接触冲量审计、SHA-256 资产校验与 PyTorch→ONNX→RCSSSMJ 数值一致性门禁（最大误差 7.87×10⁻⁶）。",
    metrics: [
      { value: "4.11 m/s", label: "T2 AMP v2 峰值冲刺 · 20 ms 延迟 4.4 m/s→0 稳停" },
      { value: "99.976%", label: "T1 四朝向全向起身（MJLab 4095/4096）" },
      { value: "12.75 m/s", label: "T1 助跑变向踢球峰速 · MAE 3.87° · 100% 站稳" },
      { value: "99.8%", label: "L3 物理障碍绕桩带球控球率 · 11.12 s 零碰撞" },
    ],
    media: [
      {
        id: "t2-amp-sprint",
        type: "video",
        src: "/assets/research/t2-walk-amp-sprint-v2.mp4",
        label: "BOOSTER T2 · AMP SPRINT V2",
        title: "Booster T2 多源仿生 AMP v2 高速冲刺",
        caption: "峰值 vx = 4.11 m/s · 20 ms 延迟 4.4 m/s → 0 急停稳停 · 24/24 零摔倒 · FD_136 -13.64%",
      },
      {
        id: "t1-rcss-walk",
        type: "video",
        src: "/assets/research/t1-walk-rcss-v2.mp4",
        label: "BOOSTER T1 · RCSS WALK V2",
        title: "Booster T1 全向敏捷步态与冲刺",
        caption: "1:1 对齐 rcsssmj 力矩与延迟 · 峰值 vx = 2.38 m/s · |wz| = 2.85 rad/s · omni17 & push 100% 生存",
      },
      {
        id: "t1-kick-rl",
        type: "video",
        src: "/assets/research/t1-kick-rcss-r3-1.mp4",
        label: "BOOSTER T1 · KICKRL R3.1",
        title: "Booster T1 双脚自适应全向踢球与助跑衔接",
        caption: "静态 ±90° 96.4% 干净 / MAE 3.97° · 助跑变向 16/16 零双触 · 出球峰值 10.61–12.75 m/s",
      },
      {
        id: "t1-pass-rl",
        type: "video",
        src: "/assets/research/t1-pass-rcss-pr1.mp4",
        label: "BOOSTER T1 · PASSRL PR1",
        title: "Booster T1 精准地滚传球控制",
        caption: "3/3 干净触球零摔倒 · 面向中短距直传的控速球速档位 3.45 / 5.05 / 7.03 m/s",
      },
      {
        id: "t1-dribble-dr2",
        type: "video",
        src: "/assets/research/t1-dribble-rcss-dr2.mp4",
        label: "BOOSTER T1 · DRIBBLERL DR2",
        title: "Booster T1 物理连续带球与 90°/180° 急转",
        caption: "纯本体物理接触连续控球 · 控球率 100% · 高动态急停变向零摔倒",
      },
      {
        id: "t1-dribble-obstacles",
        type: "video",
        src: "/assets/research/t1-dribble-obstacles.mp4",
        label: "BOOSTER T1 · L3 OBSTACLES",
        title: "Booster T1 物理障碍绕桩带球（L3 杂物场）",
        caption: "11.12 s 自主绕桩通关 · 控球率 99.8% · 机器人与球碰撞 0/0",
      },
      {
        id: "t1-getup-rl",
        type: "image",
        src: "/assets/research/t1-getup-rl.gif",
        label: "BOOSTER T1 · OMNIDIRECTIONAL GET-UP",
        title: "Booster T1 四方向全向 RL 起身（HoST 课程 + Anchor 防遗忘）",
        caption: "MJLab 四朝向 4095/4096 (99.976%) 成功 · 已接入 7v7 恢复状态机与守门员 DAgger 蒸馏",
        articleSlug: "humanoid-t1-getup-rl",
      },
    ],
  },
  {
    id: "imitation",
    index: "02",
    eyebrow: "02 · WHOLE-BODY IMITATION & RETARGETING",
    headline: "World-model imitation & 50 Hz differential IK.",
    privateRepos: "splendidmimic · booster_dance · DanceDB-BoosterT1-Retargeting · booster_deploy",
    layout: "media-left",
    summary:
      "打通从人体动捕到人形本体全身跟踪的完整数据与控制闭环：基于 MorphMimic 共享世界模型将 BONES-SEED 37 条 SOMA 动捕迁移至 Booster T2 并对齐电机扭矩-转速衰减与并联关节 Kd；在单卡 RTX 4070 SUPER 上以 8192 并行环境运行 BeyondMimic 长时舞蹈跟踪；配套 Mink 微分 IK 重定向管线与 FastAPI + Three.js 3D 运动学工作台。",
    metrics: [
      { value: "0.95 / 0.97", label: "MorphMimic 37 条动捕平均 / 中位回报 · 水平漂移 0.06 m" },
      { value: "32.68 s", label: "Isaac Lab 高动态长时舞蹈 0 跌倒 · 连杆位置误差 1.3 cm" },
      { value: "21,955", label: "DanceDB 50 Hz 标准轨迹帧 · +0.027 m 踝-鞋底防穿模" },
    ],
    media: [
      {
        id: "t2-morphmimic",
        type: "image",
        src: "/assets/research/t2-morphmimic-sim2sim.gif",
        label: "BOOSTER T2 · MORPHMIMIC SIM2SIM",
        title: "Booster T2 世界模型全身动作模仿（20 ms 延迟）",
        caption: "37 条 SOMA 动捕平均回报 0.95 / 中位 0.97 · 朝向误差 1.1° · 50 Hz 部署仿真 34/37 通过并导出 ROS 2 policy.onnx",
      },
      {
        id: "t1-dancedb-retargeting",
        type: "image",
        src: "/assets/research/t1-dancedb-retargeting.gif",
        label: "DANCEDB → BOOSTER T1 · MINK IK",
        title: "DanceDB 微分 IK 动作重定向（三机同台 50 Hz）",
        caption: "定制 T1/T2 骨骼映射、航向归一化与 50 Hz SLERP · 生成巴西战舞/萨尔萨/弗拉门戈 21,955 帧 · 工作台 14/14 E2E 通过",
      },
    ],
  },
  {
    id: "tactics",
    index: "03",
    eyebrow: "03 · MULTI-AGENT SYSTEMS & TACTICAL RL",
    headline: "Zero-ROS C++17 runtime & capability-aware tactics.",
    privateRepos: "robocup3d · soccer-tactics-ml",
    layout: "text-left",
    summary:
      "底层高动态技能之上是可验证的实时多智能体大脑：基于 ApolloCodebase 深度重构 RCSSServerMJ FIFA 7v7 零 ROS C++17 客户端（支持 T1/T2 双机型、ONNX Runtime C++ 推理、状态化行为树、卡尔曼滤波球预测、0.5 m 栅格 A*、9 字节 TDMA 与 SIGHUP 热重载）；并提出从底层实测 JSON 自动编码 91D/220D 能力画像（SkillProfile）的实体分块 MaskedHybridActorCritic 战术 RL 系统。",
    metrics: [
      { value: "0.084 ms", label: "Pure-CPU ONNX 战术策略 p99 推理延迟" },
      { value: "50.0%", label: "240 局跨 5 套真实底层总胜率（规则基线 24.6% · 非法动作 0.00%）" },
      { value: "+17.5 pp", label: "未见底层能力零样本泛化胜率增益（40.0% 胜率）" },
      { value: "88 / 88", label: "C++17 客户端 CTest 0 警告通过 · 外场 p95 提速 +75.4%" },
    ],
    media: [
      {
        id: "soccer-tactics-ui",
        type: "image",
        src: "/assets/research/soccer_tactics_ui.png",
        label: "SOCCER-TACTICS-ML · WORKBENCH",
        title: "能力感知型 7v7 分层战术 RL 推演平台",
        caption: "15 离散战术 + 2 维连续参数 + 物理硬掩码 + EPV 势能塑形 · 纯 CPU ONNX p99 延迟 0.084 ms",
      },
      {
        id: "soccer-tactics-benchmark",
        type: "image",
        src: "/assets/research/soccer_tactics_benchmark.png",
        label: "240-MATCH ABLATION BENCHMARK",
        title: "多底层能力消融实验基准测试（固定随机种子）",
        caption: "跨 5 套真实底层 Walk/Kick/Pass/GetUp 能力实测 · 未见底层能力较无能力消融 +17.5 pp、较规则基线 +18.8 pp",
      },
    ],
  },
];

export const architectureStages = [
  {
    step: "01",
    title: "Motion & Capability Priors",
    subtitle: "数据与先验表征",
    details: [
      "DanceDB / BONES-SEED (SMPL & BVH MoCap)",
      "Mink 微分 IK · +0.027 m 踝-鞋底防穿模 · 50 Hz SLERP",
      "128D XZ 镜像对称 AMP 专家状态转移库",
    ],
  },
  {
    step: "02",
    title: "GPU Parallel RL & World Model",
    subtitle: "大规模并行训练与课程设计",
    details: [
      "MJLab (MuJoCo Warp) 不对称 PPO + LSGAN-GP AMP",
      "Isaac Lab v2.3 (8192 Envs) BeyondMimic / MorphMimic 世界模型",
      "多阶段课程（HoST · Stage A→D2 · DAgger）与全要素 Sim2Real 域随机化",
    ],
  },
  {
    step: "03",
    title: "Audit & Parity Gate",
    subtitle: "物理一致性与可复现门禁",
    details: [
      "原生 MuJoCo & RCSSServerMJ 多随机种子自动基准套件",
      "接触冲量审计 · PyTorch → ONNX → C++ 数值一致性（max err 7.87e-6）",
      "Model Lineage · SHA-256 校验与一键可复现回滚",
    ],
  },
  {
    step: "04",
    title: "Real-Time Deployment & Brain",
    subtitle: "真机部署与分层决策",
    details: [
      "ROS 2 DDS Sim2Real（/low_state · /joint_ctrl · 17.2 Nm 安全力矩保护）",
      "Zero-ROS C++17 7v7 实时客户端（BT · Kalman · A* · TDMA · 88/88 CTest）",
      "能力感知型战术 RL（SkillProfile 220D → CPU ONNX 0.084 ms）",
    ],
  },
];

export const techStack = [
  {
    domain: "RL & Motion Control",
    items: [
      "PPO",
      "LSGAN-GP AMP",
      "DAgger",
      "MorphMimic",
      "BeyondMimic",
      "Curriculum Learning",
      "Domain Randomization",
      "Whole-Body PD Control",
      "Mink Differential IK",
    ],
  },
  {
    domain: "Simulation & Deployment",
    items: [
      "MJLab (MuJoCo Warp)",
      "MuJoCo",
      "Isaac Lab / Isaac Sim",
      "RSL-RL",
      "RCSSServerMJ",
      "ROS 2 DDS",
      "ONNX Runtime (Python & C++)",
      "TorchScript",
    ],
  },
  {
    domain: "Systems & Engineering",
    items: [
      "Python",
      "C++17",
      "CMake / CTest",
      "PyTorch",
      "CUDA",
      "Behavior Tree",
      "Kalman Filter",
      "A* Planning",
      "FastAPI",
      "Git LFS",
      "Pytest",
      "AI Agent Skills",
    ],
  },
];
```

- [ ] **Step 6: Run test to verify it passes**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: PASS (2 tests passing).

- [ ] **Step 7: Commit Task 1**

Run in PowerShell:
```powershell
git add package.json package-lock.json public/assets/research src/content/research.js tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "feat: add localized research media assets and embodied AI data module" }
```

---

### Task 2: Open-Source Projects Refresh & Content Ordering

**Files:**
- Create: `src/content/projects/project4-multi-agent.md`
- Create: `src/content/projects/cumcm-paper-writing.md`
- Create: `src/content/projects/nut65-driver.md`
- Modify: `src/content/projects/ventriloc-local-music-converter.md`
- Delete: `src/content/projects/vibe-coding-web-frontend-test.md`
- Modify: `src/content/content.js`
- Modify: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: `src/content/parse-value.js`, `scripts/sync-github-projects.mjs` (`extractRepository`).
- Produces (`src/content/content.js`):
  - `posts`: `Array<Post>` (sorted date descending)
  - `featuredPost`: `Post` (prefers `slug === "humanoid-t1-getup-rl"` or `featured === true`, fallback `posts[0]`)
  - `projects`: `Array<Project>` (sorted by numeric `order` ascending, then `githubUpdated` descending)
  - `categories`, `tags`, `findPost(slug)`

- [ ] **Step 1: Append failing tests for refreshed public projects and ordering to `tests/portfolio-refactor.test.mjs`**

Append to `tests/portfolio-refactor.test.mjs`:
```js
import { extractRepository } from "../scripts/sync-github-projects.mjs";
import { parseValue } from "../src/content/parse-value.js";

test("public projects directory contains the 4 curated GitHub-synced repositories in order", () => {
  const projectsDir = path.join(root, "src", "content", "projects");
  const files = fs.readdirSync(projectsDir).filter((file) => file.endsWith(".md")).sort();
  assert.deepEqual(files, [
    "cumcm-paper-writing.md",
    "nut65-driver.md",
    "project4-multi-agent.md",
    "ventriloc-local-music-converter.md",
  ]);

  const parsed = files.map((file) => {
    const raw = fs.readFileSync(path.join(projectsDir, file), "utf8");
    const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(match, `${file} must have Front Matter`);
    const fields = {};
    match[1].split(/\r?\n/).forEach((line) => {
      const m = line.match(/^([\w-]+):\s*(.*)$/);
      if (m && m[2]) fields[m[1]] = parseValue(m[2]);
    });
    assert.equal(fields.githubSync, true, `${file} must opt into githubSync`);
    const repo = extractRepository({ url: fields.url, name: fields.name }, "Ouy5517");
    assert.equal(repo?.owner, "Ouy5517");
    return { name: fields.name, order: Number(fields.order) };
  });

  parsed.sort((a, b) => a.order - b.order);
  assert.deepEqual(
    parsed.map((item) => item.name),
    [
      "project4_multi_agent",
      "cumcm-paper-writing",
      "nut65-driver",
      "ventriloc-local-music-converter",
    ],
  );
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL because `vibe-coding-web-frontend-test.md` still exists and the 3 new project markdown files do not exist yet.

- [ ] **Step 3: Create the 3 new project markdown files, update `ventriloc-local-music-converter.md`, delete `vibe-coding-web-frontend-test.md`, and update `src/content/content.js`**

Create `src/content/projects/project4-multi-agent.md`:
```markdown
---
name: project4_multi_agent
title: Booster T1 多机器人足球协同决策系统
description: "Booster T1 多机器人足球协同决策系统 — 软件工程短学期题目四"
detail: 基于 WorldState 构建 FSM 决策状态机（CHASE → DRIBBLE → PASS → SHOOT → BLOCK）、角色分配、2D/MuJoCo 3D 仿真、多角度射门精度实验与 Pytest 回归测试。
stack:
  - Python
  - MuJoCo
  - FSM
  - Pytest
url: https://github.com/Ouy5517/project4_multi_agent
status: 进行中
order: 1
featured: true
githubSync: true
githubStars: 2
githubForks: 0
githubUpdated: 2026-07-15
---

面向 Booster T1 人形机器人的多智能体足球协同决策原型，实现了传球、带球推进、射门、跑位与卡位等核心攻防逻辑与结构化决策日志。
```

Create `src/content/projects/cumcm-paper-writing.md`:
```markdown
---
name: cumcm-paper-writing
title: 数学建模论文写作 Agent Skill
description: "面向全国大学生数学建模竞赛（CUMCM）的自动化论文写作、数据核验与 LaTeX 交付 Agent Skill 工程。"
detail: 基于 SKILL.md 与 manifest.yaml 实现多任务资料路由、证据门禁契约测试及 CUMCMThesis + XeLaTeX 逐页版心与匿名元数据交付核查。
stack:
  - Python
  - AI Agent Skills
  - XeLaTeX
  - Pytest
url: https://github.com/Ouy5517/cumcm-paper-writing
status: 进行中
order: 2
featured: true
githubSync: true
githubStars: 1
githubForks: 0
githubUpdated: 2026-09-10
---

将数学建模论文写作、统计分析图表复现与 PDF 交付核验拆解为可验证的 Agent Skill 管线。
```

Create `src/content/projects/nut65-driver.md`:
```markdown
---
name: nut65-driver
title: Weikav NUT65 桌面键位与灯效驱动
description: "Weikav NUT65 desktop configurator & per-key lighting tool (Electron)"
detail: 面向 Weikav NUT65 客制化机械键盘的桌面端配置工具，提供可视化键位编排、单键 RGB 灯效控制与本地设备通信能力。
stack:
  - Electron
  - JavaScript
  - USB HID
url: https://github.com/Ouy5517/nut65-driver
status: 进行中
order: 3
featured: true
githubSync: true
githubStars: 0
githubForks: 0
githubUpdated: 2026-12-27
---

基于 Electron 构建的轻量级本地硬件配置工具，支持单键灯效与按键参数直观调校。
```

Update `src/content/projects/ventriloc-local-music-converter.md` (add `order: 4` right below `status: 进行中`):
```markdown
---
name: ventriloc-local-music-converter
title: Ventriloc 本地音乐转换器
description: "基于 Frida 的 QQ 音乐加密音频本地转换工具，支持 .mflac → .flac、.mgg → .ogg，并提供浏览器网页界面。"
detail: 使用 Python、Frida、JavaScript 和原生 HTTP 服务构建，支持浏览器上传、任务队列、转换进度与结果下载，并已作为本地桥接工具集成至本站 /tools。
stack:
  - Python
  - Frida
  - JavaScript
  - Local HTTP
url: https://github.com/Ouy5517/ventriloc-local-music-converter
status: 进行中
order: 4
featured: true
githubSync: true
githubStars: 1
githubForks: 0
githubUpdated: 2026-08-22
---

这个项目将原本依赖命令行的 QQ 音乐加密音频转换流程封装为本地网页工具，支持 `.mflac → .flac` 和 `.mgg → .ogg`。文件始终在本机处理，不上传云端；使用前需要运行 QQ 音乐并确保相关音频组件已加载。

项目借鉴了 [yllhwa/decrypt-mflac-frida](https://github.com/yllhwa/decrypt-mflac-frida) 的 QQ 音乐 Frida 解密思路，并在此基础上独立实现网页界面、任务队列、文件校验、中文文件名兼容和测试体系。
```

Delete `src/content/projects/vibe-coding-web-frontend-test.md`.

Update `src/content/content.js`:
```js
import { parseValue } from "./parse-value.js";

function parseMarkdown(raw) {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  let activeArray = null;
  match[1].split(/\r?\n/).forEach((line) => {
    const field = line.match(/^([\w-]+):\s*(.*)$/);
    const item = line.match(/^\s+-\s+(.*)$/);
    if (field) {
      activeArray = field[2] ? null : field[1];
      meta[field[1]] = field[2] ? parseValue(field[2]) : [];
    } else if (item && activeArray) {
      meta[activeArray].push(parseValue(item[1]));
    }
  });
  return { meta, body: match[2].trim() };
}

const postModules = import.meta.glob("./posts/*.md", { eager: true, query: "?raw", import: "default" });
const projectModules = import.meta.glob("./projects/*.md", { eager: true, query: "?raw", import: "default" });
const categoryImages = {
  "技术实践": "/assets/card-periwinkle.png",
  "经验分享": "/assets/card-violet.png",
  "杂项": "/assets/card-orchid.png",
};

export const posts = Object.values(postModules)
  .map((raw) => {
    const { meta, body } = parseMarkdown(raw);
    return {
      ...meta,
      image: meta.image || categoryImages[meta.category] || categoryImages["杂项"],
      body,
      tags: meta.tags || [],
      readingTime: Number(meta.readingTime || 1),
    };
  })
  .filter((post) => !post.draft)
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

export const featuredPost =
  posts.find((post) => post.slug === "humanoid-t1-getup-rl") ||
  posts.find((post) => post.featured) ||
  posts[0] ||
  null;

export const projects = Object.values(projectModules)
  .map((raw) => {
    const { meta, body } = parseMarkdown(raw);
    return {
      ...meta,
      order: Number.isFinite(Number(meta.order)) ? Number(meta.order) : 999,
      body,
      stack: meta.stack || [],
    };
  })
  .filter((project) => !project.draft)
  .sort((a, b) => a.order - b.order || String(b.githubUpdated || "").localeCompare(String(a.githubUpdated || "")));

export const categories = ["全部", "技术实践", "经验分享", "杂项"];
export const tags = ["全部", ...new Set(posts.flatMap((post) => post.tags))];

export function findPost(slug) {
  return posts.find((post) => post.slug === slug);
}
```

- [ ] **Step 4: Run tests to verify both new and existing GitHub project sync tests pass**

Run: `node --test tests/portfolio-refactor.test.mjs tests/github-project-sync.test.mjs`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit Task 2**

Run in PowerShell:
```powershell
git add src/content/content.js src/content/projects tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "feat: refresh public GitHub repositories and deterministic project ordering" }
```

---

### Task 3: Dala Void Design Tokens & Modular CSS Architecture

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/layout.css`
- Create: `src/styles/home.css`
- Create: `src/styles/articles.css`
- Create: `src/styles/toolbox.css`
- Create: `src/styles/index.css`
- Delete: `src/styles.css`
- Modify: `src/main.jsx`
- Modify: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: `@fontsource/inter/200.css`, `400.css`, `600.css`, `700.css`.
- Produces: CSS custom properties (`--color-void`, `--color-bone-white`, `--color-ash-gray`, `--color-silver-mist`, `--color-electric-iris`, `--color-saffron-spark`, `--color-deep-verdant`, `--font-ppneuemontreal`, `--text-*`, `--spacing-*`, `--radius-*`) and semantic class styles for Header, Footer, Hero, Constellation, Zigzag Pillars, MediaShowcase, Architecture, Projects, Articles, About, Toolbox.

- [ ] **Step 1: Add failing CSS design-token contract test to `tests/portfolio-refactor.test.mjs`**

Append to `tests/portfolio-refactor.test.mjs`:
```js
test("modular Dala design system defines void, electric iris, saffron spark, deep verdant and weight discipline", () => {
  const tokensCss = fs.readFileSync(path.join(root, "src", "styles", "tokens.css"), "utf8");
  const layoutCss = fs.readFileSync(path.join(root, "src", "styles", "layout.css"), "utf8");
  const homeCss = fs.readFileSync(path.join(root, "src", "styles", "home.css"), "utf8");

  assert.match(tokensCss, /--color-void:\s*#000000;/);
  assert.match(tokensCss, /--color-bone-white:\s*#ffffff;/);
  assert.match(tokensCss, /--color-ash-gray:\s*#9a9a9a;/);
  assert.match(tokensCss, /--color-silver-mist:\s*#bdbdbd;/);
  assert.match(tokensCss, /--color-electric-iris:\s*#8052ff;/);
  assert.match(tokensCss, /--color-saffron-spark:\s*#ffb829;/);
  assert.match(tokensCss, /--color-deep-verdant:\s*#15846e;/);
  assert.match(tokensCss, /font-feature-settings:\s*"ss01"\s*on;/);
  assert.match(tokensCss, /font-weight:\s*200;/);
  assert.match(layoutCss, /background:\s*var\(--color-electric-iris\);/);
  assert.match(homeCss, /border-radius:\s*var\(--radius-3xl\);/);
  assert.doesNotMatch(homeCss, /box-shadow:/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL with `ENOENT` reading `src/styles/tokens.css`.

- [ ] **Step 3: Create `src/styles/tokens.css`, `layout.css`, `home.css`, `articles.css`, `toolbox.css`, `index.css`, update `src/main.jsx`, and remove `src/styles.css`**

Create `src/styles/tokens.css`:
```css
:root {
  /* Colors */
  --color-void: #000000;
  --color-bone-white: #ffffff;
  --color-ash-gray: #9a9a9a;
  --color-silver-mist: #bdbdbd;
  --color-electric-iris: #8052ff;
  --color-saffron-spark: #ffb829;
  --color-deep-verdant: #15846e;

  /* Typography — Font Families */
  --font-ppneuemontreal: "PPNeueMontreal", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* Typography — Scale */
  --text-caption: 12px;
  --leading-caption: 1.5;
  --text-nav-label: 14px;
  --leading-nav-label: 1.2;
  --tracking-nav-label: 0.35px;
  --text-body: 18px;
  --leading-body: 1.5;
  --text-heading-2xs: 24px;
  --leading-heading-2xs: 1.25;
  --tracking-heading-2xs: -0.48px;
  --text-heading-xs: 27px;
  --leading-heading-xs: 1.05;
  --text-subheading: clamp(24px, 2.5vw, 36px);
  --leading-subheading: 1.2;
  --text-heading-sm: clamp(28px, 3vw, 42px);
  --leading-heading-sm: 1.15;
  --tracking-heading-sm: -0.04em;
  --text-heading: clamp(32px, 3.6vw, 48px);
  --leading-heading: 1.1;
  --tracking-heading: -0.035em;
  --text-heading-lg: clamp(40px, 5.4vw, 78px);
  --leading-heading-lg: 1.08;
  --tracking-heading-lg: -0.04em;
  --text-display: clamp(48px, 7.6vw, 113px);
  --leading-display: 1.04;
  --tracking-display: -0.04em;

  /* Typography — Weights */
  --font-weight-extralight: 200;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Spacing */
  --spacing-unit: 6px;
  --spacing-6: 6px;
  --spacing-12: 12px;
  --spacing-18: 18px;
  --spacing-24: 24px;
  --spacing-30: 30px;
  --spacing-36: 36px;
  --spacing-60: 60px;
  --spacing-96: 96px;
  --spacing-120: 120px;

  /* Layout */
  --page-max-width: 1280px;
  --page-gutter: clamp(20px, 4vw, 48px);

  /* Border Radius */
  --radius-3xl: 24px;
  --radius-pill: 22.5px;
  --radius-full: 9999px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  background: var(--color-void);
  color: var(--color-bone-white);
  font-family: var(--font-ppneuemontreal);
  font-feature-settings: "ss01" on;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--color-void);
  color: var(--color-bone-white);
  font-family: var(--font-ppneuemontreal);
  font-size: var(--text-body);
  font-weight: 200;
  line-height: var(--leading-body);
  overflow-x: hidden;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0;
  font-weight: var(--font-weight-regular);
  color: var(--color-bone-white);
}

p {
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

img,
video {
  display: block;
  max-width: 100%;
}

:focus-visible {
  outline: 2px solid var(--color-saffron-spark);
  outline-offset: 4px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

Create `src/styles/layout.css`:
```css
.site-app {
  position: relative;
  min-height: 100vh;
  background: var(--color-void);
  isolation: isolate;
}

.ambient-particles {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.site-content {
  position: relative;
  z-index: 1;
}

.page-shell {
  width: min(var(--page-max-width), 100% - var(--page-gutter) * 2);
  margin-inline: auto;
}

/* Header */
.site-header {
  width: min(var(--page-max-width), 100% - var(--page-gutter) * 2);
  margin-inline: auto;
  padding: var(--spacing-30) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-24);
  background: transparent;
  position: relative;
  z-index: 20;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-12);
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  color: var(--color-bone-white);
  flex-shrink: 0;
}

.brand-mark {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.site-nav-group {
  display: flex;
  align-items: center;
  gap: var(--spacing-36);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-30);
}

.nav-item {
  background: transparent;
  border: 0;
  padding: var(--spacing-6) 0;
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-ash-gray);
  transition: color 180ms ease;
}

.nav-item:hover,
.nav-item.is-active {
  color: var(--color-bone-white);
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 0;
  padding: var(--spacing-6);
  color: var(--color-bone-white);
}

/* Eyebrow & Shared Actions */
.eyebrow {
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-saffron-spark);
}

.primary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-12);
  border: 0;
  border-radius: var(--radius-pill);
  padding: 14.4px 20px;
  background: var(--color-electric-iris);
  color: var(--color-bone-white);
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  transition: opacity 180ms ease, transform 180ms ease;
}

.primary-button:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
}

.primary-button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.ghost-link,
.arrow-link,
.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  background: transparent;
  border: 0;
  padding: var(--spacing-6) 0;
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-regular);
  line-height: var(--leading-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-ash-gray);
  transition: color 180ms ease;
}

.ghost-link:hover,
.arrow-link:hover,
.back-link:hover {
  color: var(--color-bone-white);
}

.arrow-link.is-accent {
  color: var(--color-saffron-spark);
}

.arrow-link.is-accent:hover {
  color: var(--color-bone-white);
}

/* Carousel Indicator Dots (Dala 8px violet dot) */
.carousel-dots {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-12);
}

.carousel-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.24);
  transition: background-color 180ms ease, transform 180ms ease;
}

.carousel-dot:hover {
  background: rgba(255, 255, 255, 0.55);
}

.carousel-dot.is-active {
  background: var(--color-electric-iris);
  transform: scale(1.25);
}

/* Footer */
.site-footer {
  width: min(var(--page-max-width), 100% - var(--page-gutter) * 2);
  margin-inline: auto;
  padding: var(--spacing-60) 0 var(--spacing-60);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-24);
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash-gray);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-24);
}

.footer-links a,
.footer-links button {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  background: transparent;
  border: 0;
  padding: 0;
  color: var(--color-ash-gray);
  font-size: var(--text-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  transition: color 180ms ease;
}

.footer-links a:hover,
.footer-links button:hover {
  color: var(--color-bone-white);
}

/* Not Found */
.not-found-shell {
  padding: var(--spacing-120) 0;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
}

.not-found-shell h1 {
  font-size: var(--text-heading-lg);
  line-height: var(--leading-heading-lg);
  letter-spacing: var(--tracking-heading-lg);
}

.not-found-shell p:not(.eyebrow) {
  color: var(--color-silver-mist);
}

@media (max-width: 900px) {
  .site-nav-group {
    position: fixed;
    inset: 0;
    background: var(--color-void);
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: var(--spacing-96) var(--page-gutter);
    gap: var(--spacing-36);
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms ease;
    z-index: 30;
  }

  .site-nav-group.is-open {
    opacity: 1;
    pointer-events: auto;
  }

  .nav-links {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-24);
  }

  .nav-item {
    font-size: var(--text-heading-2xs);
    font-weight: var(--font-weight-regular);
    letter-spacing: var(--tracking-heading-2xs);
  }

  .menu-toggle {
    display: inline-flex;
    position: relative;
    z-index: 40;
  }
}
```

Create `src/styles/home.css`:
```css
/* Hero */
.hero-section {
  padding: var(--spacing-36) 0 var(--spacing-96);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--spacing-60);
  min-height: clamp(540px, 76vh, 780px);
}

.hero-copy-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-30);
}

.hero-title {
  font-size: var(--text-display);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-display);
  color: var(--color-bone-white);
}

.hero-title span {
  display: block;
}

.hero-body {
  max-width: 500px;
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
  line-height: var(--leading-body);
  color: var(--color-silver-mist);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-30);
  padding-top: var(--spacing-6);
}

.constellation-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-24);
}

.constellation-viewport {
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: 620px;
  position: relative;
}

.constellation-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.constellation-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-12);
  text-align: center;
}

.constellation-caption {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--tracking-nav-label);
  color: var(--color-ash-gray);
  text-transform: uppercase;
}

.constellation-caption strong {
  color: var(--color-bone-white);
  font-weight: var(--font-weight-semibold);
}

/* Research Pillars (Asymmetric Zigzag) */
.void-section {
  padding: var(--spacing-96) 0;
}

.pillar-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  align-items: center;
  gap: var(--spacing-60);
}

.pillar-grid.is-media-left {
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
}

.pillar-grid.is-media-left .pillar-copy {
  order: 2;
}

.pillar-grid.is-media-left .pillar-media {
  order: 1;
}

.pillar-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
}

.section-title {
  font-size: var(--text-heading);
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
  color: var(--color-bone-white);
}

.section-title-lg {
  font-size: var(--text-heading-lg);
  line-height: var(--leading-heading-lg);
  letter-spacing: var(--tracking-heading-lg);
}

.pillar-repos {
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--color-ash-gray);
}

.pillar-summary {
  max-width: 540px;
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
  line-height: var(--leading-body);
  color: var(--color-silver-mist);
}

.metric-stream {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-24) var(--spacing-30);
  padding-top: var(--spacing-12);
}

.metric-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.metric-value {
  font-size: var(--text-subheading);
  font-weight: var(--font-weight-regular);
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--color-saffron-spark);
}

.metric-label {
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-extralight);
  line-height: 1.45;
  color: var(--color-silver-mist);
}

/* Floating Media Showcase */
.media-showcase {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
}

.media-frame {
  position: relative;
  border-radius: var(--radius-3xl);
  overflow: hidden;
  background: var(--color-void);
  aspect-ratio: 16 / 10;
}

.media-element {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-3xl);
}

.media-element.is-contain {
  object-fit: contain;
}

.media-playback-toggle {
  position: absolute;
  right: var(--spacing-18);
  bottom: var(--spacing-18);
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  border: 0;
  border-radius: var(--radius-full);
  padding: 8px 14px;
  background: rgba(0, 0, 0, 0.72);
  color: var(--color-bone-white);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
}

.media-meta {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.media-kicker {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-electric-iris);
}

.media-title {
  font-size: var(--text-heading-2xs);
  line-height: var(--leading-heading-2xs);
  letter-spacing: var(--tracking-heading-2xs);
  color: var(--color-bone-white);
}

.media-caption {
  font-size: 15px;
  font-weight: var(--font-weight-extralight);
  line-height: 1.5;
  color: var(--color-silver-mist);
}

.media-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-18);
  padding-top: var(--spacing-6);
}

.media-selector-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-6) var(--spacing-18);
}

.media-selector-btn {
  background: transparent;
  border: 0;
  padding: 4px 0;
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-ash-gray);
  transition: color 180ms ease;
}

.media-selector-btn:hover,
.media-selector-btn.is-active {
  color: var(--color-saffron-spark);
}

/* Architecture & Stack */
.architecture-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: var(--spacing-96);
  align-items: start;
}

.section-intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-18);
  margin-bottom: var(--spacing-60);
}

.section-intro-split {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-24);
  margin-bottom: var(--spacing-60);
}

.section-intro-split > div {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.pipeline-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-36);
}

.pipeline-stage {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: var(--spacing-24);
  align-items: start;
}

.pipeline-step {
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  color: var(--color-saffron-spark);
  padding-top: 6px;
}

.pipeline-body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.pipeline-body h3 {
  font-size: var(--text-heading-xs);
  line-height: 1.15;
}

.pipeline-subtitle {
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.pipeline-details {
  list-style: none;
  margin: var(--spacing-6) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  color: var(--color-silver-mist);
  font-size: 16px;
  font-weight: var(--font-weight-extralight);
}

.stack-column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-36);
  padding-top: var(--spacing-12);
}

.stack-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.stack-group h3 {
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-saffron-spark);
}

.stack-items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-12) var(--spacing-24);
}

.stack-items span {
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
  color: var(--color-bone-white);
}

/* Open-Source Repositories (Borderless Rows) */
.repo-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-60);
}

.repo-row {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: var(--spacing-36);
  align-items: start;
}

.repo-head {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.repo-meta-line {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-electric-iris);
}

.repo-title {
  font-size: var(--text-subheading);
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.repo-slug {
  font-family: var(--font-mono);
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.repo-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-18);
}

.repo-desc {
  color: var(--color-bone-white);
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
}

.repo-detail {
  color: var(--color-silver-mist);
  font-size: 16px;
  font-weight: var(--font-weight-extralight);
}

.repo-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-18);
  font-size: var(--text-nav-label);
  color: var(--color-saffron-spark);
}

.repo-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-12) var(--spacing-18);
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-ash-gray);
}

/* Featured Writing */
.writing-spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: var(--spacing-60);
  align-items: start;
  margin-bottom: var(--spacing-60);
}

.spotlight-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
}

.spotlight-title {
  font-size: var(--text-heading-sm);
  line-height: var(--leading-heading-sm);
  letter-spacing: var(--tracking-heading-sm);
}

.spotlight-title-btn {
  background: transparent;
  border: 0;
  padding: 0;
  text-align: left;
  color: var(--color-bone-white);
  transition: color 180ms ease;
}

.spotlight-title-btn:hover {
  color: var(--color-saffron-spark);
}

.spotlight-excerpt {
  max-width: 560px;
  color: var(--color-silver-mist);
  font-weight: var(--font-weight-extralight);
}

.spotlight-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-18);
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.notes-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
}

.note-row {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: var(--spacing-24);
  background: transparent;
  border: 0;
  padding: var(--spacing-12) 0;
  text-align: left;
  color: var(--color-bone-white);
  transition: color 180ms ease;
}

.note-row:hover strong {
  color: var(--color-saffron-spark);
}

.note-row span {
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.note-row strong {
  font-size: var(--text-heading-2xs);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--tracking-heading-2xs);
  transition: color 180ms ease;
}

.note-row em {
  font-style: normal;
  font-size: var(--text-caption);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-ash-gray);
}

/* About & Contact (Dala Team Member Card Pattern) */
.about-grid {
  display: grid;
  grid-template-columns: minmax(260px, 340px) minmax(0, 1fr);
  gap: var(--spacing-96);
  align-items: start;
}

.profile-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-18);
}

.profile-portrait {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: var(--radius-3xl);
}

.profile-role {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-regular);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-electric-iris);
}

.profile-name {
  font-size: var(--text-heading-xs);
  line-height: var(--leading-heading-xs);
  color: var(--color-bone-white);
}

.profile-affiliation {
  font-size: var(--text-nav-label);
  color: var(--color-silver-mist);
}

.profile-socials {
  display: flex;
  align-items: center;
  gap: var(--spacing-18);
  color: var(--color-ash-gray);
}

.profile-socials a {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  font-size: var(--text-nav-label);
  transition: color 180ms ease;
}

.profile-socials a:hover {
  color: var(--color-bone-white);
}

.about-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-24);
}

.about-body {
  max-width: 600px;
  color: var(--color-silver-mist);
  font-weight: var(--font-weight-extralight);
}

.about-visibility {
  max-width: 600px;
  font-size: 15px;
  font-weight: var(--font-weight-extralight);
  color: var(--color-ash-gray);
}

.about-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-30);
  padding-top: var(--spacing-12);
}

@media (max-width: 960px) {
  .hero-grid,
  .pillar-grid,
  .pillar-grid.is-media-left,
  .architecture-grid,
  .repo-row,
  .writing-spotlight,
  .about-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-36);
  }

  .pillar-grid.is-media-left .pillar-copy,
  .pillar-grid.is-media-left .pillar-media {
    order: initial;
  }

  .constellation-viewport {
    max-height: 380px;
  }

  .void-section {
    padding: var(--spacing-60) 0;
  }

  .note-row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-6);
  }
}

@media (max-width: 600px) {
  .metric-stream {
    grid-template-columns: minmax(0, 1fr);
  }
}
```

Create `src/styles/articles.css`:
```css
/* Article Library */
.library-shell,
.article-shell {
  padding: var(--spacing-36) 0 var(--spacing-96);
}

.library-hero {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
  max-width: 720px;
  margin-bottom: var(--spacing-60);
}

.library-hero h1 {
  font-size: var(--text-heading-lg);
  line-height: var(--leading-heading-lg);
  letter-spacing: var(--tracking-heading-lg);
}

.library-hero p:not(.eyebrow) {
  color: var(--color-silver-mist);
}

.library-tools {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  margin-bottom: var(--spacing-60);
}

.search-box {
  display: flex;
  align-items: center;
  gap: var(--spacing-12);
  max-width: 560px;
  padding: var(--spacing-12) 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  color: var(--color-ash-gray);
}

.search-box:focus-within {
  border-bottom-color: var(--color-saffron-spark);
  color: var(--color-bone-white);
}

.search-box input {
  flex: 1;
  background: transparent;
  border: 0;
  outline: none;
  color: var(--color-bone-white);
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
}

.search-box input::placeholder {
  color: var(--color-ash-gray);
}

.search-box kbd {
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--color-ash-gray);
}

.filter-row {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-12) var(--spacing-24);
}

.filter-group > span {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-saffron-spark);
}

.filter-chip {
  background: transparent;
  border: 0;
  padding: 4px 0;
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-regular);
  color: var(--color-ash-gray);
  transition: color 180ms ease;
}

.filter-chip:hover {
  color: var(--color-bone-white);
}

.filter-chip.is-active {
  color: var(--color-bone-white);
  text-decoration: underline;
  text-decoration-color: var(--color-electric-iris);
  text-underline-offset: 6px;
}

.library-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-60) var(--spacing-36);
  margin-bottom: var(--spacing-96);
}

.post-card-hit {
  width: 100%;
  background: transparent;
  border: 0;
  padding: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.post-image-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-3xl);
  overflow: hidden;
  background: var(--color-void);
}

.post-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms ease;
}

.post-card-hit:hover .post-image-wrap img {
  transform: scale(1.03);
}

.post-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.post-content .meta {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-saffron-spark);
}

.post-content h3 {
  font-size: var(--text-heading-xs);
  line-height: 1.2;
}

.post-content p:not(.meta) {
  color: var(--color-silver-mist);
  font-size: 16px;
  font-weight: var(--font-weight-extralight);
}

.card-read {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  font-size: var(--text-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-bone-white);
}

.empty-state {
  padding: var(--spacing-60) 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-18);
  color: var(--color-silver-mist);
}

.archive-section {
  padding-top: var(--spacing-36);
}

.archive-group {
  margin-top: var(--spacing-36);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.archive-group h3 {
  font-size: var(--text-subheading);
  color: var(--color-saffron-spark);
}

.archive-row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--spacing-24);
  background: transparent;
  border: 0;
  padding: var(--spacing-12) 0;
  text-align: left;
  color: var(--color-bone-white);
}

.archive-row:hover strong {
  color: var(--color-saffron-spark);
}

.archive-row span,
.archive-row em {
  font-style: normal;
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.archive-row strong {
  font-size: var(--text-body);
  font-weight: var(--font-weight-regular);
  transition: color 180ms ease;
}

/* Article Detail */
.article-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-24);
  margin: var(--spacing-30) 0 var(--spacing-36);
  max-width: 900px;
}

.article-header h1 {
  font-size: var(--text-heading);
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
}

.article-lede {
  font-size: 20px;
  font-weight: var(--font-weight-extralight);
  color: var(--color-silver-mist);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-24);
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.article-meta span {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
}

.article-cover {
  width: 100%;
  max-height: 460px;
  object-fit: cover;
  border-radius: var(--radius-3xl);
  margin-bottom: var(--spacing-60);
}

.article-media {
  margin-bottom: var(--spacing-60);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-30);
}

.article-media-heading {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.article-media-heading h2 {
  font-size: var(--text-subheading);
}

.article-media-heading p:not(.eyebrow) {
  color: var(--color-silver-mist);
}

.article-video-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-36);
}

.article-video-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.article-video-frame {
  border-radius: var(--radius-3xl);
  overflow: hidden;
  background: var(--color-void);
}

.article-video-frame video {
  width: 100%;
  display: block;
}

.article-video-label {
  font-size: var(--text-caption);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  color: var(--color-electric-iris);
}

.article-video-card figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.article-video-card figcaption strong {
  font-size: var(--text-heading-2xs);
  font-weight: var(--font-weight-regular);
}

.article-video-card figcaption p:not(.article-video-label) {
  color: var(--color-silver-mist);
  font-size: 15px;
}

.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: var(--spacing-60);
  align-items: start;
}

.article-sidebar {
  position: sticky;
  top: var(--spacing-36);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.article-toc {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

.article-toc a {
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
  transition: color 180ms ease;
}

.article-toc a:hover {
  color: var(--color-bone-white);
}

.article-toc a.toc-sub {
  padding-left: var(--spacing-18);
  font-size: 13px;
}

/* Markdown Body */
.markdown-body {
  font-size: var(--text-body);
  font-weight: var(--font-weight-extralight);
  line-height: 1.75;
  color: var(--color-silver-mist);
}

.markdown-body h2 {
  margin-top: var(--spacing-60);
  margin-bottom: var(--spacing-18);
  font-size: var(--text-subheading);
  line-height: 1.2;
  color: var(--color-bone-white);
}

.markdown-body h3 {
  margin-top: var(--spacing-36);
  margin-bottom: var(--spacing-12);
  font-size: var(--text-heading-2xs);
  color: var(--color-bone-white);
}

.markdown-body p,
.markdown-body ul,
.markdown-body ol,
.markdown-body blockquote {
  margin-bottom: var(--spacing-24);
}

.markdown-body strong {
  color: var(--color-bone-white);
  font-weight: var(--font-weight-semibold);
}

.markdown-body a {
  color: var(--color-saffron-spark);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.markdown-body blockquote {
  margin-left: 0;
  padding-left: var(--spacing-24);
  border-left: 2px solid var(--color-electric-iris);
  color: var(--color-bone-white);
}

.markdown-body table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: var(--spacing-30);
  font-size: 15px;
}

.markdown-body th,
.markdown-body td {
  text-align: left;
  padding: var(--spacing-12) var(--spacing-18) var(--spacing-12) 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.markdown-body th {
  color: var(--color-saffron-spark);
  font-weight: var(--font-weight-semibold);
}

.inline-code {
  font-family: var(--font-mono);
  font-size: 0.88em;
  color: var(--color-saffron-spark);
}

.code-block {
  margin: var(--spacing-24) 0;
  border-radius: var(--radius-3xl);
  background: rgba(255, 255, 255, 0.04);
  padding: var(--spacing-18) var(--spacing-24);
  overflow-x: auto;
}

.code-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-12);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  text-transform: uppercase;
  color: var(--color-ash-gray);
}

.code-toolbar button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 0;
  color: var(--color-saffron-spark);
  font-size: var(--text-caption);
}

.code-block pre {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.65;
  color: var(--color-bone-white);
}

.katex-display {
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--spacing-12) 0;
  color: var(--color-bone-white);
}

.article-neighbors {
  margin-top: var(--spacing-96);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-30);
}

.article-neighbors button {
  background: transparent;
  border: 0;
  padding: var(--spacing-12) 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
}

.article-neighbors button:last-child {
  text-align: right;
  align-items: flex-end;
}

.article-neighbors span {
  font-size: var(--text-caption);
  text-transform: uppercase;
  letter-spacing: var(--tracking-nav-label);
  color: var(--color-saffron-spark);
}

.article-neighbors strong {
  font-size: var(--text-heading-2xs);
  font-weight: var(--font-weight-regular);
  color: var(--color-bone-white);
}

@media (max-width: 960px) {
  .library-grid,
  .article-video-grid,
  .article-layout,
  .article-neighbors {
    grid-template-columns: minmax(0, 1fr);
  }

  .article-sidebar {
    position: static;
  }

  .archive-row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-6);
  }
}
```

Create `src/styles/toolbox.css`:
```css
/* Void-styled Local Toolbox (/tools & /tools/qq-music-converter) */
.tool-shell {
  padding: var(--spacing-36) 0 var(--spacing-96);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-36);
}

.toolbox-hero,
.tool-page-hero {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
  max-width: 680px;
}

.toolbox-hero h1,
.tool-page-hero h1 {
  font-size: var(--text-heading-lg);
  line-height: var(--leading-heading-lg);
  letter-spacing: var(--tracking-heading-lg);
}

.toolbox-hero p:not(.eyebrow),
.tool-page-hero p:not(.eyebrow) {
  color: var(--color-silver-mist);
}

.toolbox-grid {
  display: grid;
  grid-template-columns: minmax(0, 620px);
  gap: var(--spacing-36);
}

.tool-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-18);
  padding: var(--spacing-24) 0;
  background: transparent;
}

.tool-card-icon {
  color: var(--color-electric-iris);
}

.tool-card h2 {
  font-size: var(--text-subheading);
}

.tool-card > p:not(.eyebrow),
.tool-muted,
.tool-local-note,
.tool-empty {
  color: var(--color-silver-mist);
  font-size: 16px;
}

.tool-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-18);
  font-family: var(--font-mono);
  font-size: var(--text-caption);
  color: var(--color-saffron-spark);
}

.tool-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-18);
  padding: var(--spacing-18) 0;
  color: var(--color-bone-white);
}

.tool-status.is-online svg {
  color: var(--color-deep-verdant);
}

.tool-status.is-offline svg {
  color: var(--color-saffron-spark);
}

.tool-status > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tool-status strong {
  font-weight: var(--font-weight-semibold);
}

.tool-status span {
  font-size: 15px;
  color: var(--color-silver-mist);
}

.tool-status-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-24);
  margin-left: auto;
}

.tool-status-actions a,
.tool-text-button {
  background: transparent;
  border: 0;
  padding: 0;
  color: var(--color-saffron-spark);
  font-size: var(--text-nav-label);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
}

.tool-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: var(--spacing-60);
  align-items: start;
}

.tool-converter-card {
  width: 100%;
  padding: 0;
}

.tool-dropzone {
  width: 100%;
  border-radius: var(--radius-3xl);
  padding: var(--spacing-36) var(--spacing-24);
  border: 1px dashed rgba(255, 255, 255, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-12);
  text-align: center;
  color: var(--color-bone-white);
  cursor: pointer;
  transition: border-color 180ms ease;
}

.tool-dropzone:hover {
  border-color: var(--color-electric-iris);
}

.tool-dropzone span {
  font-size: var(--text-nav-label);
  color: var(--color-ash-gray);
}

.tool-file-button {
  margin-top: var(--spacing-6);
  color: var(--color-saffron-spark);
  font-size: var(--text-nav-label);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-nav-label);
  text-transform: uppercase;
  cursor: pointer;
}

.tool-notice {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  color: var(--color-saffron-spark);
  font-size: 15px;
}

.tool-queue-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--spacing-12);
}

.tool-queue-header h3 {
  font-size: var(--text-heading-2xs);
}

.tool-queue {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
}

.tool-queue-item {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--spacing-18);
  padding: var(--spacing-12) 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.tool-file-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-12);
  min-width: 0;
}

.tool-file-meta > div {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tool-file-meta strong {
  font-weight: var(--font-weight-regular);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tool-file-meta span {
  font-size: var(--text-caption);
  color: var(--color-ash-gray);
}

.tool-job-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: var(--text-nav-label);
  color: var(--color-silver-mist);
}

.tool-job-meta small {
  color: var(--color-saffron-spark);
}

.tool-progress {
  width: 100%;
  height: 4px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.tool-progress span {
  display: block;
  height: 100%;
  background: var(--color-electric-iris);
}

.tool-item-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-12);
}

.tool-item-actions a,
.tool-item-actions button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: 0;
  color: var(--color-saffron-spark);
  font-size: var(--text-nav-label);
}

.tool-instructions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-18);
  color: var(--color-silver-mist);
  font-size: 16px;
}

.tool-instructions h2 {
  font-size: var(--text-heading-xs);
}

.tool-instructions ol {
  margin: 0;
  padding-left: var(--spacing-24);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
}

@media (max-width: 900px) {
  .tool-layout,
  .tool-queue-item {
    grid-template-columns: minmax(0, 1fr);
  }

  .tool-status-actions {
    margin-left: 0;
  }
}
```

Create `src/styles/index.css`:
```css
@import "./tokens.css";
@import "./layout.css";
@import "./home.css";
@import "./articles.css";
@import "./toolbox.css";
```

Update `src/main.jsx`:
```jsx
import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/inter/200.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import { App } from "./App.jsx";
import "./styles/index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

Delete `src/styles.css`.

- [ ] **Step 4: Run test to verify CSS contract passes**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: PASS (3 tests passing).

- [ ] **Step 5: Commit Task 3**

Run in PowerShell:
```powershell
git add src/styles src/main.jsx src/styles.css tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "feat: build Dala void design tokens and modular CSS architecture" }
```

---

### Task 4: Core Visual & Interactive Components

**Files:**
- Create: `src/components/BrandMark.jsx`
- Create: `src/components/SiteFooter.jsx`
- Create: `src/components/ConstellationCanvas.jsx`
- Create: `src/components/AmbientParticles.jsx`
- Create: `src/components/MediaShowcase.jsx`
- Modify: `src/components/SiteHeader.jsx`
- Modify: `src/components/ArrowLink.jsx`
- Modify: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: `src/content/research.js` (`heroConstellationModes`, `profile`).
- Produces:
  - `BrandMark()` — sharp angular `#8052ff → #15846e` SVG triangle mark + `Ouy5517` wordmark.
  - `SiteHeader({ onNavigate, pathname })` — transparent void header with `RESEARCH`, `PIPELINE`, `PROJECTS`, `ARTICLES`, `ABOUT` + singular `CONTACT` pill button.
  - `SiteFooter({ onNavigate })` — void footer with `Articles`, `Tools`, `RSS`, `GitHub`, `Back to Top`.
  - `ArrowLink({ children, onClick, href, accent })` — ghost link with arrow icon.
  - `ConstellationCanvas()` — SSR-safe 2D Canvas outlined-triangle particle constellation morphing across `brain` / `humanoid` / `manifold` with `8px` `#8052ff` carousel dots.
  - `AmbientParticles()` — SSR-safe subtle floating outlined-triangle background canvas.
  - `MediaShowcase({ items, onNavigate })` — floating `24px`-rounded video/image showcase with `8px` violet carousel dots, inline clip selector, pause/play toggle, and optional `READ FULL NOTE →` article link.

- [ ] **Step 1: Add failing SSR component tests to `tests/portfolio-refactor.test.mjs`**

Append to `tests/portfolio-refactor.test.mjs`:
```js
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let viteServer;

async function loadFrontendModule(pathname) {
  if (!viteServer) {
    viteServer = await createServer({
      optimizeDeps: { noDiscovery: true },
      server: { middlewareMode: true },
    });
  }
  return viteServer.ssrLoadModule(pathname);
}

test.after(async () => {
  await viteServer?.close();
});

test("renders void SiteHeader, SiteFooter, ConstellationCanvas, and MediaShowcase cleanly in SSR", async () => {
  const { SiteHeader } = await loadFrontendModule("/src/components/SiteHeader.jsx");
  const { SiteFooter } = await loadFrontendModule("/src/components/SiteFooter.jsx");
  const { ConstellationCanvas } = await loadFrontendModule("/src/components/ConstellationCanvas.jsx");
  const { MediaShowcase } = await loadFrontendModule("/src/components/MediaShowcase.jsx");

  const headerHtml = renderToStaticMarkup(createElement(SiteHeader, { onNavigate: () => {}, pathname: "/" }));
  assert.match(headerHtml, /Ouy5517/);
  assert.match(headerHtml, /RESEARCH/);
  assert.match(headerHtml, /PIPELINE/);
  assert.match(headerHtml, /PROJECTS/);
  assert.match(headerHtml, /ARTICLES/);
  assert.match(headerHtml, /CONTACT/);

  const footerHtml = renderToStaticMarkup(createElement(SiteFooter, { onNavigate: () => {} }));
  assert.match(footerHtml, /咕咕嘎嘎/);
  assert.match(footerHtml, /Tools/);
  assert.match(footerHtml, /feed\.xml/);

  const constellationHtml = renderToStaticMarkup(createElement(ConstellationCanvas));
  assert.match(constellationHtml, /<canvas/);
  assert.match(constellationHtml, /Neural Policy/);
  assert.equal((constellationHtml.match(/carousel-dot/g) || []).length >= 3, true);

  const mediaHtml = renderToStaticMarkup(
    createElement(MediaShowcase, { items: researchPillars[0].media, onNavigate: () => {} }),
  );
  assert.match(mediaHtml, /<video/);
  assert.match(mediaHtml, /Booster T2 多源仿生 AMP v2 高速冲刺/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL because `SiteFooter.jsx`, `ConstellationCanvas.jsx`, and `MediaShowcase.jsx` do not exist yet.

- [ ] **Step 3: Implement all 7 components in `src/components/`**

Create `src/components/BrandMark.jsx`:
```jsx
import { useId } from "react";

export function BrandMark() {
  const gradientId = useId();
  return (
    <span className="brand-lockup">
      <svg className="brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8052ff" />
            <stop offset="100%" stopColor="#15846e" />
          </linearGradient>
        </defs>
        <polygon points="14,2 26,24 2,24" stroke={`url(#${gradientId})`} strokeWidth="2.2" fill="none" />
        <polygon points="14,9 20.5,21 7.5,21" fill={`url(#${gradientId})`} fillOpacity="0.85" />
      </svg>
      <span>Ouy5517</span>
    </span>
  );
}
```

Update `src/components/ArrowLink.jsx`:
```jsx
import { ArrowRight } from "@phosphor-icons/react";

export function ArrowLink({ children, onClick, href, accent = false }) {
  const className = accent ? "arrow-link is-accent" : "arrow-link";
  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        <span>{children}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    );
  }
  return (
    <button className={className} type="button" onClick={onClick}>
      <span>{children}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
}
```

Update `src/components/SiteHeader.jsx`:
```jsx
import { List, X } from "@phosphor-icons/react";
import { useState } from "react";
import { BrandMark } from "./BrandMark.jsx";

export function SiteHeader({ onNavigate, pathname = "/" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (path) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  const goSection = (id) => {
    setMenuOpen(false);
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      onNavigate("/");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
      return;
    }
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isArticles = pathname.startsWith("/articles") || pathname === "/archive";

  return (
    <header className="site-header">
      <a
        href="/"
        aria-label="Ouy5517 首页"
        onClick={(event) => {
          event.preventDefault();
          navigate("/");
        }}
      >
        <BrandMark />
      </a>

      <div className={menuOpen ? "site-nav-group is-open" : "site-nav-group"}>
        <nav className="nav-links" aria-label="主导航">
          <button className="nav-item" type="button" onClick={() => goSection("research")}>
            RESEARCH
          </button>
          <button className="nav-item" type="button" onClick={() => goSection("architecture")}>
            PIPELINE
          </button>
          <button className="nav-item" type="button" onClick={() => goSection("projects")}>
            PROJECTS
          </button>
          <button
            className={isArticles ? "nav-item is-active" : "nav-item"}
            type="button"
            onClick={() => navigate("/articles")}
          >
            ARTICLES
          </button>
          <button className="nav-item" type="button" onClick={() => goSection("about")}>
            ABOUT
          </button>
        </nav>

        <button className="primary-button" type="button" onClick={() => goSection("about")}>
          CONTACT
        </button>
      </div>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={24} /> : <List size={24} />}
      </button>
    </header>
  );
}
```

Create `src/components/SiteFooter.jsx`:
```jsx
import { ArrowUp, GithubLogo } from "@phosphor-icons/react";
import { profile } from "../content/research.js";

export function SiteFooter({ onNavigate }) {
  const scrollTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <span>
        © 2026 {profile.handle} · {profile.alias}
      </span>
      <div className="footer-links">
        <button type="button" onClick={() => onNavigate("/articles")}>
          Articles
        </button>
        <button type="button" onClick={() => onNavigate("/tools")}>
          Tools
        </button>
        <a href="/feed.xml" target="_blank" rel="noreferrer">
          RSS
        </a>
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">
          <GithubLogo size={15} aria-hidden="true" /> GitHub
        </a>
        <button type="button" onClick={scrollTop}>
          <ArrowUp size={14} aria-hidden="true" /> Top
        </button>
      </div>
    </footer>
  );
}
```

Create `src/components/ConstellationCanvas.jsx`:
```jsx
import { useEffect, useRef, useState } from "react";
import { heroConstellationModes } from "../content/research.js";

const PALETTE = ["#8052ff", "#a78bfa", "#ffb829", "#15846e", "#e040fb", "#38bdf8"];
const PARTICLE_COUNT = 1950;

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function sampleBrainTarget(rand) {
  const halo = rand() < 0.14;
  if (halo) {
    const angle = rand() * Math.PI * 2;
    const radius = 0.72 + rand() * 0.25;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.84, z: (rand() - 0.5) * 0.6 };
  }
  const side = rand() < 0.5 ? -1 : 1;
  const u = rand() * Math.PI * 2;
  const v = Math.acos(2 * rand() - 1);
  const r = Math.cbrt(rand());
  const lobe = 0.42 + 0.11 * Math.sin(u * 3 + side * 0.8) + 0.06 * Math.cos(v * 4);
  const x = side * (0.21 + Math.abs(Math.sin(v) * Math.cos(u)) * lobe * r * 0.92);
  const y = Math.cos(v) * 0.52 * r + Math.sin(u * 2) * 0.06;
  const z = Math.sin(v) * Math.sin(u) * 0.52 * r;
  return { x: x * 0.96, y: y * 0.96 - 0.03, z };
}

function sampleSegment(ax, ay, bx, by, radius, rand) {
  const t = rand();
  const angle = rand() * Math.PI * 2;
  const spread = Math.sqrt(rand()) * radius;
  return {
    x: ax + (bx - ax) * t + Math.cos(angle) * spread,
    y: ay + (by - ay) * t + Math.sin(angle) * spread,
    z: (rand() - 0.5) * radius * 2.2,
  };
}

function sampleHumanoidTarget(rand) {
  const p = rand();
  if (p < 0.09) {
    const angle = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 0.11;
    return { x: 0.06 + Math.cos(angle) * r, y: -0.62 + Math.sin(angle) * r, z: (rand() - 0.5) * 0.18 };
  }
  if (p < 0.34) return sampleSegment(0.05, -0.48, -0.02, -0.02, 0.14, rand);
  if (p < 0.48) return sampleSegment(0.03, -0.42, 0.36, -0.22, 0.065, rand);
  if (p < 0.60) return sampleSegment(-0.02, -0.40, -0.34, -0.14, 0.065, rand);
  if (p < 0.74) return sampleSegment(0.02, -0.02, 0.28, 0.30, 0.08, rand);
  if (p < 0.84) return sampleSegment(0.28, 0.30, 0.16, 0.70, 0.06, rand);
  if (p < 0.94) return sampleSegment(-0.05, -0.02, -0.28, 0.34, 0.08, rand);
  return sampleSegment(-0.28, 0.34, -0.46, 0.66, 0.06, rand);
}

function sampleManifoldTarget(rand) {
  const ring = Math.floor(rand() * 3);
  const t = rand() * Math.PI * 2;
  const major = 0.52 + ring * 0.12;
  const minor = 0.12 + (rand() - 0.5) * 0.08;
  const phi = rand() * Math.PI * 2;
  const rx = (major + Math.cos(phi) * minor) * Math.cos(t);
  const ry = (major + Math.cos(phi) * minor) * Math.sin(t) * 0.62;
  const rz = Math.sin(phi) * minor + Math.sin(t * 2) * 0.14;
  const tilt = (ring - 1) * 0.58;
  return {
    x: rx * Math.cos(tilt) - ry * Math.sin(tilt),
    y: rx * Math.sin(tilt) + ry * Math.cos(tilt),
    z: rz,
  };
}

function createParticles() {
  const rand = seededRandom(55172026);
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const brain = sampleBrainTarget(rand);
    const humanoid = sampleHumanoidTarget(rand);
    const manifold = sampleManifoldTarget(rand);
    return {
      x: brain.x,
      y: brain.y,
      z: brain.z,
      targets: { brain, humanoid, manifold },
      size: 1.8 + rand() * 3.1,
      angle: rand() * Math.PI * 2,
      spin: (rand() - 0.5) * 0.015,
      color: PALETTE[Math.floor(rand() * PALETTE.length)],
      alpha: 0.4 + rand() * 0.55,
      phase: rand() * Math.PI * 2,
    };
  });
}

function drawOutlinedTriangle(ctx, x, y, radius, angle, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.lineTo(radius * 0.866, radius * 0.5);
  ctx.lineTo(-radius * 0.866, radius * 0.5);
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.15;
  ctx.stroke();
  ctx.restore();
}

export function ConstellationCanvas() {
  const [modeIndex, setModeIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const activeModeId = heroConstellationModes[modeIndex].id;
  const modeRef = useRef(activeModeId);
  modeRef.current = activeModeId;

  useEffect(() => {
    if (manualLock) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setModeIndex((current) => (current + 1) % heroConstellationModes.length);
    }, 11_000);
    return () => window.clearInterval(timer);
  }, [manualLock]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const particles = createParticles();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = 560;
    let height = 560;
    let visible = true;
    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width || 560);
      height = Math.max(240, rect.height || 560);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (timeMs) => {
      const t = timeMs * 0.001;
      const mode = modeRef.current;
      const scale = Math.min(width, height) * 0.44;
      const cx = width * 0.5;
      const cy = height * 0.5;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);
      const rotY = reducedMotion ? 0.18 : t * 0.18 + pointer.x * 0.42;
      const rotX = reducedMotion ? 0.08 : Math.sin(t * 0.25) * 0.08 + pointer.y * 0.26;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const target = p.targets[mode];
        if (reducedMotion) {
          p.x = target.x;
          p.y = target.y;
          p.z = target.z;
        } else {
          p.x += (target.x - p.x) * 0.055;
          p.y += (target.y - p.y) * 0.055;
          p.z += (target.z - p.z) * 0.055;
          p.angle += p.spin;
        }

        const drift = reducedMotion ? 0 : Math.sin(t * 1.1 + p.phase) * 0.012;
        const x1 = (p.x + drift) * cosY - p.z * sinY;
        const z1 = (p.x + drift) * sinY + p.z * cosY;
        const y2 = (p.y + drift) * cosX - z1 * sinX;
        const z2 = (p.y + drift) * sinX + z1 * cosX;

        const perspective = 2.4 / (2.4 - z2 * 0.55);
        const sx = cx + x1 * scale * perspective;
        const sy = cy + y2 * scale * perspective;
        const depthAlpha = Math.max(0.18, Math.min(0.95, p.alpha * (0.68 + z2 * 0.35)));

        drawOutlinedTriangle(ctx, sx, sy, p.size * perspective, p.angle, p.color, depthAlpha);
      }
    };

    resize();
    renderFrame(0);

    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          })
        : null;
    intersectionObserver?.observe(container);

    if (!reducedMotion) {
      const tick = (now) => {
        if (visible) renderFrame(now);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const currentMode = heroConstellationModes[modeIndex];

  return (
    <div className="constellation-stage">
      <div className="constellation-viewport" ref={containerRef}>
        <canvas
          ref={canvasRef}
          className="constellation-canvas"
          role="img"
          aria-label={`具身智能粒子星群：${currentMode.label}`}
        />
      </div>

      <div className="constellation-controls">
        <div className="carousel-dots" role="tablist" aria-label="切换粒子星群形态">
          {heroConstellationModes.map((mode, idx) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={idx === modeIndex}
              aria-label={`切换至 ${mode.label}`}
              className={idx === modeIndex ? "carousel-dot is-active" : "carousel-dot"}
              onClick={() => {
                setModeIndex(idx);
                setManualLock(true);
              }}
            />
          ))}
        </div>
        <p className="constellation-caption">
          <strong>{currentMode.label}</strong> · {currentMode.caption}
        </p>
      </div>
    </div>
  );
}
```

Create `src/components/AmbientParticles.jsx`:
```jsx
import { useEffect, useRef } from "react";

const COLORS = ["#8052ff", "#ffb829", "#15846e", "#a78bfa", "#38bdf8"];

export function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const particles = Array.from({ length: 68 }, (_, index) => {
      const seed = (index + 1) * 9301;
      const frac = (n) => ((Math.sin(n) * 10000) % 1 + 1) % 1;
      return {
        x: frac(seed * 1.13) * width,
        y: frac(seed * 2.41) * height,
        vx: (frac(seed * 3.17) - 0.5) * 0.16,
        vy: (frac(seed * 4.79) - 0.5) * 0.16,
        size: 2.2 + frac(seed * 5.23) * 3.4,
        angle: frac(seed * 6.31) * Math.PI * 2,
        spin: (frac(seed * 7.19) - 0.5) * 0.008,
        color: COLORS[index % COLORS.length],
        alpha: 0.12 + frac(seed * 8.11) * 0.22,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reducedMotion) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
          p.angle += p.spin;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.866, p.size * 0.5);
        ctx.lineTo(-p.size * 0.866, p.size * 0.5);
        ctx.closePath();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    if (!reducedMotion) {
      const tick = () => {
        draw();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-particles" aria-hidden="true" />;
}
```

Create `src/components/MediaShowcase.jsx`:
```jsx
import { Pause, Play } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "./ArrowLink.jsx";

export function MediaShowcase({ items, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const current = items[activeIndex] || items[0];

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || current.type !== "video") return undefined;

    const syncPlayback = (isVisible) => {
      if (paused || !isVisible) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      syncPlayback(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => syncPlayback(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [current.id, current.type, paused]);

  const isChart = current.src.endsWith(".png");

  return (
    <div className="media-showcase">
      <div className="media-frame" ref={frameRef}>
        {current.type === "video" ? (
          <>
            <video
              key={current.src}
              ref={videoRef}
              className="media-element"
              src={current.src}
              autoPlay={!paused}
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={current.title}
            />
            <button
              type="button"
              className="media-playback-toggle"
              aria-pressed={paused}
              aria-label={paused ? "播放仿真视频" : "暂停仿真视频"}
              onClick={() => setPaused((state) => !state)}
            >
              {paused ? <Play size={13} weight="fill" aria-hidden="true" /> : <Pause size={13} weight="fill" aria-hidden="true" />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
          </>
        ) : (
          <img
            key={current.src}
            className={isChart ? "media-element is-contain" : "media-element"}
            src={current.src}
            alt={current.title}
            loading="lazy"
          />
        )}
      </div>

      <div className="media-meta">
        <p className="media-kicker">{current.label}</p>
        <h3 className="media-title">{current.title}</h3>
        <p className="media-caption">{current.caption}</p>
        {current.articleSlug && onNavigate && (
          <div>
            <ArrowLink accent onClick={() => onNavigate(`/articles/${current.articleSlug}`)}>
              阅读深度实践长文
            </ArrowLink>
          </div>
        )}
      </div>

      {items.length > 1 && (
        <div className="media-controls">
          <div className="carousel-dots" role="tablist" aria-label="切换仿真演示">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={item.title}
                className={idx === activeIndex ? "carousel-dot is-active" : "carousel-dot"}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
          <div className="media-selector-list">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={idx === activeIndex ? "media-selector-btn is-active" : "media-selector-btn"}
                onClick={() => setActiveIndex(idx)}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify SSR component checks pass**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: PASS (4 tests passing).

- [ ] **Step 5: Commit Task 4**

Run in PowerShell:
```powershell
git add src/components tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "feat: add void brand header, particle constellation, and media showcase components" }
```

---

### Task 5: Modular Pages, Thin Router & Toolbox Void Integration

**Files:**
- Create: `src/pages/HomePage.jsx`
- Create: `src/pages/ArticleLibraryPage.jsx`
- Create: `src/pages/ArticlePage.jsx`
- Create: `src/pages/NotFoundPage.jsx`
- Modify: `src/App.jsx`
- Modify: `src/toolbox/ToolboxPage.jsx` (pass `pathname="/tools"` to `SiteHeader` and include `SiteFooter` while keeping all tested strings/elements intact)
- Modify: `src/toolbox/QQMusicConverterPage.jsx` (pass `pathname="/tools/qq-music-converter"` to `SiteHeader` and include `SiteFooter` while keeping all tested exports/ARIA intact)
- Modify: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: `src/content/research.js`, `src/content/content.js`, `src/components/*`.
- Produces:
  - `HomePage({ onNavigate })`
  - `ArticleLibraryPage({ onNavigate })`
  - `ArticlePage({ post, onNavigate })`
  - `NotFoundPage({ onNavigate })`
  - `App()` (thin client-side router + SEO/OG/JSON-LD manager)

- [ ] **Step 1: Add failing SSR page smoke tests to `tests/portfolio-refactor.test.mjs`**

Append to `tests/portfolio-refactor.test.mjs`:
```js
test("renders HomePage, ArticleLibraryPage, ArticlePage, and NotFoundPage cleanly in SSR", async () => {
  const { HomePage } = await loadFrontendModule("/src/pages/HomePage.jsx");
  const { ArticleLibraryPage } = await loadFrontendModule("/src/pages/ArticleLibraryPage.jsx");
  const { ArticlePage } = await loadFrontendModule("/src/pages/ArticlePage.jsx");
  const { NotFoundPage } = await loadFrontendModule("/src/pages/NotFoundPage.jsx");
  const { findPost } = await loadFrontendModule("/src/content/content.js");

  const homeHtml = renderToStaticMarkup(createElement(HomePage, { onNavigate: () => {} }));
  assert.match(homeHtml, /Embodied motion,/);
  assert.match(homeHtml, /4\.11 m\/s/);
  assert.match(homeHtml, /99\.976%/);
  assert.match(homeHtml, /0\.084 ms/);
  assert.match(homeHtml, /project4_multi_agent/);
  assert.match(homeHtml, /cumcm-paper-writing/);
  assert.match(homeHtml, /nut65-driver/);
  assert.match(homeHtml, /2081992898@qq\.com/);
  assert.doesNotMatch(homeHtml, /订阅技术更新/);

  const libraryHtml = renderToStaticMarkup(createElement(ArticleLibraryPage, { onNavigate: () => {} }));
  assert.match(libraryHtml, /文章索引/);
  assert.match(libraryHtml, /重塑跌倒恢复/);

  const getupPost = findPost("humanoid-t1-getup-rl");
  assert.ok(getupPost, "humanoid-t1-getup-rl post must exist");
  const articleHtml = renderToStaticMarkup(
    createElement(ArticlePage, { post: getupPost, onNavigate: () => {} }),
  );
  assert.match(articleHtml, /重塑跌倒恢复/);
  assert.match(articleHtml, /getup-training-process\.mp4/);

  const notFoundHtml = renderToStaticMarkup(createElement(NotFoundPage, { onNavigate: () => {} }));
  assert.match(notFoundHtml, /404/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL because `src/pages/HomePage.jsx` does not exist yet.

- [ ] **Step 3: Implement `HomePage.jsx`, `ArticleLibraryPage.jsx`, `ArticlePage.jsx`, `NotFoundPage.jsx`, update `src/App.jsx`, and align `ToolboxPage.jsx` & `QQMusicConverterPage.jsx`**

Create `src/pages/HomePage.jsx`:
```jsx
import { ArrowRight, EnvelopeSimple, GithubLogo } from "@phosphor-icons/react";
import { ArrowLink } from "../components/ArrowLink.jsx";
import { ConstellationCanvas } from "../components/ConstellationCanvas.jsx";
import { MediaShowcase } from "../components/MediaShowcase.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { featuredPost, posts, projects } from "../content/content.js";
import { architectureStages, profile, researchPillars, techStack } from "../content/research.js";

export function HomePage({ onNavigate }) {
  const scrollTo = (id) => {
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const secondaryPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <main className="site-content">
      <SiteHeader onNavigate={onNavigate} pathname="/" />

      <div className="page-shell">
        <section className="hero-section" id="top">
          <div className="hero-grid">
            <div className="hero-copy-col">
              <p className="eyebrow">{profile.heroEyebrow}</p>
              <h1 className="hero-title">
                {profile.heroTitleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className="hero-body">{profile.heroSummary}</p>
              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={() => scrollTo("research")}>
                  EXPLORE RESEARCH <ArrowRight size={16} aria-hidden="true" />
                </button>
                <ArrowLink onClick={() => onNavigate("/articles")}>READ TECH NOTES</ArrowLink>
              </div>
            </div>

            <ConstellationCanvas />
          </div>
        </section>

        {researchPillars.map((pillar) => (
          <section className="void-section" id={pillar.id} key={pillar.id}>
            <div className={pillar.layout === "media-left" ? "pillar-grid is-media-left" : "pillar-grid"}>
              <div className="pillar-copy">
                <p className="eyebrow">{pillar.eyebrow}</p>
                <h2 className="section-title">{pillar.headline}</h2>
                <p className="pillar-repos">Private: {pillar.privateRepos}</p>
                <p className="pillar-summary">{pillar.summary}</p>
                <dl className="metric-stream">
                  {pillar.metrics.map((metric) => (
                    <div className="metric-item" key={metric.label}>
                      <dt className="metric-value">{metric.value}</dt>
                      <dd className="metric-label" style={{ margin: 0 }}>
                        {metric.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pillar-media">
                <MediaShowcase items={pillar.media} onNavigate={onNavigate} />
              </div>
            </div>
          </section>
        ))}

        <section className="void-section" id="architecture">
          <div className="section-intro">
            <p className="eyebrow">ARCHITECTURE · SIM-TO-REAL PIPELINE</p>
            <h2 className="section-title-lg">From motion priors to real-time torque.</h2>
          </div>

          <div className="architecture-grid">
            <div className="pipeline-list">
              {architectureStages.map((stage) => (
                <div className="pipeline-stage" key={stage.step}>
                  <span className="pipeline-step">{stage.step}</span>
                  <div className="pipeline-body">
                    <h3>{stage.title}</h3>
                    <p className="pipeline-subtitle">{stage.subtitle}</p>
                    <ul className="pipeline-details">
                      {stage.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="stack-column" aria-label="核心技术栈">
              {techStack.map((group) => (
                <div className="stack-group" key={group.domain}>
                  <h3>{group.domain}</h3>
                  <div className="stack-items">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="void-section" id="projects">
          <div className="section-intro-split">
            <div>
              <p className="eyebrow">OPEN SOURCE · SYNCED WITH GITHUB</p>
              <h2 className="section-title">Public codebases &amp; engineering tools.</h2>
            </div>
            <ArrowLink accent href={profile.githubUrl}>
              VIEW ALL ON GITHUB
            </ArrowLink>
          </div>

          <div className="repo-list">
            {projects.map((project, index) => (
              <article className="repo-row" key={project.name}>
                <div className="repo-head">
                  <span className="repo-meta-line">
                    {project.status} · REPO {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="repo-title">{project.title}</h3>
                  <p className="repo-slug">{project.name}</p>
                </div>

                <div className="repo-body">
                  <p className="repo-desc">{project.description}</p>
                  {project.detail && <p className="repo-detail">{project.detail}</p>}
                  {project.githubUpdated && (
                    <p className="repo-stats">
                      <span>★ {project.githubStars || 0}</span>
                      <span>Fork {project.githubForks || 0}</span>
                      <span>Updated {project.githubUpdated}</span>
                    </p>
                  )}
                  <div className="repo-stack">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <ArrowLink href={project.url}>VIEW REPOSITORY</ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="void-section" id="articles">
          <div className="section-intro-split">
            <div>
              <p className="eyebrow">TECHNICAL NOTES · FIELD LOGS</p>
              <h2 className="section-title">Engineering deep dives.</h2>
            </div>
            <ArrowLink onClick={() => onNavigate("/articles")}>ALL ARTICLES</ArrowLink>
          </div>

          {featuredPost && (
            <div className="writing-spotlight">
              <div className="spotlight-copy">
                <p className="eyebrow">
                  FLAGSHIP NOTE · {featuredPost.date} · {featuredPost.readingTime} MIN READ
                </p>
                <button
                  type="button"
                  className="spotlight-title-btn"
                  onClick={() => onNavigate(`/articles/${featuredPost.slug}`)}
                >
                  <h3 className="spotlight-title">{featuredPost.title}</h3>
                </button>
                <p className="spotlight-excerpt">{featuredPost.excerpt}</p>
                <div className="spotlight-meta">
                  <span>{featuredPost.tags.join(" · ")}</span>
                </div>
                <ArrowLink accent onClick={() => onNavigate(`/articles/${featuredPost.slug}`)}>
                  阅读完整技术复盘
                </ArrowLink>
              </div>

              <div className="notes-list" aria-label="其他技术文章">
                {secondaryPosts.map((post) => (
                  <button
                    key={post.slug}
                    type="button"
                    className="note-row"
                    onClick={() => onNavigate(`/articles/${post.slug}`)}
                  >
                    <span>{post.date}</span>
                    <strong>{post.title}</strong>
                    <em>{post.category}</em>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="void-section" id="about">
          <div className="about-grid">
            <div className="profile-card">
              <img className="profile-portrait" src={profile.avatar} alt={`${profile.handle} portrait`} />
              <p className="profile-role">{profile.role}</p>
              <h2 className="profile-name">
                {profile.handle} · {profile.alias}
              </h2>
              <p className="profile-affiliation">
                {profile.affiliation} · {profile.major}
              </p>
              <div className="profile-socials">
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <GithubLogo size={18} aria-hidden="true" /> GitHub
                </a>
                <a href={`mailto:${profile.email}`}>
                  <EnvelopeSimple size={18} aria-hidden="true" /> {profile.email}
                </a>
              </div>
            </div>

            <div className="about-copy">
              <p className="eyebrow">ABOUT &amp; COLLABORATION</p>
              <h2 className="section-title">{profile.aboutHeadline}</h2>
              <p className="about-body">{profile.aboutSummary}</p>
              <p className="about-visibility">{profile.visibilityNote}</p>
              <div className="about-actions">
                <a className="primary-button" href={`mailto:${profile.email}`}>
                  EMAIL ME <ArrowRight size={16} aria-hidden="true" />
                </a>
                <ArrowLink href={profile.githubUrl}>GITHUB PROFILE</ArrowLink>
                <ArrowLink href="/feed.xml">RSS FEED</ArrowLink>
              </div>
            </div>
          </div>
        </section>
      </div>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
```

Create `src/pages/ArticleLibraryPage.jsx`:
```jsx
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { categories, posts, tags } from "../content/content.js";

function ArticleCard({ post, onNavigate }) {
  return (
    <article className="post-card">
      <button
        type="button"
        className="post-card-hit"
        onClick={() => onNavigate(`/articles/${post.slug}`)}
        aria-label={`阅读：${post.title}`}
      >
        <div className="post-image-wrap">
          <img src={post.image} alt={post.title} loading="lazy" />
        </div>
        <div className="post-content">
          <p className="meta">
            {post.date} · {post.category} · {post.readingTime} MIN
          </p>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="card-read">
            阅读全文 <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </button>
    </article>
  );
}

export function ArticleLibraryPage({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");
  const [tag, setTag] = useState("全部");
  const searchRef = useRef(null);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const filteredPosts = useMemo(
    () =>
      posts.filter((post) => {
        const haystack = [post.title, post.excerpt, post.category, ...post.tags, post.body].join(" ").toLowerCase();
        return (
          (!query.trim() || haystack.includes(query.trim().toLowerCase())) &&
          (category === "全部" || post.category === category) &&
          (tag === "全部" || post.tags.includes(tag))
        );
      }),
    [category, query, tag],
  );

  const years = [...new Set(filteredPosts.map((post) => String(post.date).slice(0, 4)))];

  return (
    <main className="site-content">
      <SiteHeader onNavigate={onNavigate} pathname="/articles" />
      <div className="page-shell library-shell">
        <section className="library-hero">
          <p className="eyebrow">TECHNICAL ARCHIVE · {posts.length} POSTS</p>
          <h1>文章索引</h1>
          <p>按主题、标签和关键词检索关于人形机器人强化学习、运控系统与工程实践的技术复盘。</p>
        </section>

        <section className="library-tools" aria-label="文章筛选">
          <label className="search-box">
            <MagnifyingGlass size={19} aria-hidden="true" />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索文章、标签或正文…"
              aria-label="搜索文章"
            />
            <kbd>⌘ K</kbd>
          </label>
          <div className="filter-row">
            <div className="filter-group">
              <span>分类</span>
              {categories.map((item) => (
                <button
                  className={category === item ? "filter-chip is-active" : "filter-chip"}
                  type="button"
                  onClick={() => setCategory(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="filter-group">
              <span>标签</span>
              {tags.map((item) => (
                <button
                  className={tag === item ? "filter-chip is-active" : "filter-chip"}
                  type="button"
                  onClick={() => setTag(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="library-results">
          <div className="section-intro-split">
            <div>
              <p className="eyebrow">
                {query || category !== "全部" || tag !== "全部" ? "FILTERED RESULTS" : "LATEST NOTES"}
              </p>
              <h2 className="section-title">{filteredPosts.length} 篇文章</h2>
            </div>
            <span className="eyebrow">按日期倒序</span>
          </div>

          {filteredPosts.length ? (
            <div className="library-grid">
              {filteredPosts.map((post) => (
                <ArticleCard post={post} onNavigate={onNavigate} key={post.slug} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <MagnifyingGlass size={28} aria-hidden="true" />
              <p>没有找到匹配的文章。</p>
              <button
                className="primary-button"
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("全部");
                  setTag("全部");
                }}
              >
                清除筛选
              </button>
            </div>
          )}
        </section>

        <section className="archive-section">
          <div className="section-intro">
            <p className="eyebrow">ARCHIVE</p>
            <h2 className="section-title">按年份浏览</h2>
          </div>
          {years.map((year) => (
            <div className="archive-group" key={year}>
              <h3>{year}</h3>
              {filteredPosts
                .filter((post) => String(post.date).startsWith(year))
                .map((post) => (
                  <button
                    className="archive-row"
                    type="button"
                    onClick={() => onNavigate(`/articles/${post.slug}`)}
                    key={post.slug}
                  >
                    <span>{String(post.date).slice(5)}</span>
                    <strong>{post.title}</strong>
                    <em>{post.category}</em>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                ))}
            </div>
          ))}
        </section>
      </div>
      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
```

Create `src/pages/ArticlePage.jsx`:
```jsx
import { ArrowLeft, Check, Clock } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { posts } from "../content/content.js";

function slugify(value) {
  return value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\u4e00-\u9fa5 -]/g, "")
    .replace(/\s+/g, "-");
}

function childrenToText(children) {
  return Array.isArray(children)
    ? children.map(childrenToText).join("")
    : typeof children === "string"
      ? children
      : children?.props?.children
        ? childrenToText(children.props.children)
        : "";
}

function normalizeMathBlocks(source) {
  let inFence = false;
  return source
    .split(/\r?\n/)
    .flatMap((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return [line];
      }
      if (inFence) return [line];
      const match = line.match(/^(\s*)\$\$(.+)\$\$\s*$/);
      if (!match) return [line];
      const [, indent, expression] = match;
      return [`${indent}$$`, `${indent}${expression.trim()}`, `${indent}$$`];
    })
    .join("\n");
}

function MarkdownCode({ inline, className, children, ...props }) {
  const [copied, setCopied] = useState(false);
  const value = String(children).replace(/\n$/, "");
  const language = className?.replace("language-", "") || "text";
  const isBlock = inline === false || Boolean(className?.includes("language-")) || String(children).includes("\n");

  if (!isBlock) {
    return (
      <code className="inline-code" {...props}>
        {children}
      </code>
    );
  }

  const copyCode = async () => {
    await navigator.clipboard?.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{language}</span>
        <button type="button" onClick={copyCode}>
          {copied ? (
            <>
              <Check size={14} /> 已复制
            </>
          ) : (
            "复制代码"
          )}
        </button>
      </div>
      <pre>
        <code className={className} {...props}>
          {children}
        </code>
      </pre>
    </div>
  );
}

function MarkdownArticle({ body }) {
  const components = {
    code: MarkdownCode,
    h2: ({ children }) => <h2 id={slugify(childrenToText(children))}>{children}</h2>,
    h3: ({ children }) => <h3 id={slugify(childrenToText(children))}>{children}</h3>,
    a: ({ href, children }) => (
      <a
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    ),
  };
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeHighlight]}
        components={components}
      >
        {normalizeMathBlocks(body)}
      </ReactMarkdown>
    </div>
  );
}

function TableOfContents({ post }) {
  const headings = useMemo(
    () =>
      [...post.body.matchAll(/^#{2,3}\s+(.+)$/gm)].map((match) => ({
        level: match[0].startsWith("###") ? 3 : 2,
        title: match[1].trim(),
        id: slugify(match[1]),
      })),
    [post.body],
  );
  if (!headings.length) return null;
  return (
    <aside className="article-sidebar">
      <p className="eyebrow">ON THIS PAGE</p>
      <nav className="article-toc" aria-label="文章目录">
        {headings.map((heading) => (
          <a className={heading.level === 3 ? "toc-sub" : ""} href={`#${heading.id}`} key={heading.id}>
            {heading.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function ArticleVideos({ post }) {
  const videos = [
    post.trainingVideo && {
      label: "TRAINING PROCESS",
      title: "外力课程与起身策略训练",
      description: "记录策略在 GPU 并行仿真中的训练过程，观察起身动作从探索到稳定收敛的变化。",
      src: post.trainingVideo,
    },
    post.resultVideo && {
      label: "EVALUATION RESULT",
      title: "全向跌倒恢复训练结果",
      description: "展示当前策略在不同跌倒姿态与扰动下的自主起身效果。",
      src: post.resultVideo,
    },
  ].filter(Boolean);

  if (!videos.length) return null;

  return (
    <section className="article-media" aria-label="文章视频演示">
      <div className="article-media-heading">
        <p className="eyebrow">SIMULATION PLAYBACK</p>
        <h2>训练过程与结果</h2>
        <p>用两个视频快速了解策略如何训练，以及当前阶段能够达到的恢复效果。</p>
      </div>
      <div className="article-video-grid">
        {videos.map((video) => (
          <figure className="article-video-card" key={video.src}>
            <div className="article-video-frame">
              <video controls preload="metadata" playsInline>
                <source src={video.src} type="video/mp4" />
                你的浏览器暂不支持 HTML5 视频播放。
              </video>
            </div>
            <figcaption>
              <p className="article-video-label">{video.label}</p>
              <strong>{video.title}</strong>
              <p>{video.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ArticlePage({ post, onNavigate }) {
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];

  return (
    <main className="site-content">
      <SiteHeader onNavigate={onNavigate} pathname={`/articles/${post.slug}`} />
      <div className="page-shell article-shell">
        <button className="back-link" type="button" onClick={() => onNavigate("/articles")}>
          <ArrowLeft size={16} aria-hidden="true" /> 返回文章索引
        </button>

        <header className="article-header">
          <p className="eyebrow">{post.category} · TECH NOTE</p>
          <h1>{post.title}</h1>
          <p className="article-lede">{post.excerpt}</p>
          <div className="article-meta">
            <span>{post.date}</span>
            <span>
              <Clock size={15} aria-hidden="true" /> {post.readingTime} 分钟阅读
            </span>
            <span>{post.tags.join(" · ")}</span>
          </div>
        </header>

        <img className="article-cover" src={post.image} alt={post.title} />
        <ArticleVideos post={post} />

        <div className="article-layout">
          <article>
            <MarkdownArticle body={post.body} />
          </article>
          <TableOfContents post={post} />
        </div>

        <nav className="article-neighbors" aria-label="相邻文章">
          {previous ? (
            <button type="button" onClick={() => onNavigate(`/articles/${previous.slug}`)}>
              <span>上一篇</span>
              <strong>{previous.title}</strong>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button type="button" onClick={() => onNavigate(`/articles/${next.slug}`)}>
              <span>下一篇</span>
              <strong>{next.title}</strong>
            </button>
          ) : (
            <span />
          )}
        </nav>
      </div>
      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
```

Create `src/pages/NotFoundPage.jsx`:
```jsx
import { ArrowRight } from "@phosphor-icons/react";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";

export function NotFoundPage({ onNavigate }) {
  return (
    <main className="site-content">
      <SiteHeader onNavigate={onNavigate} pathname="/404" />
      <div className="page-shell not-found-shell">
        <p className="eyebrow">404 · SIGNAL LOST</p>
        <h1>页面未找到。</h1>
        <p>你访问的路径不在当前站点地图中，可以返回主页或前往文章索引继续浏览。</p>
        <button className="primary-button" type="button" onClick={() => onNavigate("/")}>
          RETURN HOME <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
```

Refactor `src/App.jsx`:
```jsx
import { useEffect, useState } from "react";
import { AmbientParticles } from "./components/AmbientParticles.jsx";
import { findPost } from "./content/content.js";
import { profile } from "./content/research.js";
import { ArticleLibraryPage } from "./pages/ArticleLibraryPage.jsx";
import { ArticlePage } from "./pages/ArticlePage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { QQMusicConverterPage } from "./toolbox/QQMusicConverterPage.jsx";
import { ToolboxPage } from "./toolbox/ToolboxPage.jsx";

function readLocation() {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const articleMatch = pathname.match(/^\/articles\/([^/]+)$/);
  const toolMatch = pathname.match(/^\/tools\/([^/]+)$/);
  return {
    pathname,
    articleSlug: articleMatch ? decodeURIComponent(articleMatch[1]) : null,
    toolSlug: toolMatch ? decodeURIComponent(toolMatch[1]) : null,
  };
}

function setMeta(attribute, key, content) {
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function applySeo(location) {
  const post = location.articleSlug ? findPost(location.articleSlug) : null;
  const isLibrary = location.pathname === "/articles" || location.pathname === "/archive";
  const isToolboxIndex = location.pathname === "/tools";
  const isQqMusicConverter = location.pathname === "/tools/qq-music-converter";

  const siteTitle = "Ouy5517 · 具身智能与人形机器人运控";
  const title = post
    ? `${post.title} · ${siteTitle}`
    : isLibrary
      ? `文章索引 · ${siteTitle}`
      : isToolboxIndex
        ? `工具箱 · ${siteTitle}`
        : isQqMusicConverter
          ? `QQ 音乐本地转换工具 · ${siteTitle}`
          : siteTitle;

  const description =
    post?.excerpt ||
    (isLibrary
      ? "浏览 Ouy5517 关于人形机器人强化学习、全身运控与工程实践的技术文章。"
      : isToolboxIndex
        ? "浏览 Ouy5517 整理的本地实用工具。"
        : isQqMusicConverter
          ? "通过本地桥接服务转换 QQ 音乐缓存文件。"
          : profile.heroSummary);

  const canonicalUrl = new URL(location.pathname || "/", window.location.origin).toString();
  const imageUrl = post?.image
    ? new URL(post.image, window.location.origin).toString()
    : new URL("/assets/research/soccer_tactics_ui.png", window.location.origin).toString();

  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:type", post ? "article" : "website");
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonicalUrl);
  setMeta("property", "og:image", imageUrl);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", imageUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  let schema = document.head.querySelector('script[data-seo-schema="true"]');
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.seoSchema = "true";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify(
    post
      ? {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: post.title,
          description: post.excerpt,
          datePublished: String(post.date).replace(/\./g, "-"),
          author: { "@type": "Person", name: `${profile.handle} (${profile.alias})`, url: profile.githubUrl },
          mainEntityOfPage: canonicalUrl,
        }
      : {
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.handle,
          alternateName: profile.alias,
          description,
          url: window.location.origin,
          sameAs: [profile.githubUrl],
        },
  );
}

export function App() {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const handlePopState = () => setLocation(readLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (location.pathname === "/admin" || location.pathname === "/admin/") {
      window.location.replace("/admin/index.html");
    }
  }, [location.pathname]);

  useEffect(() => {
    applySeo(location);
  }, [location]);

  const navigate = (path) => {
    if (path === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.history.pushState({}, "", path);
    setLocation(readLocation());
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  let view;
  if (location.articleSlug) {
    const post = findPost(location.articleSlug);
    view = post ? <ArticlePage post={post} onNavigate={navigate} /> : <NotFoundPage onNavigate={navigate} />;
  } else if (location.pathname === "/articles" || location.pathname === "/archive") {
    view = <ArticleLibraryPage onNavigate={navigate} />;
  } else if (location.pathname === "/tools") {
    view = <ToolboxPage onNavigate={navigate} />;
  } else if (location.toolSlug === "qq-music-converter") {
    view = <QQMusicConverterPage onNavigate={navigate} />;
  } else if (location.pathname !== "/") {
    view = <NotFoundPage onNavigate={navigate} />;
  } else {
    view = <HomePage onNavigate={navigate} />;
  }

  return (
    <div className="site-app">
      <AmbientParticles />
      {view}
    </div>
  );
}
```

Update `src/toolbox/ToolboxPage.jsx` to include `SiteFooter` and `site-content` wrapper while keeping every existing text/class intact:
```jsx
import { MusicNotes } from "@phosphor-icons/react";
import { ArrowLink } from "../components/ArrowLink.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";

export function ToolboxPage({ onNavigate }) {
  return (
    <main className="toolbox-page site-content">
      <SiteHeader onNavigate={onNavigate} pathname="/tools" />
      <div className="page-shell tool-shell">
        <section className="toolbox-hero">
          <p className="eyebrow">LOCAL UTILITIES · PRIVATE BY DESIGN</p>
          <h1>工具箱</h1>
          <p>一些直接在你的电脑上运行的小工具，保持文件和使用过程只留在本地。</p>
        </section>
        <section className="toolbox-grid" aria-label="工具列表">
          <article className="tool-card">
            <div className="tool-card-icon">
              <MusicNotes size={30} weight="light" aria-hidden="true" />
            </div>
            <p className="eyebrow">LOCAL CONVERTER</p>
            <h2>QQ 音乐缓存转换</h2>
            <p>将 QQ 音乐缓存中的 MFLAC 和 MGG 文件转换为可播放的 FLAC 或 OGG 格式。</p>
            <div className="tool-tags" aria-label="支持的格式">
              <span>MFLAC → FLAC</span>
              <span>MGG → OGG</span>
            </div>
            <p className="tool-local-note">仅在你的电脑本地处理，不上传音乐文件。</p>
            <button className="primary-button" type="button" onClick={() => onNavigate("/tools/qq-music-converter")}>
              开始转换
            </button>
          </article>
        </section>
        <ArrowLink onClick={() => onNavigate("/")}>返回首页</ArrowLink>
      </div>
      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
```

Update `src/toolbox/QQMusicConverterPage.jsx`: import `SiteFooter`, add `site-content` class to `<main className="tool-page site-content">`, pass `pathname="/tools/qq-music-converter"` to `<SiteHeader />`, and render `<SiteFooter onNavigate={onNavigate} />` before `</main>`. Keep all functions, state, exports (`BridgeStatus`, `QueueJobStatus`, `ConversionInstructions`, `QQMusicConverterPage`), text strings, and ARIA attributes unchanged.

- [ ] **Step 4: Run both new refactor tests and existing toolbox tests**

Run: `node --test tests/portfolio-refactor.test.mjs tests/qq-music-toolbox.test.mjs`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit Task 5**

Run in PowerShell:
```powershell
git add src/pages src/App.jsx src/toolbox/ToolboxPage.jsx src/toolbox/QQMusicConverterPage.jsx tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "feat: implement modular embodied AI pages and void toolbox integration" }
```

---

### Task 6: Site Metadata, Build Scripts, Package Wiring, README & Full Verification

**Files:**
- Modify: `index.html`
- Modify: `scripts/generate-site-assets.mjs`
- Modify: `package.json` (wire `tests/portfolio-refactor.test.mjs` into `"test"`)
- Modify: `README.md` (lines 1–95 overview/directory sync while preserving all regex-tested GitHub sync and QQ Music Bridge sections)
- Modify: `tests/portfolio-refactor.test.mjs`

**Interfaces:**
- Consumes: `npm test`, `npm run build` (`prebuild → vite build → postbuild`).
- Produces: Production `dist/` bundle with `404.html`, direct route `index.html` files, updated `feed.xml` / `sitemap.xml` / `robots.txt`, and live browser visual verification.

- [ ] **Step 1: Add failing metadata check to `tests/portfolio-refactor.test.mjs`**

Append to `tests/portfolio-refactor.test.mjs`:
```js
test("index.html and generate-site-assets.mjs reflect Ouy5517 embodied AI void theme", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const generator = fs.readFileSync(path.join(root, "scripts", "generate-site-assets.mjs"), "utf8");

  assert.match(html, /content="#000000"/);
  assert.match(html, /Ouy5517/);
  assert.match(html, /具身智能|人形机器人/);
  assert.match(generator, /Ouy5517/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/portfolio-refactor.test.mjs`
Expected: FAIL because `index.html` still has `theme-color` `#090a0b` and old blog title.

- [ ] **Step 3: Update `index.html`, `scripts/generate-site-assets.mjs`, `package.json`, and `README.md` top overview**

Update `index.html`:
```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Ouy5517 — 具身智能与人形机器人运动控制算法开发者主页，展示 Booster T1/T2 强化学习步态、全身动作模仿、Sim2Real 部署、开源仓库与技术笔记。"
    />
    <meta name="theme-color" content="#000000" />
    <meta property="og:site_name" content="Ouy5517 · 具身智能与人形机器人运控" />
    <meta property="og:locale" content="zh_CN" />
    <link rel="alternate" type="application/rss+xml" title="Ouy5517 技术笔记 RSS" href="/feed.xml" />
    <title>Ouy5517 · 具身智能与人形机器人运控</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Update `scripts/generate-site-assets.mjs` RSS channel header lines (`<title>` and `<description>` and item fallback description):
- `<title>Ouy5517 · 具身智能与人形机器人运控</title>`
- `<description>人形机器人强化学习运控、全身动作模仿、Sim2Real 部署与工程实践笔记。</description>`
- Fallback item description: `Ouy5517 的技术文章`

Update `package.json` `"test"` script:
```json
"test": "node --test tests/qq-music-toolbox.test.mjs tests/github-project-sync.test.mjs tests/github-pages-deploy.test.mjs tests/portfolio-refactor.test.mjs",
```

Update `README.md` top introduction & directory tree (lines 1–95 ONLY — do NOT touch any section covering GitHub project sync or QQ Music Bridge so existing documentation tests stay 100% intact).

- [ ] **Step 4: Run full automated test suite and production build**

Run in PowerShell:
```powershell
npm test; if ($LASTEXITCODE -eq 0) { npm run build }
```
Expected:
- All 4 test files pass (`tests/qq-music-toolbox.test.mjs`, `tests/github-project-sync.test.mjs`, `tests/github-pages-deploy.test.mjs`, `tests/portfolio-refactor.test.mjs`).
- `npm run build` executes `generate-site-assets.mjs`, `vite build`, and `prepare-github-pages.mjs` with exit code 0, producing `dist/index.html`, `dist/404.html`, `dist/sitemap.xml`, `dist/feed.xml`, `dist/articles/index.html`, `dist/articles/humanoid-t1-getup-rl/index.html`, `dist/tools/index.html`, and `dist/tools/qq-music-converter/index.html`.

- [ ] **Step 5: Run live browser visual verification**

Start `npm run preview -- --port 4173 --host 127.0.0.1` as a background daemon, inspect `/` (desktop 1440×900 & mobile 390×844), `/articles`, `/articles/humanoid-t1-getup-rl`, `/tools`, and `/tools/qq-music-converter` via browser subagent to verify:
- Pure `#000000` void canvas, zero boxed gray cards/shadows.
- Animated outlined-triangle constellation rendering & mode switching via `8px` `#8052ff` dots.
- Video playback & carousel switching in research pillars.
- Zero runtime console errors or broken images/videos.
Then kill the preview server task cleanly.

- [ ] **Step 6: Commit Task 6**

Run in PowerShell:
```powershell
git add index.html scripts/generate-site-assets.mjs package.json README.md public/feed.xml public/sitemap.xml public/robots.txt tests/portfolio-refactor.test.mjs; if ($LASTEXITCODE -eq 0) { git -c user.name="Ouy5517" -c user.email="Ouy5517@users.noreply.github.com" commit -m "chore: update site metadata, test wiring, and generated SEO assets" }
```
