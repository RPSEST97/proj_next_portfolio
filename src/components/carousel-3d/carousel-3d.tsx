"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import styles from "./carousel-3d.module.css";

export type Carousel3DItem = {
  id: string;
  title: string;
  subtitle?: string;
  /** Short detail shown ahead of the subtitle, such as a year. */
  meta?: string;
  /** Opens in a new tab. The action button is hidden when omitted. */
  href?: string;
  image?: { src: string; alt: string; width: number; height: number; position?: string };
};

type Props = {
  items: Carousel3DItem[];
  label: string;
  actionLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  emptyLabel?: string;
  /** Rotate the ring as the page scrolls. */
  scrollDriven?: boolean;
  /** Space in pixels kept clear above the pinned ring, for a fixed header. */
  stickyOffset?: number;
};

const STEP_DURATION = 520;
const SNAP_DURATION = 420;
const SNAP_DELAY = 140;
const MIN_SLOTS = 8;
const GAP = 0.34;
const SCROLL_PER_STEP = 170;
const MAX_SCROLL_STEPS = 6;

const wrap = (value: number, size: number) => ((value % size) + size) % size;
const pad = (value: number) => String(value).padStart(2, "0");
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Items repeat around the ring until it is full. */
const slotCount = (count: number) => (count > 1 ? count * Math.ceil(MIN_SLOTS / count) : 1);

/** Ring radius in card widths. */
const radiusOf = (slots: number) => (slots > 1 ? (1 + GAP) / 2 / Math.tan(Math.PI / slots) : 0);

function offsetOf(slot: number, position: number, slots: number) {
  const half = slots / 2;
  return wrap(slot - position + half, slots) - half;
}

function ringTransform(position: number, slots: number) {
  return `translateZ(calc(var(--c3-r) * -1)) rotateY(${((-position * 360) / slots).toFixed(3)}deg)`;
}

function slotStyle(slot: number, position: number, slots: number) {
  const angle = (360 / slots) * slot;
  const offset = slots > 1 ? offsetOf(slot, position, slots) : 0;
  const facing = Math.cos((offset / slots) * Math.PI * 2);
  const depth = (1 - facing) / 2;
  const back = facing < 0;
  const near = clamp(1 - Math.abs(offset));
  return {
    // Back cards turn around so their images are not mirrored.
    transform: `rotateY(${angle}deg) translateZ(var(--c3-r))${back ? " rotateY(180deg)" : ""}`,
    dim: (Math.min(1, Math.pow(depth, 0.6) * 1.15) * 0.74).toFixed(3),
    title: back ? "0" : (0.4 + near * 0.6).toFixed(3),
  };
}

export function Carousel3D(props: Props) {
  if (props.items.length === 0) {
    return (
      <p className={styles.empty} role="status">
        {props.emptyLabel ?? "Nothing to show."}
      </p>
    );
  }
  // A different set of items starts again from the first card.
  return <Carousel key={props.items.map((item) => item.id).join("|")} {...props} />;
}

function Carousel({
  items,
  label,
  actionLabel = "View Case",
  previousLabel = "Previous slide",
  nextLabel = "Next slide",
  scrollDriven = true,
  stickyOffset = 0,
}: Props) {
  const id = useId();
  const count = items.length;
  const slots = slotCount(count);
  const canMove = count > 1;
  const scrollSteps = Math.min(count, MAX_SCROLL_STEPS);

  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  // target = base + scrolled, so manual moves and page scroll add up.
  const motion = useRef({ position: 0, target: 0, base: 0, scrolled: 0, frame: 0, snap: 0 });
  const drag = useRef<{ id: number; x: number; y: number; from: number; start: number; step: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const hadFocus = useRef(false);

  const paint = useCallback(
    (position: number) => {
      motion.current.position = position;
      if (ringRef.current) ringRef.current.style.transform = ringTransform(position, slots);
      for (let slot = 0; slot < slots; slot++) {
        const card = cards.current[slot];
        if (!card) continue;
        const style = slotStyle(slot, position, slots);
        card.style.transform = style.transform;
        card.style.setProperty("--c3-dim", style.dim);
        card.style.setProperty("--c3-title", style.title);
      }
    },
    [slots],
  );

  const stop = useCallback(() => {
    cancelAnimationFrame(motion.current.frame);
    motion.current.frame = 0;
  }, []);

  useLayoutEffect(() => {
    paint(motion.current.position);
    return stop;
  }, [paint, stop]);

  const tween = useCallback(
    (target: number, duration: number, ease: (t: number) => number) => {
      const state = motion.current;
      stop();
      state.target = target;
      setActive(wrap(target, count));
      const from = state.position;
      if (reducedMotion() || from === target) {
        paint(target);
        return;
      }
      const begin = performance.now();
      const tick = (now: number) => {
        const t = clamp((now - begin) / duration);
        paint(t === 1 ? target : from + (target - from) * ease(t));
        state.frame = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      state.frame = requestAnimationFrame(tick);
    },
    [count, paint, stop],
  );

  const goTo = (target: number) => {
    const state = motion.current;
    clearTimeout(state.snap);
    state.base = target - state.scrolled;
    const moving = Math.abs(state.position - Math.round(state.position)) > 0.01;
    tween(target, STEP_DURATION, moving ? easeOut : easeInOut);
  };

  const move = (delta: number) => {
    if (canMove) goTo(Math.round(motion.current.target) + delta);
  };

  const jump = (index: number) => {
    const current = wrap(Math.round(motion.current.target), count);
    let delta = wrap(index - current, count);
    if (delta > count / 2) delta -= count;
    move(delta);
  };

  // Page scroll turns the ring. Native scrolling is never blocked.
  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!scrollDriven || !canMove || !root || !pin) return;
    const state = motion.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let range = 0;
    let top = 0;
    let last = 0;

    const measure = () => {
      const rect = root.getBoundingClientRect();
      if (range > 0) return clamp((top - rect.top) / range) * scrollSteps;
      // Without pinning, the ring turns gently while it crosses the viewport.
      return clamp((window.innerHeight * 0.25 - rect.top) / (window.innerHeight * 0.4)) * 2;
    };

    const layout = () => {
      const available = window.innerHeight - stickyOffset;
      const height = pin.offsetHeight;
      const pinned = fine.matches && !reduce.matches && height <= available;
      range = pinned ? scrollSteps * SCROLL_PER_STEP : 0;
      top = stickyOffset + Math.max(0, (available - height) / 2);
      root.style.height = pinned ? `${height + range}px` : "";
      pin.style.top = pinned ? `${top}px` : "";
      root.dataset.pinned = String(pinned);
      // Keep the current card when the geometry changes.
      const scrolled = measure();
      state.base += state.scrolled - scrolled;
      state.scrolled = scrolled;
    };

    const follow = (now: number) => {
      const dt = clamp(now - last, 0, 64);
      last = now;
      const diff = state.target - state.position;
      if (Math.abs(diff) < 0.001) {
        paint(state.target);
        state.frame = 0;
        return;
      }
      paint(state.position + diff * (1 - Math.exp(-dt / 90)));
      state.frame = requestAnimationFrame(follow);
    };

    const onScroll = () => {
      if (reduce.matches) return;
      const scrolled = measure();
      if (scrolled === state.scrolled) return;
      state.scrolled = scrolled;
      if (drag.current?.moved) return;
      state.target = state.base + scrolled;
      setActive(wrap(Math.round(state.target), count));
      stop();
      last = performance.now();
      state.frame = requestAnimationFrame(follow);
      clearTimeout(state.snap);
      state.snap = window.setTimeout(() => {
        if (!drag.current?.moved) tween(Math.round(state.target), SNAP_DURATION, easeOut);
      }, SNAP_DELAY);
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(pin);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", layout);
    return () => {
      observer.disconnect();
      clearTimeout(state.snap);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", layout);
    };
  }, [scrollDriven, canMove, count, scrollSteps, stickyOffset, paint, stop, tween]);

  // Keep keyboard focus inside the carousel when the focused link disappears.
  useEffect(() => {
    if (hadFocus.current && (document.activeElement === document.body || document.activeElement?.closest("[inert]"))) {
      stageRef.current?.focus({ preventScroll: true });
    }
    hadFocus.current = false;
  }, [active]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canMove || event.altKey || event.ctrlKey || event.metaKey) return;
    const actions: Record<string, () => void> = {
      ArrowRight: () => move(1),
      ArrowLeft: () => move(-1),
      Home: () => jump(0),
      End: () => jump(count - 1),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    hadFocus.current = true;
    action();
    requestAnimationFrame(() => {
      hadFocus.current = false;
    });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (!canMove || !event.isPrimary || event.button !== 0) return;
    const width = cards.current[0]?.offsetWidth ?? 400;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      from: motion.current.position,
      start: Math.round(motion.current.target),
      step: Math.max(130, width * 0.8),
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - state.y)) return;
      // Capture only once dragging starts, so a plain click still reaches the link.
      state.moved = true;
      state.from = motion.current.position;
      suppressClick.current = true;
      stop();
      clearTimeout(motion.current.snap);
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    if (reducedMotion()) return;
    const position = state.from - dx / state.step;
    paint(position);
    setActive(wrap(Math.round(position), count));
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.moved) return;
    delete event.currentTarget.dataset.dragging;
    if (event.type === "pointercancel") {
      goTo(state.start);
      return;
    }
    const dx = event.clientX - state.x;
    let target = Math.round(state.from - dx / state.step);
    if (target === state.start && Math.abs(dx) > 40) target += dx < 0 ? 1 : -1;
    goTo(target);
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    // event.detail is 0 for keyboard activation, which is never a drag.
    if (suppressClick.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
    suppressClick.current = false;
  };

  const current = items[active];

  const arrow = (direction: 1 | -1) => (
    <button
      type="button"
      className={styles.arrow}
      aria-controls={id}
      aria-label={direction < 0 ? previousLabel : nextLabel}
      disabled={!canMove}
      onClick={() => move(direction)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d={direction < 0 ? "M20 12H4m6-6c-1 3-3 5-6 6 3 1 5 3 6 6" : "M4 12h16m-6-6c1 3 3 5 6 6-3 1-5 3-6 6"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  return (
    <div
      ref={rootRef}
      className={styles.root}
      style={{ "--c3-radius": radiusOf(slots).toFixed(4) } as CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div ref={pinRef} className={styles.pin}>
        <div
          id={id}
          ref={stageRef}
          className={styles.stage}
          data-movable={canMove}
          tabIndex={canMove ? 0 : -1}
          role="group"
          aria-label={canMove ? `${label}. Use the left and right arrow keys to browse.` : label}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={() => {
            if (!drag.current?.moved) drag.current = null;
          }}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          {/* The ring is decorative; the captions below carry the accessible content. */}
          <div className={styles.viewport} aria-hidden="true">
            <ul ref={ringRef} className={styles.ring} style={{ transform: ringTransform(0, slots) }}>
              {Array.from({ length: slots }, (_, slot) => {
                const item = items[slot % count];
                const style = slotStyle(slot, 0, slots);
                return (
                  <li
                    key={slot}
                    ref={(node) => {
                      cards.current[slot] = node;
                    }}
                    className={styles.slot}
                    style={{ transform: style.transform, "--c3-dim": style.dim, "--c3-title": style.title } as CSSProperties}
                    onClick={() => {
                      const delta = Math.round(offsetOf(slot, Math.round(motion.current.target), slots));
                      if (delta) move(delta);
                    }}
                  >
                    <div className={styles.card}>
                      <div className={styles.face}>
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image.src}
                            alt=""
                            width={item.image.width}
                            height={item.image.height}
                            decoding="async"
                            draggable={false}
                            style={{ objectPosition: item.image.position }}
                          />
                        ) : null}
                      </div>
                    </div>
                    <p className={styles.title}>{item.title}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <span className={styles.rule} aria-hidden="true" />

          <div className={styles.captions}>
            {items.map((item, index) => {
              const isActive = index === active;
              return (
                <div
                  key={item.id}
                  className={styles.caption}
                  data-active={isActive}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}: ${item.title}`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <h3 className="sr-only">{item.title}</h3>
                  {item.subtitle || item.meta ? (
                    <p className={styles.subtitle}>
                      {item.meta ? <span className={styles.meta}>{item.meta}</span> : null}
                      {item.subtitle}
                    </p>
                  ) : null}
                  {item.image ? <span className="sr-only">{item.image.alt}</span> : null}
                  {item.href ? (
                    <a
                      className={styles.action}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      draggable={false}
                      aria-label={`${actionLabel}: ${item.title} (opens in a new tab)`}
                    >
                      {actionLabel}
                      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                        <path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {`${current.title}, ${active + 1} of ${count}`}
        </p>

        <div className={styles.controls}>
          {arrow(-1)}
          <p className={styles.count} aria-hidden="true">
            <span>{pad(active + 1)}</span> / {pad(count)}
          </p>
          {arrow(1)}
        </div>
      </div>
    </div>
  );
}
