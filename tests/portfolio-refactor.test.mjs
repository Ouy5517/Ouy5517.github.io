import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { extractRepository } from "../scripts/sync-github-projects.mjs";
import { parseValue } from "../src/content/parse-value.js";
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

let viteServer;

async function loadFrontendModule(pathname) {
  if (!viteServer) {
    viteServer = await createServer({
      optimizeDeps: { noDiscovery: true },
      server: { middlewareMode: true, hmr: false, ws: false },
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

  const selectorListMatch = mediaHtml.match(/<div class="media-selector-list">([\s\S]*?)<\/div>/);
  assert.ok(selectorListMatch, "MediaShowcase should render numbered selector buttons");
  const selectorButtons = [...selectorListMatch[1].matchAll(/<button\b[^>]*>/g)].map((m) => m[0]);
  assert.equal(selectorButtons.length, researchPillars[0].media.length);
  selectorButtons.forEach((btnHtml, idx) => {
    assert.match(btnHtml, new RegExp(`aria-pressed="${idx === 0 ? "true" : "false"}"`));
    const expectedLabel = researchPillars[0].media[idx].title;
    assert.ok(btnHtml.includes(`aria-label="${expectedLabel}"`), `missing aria-label on selector button ${idx}`);
  });

  const emptyMediaHtml = renderToStaticMarkup(
    createElement(MediaShowcase, { items: [], onNavigate: () => {} }),
  );
  assert.equal(emptyMediaHtml, "");
});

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
  assert.match(libraryHtml, /能力感知型 7v7 分层战术 RL 思路/);
  assert.match(libraryHtml, /AMP 仿生步态与跨仿真器对齐经验/);
  assert.doesNotMatch(libraryHtml, /TCP 拥塞控制/);

  const getupPost = findPost("humanoid-t1-getup-rl");
  assert.ok(getupPost, "humanoid-t1-getup-rl post must exist");
  const articleHtml = renderToStaticMarkup(
    createElement(ArticlePage, { post: getupPost, onNavigate: () => {} }),
  );
  assert.match(articleHtml, /重塑跌倒恢复/);
  assert.match(articleHtml, /getup-training-process\.mp4/);

  const ampPost = findPost("amp-locomotion-and-sim2real-alignment");
  assert.ok(ampPost, "amp-locomotion-and-sim2real-alignment post must exist");
  const ampHtml = renderToStaticMarkup(
    createElement(ArticlePage, { post: ampPost, onNavigate: () => {} }),
  );
  assert.match(ampHtml, /t2-walk-amp-sprint-v2\.mp4/);
  assert.doesNotMatch(ampHtml, /<pre>\s*<div class="code-block">/);
  assert.match(ampHtml, /<div class="code-toolbar"><span>yaml<\/span>/);
  assert.doesNotMatch(ampHtml, /hljs yaml/);

  const tacticsPost = findPost("capability-aware-tactical-rl");
  assert.ok(tacticsPost, "capability-aware-tactical-rl post must exist");
  const tacticsHtml = renderToStaticMarkup(
    createElement(ArticlePage, { post: tacticsPost, onNavigate: () => {} }),
  );
  assert.match(tacticsHtml, /<img[^>]+soccer_tactics_benchmark\.png/);
  assert.match(tacticsHtml, /<div class="code-toolbar"><span>python<\/span>/);
  assert.doesNotMatch(tacticsHtml, /hljs python/);

  const notFoundHtml = renderToStaticMarkup(createElement(NotFoundPage, { onNavigate: () => {} }));
  assert.match(notFoundHtml, /404/);
});

test("publishes exactly the 5 embodied AI RL articles, resolves all pillar cross-links, and hides drafted legacy posts", async () => {
  const { categories, findPost, posts } = await loadFrontendModule("/src/content/content.js");
  assert.deepEqual(
    posts.map((post) => post.slug),
    [
      "capability-aware-tactical-rl",
      "motion-retargeting-and-world-model-imitation",
      "humanoid-kick-pass-dribble-curriculum",
      "amp-locomotion-and-sim2real-alignment",
      "humanoid-t1-getup-rl",
    ],
  );
  assert.deepEqual(categories, ["全部", "经验分享", "技术实践"]);

  for (const legacySlug of [
    "tcp-congestion-control",
    "typed-content-model",
    "scroll-video-frontend",
    "markdown-writing-guide",
  ]) {
    assert.equal(findPost(legacySlug), undefined, `legacy post ${legacySlug} should be drafted`);
  }

  for (const media of researchPillars.flatMap((pillar) => pillar.media)) {
    assert.ok(media.articleSlug, `pillar media ${media.id} should cross-link to an RL note`);
    assert.ok(findPost(media.articleSlug), `pillar articleSlug ${media.articleSlug} must resolve`);
  }

  for (const post of posts) {
    for (const demoSrc of [post.demoPrimarySrc, post.demoSecondarySrc].filter(Boolean)) {
      const absolutePath = path.join(root, "public", demoSrc.replace(/^\//, ""));
      assert.ok(fs.existsSync(absolutePath), `missing demo media ${demoSrc} in ${post.slug}`);
    }
  }
});

test("skips fenced code blocks and deduplicates colliding TOC heading slugs while keeping valid link nesting", async () => {
  const { HomePage } = await loadFrontendModule("/src/pages/HomePage.jsx");
  const { ArticleLibraryPage } = await loadFrontendModule("/src/pages/ArticleLibraryPage.jsx");
  const { ArticlePage } = await loadFrontendModule("/src/pages/ArticlePage.jsx");
  const { posts } = await loadFrontendModule("/src/content/content.js");

  for (const post of posts) {
    const html = renderToStaticMarkup(createElement(ArticlePage, { post, onNavigate: () => {} }));
    const tocMatch = html.match(/<nav class="article-toc"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(tocMatch, `${post.slug} should render a TOC`);
    const tocIds = [...tocMatch[1].matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    assert.ok(tocIds.length > 0, `${post.slug} TOC should contain headings`);
    for (const id of tocIds) {
      assert.ok(html.includes(`id="${id}"`), `TOC target #${id} must exist in ${post.slug}`);
    }
  }

  const duplicatePost = {
    ...posts[0],
    slug: "duplicate-headings-test",
    body: "## 重复标题\n\n正文 A。\n\n## 重复标题\n\n正文 B。\n\n~~~md\n## 代码块标题\n### 代码块小节\n~~~\n\n## 重复标题",
  };
  const dupHtml = renderToStaticMarkup(createElement(ArticlePage, { post: duplicatePost, onNavigate: () => {} }));
  const dupTocMatch = dupHtml.match(/<nav class="article-toc"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(dupTocMatch, "duplicate headings fixture should render a TOC");
  assert.deepEqual(
    [...dupTocMatch[1].matchAll(/href="#([^"]+)"/g)].map((match) => match[1]),
    ["重复标题", "重复标题-2", "重复标题-3"],
  );
  assert.match(dupHtml, /<h2 id="重复标题">/);
  assert.match(dupHtml, /<h2 id="重复标题-2">/);
  assert.match(dupHtml, /<h2 id="重复标题-3">/);
  assert.doesNotMatch(dupTocMatch[1], /代码块标题/);
  assert.doesNotMatch(dupTocMatch[1], /代码块小节/);

  const homeHtml = renderToStaticMarkup(createElement(HomePage, { onNavigate: () => {} }));
  assert.match(homeHtml, /<h3 class="spotlight-title"><a class="spotlight-title-btn" href="\/articles\//);
  assert.doesNotMatch(homeHtml, /<button[^>]*class="spotlight-title-btn"[^>]*><h3/);

  const libraryHtml = renderToStaticMarkup(createElement(ArticleLibraryPage, { onNavigate: () => {} }));
  assert.match(libraryHtml, /<a class="post-card-hit" href="\/articles\//);
  assert.doesNotMatch(libraryHtml, /<button[^>]*class="post-card-hit"/);
});

test("index.html and generate-site-assets.mjs reflect Ouy5517 embodied AI void theme", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const generator = fs.readFileSync(path.join(root, "scripts", "generate-site-assets.mjs"), "utf8");

  assert.match(html, /content="#000000"/);
  assert.match(html, /Ouy5517/);
  assert.match(html, /具身智能|人形机器人/);
  assert.match(generator, /Ouy5517/);
});
