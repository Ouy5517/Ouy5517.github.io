import { List, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./BrandMark.jsx";

export function SiteHeader({ onNavigate, pathname = "/" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(scrollTimerRef.current), []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navigate = (path) => {
    if (typeof window !== "undefined") window.clearTimeout(scrollTimerRef.current);
    setMenuOpen(false);
    onNavigate(path);
  };

  const goSection = (id) => {
    if (typeof window !== "undefined") window.clearTimeout(scrollTimerRef.current);
    setMenuOpen(false);
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      onNavigate("/");
      scrollTimerRef.current = window.setTimeout(() => {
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
