import type { HeroVideo } from "@/content/types";

/**
 * Attaches the right clip to the hero <video>. This function is serialized into an
 * inline script so loading starts before hydration, so it must stay self-contained.
 */
export function attachHeroVideo(v: HTMLVideoElement, webm: string, packed: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // WebKit (Safari and every iOS browser) drops WebM alpha, so it gets a packed matte.
  const webkit = navigator.vendor.indexOf("Apple") === 0;
  const useWebm = !webkit && !!v.canPlayType('video/webm; codecs="vp9"');
  if (!useWebm && !v.canPlayType('video/mp4; codecs="avc1.640028"')) return;
  v.muted = true;
  v.defaultMuted = true;
  v.preload = "auto";
  v.setAttribute("data-mode", useWebm ? "webm" : "packed");
  if (useWebm) {
    v.autoplay = true;
    v.src = webm;
    const started = v.play();
    if (started) started.catch(() => {});
  } else {
    // Only buffer here; playback starts once the canvas can draw it.
    v.className = "hero-packed-source";
    v.src = packed;
    v.load();
  }
}

/** Starts the preceding <video> while the HTML is still being parsed. */
export function heroVideoBootScript(video: HeroVideo) {
  const args = [video.webm, video.packed]
    .map((src) => JSON.stringify(src).replace(/</g, "\\u003c"))
    .join(",");
  return `(function(){var v=document.currentScript.previousElementSibling;var w=v.parentNode;v.addEventListener("playing",function(){if(v.getAttribute("data-mode")==="webm")w.setAttribute("data-playing","");});(${attachHeroVideo.toString()})(v,${args});})();`;
}
