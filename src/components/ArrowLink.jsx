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
