"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroVideo } from "@/content/types";

type Props = {
  still: string;
  alt: string;
  video?: HeroVideo;
};

type Source = { src: string; packed: boolean };

function pickSource(video: HeroVideo): Source | null {
  const probe = document.createElement("video");
  // WebKit (Safari and every iOS browser) drops WebM alpha, so it gets a packed matte.
  const webkit = navigator.vendor.startsWith("Apple");
  if (!webkit && probe.canPlayType('video/webm; codecs="vp9"')) {
    return { src: video.webm, packed: false };
  }
  if (probe.canPlayType('video/mp4; codecs="avc1.640028"')) {
    return { src: video.packed, packed: true };
  }
  return null;
}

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
  const [source, setSource] = useState<Source | null>(null);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    const element = ref.current;
    if (!source || !element) return;
    let active = true;
    let frame = 0;
    const fail = () => {
      if (!active) return;
      setPlaying(false);
      setSource(null);
    };

    let draw: (() => boolean) | null = null;
    if (source.packed) {
      draw = canvasRef.current ? createUnpacker(canvasRef.current, element) : null;
      if (!draw) {
        fail();
        return;
      }
    }

    const render = () => {
      try {
        if (draw?.()) setPlaying(true);
      } catch {
        fail();
      }
    };
    const tick = () => {
      render();
      if (active && !element.ended) frame = requestAnimationFrame(tick);
    };

    element.muted = true;
    element.addEventListener("ended", render);
    element
      .play()
      .then(() => {
        if (!active) return;
        if (draw) tick();
        else setPlaying(true);
      })
      .catch(fail);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      element.removeEventListener("ended", render);
    };
  }, [source]);

  return (
    <div className="hero-portrait">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={still}
        alt={alt}
        width={1040}
        height={896}
        fetchPriority="high"
        style={playing ? { opacity: 0 } : undefined}
      />
      {source ? (
        <video
          key={source.src}
          ref={ref}
          src={source.src}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className={source.packed ? "hero-packed-source" : undefined}
          style={source.packed ? undefined : { opacity: playing ? 1 : 0 }}
          onError={() => {
            setPlaying(false);
            setSource(null);
          }}
        />
      ) : null}
      {source?.packed ? (
        <canvas ref={canvasRef} aria-hidden="true" style={{ opacity: playing ? 1 : 0 }} />
      ) : null}
    </div>
  );
}
