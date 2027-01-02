"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";
import type { HeroAnimation } from "@/content/types";

type Props = {
  still: string;
  alt: string;
  animation?: HeroAnimation;
};

export function HeroPortrait({ still, alt, animation }: Props) {
  const [playing, setPlaying] = useState<string | null>(null);
  const small = animation?.small;
  const large = animation?.large;

  preload(still, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    if (!small || !large) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancel = () => {};

    const update = () => {
      cancel();
      setPlaying(null);
      if (motion.matches) return;

      // Wait for the whole file so the loop never stalls on a partial download.
      const src = window.matchMedia("(max-width: 640px)").matches ? small : large;
      const loader = new Image();
      let active = true;
      loader.onload = () => {
        loader
          .decode()
          .catch(() => {})
          .then(() => {
            if (active && loader.naturalWidth > 0) setPlaying(src);
          });
      };
      loader.src = src;
      cancel = () => {
        active = false;
        loader.onload = null;
      };
    };

    update();
    motion.addEventListener("change", update);
    return () => {
      cancel();
      motion.removeEventListener("change", update);
    };
  }, [small, large]);

  return (
    <div className="hero-portrait" data-playing={playing ? "" : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={playing ?? still}
        alt={alt}
        width={832}
        height={716}
        fetchPriority="high"
        onError={() => setPlaying(null)}
      />
    </div>
  );
}
