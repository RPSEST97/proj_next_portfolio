"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroVideo } from "@/content/types";

type Props = {
  still: string;
  alt: string;
  video?: HeroVideo;
};

function pickSource(video: HeroVideo) {
  const probe = document.createElement("video");
  // WebKit (Safari and every iOS browser) needs HEVC for transparency.
  const webkit = navigator.vendor.startsWith("Apple");
  if (webkit) return probe.canPlayType('video/mp4; codecs="hvc1"') ? video.hevc : null;
  return probe.canPlayType('video/webm; codecs="vp9"') ? video.webm : null;
}

export function HeroPortrait({ still, alt, video }: Props) {
  const [source, setSource] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPlaying(false);
      setSource(motion.matches ? null : pickSource(video));
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, [video]);

  useEffect(() => {
    if (source) ref.current?.play().catch(() => setSource(null));
  }, [source]);

  return (
    <div className="hero-portrait">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={still} alt={alt} style={playing ? { opacity: 0 } : undefined} />
      {source ? (
        <video
          ref={ref}
          src={source}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ opacity: playing ? 1 : 0 }}
          onPlaying={() => setPlaying(true)}
          onError={() => {
            setPlaying(false);
            setSource(null);
          }}
        />
      ) : null}
    </div>
  );
}
