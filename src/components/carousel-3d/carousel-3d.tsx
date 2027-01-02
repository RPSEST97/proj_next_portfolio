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

type A11yCopy = {
  role: string;
  slideRole: string;
  hint: string;
  of: string;
  newTab: string;
};

const defaultA11y: A11yCopy = {
  role: "carousel",
  slideRole: "slide",
  hint: "Use the left and right arrow keys to browse.",
  of: "of",
  newTab: "opens in a new tab",
};

type Props = {
  a11y?: A11yCopy;
  items: Carousel3DItem[];
  label: string;
  actionLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  emptyLabel?: string;
  /** Step the ring with the mouse wheel while the pointer is over the cards. */
  wheelDriven?: boolean;
  /** Milliseconds between automatic steps. 0 turns autoplay off. */
  autoplay?: number;
};

const STEP_DURATION = 520;
const MIN_SLOTS = 8;
const GAP = 0.34;
const TOUCH_STEP_DURATION = 700;
/** Touch distances in pixels: where a drag starts and where a release changes card. */
const TOUCH_SLOP = 8;
const TOUCH_SWIPE = 28;
const TOUCH_SNAP_DURATION = 560;
/** Idle time after the last interaction before autoplay resumes. */
const AUTOPLAY_RESUME = 8000;
/** Quiet time that ends one wheel gesture, including trackpad momentum. */
const WHEEL_QUIET = 220;
const WHEEL_COOLDOWN = 650;
const WHEEL_THRESHOLD = 20;

const wrap = (value: number, size: number) => ((value % size) + size) % size;
const pad = (value: number) => String(value).padStart(2, "0");
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeCalm = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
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

/** Touch drags reach at most one card either way. */
function dragPosition(state: { from: number; start: number; step: number; touch: boolean }, dx: number) {
  const position = state.from - dx / state.step;
  return state.touch ? clamp(position, state.start - 1, state.start + 1) : position;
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
  a11y = defaultA11y,
  wheelDriven = true,
  autoplay = 6000,
}: Props) {
  const id = useId();
  const count = items.length;
  const slots = slotCount(count);
  const canMove = count > 1;

  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const motion = useRef({ position: 0, target: 0, frame: 0, lastInput: -Infinity });
  const drag = useRef<{ id: number; x: number; y: number; from: number; start: number; step: number; moved: boolean; touch: boolean; dx: number } | null>(null);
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

  const goTo = useCallback(
    (target: number) => {
      const state = motion.current;
      state.lastInput = performance.now();
      const moving = Math.abs(state.position - Math.round(state.position)) > 0.01;
      const touch = window.matchMedia("(pointer: coarse)").matches;
      if (moving) tween(target, touch ? TOUCH_STEP_DURATION : STEP_DURATION, easeOut);
      else if (touch) tween(target, TOUCH_STEP_DURATION, easeCalm);
      else tween(target, STEP_DURATION, easeInOut);
    },
    [tween],
  );

  const move = (delta: number) => {
    if (canMove) goTo(Math.round(motion.current.target) + delta);
  };

  const jump = (index: number) => {
    const current = wrap(Math.round(motion.current.target), count);
    let delta = wrap(index - current, count);
    if (delta > count / 2) delta -= count;
    move(delta);
  };

  // One wheel gesture over the cards turns the ring by one card.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!wheelDriven || !canMove || !viewport) return;
    let lastEvent = -Infinity;
    let lastStep = -Infinity;
    let lastPageScroll = -Infinity;
    let total = 0;
    let consumed = false;
    let passing = false;
    let run = 0;
    let runDirection = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const now = performance.now();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const amount = event.deltaMode === 1 ? delta * 16 : delta;
      const over = viewport.contains(event.target as Node);
      const fresh = now - lastEvent > WHEEL_QUIET;
      lastEvent = now;

      if (fresh) {
        total = 0;
        consumed = false;
        // A page scroll already under way carries on past the carousel.
        passing = now - lastPageScroll < WHEEL_QUIET;
        const direction = Math.sign(amount);
        if (direction !== runDirection || now - lastStep > 4000) run = 0;
        runDirection = direction;
        // After one full turn in the same direction, the wheel scrolls the page again.
        if (run >= count) {
          passing = true;
          run = 0;
        }
      }
      if (!over || passing) {
        lastPageScroll = now;
        passing = true;
        return;
      }
      event.preventDefault();
      if (consumed || now - lastStep < WHEEL_COOLDOWN) {
        consumed = true;
        return;
      }
      total += amount;
      if (Math.abs(total) < WHEEL_THRESHOLD) return;
      consumed = true;
      lastStep = now;
      run += 1;
      goTo(motion.current.target + Math.sign(total));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [wheelDriven, canMove, count, goTo]);

  useEffect(() => {
    const root = rootRef.current;
    if (!autoplay || !canMove || !root) return;
    const state = motion.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let lastStep = performance.now();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) lastStep = performance.now();
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(pinRef.current ?? root);
    const timer = window.setInterval(() => {
      const now = performance.now();
      const busy = !visible || reduce.matches || document.hidden || drag.current || state.frame || root.querySelector("a:focus-visible");
      if (busy) {
        if (state.frame || drag.current) lastStep = Math.max(lastStep, now - 600);
        return;
      }
      if (now - lastStep < autoplay || now - state.lastInput < AUTOPLAY_RESUME) return;
      lastStep = now;
      const target = Math.round(state.target) + 1;
      tween(target, 900, easeCalm);
    }, 250);
    const pause = () => {
      state.lastInput = performance.now();
    };
    const inputs = ["pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;
    inputs.forEach((name) => window.addEventListener(name, pause, { passive: true, capture: true }));
    return () => {
      observer.disconnect();
      clearInterval(timer);
      inputs.forEach((name) => window.removeEventListener(name, pause, { capture: true }));
    };
  }, [autoplay, canMove, tween]);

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
    const touch = event.pointerType !== "mouse";
    // On touch, only the ring itself takes swipes; the text below just scrolls.
    if (touch && !(event.target as Element).closest(`.${styles.viewport}`)) return;
    const width = cards.current[0]?.offsetWidth ?? 400;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      from: motion.current.position,
      start: Math.round(motion.current.target),
      step: touch ? Math.max(140, width * 0.75) : Math.max(130, width * 0.8),
      moved: false,
      touch,
      dx: 0,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    state.dx = dx;
    if (!state.moved) {
      const dy = Math.abs(event.clientY - state.y);
      if (state.touch) {
        if (dy > 10 && dy > Math.abs(dx)) {
          drag.current = null;
          return;
        }
        if (Math.abs(dx) < TOUCH_SLOP || Math.abs(dx) < dy) return;
      } else if (Math.abs(dx) < 8 || Math.abs(dx) < dy) return;
      // Capture only once dragging starts, so a plain click still reaches the link.
      state.moved = true;
      state.from = motion.current.position;
      suppressClick.current = true;
      stop();
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    if (reducedMotion()) return;
    const position = dragPosition(state, dx);
    paint(position);
    setActive(wrap(Math.round(position), count));
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    const cancelled = event.type === "pointercancel";
    if (state.touch) {
      // A cancelled pointer may report no position, so use the last one seen.
      const dx = cancelled ? state.dx : event.clientX - state.x;
      // A quick flick can end before any move event arrives.
      const swiped = state.moved || (!cancelled && Math.abs(dx) > Math.abs(event.clientY - state.y));
      const step = swiped && Math.abs(dx) >= TOUCH_SWIPE ? (dx < 0 ? 1 : -1) : 0;
      if (!state.moved && !step) return;
      suppressClick.current = true;
      delete event.currentTarget.dataset.dragging;
      motion.current.lastInput = performance.now();
      tween(state.start + step, TOUCH_SNAP_DURATION, easeOut);
      return;
    }
    if (!state.moved) return;
    delete event.currentTarget.dataset.dragging;
    if (cancelled) {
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
      aria-roledescription={a11y.role}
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
          aria-label={canMove ? `${label}. ${a11y.hint}` : label}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={() => {
            if (drag.current && !drag.current.moved && !drag.current.touch) drag.current = null;
          }}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          {/* The ring is decorative; the captions below carry the accessible content. */}
          <div ref={viewportRef} className={styles.viewport} aria-hidden="true">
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
                      const touch = window.matchMedia("(pointer: coarse)").matches;
                      // Tapping the front card, or a distant one on touch, keeps the selection.
                      if (delta && !(touch && Math.abs(delta) > 1)) move(delta);
                      else if (canMove) goTo(Math.round(motion.current.target));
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
                  aria-roledescription={a11y.slideRole}
                  aria-label={`${index + 1} ${a11y.of} ${count}: ${item.title}`}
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
                      aria-label={`${actionLabel}: ${item.title} (${a11y.newTab})`}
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
          {`${current.title}, ${active + 1} ${a11y.of} ${count}`}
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
