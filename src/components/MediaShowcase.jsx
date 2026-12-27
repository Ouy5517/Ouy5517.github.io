import { Pause, Play } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "./ArrowLink.jsx";

export function MediaShowcase({ items, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const current = items?.[activeIndex] || items?.[0] || null;

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || !current || current.type !== "video") return undefined;

    const syncPlayback = (isVisible) => {
      if (paused || !isVisible) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      syncPlayback(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => syncPlayback(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [current?.id, current?.type, paused]);

  if (!current) return null;

  const isChart = current.src.endsWith(".png");

  return (
    <div className="media-showcase">
      <div className="media-frame" ref={frameRef}>
        {current.type === "video" ? (
          <>
            <video
              key={current.src}
              ref={videoRef}
              className="media-element"
              src={current.src}
              autoPlay={!paused}
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={current.title}
            />
            <button
              type="button"
              className="media-playback-toggle"
              aria-pressed={paused}
              aria-label={paused ? "播放仿真视频" : "暂停仿真视频"}
              onClick={() => setPaused((state) => !state)}
            >
              {paused ? <Play size={13} weight="fill" aria-hidden="true" /> : <Pause size={13} weight="fill" aria-hidden="true" />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
          </>
        ) : (
          <img
            key={current.src}
            className={isChart ? "media-element is-contain" : "media-element"}
            src={current.src}
            alt={current.title}
            loading="lazy"
          />
        )}
      </div>

      <div className="media-meta">
        <p className="media-kicker">{current.label}</p>
        <h3 className="media-title">{current.title}</h3>
        <p className="media-caption">{current.caption}</p>
        {current.articleSlug && onNavigate && (
          <div>
            <ArrowLink accent onClick={() => onNavigate(`/articles/${current.articleSlug}`)}>
              阅读深度实践长文
            </ArrowLink>
          </div>
        )}
      </div>

      {items.length > 1 && (
        <div className="media-controls">
          <div className="carousel-dots" role="tablist" aria-label="切换仿真演示">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={item.title}
                className={idx === activeIndex ? "carousel-dot is-active" : "carousel-dot"}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
          <div className="media-selector-list">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.title}
                aria-pressed={idx === activeIndex}
                className={idx === activeIndex ? "media-selector-btn is-active" : "media-selector-btn"}
                onClick={() => setActiveIndex(idx)}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
