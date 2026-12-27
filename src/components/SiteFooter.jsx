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
