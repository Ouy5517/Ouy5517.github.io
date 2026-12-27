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

function safeDecode(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

function readLocation() {
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const articleMatch = pathname.match(/^\/articles\/([^/]+)$/);
  const toolMatch = pathname.match(/^\/tools\/([^/]+)$/);
  return {
    pathname,
    articleSlug: articleMatch ? safeDecode(articleMatch[1]) : null,
    toolSlug: toolMatch ? safeDecode(toolMatch[1]) : null,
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
  if (location.pathname === "/admin" || location.pathname === "/admin/") {
    view = null;
  } else if (location.articleSlug) {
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
