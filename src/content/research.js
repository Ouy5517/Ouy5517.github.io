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
    "说明：正在迭代中的人形机器人 RL 训练管线与核心运控研究仓库目前保持私有（Private）；本站呈现经原生 MuJoCo、RCSSServerMJ 与 ROS 2 部署验证的系统架构、基准数据及仿真回放。",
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
        articleSlug: "amp-locomotion-and-sim2real-alignment",
      },
      {
        id: "t1-rcss-walk",
        type: "video",
        src: "/assets/research/t1-walk-rcss-v2.mp4",
        label: "BOOSTER T1 · RCSS WALK V2",
        title: "Booster T1 全向敏捷步态与冲刺",
        caption: "1:1 对齐 rcsssmj 力矩与延迟 · 峰值 vx = 2.38 m/s · |wz| = 2.85 rad/s · omni17 & push 100% 生存",
        articleSlug: "amp-locomotion-and-sim2real-alignment",
      },
      {
        id: "t1-kick-rl",
        type: "video",
        src: "/assets/research/t1-kick-rcss-r3-1.mp4",
        label: "BOOSTER T1 · KICKRL R3.1",
        title: "Booster T1 双脚自适应全向踢球与助跑衔接",
        caption: "静态 ±90° 96.4% 干净 / MAE 3.97° · 助跑变向 16/16 零双触 · 出球峰值 10.61–12.75 m/s",
        articleSlug: "humanoid-kick-pass-dribble-curriculum",
      },
      {
        id: "t1-pass-rl",
        type: "video",
        src: "/assets/research/t1-pass-rcss-pr1.mp4",
        label: "BOOSTER T1 · PASSRL PR1",
        title: "Booster T1 精准地滚传球控制",
        caption: "3/3 干净触球零摔倒 · 面向中短距直传的控速球速档位 3.45 / 5.05 / 7.03 m/s",
        articleSlug: "humanoid-kick-pass-dribble-curriculum",
      },
      {
        id: "t1-dribble-dr2",
        type: "video",
        src: "/assets/research/t1-dribble-rcss-dr2.mp4",
        label: "BOOSTER T1 · DRIBBLERL DR2",
        title: "Booster T1 物理连续带球与 90°/180° 急转",
        caption: "纯本体物理接触连续控球 · 控球率 100% · 高动态急停变向零摔倒",
        articleSlug: "humanoid-kick-pass-dribble-curriculum",
      },
      {
        id: "t1-dribble-obstacles",
        type: "video",
        src: "/assets/research/t1-dribble-obstacles.mp4",
        label: "BOOSTER T1 · L3 OBSTACLES",
        title: "Booster T1 物理障碍绕桩带球（L3 杂物场）",
        caption: "11.12 s 自主绕桩通关 · 控球率 99.8% · 机器人与球碰撞 0/0",
        articleSlug: "humanoid-kick-pass-dribble-curriculum",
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
        articleSlug: "motion-retargeting-and-world-model-imitation",
      },
      {
        id: "t1-dancedb-retargeting",
        type: "image",
        src: "/assets/research/t1-dancedb-retargeting.gif",
        label: "DANCEDB → BOOSTER T1 · MINK IK",
        title: "DanceDB 微分 IK 动作重定向（三机同台 50 Hz）",
        caption: "定制 T1/T2 骨骼映射、航向归一化与 50 Hz SLERP · 生成巴西战舞/萨尔萨/弗拉门戈 21,955 帧 · 工作台 14/14 E2E 通过",
        articleSlug: "motion-retargeting-and-world-model-imitation",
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
        articleSlug: "capability-aware-tactical-rl",
      },
      {
        id: "soccer-tactics-benchmark",
        type: "image",
        src: "/assets/research/soccer_tactics_benchmark.png",
        label: "240-MATCH ABLATION BENCHMARK",
        title: "多底层能力消融实验基准测试（固定随机种子）",
        caption: "跨 5 套真实底层 Walk/Kick/Pass/GetUp 能力实测 · 未见底层能力较无能力消融 +17.5 pp、较规则基线 +18.8 pp",
        articleSlug: "capability-aware-tactical-rl",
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
