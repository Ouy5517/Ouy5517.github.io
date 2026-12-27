# Ouy5517 · 具身智能与人形机器人运控

这是 **Ouy5517**（咕咕嘎嘎）的具身智能与人形机器人运动控制算法开发者主页与技术博客，集中展示 Booster T1/T2 强化学习步态、全身动作模仿、Sim2Real 部署管线、开源仓库、技术笔记与本地工具箱。

- 开发者 / 作者：Ouy5517（咕咕嘎嘎）
- GitHub：<https://github.com/Ouy5517>
- 在线地址：<https://ouy5517.github.io>
- 当前仓库：<https://github.com/Ouy5517/Ouy5517.github.io>
- 代表仓库：
  - <https://github.com/Ouy5517/project4_multi_agent>
  - <https://github.com/Ouy5517/cumcm-paper-writing>
  - <https://github.com/Ouy5517/nut65-driver>
  - <https://github.com/Ouy5517/ventriloc-local-music-converter>

站点采用模块化 React 19 + Vite 6 架构，研究支柱数据集中管理在 `src/content/research.js`，文章与开源项目由 Markdown / Front Matter 驱动并在构建时自动加载、解析和渲染。

## 一、项目实现路线

整个项目按下面的链路实现：

~~~text
research.js + Markdown / Front Matter
        ↓
src/content/content.js 解析内容与项目元数据
        ↓
模块化 src/pages/ 与 src/components/ 渲染
        ↓
首页（纯黑画布 / 粒子星座 / 仿真视频）、文章库、文章详情、工具箱
        ↓
Vite 构建 dist（prebuild 生成 SEO 资产，postbuild 生成路由回退）
        ↓
GitHub Actions 测试、构建并发布到 GitHub Pages
~~~

实现过程分为五层：

1. 建立 `#000000` 纯黑画布设计系统（`tokens.css` / `layout.css` / `home.css`）、自托管排版、顶部导航、Canvas 粒子星座 Hero 与仿真视频展示。
2. 将研究支柱、技术管线与文章、项目从视图代码中抽离为 `research.js` 与 Markdown 内容文件。
3. 加入文章索引、搜索、分类、标签、归档、防代码块误判目录与相邻文章导航。
4. 加入 Markdown 扩展、代码高亮、代码复制、KaTeX 公式渲染与本地工具箱（`/tools`）。
5. 加入 SEO、RSS、站点地图、GitHub 项目数据自动同步与可选 CMS。

## 二、技术选型

| 模块 | 选型 | 用途 |
| --- | --- | --- |
| UI 框架 | React 19 | 模块化页面、交互组件与路由状态 |
| 构建工具 | Vite 6 | 本地开发、SSR 测试加载与生产构建 |
| 字体与图标 | @fontsource/inter + @phosphor-icons/react | 自托管 Inter 字重与界面图标 |
| 内容格式 | research.js + Markdown / Front Matter | 管理研究数据、技术文章与开源项目 |
| Markdown 渲染 | react-markdown | 将正文转换为 React 节点 |
| Markdown 扩展 | remark-gfm | 表格、任务列表、删除线等 GFM 语法 |
| 数学公式 | remark-math + rehype-katex | 渲染行内公式和块级公式 |
| 代码高亮 | rehype-highlight | 为代码块添加语法高亮 |
| 发布 | GitHub Pages + GitHub Actions | 构建 dist 并持续部署 |
| 内容管理 | Decap CMS（预留） | 在 /admin/ 中编辑 Markdown |

## 三、目录结构

~~~text
Ouy5517.github.io/
├─ bridge/
│  └─ qq-music/                    QQ 音乐本地缓存转换桥接服务与文档
├─ public/
│  ├─ admin/                       Decap CMS 页面和配置
│  ├─ assets/                      分类封面、文章配图与 research/ 仿真视频素材
│  ├─ _redirects                   SPA 路由刷新回退规则
│  ├─ feed.xml                     构建生成的 RSS
│  ├─ robots.txt                   构建生成的抓取规则
│  └─ sitemap.xml                  构建生成的站点地图
├─ scripts/
│  ├─ generate-site-assets.mjs     生成 RSS、sitemap、robots
│  ├─ sync-github-projects.mjs     从 GitHub 同步项目元数据
│  └─ prepare-github-pages.mjs     生成 GitHub Pages 路由回退页
├─ src/
│  ├─ components/                  Header、Footer、BrandMark、ArrowLink、粒子画布与视频轮播
│  ├─ content/
│  │  ├─ content.js                Front Matter 解析和内容加载
│  │  ├─ parse-value.js            Front Matter 字段值解析
│  │  ├─ research.js               具身智能研究支柱、管线与技术栈配置
│  │  ├─ posts/                    技术文章 Markdown
│  │  └─ projects/                 4 个 GitHub 同步开源项目 Markdown
│  ├─ pages/                       HomePage、ArticleLibraryPage、ArticlePage、NotFoundPage
│  ├─ styles/                      tokens、layout、home、articles、toolbox、index 样式模块
│  ├─ toolbox/                     工具箱入口、QQ 音乐转换页、本地桥接与轮询逻辑
│  ├─ App.jsx                      路由分发与页面级 SEO
│  └─ main.jsx                     React 入口与样式加载
├─ tests/
│  ├─ portfolio-refactor.test.mjs  研究数据、设计系统、SSR 渲染与元数据测试
│  ├─ github-pages-deploy.test.mjs GitHub Pages 部署与回退页测试
│  ├─ github-project-sync.test.mjs GitHub 项目自动同步与文档测试
│  └─ qq-music-toolbox.test.mjs    QQ 音乐工具箱与文档测试
├─ index.html                      全局语言、主题色、标题与基础 SEO
├─ .github/workflows/              GitHub Pages、项目同步和工具发布流程
├─ netlify.toml                    旧 Netlify 站点的过渡配置
├─ package.json                    命令、测试脚本与依赖
└─ vite.config.mjs                 Vite 配置
~~~

## 四、核心功能的具体实现

### 4.1 用 Markdown 驱动内容

src/content/content.js 使用 Vite 的 import.meta.glob 读取两个目录中的 Markdown：

~~~js
const postModules = import.meta.glob("./posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});
~~~

随后代码完成三件事：

1. 找到文件顶部的 --- 区域。
2. 将 Front Matter 转成 JavaScript 对象。
3. 把正文和元数据合并为 posts、projects 数组。

页面只依赖这两个数组，因此文章列表、首页精选文章、搜索结果和文章详情使用的是同一份数据。

### 4.2 轻量路由

项目没有引入 React Router，而是使用 window.history.pushState 管理三个主要页面：

~~~text
/                         首页
/articles                 文章索引
/articles/:slug           文章详情
~~~

readLocation() 根据 pathname 判断当前页面，onNavigate() 修改地址并刷新 React 状态。这样可以保持依赖简单，同时保留干净的文章 URL。

由于这是单页应用，直接访问文章路径时需要回退到 React 入口。`npm run build` 会把 `dist/index.html` 复制为 `dist/404.html`，并根据 sitemap 为文章、索引和工具路径生成对应的 `index.html`。因此直接刷新内容页能够返回 200 并正常加载应用。`public/_redirects` 和 `netlify.toml` 暂时保留，用于旧 Netlify 站点过渡。

### 4.3 文章索引、搜索和归档

ArticleLibrary 使用 useMemo 对文章做派生计算：

- 搜索标题、摘要、分类、标签和正文。
- 按分类筛选。
- 按标签筛选。
- 按年份生成归档分组。
- 使用文章 slug 跳转到详情页。

当前文章分类统一为三类：

- **技术实践**：前端实验、内容工程、机器人和强化学习等可复现的实现过程。
- **经验分享**：写作规范、学习方法和工程复盘等总结性内容。
- **杂项**：课程笔记和暂时无法归入前两类的探索记录。

分类默认封面直接复用初始资源：技术实践使用 `card-periwinkle.png`，经验分享使用 `card-violet.png`，杂项使用 `card-orchid.png`。

搜索框还监听 Ctrl + K、⌘ + K 和 /，方便在文章较多时快速定位内容。

### 4.4 Markdown、代码和公式渲染

文章正文由下面的插件链处理：

~~~jsx
<ReactMarkdown
  remarkPlugins={[remarkGfm, remarkMath]}
  rehypePlugins={[rehypeKatex, rehypeHighlight]}
>
  {normalizeMathBlocks(body)}
</ReactMarkdown>
~~~

- GFM 支持表格、任务列表和删除线。
- rehype-highlight 为 fenced code block 增加高亮。
- MarkdownCode 自定义代码组件，为代码块增加语言标签和复制按钮。
- rehype-katex 将 LaTeX 转为公式 DOM，并引入 KaTeX 样式。
- normalizeMathBlocks() 会把同一行的 $$...$$ 规范化为独立行，避免 Markdown 解析器把块级公式识别成普通文本。

推荐公式写法：

~~~md
行内公式：机器人受到的外力为 $\mathbf{F}_{\text{ext}}$。

$$
\mathbf{F}_{\text{ext}} =
\begin{bmatrix}
0 \\
0 \\
F_z
\end{bmatrix}
$$
~~~

块级公式的两个 $$ 必须各自单独占一行。公式较长时，样式中的 .katex-display 会允许横向滚动，避免移动端撑破页面。

### 4.5 文章目录和长目录处理

TableOfContents 从正文中提取二级和三级标题，并通过 slugify() 生成锚点。目录使用 sticky 布局：

- 桌面端：目录固定在文章右侧。
- 目录过长：侧栏使用 max-height 和 overflow-y: auto，可以独立滚动。
- 移动端：目录移动到正文上方，使用两列布局和最大高度滚动。

这样长文章不会把页面高度和布局撑坏，标题也可以直接通过锚点跳转。

### 4.6 动效实现

站点采用纯黑虚空（`#000000`）视觉体系，样式与动效按模块拆分在 `src/styles/`（`tokens.css`、`layout.css`、`home.css`、`articles.css`、`toolbox.css`）中：

- `AmbientParticles` / `ConstellationCanvas`：使用 Canvas 渲染轻量环境粒子与可切换的神经网络 / 人形姿态 / 流形星座动效。
- 媒体视口联动：`MediaShowcase` 通过 `IntersectionObserver` 控制视频仅在可见时自动播放。
- 平滑交互过渡：导航、按钮与筛选状态使用轻量 CSS `transition`。
- `prefers-reduced-motion`：用户开启减少动态效果时，自动关闭平滑滚动并降低 Canvas 动画强度。

颜色、字体与间距变量集中在 `src/styles/tokens.css` 的 `:root` 中，后续调整主题时无需逐个修改组件。

### 4.7 SEO、RSS 和站点地图

applySeo() 会在路由变化时更新：

- document.title
- description
- Open Graph 和 Twitter Card
- canonical URL
- 首页 Person JSON-LD
- 文章页 TechArticle JSON-LD

构建前会执行 prebuild：

~~~text
npm run build
  └─ node scripts/generate-site-assets.mjs
       ├─ public/feed.xml
       ├─ public/sitemap.xml
       └─ public/robots.txt
~~~

脚本读取文章 Front Matter，根据 SITE_URL 生成绝对链接。正式部署前应设置：

~~~env
SITE_URL=https://你的正式域名
~~~

不要把真实 token 写进仓库，.env 已被 .gitignore 忽略。

### 4.8 GitHub 项目同步

只有项目 Front Matter 明确加入 `githubSync: true` 时，自动维护才会启用：

~~~yaml
githubSync: true
~~~

同步任务由 GitHub Actions 每 6 小时自动运行，也可以在 Actions 页面选择
`sync-github-projects` 工作流，通过 `workflow_dispatch` 手动同步。工作流会从项目的
`url`（例如 `https://github.com/Ouy5517/demo`）解析 GitHub 的 owner 和 name，因此
URL 中的仓库归属优先于文件名。未加入 `githubSync: true` 的项目会被跳过；缺少可解析的
GitHub URL 时，使用 `GITHUB_USERNAME` 与项目 `name` 回退；缺少可解析的 GitHub URL 且缺少
`name` 时跳过项目。

Actions 自动维护这些项目元数据：

- `url`：仓库地址。
- `description`：仓库描述；GitHub 返回空描述时保留本地已有描述。
- `status`：归档为“已归档”；未归档且最近 180 天有推送为“进行中”；否则为“维护中”。
- `githubStars`、`githubForks`：Star 和 Fork 数。
- `githubUpdated`：最近推送日期。

`title`、`detail`、`stack`、`featured`、`image`、`draft`、正文以及其他手工字段始终由
博客维护，不会被同步覆盖。API 请求只要有失败，脚本就零写入并让工作流失败，以免产生
不完整的项目文件。同步完成后只在项目元数据有变化时提交；无变化运行不会
创建 commit。Bot commit 推送到 `main` 后，GitHub Pages 工作流会自动部署。

本地可以用下面的命令预览或排查同步结果：

~~~powershell
cd Ouy5517.github.io
npm run sync:github
npm run build
~~~

`npm run sync:github` 只执行本地同步，适合预览和调试；它不会自动提交或推送。Actions
运行时直接使用 GitHub 提供的 `GITHUB_TOKEN`，无需额外配置 token；本地若遇到 API 限流，
可按需在 `.env` 中提供个人 `GITHUB_TOKEN`，但不要把真实 token 写进仓库。

### 4.9 QQ 音乐缓存转换工具箱

站点还提供两个工具箱路由：

- `/tools`：工具箱入口，用于查看本地工具。
- `/tools/qq-music-converter`：QQ 音乐缓存转换器，可将 MFLAC 转为 FLAC、MGG 转为 OGG。

浏览器只会连接本机的桥接服务（`127.0.0.1`），文件不会上传到博客服务器。使用转换器前，请先启动 QQ 音乐客户端，并在本机运行 `bridge/qq-music` 目录构建得到的桥接程序；桥接程序需要附加到正在运行的 QQ 音乐进程以读取缓存。详细的构建、排错与升级说明见 [`bridge/qq-music/README.md`](bridge/qq-music/README.md)。

## 五、文章和项目如何增加

### 5.1 新增文章

在 src/content/posts/ 创建 Markdown 文件，例如 2026-09-01-tcp-notes.md：

~~~md
---
slug: tcp-notes
date: 2026.09.01
category: 技术实践
tags:
  - TCP
  - 课程笔记
title: TCP 拥塞控制学习笔记
excerpt: 记录慢启动、拥塞避免和快速重传的核心思路。
image: /assets/card-periwinkle.png
readingTime: 8
draft: false
---

## 正文标题

这里写文章内容。
~~~

关键字段：

| 字段 | 作用 |
| --- | --- |
| slug | 文章 URL，建议只用小写英文、数字和连字符 |
| date | 排序和归档日期，格式为 YYYY.MM.DD |
| category | 文章分类 |
| tags | 标签数组 |
| title | 文章标题 |
| excerpt | 首页和索引页摘要 |
| image | 可选，必须从 /assets/ 开始；留空时按分类自动使用对应封面 |
| readingTime | 阅读时间，单位为分钟 |
| draft | true 时不会进入页面和 RSS |

### 5.2 新增项目

在 src/content/projects/ 创建 Markdown 文件：

~~~md
---
name: minidb
title: MiniDB：简易数据库实现
description: 使用 C++ 实现页式存储、B+ 树索引和基础 SQL 执行器。
detail: 记录项目目标、关键实现和调试过程。
stack:
  - C++
  - B+ Tree
url: https://github.com/你的用户名/minidb
status: 进行中
featured: true
githubSync: false
---

这里可以写项目补充说明。
~~~

页面会自动读取 projects 文件夹中的所有项目，不需要修改 App.jsx。

### 5.3 添加文章图片

将图片放入 public/assets/，Front Matter 使用：

~~~yaml
image: /assets/card-periwinkle.png
~~~

不要写成 public/assets/tcp-notes.png。研究演示媒体存放在 `public/assets/research/`，个人头像使用 `public/assets/avatar-cat.png`，文章分类默认封面使用 `card-periwinkle.png`、`card-violet.png`、`card-orchid.png`。图片建议使用小写英文和连字符命名，并在提交前压缩体积。

## 六、本地开发和验证

~~~powershell
git clone https://github.com/Ouy5517/Ouy5517.github.io.git
cd Ouy5517.github.io
npm install
npm run dev
~~~

常用命令：

| 命令 | 用途 |
| --- | --- |
| npm run dev | 启动本地开发服务器 |
| npm run build | 生成生产构建并同步 RSS、sitemap、robots |
| npm run preview | 预览 dist 构建结果 |
| npm run sync:github | 同步勾选了 githubSync 的项目 |

QQ 音乐工具箱的桥接服务维护命令请见 [`bridge/qq-music/README.md`](bridge/qq-music/README.md)。它只应在需要转换的 Windows 电脑本地运行，且 QQ 音乐客户端必须保持运行。

提交前建议至少验证：

1. 首页、/articles 和一篇文章详情页可以打开。
2. 直接刷新 /articles/文章-slug 不出现 404。
3. 搜索、分类、标签和归档筛选正常。
4. 代码复制按钮和 KaTeX 公式正常显示。
5. 长目录可以滚动，移动端没有横向溢出。
6. npm run build 成功完成。

## 七、部署实现

项目使用 GitHub Pages 的持续部署链路：

~~~text
本地修改 Markdown / React / CSS
        ↓ git commit + git push
GitHub main
        ↓ GitHub Actions
npm ci → npm test → npm run build
        ↓
上传 dist → 发布 GitHub Pages
~~~

部署工作流位于 `.github/workflows/deploy-github-pages.yml`，其中正式站点地址固定为：

~~~yaml
SITE_URL: https://ouy5517.github.io
~~~

仓库重命名为 `Ouy5517.github.io` 后，在 GitHub 仓库中确认：

- Settings → Pages → Source 选择 GitHub Actions。
- Actions 中的 `Deploy GitHub Pages` 工作流执行成功。
- Environments 中的 `github-pages` 指向 `https://ouy5517.github.io`。

公开仓库使用标准 GitHub-hosted runner 构建，不依赖本机运行。旧 Netlify 项目可以在迁移验证完成前继续保留，避免切换期间中断访问。

当前仓库还包含 public/admin/，用于预留 Decap CMS。若启用后台，需要额外配置身份认证和 GitHub 写入权限；生产环境建议先使用 GitHub 提交 Markdown，确认部署稳定后再配置 CMS 登录。

## 八、如何更新线上内容

最稳定的更新流程是：

1. 修改或新增 src/content/posts/*.md、src/content/projects/*.md。
2. 本地执行 npm run build。
3. 检查 git diff，确认只包含预期文件。
4. 提交并推送到 main。
5. GitHub Actions 自动构建并发布，完成后线上内容更新。

也可以直接在 GitHub 网页编辑 Markdown 文件。提交后，GitHub Pages 会走同样的自动部署流程。

## 九、当前限制和后续计划

- 评论功能尚未接入，后续可以增加 Giscus。
- Front Matter 使用轻量解析器，字段格式需要遵循示例。
- Decap CMS 已预留页面和集合配置，但后台认证仍需要单独配置。
- 当前项目是客户端渲染的 Vite SPA，后续如果文章数量明显增长，可以迁移到 Astro、Hugo 或 Next.js 以获得更强的静态生成能力。

## License

博客内容和代码仅供学习与个人展示使用。文章转载请保留原作者信息和原文链接。
