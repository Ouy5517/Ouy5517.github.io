import { ArrowRight, EnvelopeSimple, GithubLogo } from "@phosphor-icons/react";
import { ArrowLink } from "../components/ArrowLink.jsx";
import { ConstellationCanvas } from "../components/ConstellationCanvas.jsx";
import { MediaShowcase } from "../components/MediaShowcase.jsx";
import { SiteFooter } from "../components/SiteFooter.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { featuredPost, posts, projects } from "../content/content.js";
import { architectureStages, profile, researchPillars, techStack } from "../content/research.js";

export function HomePage({ onNavigate }) {
  const scrollTo = (id) => {
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const secondaryPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <main className="site-content">
      <SiteHeader onNavigate={onNavigate} pathname="/" />

      <div className="page-shell">
        <section className="hero-section" id="top">
          <div className="hero-grid">
            <div className="hero-copy-col">
              <p className="eyebrow">{profile.heroEyebrow}</p>
              <h1 className="hero-title">
                {profile.heroTitleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className="hero-body">{profile.heroSummary}</p>
              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={() => scrollTo("research")}>
                  EXPLORE RESEARCH <ArrowRight size={16} aria-hidden="true" />
                </button>
                <ArrowLink onClick={() => onNavigate("/articles")}>READ TECH NOTES</ArrowLink>
              </div>
            </div>

            <ConstellationCanvas />
          </div>
        </section>

        {researchPillars.map((pillar) => (
          <section className="void-section" id={pillar.id} key={pillar.id}>
            <div className={pillar.layout === "media-left" ? "pillar-grid is-media-left" : "pillar-grid"}>
              <div className="pillar-copy">
                <p className="eyebrow">{pillar.eyebrow}</p>
                <h2 className="section-title">{pillar.headline}</h2>
                <p className="pillar-repos">Private: {pillar.privateRepos}</p>
                <p className="pillar-summary">{pillar.summary}</p>
                <dl className="metric-stream">
                  {pillar.metrics.map((metric) => (
                    <div className="metric-item" key={metric.label}>
                      <dt className="metric-value">{metric.value}</dt>
                      <dd className="metric-label" style={{ margin: 0 }}>
                        {metric.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pillar-media">
                <MediaShowcase items={pillar.media} onNavigate={onNavigate} />
              </div>
            </div>
          </section>
        ))}

        <section className="void-section" id="architecture">
          <div className="section-intro">
            <p className="eyebrow">ARCHITECTURE · SIM-TO-REAL PIPELINE</p>
            <h2 className="section-title-lg">From motion priors to real-time torque.</h2>
          </div>

          <div className="architecture-grid">
            <div className="pipeline-list">
              {architectureStages.map((stage) => (
                <div className="pipeline-stage" key={stage.step}>
                  <span className="pipeline-step">{stage.step}</span>
                  <div className="pipeline-body">
                    <h3>{stage.title}</h3>
                    <p className="pipeline-subtitle">{stage.subtitle}</p>
                    <ul className="pipeline-details">
                      {stage.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="stack-column" aria-label="核心技术栈">
              {techStack.map((group) => (
                <div className="stack-group" key={group.domain}>
                  <h3>{group.domain}</h3>
                  <div className="stack-items">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="void-section" id="projects">
          <div className="section-intro-split">
            <div>
              <p className="eyebrow">OPEN SOURCE · SYNCED WITH GITHUB</p>
              <h2 className="section-title">Public codebases &amp; engineering tools.</h2>
            </div>
            <ArrowLink accent href={profile.githubUrl}>
              VIEW ALL ON GITHUB
            </ArrowLink>
          </div>

          <div className="repo-list">
            {projects.map((project, index) => (
              <article className="repo-row" key={project.name}>
                <div className="repo-head">
                  <span className="repo-meta-line">
                    {project.status} · REPO {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="repo-title">{project.title}</h3>
                  <p className="repo-slug">{project.name}</p>
                </div>

                <div className="repo-body">
                  <p className="repo-desc">{project.description}</p>
                  {project.detail && <p className="repo-detail">{project.detail}</p>}
                  {project.githubUpdated && (
                    <p className="repo-stats">
                      <span>★ {project.githubStars || 0}</span>
                      <span>Fork {project.githubForks || 0}</span>
                      <span>Updated {project.githubUpdated}</span>
                    </p>
                  )}
                  <div className="repo-stack">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <ArrowLink href={project.url}>VIEW REPOSITORY</ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="void-section" id="articles">
          <div className="section-intro-split">
            <div>
              <p className="eyebrow">TECHNICAL NOTES · FIELD LOGS</p>
              <h2 className="section-title">Engineering deep dives.</h2>
            </div>
            <ArrowLink onClick={() => onNavigate("/articles")}>ALL ARTICLES</ArrowLink>
          </div>

          {featuredPost && (
            <div className="writing-spotlight">
              <div className="spotlight-copy">
                <p className="eyebrow">
                  FLAGSHIP NOTE · {featuredPost.date} · {featuredPost.readingTime} MIN READ
                </p>
                <h3 className="spotlight-title">
                  <a
                    className="spotlight-title-btn"
                    href={`/articles/${featuredPost.slug}`}
                    onClick={(event) => {
                      if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                        event.preventDefault();
                        onNavigate(`/articles/${featuredPost.slug}`);
                      }
                    }}
                  >
                    {featuredPost.title}
                  </a>
                </h3>
                <p className="spotlight-excerpt">{featuredPost.excerpt}</p>
                <div className="spotlight-meta">
                  <span>{featuredPost.tags.join(" · ")}</span>
                </div>
                <ArrowLink accent onClick={() => onNavigate(`/articles/${featuredPost.slug}`)}>
                  阅读完整技术复盘
                </ArrowLink>
              </div>

              <div className="notes-list" aria-label="其他技术文章">
                {secondaryPosts.map((post) => (
                  <button
                    key={post.slug}
                    type="button"
                    className="note-row"
                    onClick={() => onNavigate(`/articles/${post.slug}`)}
                  >
                    <span>{post.date}</span>
                    <strong>{post.title}</strong>
                    <em>{post.category}</em>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="void-section" id="about">
          <div className="about-grid">
            <div className="profile-card">
              <img className="profile-portrait" src={profile.avatar} alt={`${profile.handle} portrait`} />
              <p className="profile-role">{profile.role}</p>
              <h2 className="profile-name">
                {profile.handle} · {profile.alias}
              </h2>
              <p className="profile-affiliation">
                {profile.affiliation} · {profile.major}
              </p>
              <div className="profile-socials">
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <GithubLogo size={18} aria-hidden="true" /> GitHub
                </a>
                <a href={`mailto:${profile.email}`}>
                  <EnvelopeSimple size={18} aria-hidden="true" /> {profile.email}
                </a>
              </div>
            </div>

            <div className="about-copy">
              <p className="eyebrow">ABOUT &amp; COLLABORATION</p>
              <h2 className="section-title">{profile.aboutHeadline}</h2>
              <p className="about-body">{profile.aboutSummary}</p>
              <p className="about-visibility">{profile.visibilityNote}</p>
              <div className="about-actions">
                <a className="primary-button" href={`mailto:${profile.email}`}>
                  EMAIL ME <ArrowRight size={16} aria-hidden="true" />
                </a>
                <ArrowLink href={profile.githubUrl}>GITHUB PROFILE</ArrowLink>
                <ArrowLink href="/feed.xml">RSS FEED</ArrowLink>
              </div>
            </div>
          </div>
        </section>
      </div>

      <SiteFooter onNavigate={onNavigate} />
    </main>
  );
}
