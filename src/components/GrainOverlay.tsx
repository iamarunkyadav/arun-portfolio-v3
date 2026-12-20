"use client";

import { useEffect, useRef } from "react";

interface GrainOverlayProps {
  fps: number;
  opacity: number;
  scale: number;
  contrast: number;
  clumping: number;
  chroma: number;
  vignette: number;
  blendMode: "overlay" | "soft-light" | "screen";
}

const VERT = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_scale;
  uniform float u_contrast;
  uniform float u_clumping;
  uniform float u_chroma;
  uniform float u_vignette;

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yxz + 33.33);
    return fract((p3.xxy + p3.yxx) * p3.zyx);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash33(vec3(i, u_time)).x;
    float b = hash33(vec3(i + vec2(1.0, 0.0), u_time)).x;
    float c = hash33(vec3(i + vec2(0.0, 1.0), u_time)).x;
    float d = hash33(vec3(i + vec2(1.0, 1.0), u_time)).x;
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 scaledCoord = gl_FragCoord.xy / max(u_scale, 0.5);
    vec3 fineGrain = hash33(vec3(scaledCoord, u_time * 100.0));
    float clump = valueNoise(scaledCoord * 0.25);
    vec3 combined = mix(fineGrain, fineGrain * (0.5 + clump), u_clumping);
    float mono = dot(combined, vec3(0.299, 0.587, 0.114));
    vec3 grainColor = mix(vec3(mono), combined, u_chroma);
    grainColor = (grainColor - 0.5) * u_contrast + 0.5;
    vec2 dist = uv - 0.5;
    float vig = 1.0 - dot(dist, dist) * u_vignette * 2.0;
    grainColor *= clamp(vig, 0.0, 1.0);
    gl_FragColor = vec4(clamp(grainColor, 0.0, 1.0), 1.0);
  }
`;

export function GrainOverlay({
  fps,
  opacity,
  scale,
  contrast,
  clumping,
  chroma,
  vignette,
  blendMode,
}: GrainOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const effectiveFps = prefersReduced ? 0 : fps;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uScale = gl.getUniformLocation(program, "u_scale");
    const uContrast = gl.getUniformLocation(program, "u_contrast");
    const uClumping = gl.getUniformLocation(program, "u_clumping");
    const uChroma = gl.getUniformLocation(program, "u_chroma");
    const uVignette = gl.getUniformLocation(program, "u_vignette");

    const drawFrame = (nowMs: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (nowMs * 0.001) % 100.0);
      gl.uniform1f(uScale, scale);
      gl.uniform1f(uContrast, contrast);
      gl.uniform1f(uClumping, clumping);
      gl.uniform1f(uChroma, chroma);
      gl.uniform1f(uVignette, vignette);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      drawFrame(1.0);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let last = 0;
    if (effectiveFps > 0) {
      const interval = 1000 / effectiveFps;
      const tick = (now: number) => {
        rafId = requestAnimationFrame(tick);
        if (now - last < interval) return;
        last = now;
        drawFrame(now);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [fps, scale, contrast, clumping, chroma, vignette]);

  return (
    <canvas
      id="pro-grain-shader"
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        mixBlendMode: blendMode,
      }}
    />
  );
}
