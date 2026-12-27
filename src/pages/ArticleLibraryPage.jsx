import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { categories, posts, tags } from "../content/content.js";

function ArticleCard({ post, onNavigate }) {
  return (
    <article className="post-card">
      <a
        className="post-card-hit"
        href={`/articles/${post.slug}`}
        onClick={(event) => {
          if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            onNavigate(`/articles/${post.slug}`);
          }
        }}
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
      </a>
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
