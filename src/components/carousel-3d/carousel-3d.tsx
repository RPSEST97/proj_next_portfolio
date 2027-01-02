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
};

const DURATION = 650;
const VISIBLE_REACH = 2.5;
const MIN_SLOTS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;
const pad = (value: number) => String(value).padStart(2, "0");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Short lists repeat so both sides of the loop stay filled. */
const slotCount = (count: number) => (count > 1 ? count * Math.ceil(MIN_SLOTS / count) : count);

function offsetOf(slot: number, position: number, slots: number) {
  const half = slots / 2;
  return wrap(slot - position + half, slots) - half;
}

function cardStyle(offset: number): CSSProperties {
  const distance = Math.abs(offset);
  const near = Math.min(distance, 1);
  const far = Math.max(distance - 1, 0);
  const side = Math.sign(offset);
  const x = side * (near * 0.72 + far * 0.42);
  const z = -(near * 0.32 + far * 0.3);
  const rotate = -side * (near * 42 + far * 8);
  const scale = 1 - near * 0.12 - far * 0.06;
  const opacity = Math.max(0, Math.min(1, (VISIBLE_REACH - distance) / 0.6));
  return {
    transform: `translate(-50%, -50%) perspective(calc(var(--c3-w) * 2.4)) translate3d(calc(var(--c3-w) * ${x.toFixed(4)} * var(--c3-spread)), 0, calc(var(--c3-w) * ${z.toFixed(4)})) rotateY(${rotate.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
    zIndex: 100 - Math.round(distance * 20),
    opacity,
    visibility: opacity === 0 ? "hidden" : "visible",
    ["--c3-dim" as string]: (near * 0.45 + Math.min(far, 1) * 0.25).toFixed(3),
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
}: Props) {
  const id = useId();
  const count = items.length;
  const slots = slotCount(count);
  const canMove = count > 1;

  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const motion = useRef({ position: 0, target: 0, frame: 0 });
  const drag = useRef<{ id: number; x: number; y: number; from: number; start: number; step: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const paint = useCallback(
    (position: number) => {
      motion.current.position = position;
      for (let slot = 0; slot < slots; slot++) {
        const card = cards.current[slot];
        if (!card) continue;
        const style = cardStyle(offsetOf(slot, position, slots)) as Record<string, string | number>;
        card.style.transform = String(style.transform);
        card.style.zIndex = String(style.zIndex);
        card.style.opacity = String(style.opacity);
        card.style.visibility = String(style.visibility);
        card.style.setProperty("--c3-dim", String(style["--c3-dim"]));
      }
    },
    [slots],
  );

  const stop = useCallback(() => cancelAnimationFrame(motion.current.frame), []);

  useLayoutEffect(() => {
    paint(motion.current.position);
    return stop;
  }, [paint, stop]);

  const goTo = useCallback(
    (target: number) => {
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
        const t = Math.min(1, Math.max(0, (now - begin) / DURATION));
        const eased = 1 - Math.pow(1 - t, 4);
        paint(t === 1 ? target : from + (target - from) * eased);
        if (t < 1) state.frame = requestAnimationFrame(tick);
      };
      state.frame = requestAnimationFrame(tick);
    },
    [count, paint, stop],
  );

  const move = (delta: number) => {
    if (canMove) goTo(motion.current.target + delta);
  };

  const jump = (index: number) => {
    const { target } = motion.current;
    let delta = wrap(index - wrap(target, count), count);
    if (delta > count / 2) delta -= count;
    move(delta);
  };

  // Keep keyboard focus inside the carousel when the focused link disappears.
  const hadFocus = useRef(false);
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
      start: motion.current.target,
      step: Math.max(140, width * 0.6),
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
      className={styles.root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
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
        <div className={styles.sizer} aria-hidden="true" />
        <ul className={styles.track}>
          {Array.from({ length: slots }, (_, slot) => {
            const item = items[slot % count];
            return (
              <li
                key={slot}
                ref={(node) => {
                  cards.current[slot] = node;
                }}
                className={styles.card}
                style={cardStyle(offsetOf(slot, 0, slots))}
                aria-hidden="true"
                onClick={() => {
                  const delta = Math.round(offsetOf(slot, motion.current.target, slots));
                  if (delta) move(delta);
                }}
              >
                <div className={styles.face}>
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image.src}
                      alt=""
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      draggable={false}
                      style={{ objectPosition: item.image.position }}
                    />
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.overlay}>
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
                  <h3 className={styles.title}>{item.title}</h3>
                  <span className={styles.rule} aria-hidden="true" />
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
  );
}
