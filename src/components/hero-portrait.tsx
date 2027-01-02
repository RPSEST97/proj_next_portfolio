"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { attachHeroVideo, heroVideoBootScript } from "@/components/hero-video-boot";
import type { HeroVideo } from "@/content/types";

type Props = {
  still: string;
  alt: string;
  video?: HeroVideo;
};

/** Draws a side-by-side clip (color on the left, matte on the right) with transparency. */
function createUnpacker(canvas: HTMLCanvasElement, video: HTMLVideoElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  const attach = (type: number, code: string) => {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  };
  attach(
    gl.VERTEX_SHADER,
    "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}",
  );
  attach(
    gl.FRAGMENT_SHADER,
    `precision highp float;uniform sampler2D t;uniform float edge;varying vec2 uv;
    void main(){float x=clamp(uv.x*.5,edge,.5-edge);
    vec3 c=texture2D(t,vec2(x,uv.y)).rgb;
    float a=clamp((texture2D(t,vec2(x+.5,uv.y)).g-.03)/.94,0.,1.);
    gl_FragColor=vec4(c*a,a);}`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const edge = gl.getUniformLocation(program, "edge");

  return () => {
    if (video.readyState < 2 || !video.videoWidth) return false;
    const width = video.videoWidth / 2;
    if (canvas.width !== width || canvas.height !== video.videoHeight) {
      canvas.width = width;
      canvas.height = video.videoHeight;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(edge, 1 / video.videoWidth);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };
}

export function HeroPortrait({ still, alt, video }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  preload(still, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const wrap = wrapRef.current;
    const element = ref.current;
    const canvas = canvasRef.current;
    if (!video || !wrap || !element || !canvas) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    const reset = () => {
      wrap.removeAttribute("data-playing");
      element.pause();
      element.removeAttribute("src");
      element.removeAttribute("data-mode");
      element.removeAttribute("class");
      element.autoplay = false;
      element.load();
    };

    const start = () => {
      if (!element.hasAttribute("data-mode")) attachHeroVideo(element, video.webm, video.packed);
      const mode = element.getAttribute("data-mode");
      if (!mode) return;

      let active = true;
      let frame = 0;
      const reveal = () => wrap.setAttribute("data-playing", "");
      stop = () => {
        active = false;
        cancelAnimationFrame(frame);
        element.removeEventListener("error", fail);
        element.removeEventListener("playing", reveal);
      };
      function fail() {
        if (!active) return;
        stop();
        reset();
      }
      if (element.error) {
        fail();
        return;
      }
      element.addEventListener("error", fail);

      let draw: (() => boolean) | null = null;
      if (mode === "packed") {
        draw = createUnpacker(canvas, element);
        if (!draw) {
          fail();
          return;
        }
      } else {
        element.addEventListener("playing", reveal);
      }

      const tick = () => {
        try {
          if (draw?.()) reveal();
        } catch {
          fail();
        }
        if (active) frame = requestAnimationFrame(tick);
      };

      element.muted = true;
      element
        .play()
        .then(() => {
          if (!active) return;
          if (draw) tick();
          else reveal();
        })
        .catch(fail);
    };

    const update = () => {
      stop();
      reset();
      start();
    };
    start();
    motion.addEventListener("change", update);
    return () => {
      stop();
      motion.removeEventListener("change", update);
    };
  }, [video]);

  return (
    // The inline script below may mark this wrapper and the video before hydration.
    <div className="hero-portrait" ref={wrapRef} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={still} alt={alt} width={1040} height={896} fetchPriority="high" />
      {video ? (
        <>
          <video
            ref={ref}
            poster={still}
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            suppressHydrationWarning
          />
          <script
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: heroVideoBootScript(video) }}
          />
          <canvas ref={canvasRef} aria-hidden="true" />
        </>
      ) : null}
    </div>
  );
}
