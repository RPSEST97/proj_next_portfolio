"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import { ProcessOrnament } from "@/components/process-art";
import { useLanguage } from "@/components/providers/language-provider";
import type { WorkFilter } from "@/content";

function CardShell({ href, children }: { href?: string; children: ReactNode }) {
  return href ? (
    <a className="work-shell" href={href} target="_blank" rel="noopener noreferrer" draggable={false}>
      {children}
    </a>
  ) : (
    <div className="work-shell">{children}</div>
  );
}

export function WorkSection() {
  const { content, showEn, showTh } = useLanguage();
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [view, setView] = useState({ progress: 1, atStart: true, atEnd: true });
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);

  const projects = content.projects.filter(
    (project) => filter === "all" || project.filter === filter,
  );
  const total = projects.length;

  const stepSize = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return 0;
    return first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    const atEnd = left >= max - 2;
    setView({
      progress: track.scrollWidth ? Math.min(1, (left + track.clientWidth) / track.scrollWidth) : 1,
      atStart: left <= 2,
      atEnd,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, filter]);

  const scrollTo = (left: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current?.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const step = stepSize();
    if (!track || !step) return;
    const position = track.scrollLeft / step;
    const target = direction > 0 ? Math.floor(position + 0.05) + 1 : Math.ceil(position - 0.05) - 1;
    scrollTo(target * step);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const actions: Record<string, () => void> = {
      ArrowRight: () => move(1),
      ArrowLeft: () => move(-1),
      Home: () => scrollTo(0),
      End: () => scrollTo(trackRef.current?.scrollWidth ?? 0),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  // Touch and trackpads use native scrolling; this adds mouse dragging.
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    if (!dragged.current) {
      if (Math.abs(event.clientX - drag.current.x) < 6) return;
      // Capture only once dragging starts, so a plain click still reaches the link.
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
  };

  const onPointerUp = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    if (!dragged.current) {
      drag.current = null;
      return;
    }
    const track = event.currentTarget;
    const delta = drag.current.x - event.clientX;
    const step = stepSize() || 1;
    const start = Math.round(drag.current.left / step);
    let target = Math.round(track.scrollLeft / step);
    if (target === start && Math.abs(delta) > 40) target += delta > 0 ? 1 : -1;
    drag.current = null;
    const max = track.scrollWidth - track.clientWidth;
    const left = Math.max(0, Math.min(max, target * step));
    const release = () => {
      if (!drag.current) delete track.dataset.dragging;
    };
    if (Math.abs(left - track.scrollLeft) < 2) {
      release();
      return;
    }
    scrollTo(left);
    window.setTimeout(release, 500);
  };

  const onClickCapture = (event: MouseEvent<HTMLUListElement>) => {
    // event.detail is 0 for keyboard activation, which is never a drag.
    if (dragged.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
    dragged.current = false;
  };

  return (
    <section className="work-section" id="work">
      <div className="site-shell py-14 md:py-20">
        <div className="work-head">
          <div>
            {showEn ? <h2 className="section-title work-heading">{content.workTitle}</h2> : null}
            {showTh ? (
              <p className={showEn ? "section-th" : "section-title thai"} lang="th">
                {content.workTh}
              </p>
            ) : null}
          </div>
          <ProcessOrnament />
          <div className="filter-row flex flex-wrap justify-center gap-x-6 gap-y-2">
            {content.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                className="work-filter"
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-8"
          role="region"
          aria-roledescription="carousel"
          aria-label={content.workTitle}
          onKeyDown={onKeyDown}
        >
          <ul
            id="work-track"
            ref={trackRef}
            className="work-track"
            tabIndex={0}
            onScroll={measure}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={(event) => {
              if (!dragged.current) onPointerUp(event);
            }}
            onClickCapture={onClickCapture}
            onDragStart={(event) => event.preventDefault()}
          >
            {projects.map((project, index) => (
              <li
                key={project.id}
                className="work-card"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${total}: ${project.title}`}
              >
                <CardShell href={project.href}>
                  <div className="work-face">
                    {project.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.image.src}
                        alt={project.image.alt}
                        width={project.image.width}
                        height={project.image.height}
                        loading="lazy"
                        draggable={false}
                        style={{ objectPosition: project.image.position }}
                      />
                    ) : (
                      project.title
                    )}
                  </div>
                  <div className="work-body">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="work-title">
                        {project.title}
                        {project.href ? (
                          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                            <path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        ) : null}
                      </h3>
                      <p className="work-meta">{project.meta}</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>
                </CardShell>
              </li>
            ))}
          </ul>

          <div className="work-controls">
            <p className="work-count">
              <span>{String(total).padStart(2, "0")}</span> {total === 1 ? "project" : "projects"}
            </p>
            <div className="work-progress" aria-hidden="true">
              <div style={{ width: `${view.progress * 100}%` }} />
            </div>
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                className="work-arrow"
                aria-controls="work-track"
                aria-label={direction < 0 ? "Previous project" : "Next project"}
                aria-disabled={direction < 0 ? view.atStart : view.atEnd}
                onClick={() => move(direction)}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path
                    d={direction < 0 ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
