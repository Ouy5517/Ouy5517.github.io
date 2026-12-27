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
