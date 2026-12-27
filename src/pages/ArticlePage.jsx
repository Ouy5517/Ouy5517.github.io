import { ArrowLeft, Check, Clock } from "@phosphor-icons/react";
import { isValidElement, useEffect, useMemo, useRef, useState } from "react";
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

function createSlugger() {
  const counts = new Map();
  return (value) => {
    const base = slugify(value);
    const seen = counts.get(base) || 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen + 1}`;
  };
}

function extractHeadings(source) {
  const nextSlug = createSlugger();
  const headings = [];
  let activeFence = null;

  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trimStart();
    const indent = line.length - trimmed.length;
    if (!activeFence) {
      const openMatch = indent <= 3 ? trimmed.match(/^(`{3,}|~{3,})(.*)$/) : null;
      if (openMatch && !(openMatch[1][0] === "`" && openMatch[2].includes("`"))) {
        activeFence = { char: openMatch[1][0], length: openMatch[1].length };
        continue;
      }
      const headingMatch = line.match(/^(#{2,3})\s+(.+?)(?:\s+#+)?\s*$/);
      if (headingMatch) {
        const title = headingMatch[2].trim();
        headings.push({
          level: headingMatch[1].length,
          title,
          id: nextSlug(title),
        });
      }
    } else {
      const closeMatch = indent <= 3 ? trimmed.match(/^(`{3,}|~{3,})\s*$/) : null;
      if (closeMatch && closeMatch[1][0] === activeFence.char && closeMatch[1].length >= activeFence.length) {
        activeFence = null;
      }
    }
  }

  return headings;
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

function MarkdownPre({ children }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const codeElement = Array.isArray(children)
    ? children.find((child) => isValidElement(child))
    : isValidElement(children)
      ? children
      : null;
  const codeProps = codeElement?.props || {};
  const value = childrenToText(codeProps.children ?? children).replace(/\n$/, "");
  const language = codeProps.className?.match(/language-([^\s]+)/)?.[1] || "text";

  const copyCode = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{language}</span>
        <button type="button" onClick={copyCode}>
          {copied ? (
            <>
              <Check size={14} aria-hidden="true" /> 已复制
            </>
          ) : (
            "复制代码"
          )}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}

function MarkdownArticle({ body }) {
  const nextSlug = createSlugger();
  const components = {
    pre: MarkdownPre,
    code: ({ className, children, ...props }) => (
      <code className={className ? className : "inline-code"} {...props}>
        {children}
      </code>
    ),
    h2: ({ children }) => <h2 id={nextSlug(childrenToText(children))}>{children}</h2>,
    h3: ({ children }) => <h3 id={nextSlug(childrenToText(children))}>{children}</h3>,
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
  const headings = useMemo(() => extractHeadings(post.body), [post.body]);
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

function isVideoSource(src) {
  return /\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(String(src || ""));
}

function ArticleMedia({ post }) {
  const items = [
    post.demoPrimarySrc && {
      label: post.demoPrimaryLabel || "SIMULATION DEMO",
      title: post.demoPrimaryTitle || post.title,
      description: post.demoPrimaryCaption || "",
      src: post.demoPrimarySrc,
    },
    post.demoSecondarySrc && {
      label: post.demoSecondaryLabel || "EVALUATION RESULT",
      title: post.demoSecondaryTitle || post.title,
      description: post.demoSecondaryCaption || "",
      src: post.demoSecondarySrc,
    },
    !post.demoPrimarySrc &&
      post.trainingVideo && {
        label: "TRAINING PROCESS",
        title: "外力课程与起身策略训练",
        description: "记录策略在 GPU 并行仿真中的训练过程，观察起身动作从探索到稳定收敛的变化。",
        src: post.trainingVideo,
      },
    !post.demoSecondarySrc &&
      post.resultVideo && {
        label: "EVALUATION RESULT",
        title: "全向跌倒恢复训练结果",
        description: "展示当前策略在不同跌倒姿态与扰动下的自主起身效果。",
        src: post.resultVideo,
      },
  ].filter(Boolean);

  if (!items.length) return null;

  const sectionTitle = post.demoSectionTitle || "训练过程与结果";
  const sectionSubtitle =
    post.demoSectionSubtitle || "用仿真回放与基准对照直观了解策略表现，以及当前阶段能够达到的控制效果。";

  return (
    <section className="article-media" aria-label="文章仿真演示">
      <div className="article-media-heading">
        <p className="eyebrow">SIMULATION PLAYBACK</p>
        <h2>{sectionTitle}</h2>
        <p>{sectionSubtitle}</p>
      </div>
      <div className="article-video-grid">
        {items.map((item) => (
          <figure className="article-video-card" key={item.src}>
            <div className="article-video-frame">
              {isVideoSource(item.src) ? (
                <video controls preload="metadata" playsInline>
                  <source src={item.src} type="video/mp4" />
                  你的浏览器暂不支持 HTML5 视频播放。
                </video>
              ) : (
                <img src={item.src} alt={item.title} loading="lazy" />
              )}
            </div>
            <figcaption>
              <p className="article-video-label">{item.label}</p>
              <strong>{item.title}</strong>
              {item.description && <p>{item.description}</p>}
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
        <ArticleMedia post={post} />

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
