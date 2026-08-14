"use client";

import { useEffect, useRef } from "react";
import styles from "./AbstractBackground.module.css";

/**
 * Black + rich orange aurora (lukebaffait-style).
 * Intensity is computed in grayscale, then tinted with a fixed orange —
 * so bloom / overexposure can never turn yellow or green.
 */

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SCENE = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform vec2 u_mouseVel;
uniform float u_time;

vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.11369, 0.13787));
  p += dot(p, p.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3((p.x + p.y) * p.z, (p.x + p.z) * p.y, (p.y + p.z) * p.x));
}

float perlin(vec3 p) {
  vec3 pi = floor(p);
  vec3 pf = p - pi;
  vec3 w = pf * pf * (3.0 - 2.0 * pf);
  float n000 = dot(pf - vec3(0.0), hash33(pi + vec3(0.0)));
  float n100 = dot(pf - vec3(1.0, 0.0, 0.0), hash33(pi + vec3(1.0, 0.0, 0.0)));
  float n010 = dot(pf - vec3(0.0, 1.0, 0.0), hash33(pi + vec3(0.0, 1.0, 0.0)));
  float n110 = dot(pf - vec3(1.0, 1.0, 0.0), hash33(pi + vec3(1.0, 1.0, 0.0)));
  float n001 = dot(pf - vec3(0.0, 0.0, 1.0), hash33(pi + vec3(0.0, 0.0, 1.0)));
  float n101 = dot(pf - vec3(1.0, 0.0, 1.0), hash33(pi + vec3(1.0, 0.0, 1.0)));
  float n011 = dot(pf - vec3(0.0, 1.0, 1.0), hash33(pi + vec3(0.0, 1.0, 1.0)));
  float n111 = dot(pf - vec3(1.0, 1.0, 1.0), hash33(pi + vec3(1.0, 1.0, 1.0)));
  float nx00 = mix(n000, n100, w.x);
  float nx01 = mix(n001, n101, w.x);
  float nx10 = mix(n010, n110, w.x);
  float nx11 = mix(n011, n111, w.x);
  return mix(mix(nx00, nx10, w.y), mix(nx01, nx11, w.y), w.z);
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * perlin(p);
    p = p * 2.02 + vec3(100.0);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float t = u_time * 0.18;
  vec2 mouse = (u_mouse - 0.5) * vec2(aspect, 1.0);

  // Slow organic warp (smoke / liquid light)
  vec2 q = p;
  q += 0.18 * vec2(
    fbm(vec3(q * 1.4, t * 0.35)),
    fbm(vec3(q * 1.4 + 4.2, t * 0.32))
  );
  q += 0.08 * vec2(
    fbm(vec3(q * 2.6 + 1.7, t * 0.22)),
    fbm(vec3(q * 2.6 + 9.1, t * 0.2))
  );

  // Main glow — upper-center like the reference
  vec2 center = vec2(0.12, 0.02) + 0.04 * vec2(sin(t * 0.45), cos(t * 0.38));
  center = mix(center, mouse * 0.35, 0.22);
  float d = length(q - center);
  float core = exp(-d * d * 3.2);
  float halo = exp(-d * d * 1.15);
  float mist = exp(-d * d * 0.55);

  // Secondary soft lobe
  vec2 c2 = vec2(-0.18, -0.08) + 0.05 * vec2(cos(t * 0.33), sin(t * 0.41));
  float d2 = length(q - c2);
  float lobe = exp(-d2 * d2 * 2.4);

  float n = 0.55 + 0.45 * fbm(vec3(q * 2.2, t * 0.25));
  float intensity = (core * 0.95 + halo * 0.7 + mist * 0.35 + lobe * 0.45) * n;

  // Soft mouse spark (still grayscale)
  float md = length(q - mouse);
  intensity += exp(-md * md * 14.0) * (0.12 + length(u_mouseVel) * 1.4);

  // Fall off into black at edges / lower area (reference look)
  float vig = smoothstep(1.15, 0.15, length(p * vec2(0.95, 1.05)));
  float lift = smoothstep(0.0, 0.55, uv.y);
  intensity *= vig * mix(0.2, 1.0, lift);

  // Clamp so bloom never blows toward white/yellow
  intensity = clamp(intensity * 0.92, 0.0, 0.95);

  // Store as grayscale — color applied only in composite
  gl_FragColor = vec4(vec3(intensity), 1.0);
}
`;

const FRAG_BLUR = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_dir;
uniform float u_amount;

void main() {
  vec2 texel = u_dir / u_res;
  vec4 color = texture2D(u_tex, v_uv) * 0.227027;
  color += texture2D(u_tex, v_uv + texel * 1.384615 * u_amount) * 0.316216;
  color += texture2D(u_tex, v_uv - texel * 1.384615 * u_amount) * 0.316216;
  color += texture2D(u_tex, v_uv + texel * 3.230769 * u_amount) * 0.070270;
  color += texture2D(u_tex, v_uv - texel * 3.230769 * u_amount) * 0.070270;
  gl_FragColor = color;
}
`;

const FRAG_COMP = `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStr;
uniform vec3 u_orange;

void main() {
  float scene = texture2D(u_scene, v_uv).r;
  float bloom = texture2D(u_bloom, v_uv).r;
  float energy = scene * 0.72 + bloom * u_bloomStr;

  // Soft roll-off keeps core orange, never yellow/white
  energy = energy / (1.0 + energy * 0.85);
  energy = clamp(energy, 0.0, 1.0);

  // Fixed rich orange only — G locked low, B near zero
  vec3 orange = vec3(u_orange.r, min(u_orange.g, u_orange.r * 0.22), 0.0);
  vec3 col = orange * energy;

  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.012 * energy;

  gl_FragColor = vec4(col, 1.0);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string) {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return { program, vs, fs };
}

function createTarget(gl: WebGLRenderingContext, w: number, h: number) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  return { tex, fbo, w, h };
}

export default function AbstractBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
      premultipliedAlpha: false,
    });

    if (!gl) {
      wrap.classList.add(styles.cssFallback);
      return;
    }

    const sceneProg = createProgram(gl, VERT, FRAG_SCENE);
    const blurProg = createProgram(gl, VERT, FRAG_BLUR);
    const compProg = createProgram(gl, VERT, FRAG_COMP);
    if (!sceneProg || !blurProg || !compProg) {
      wrap.classList.add(styles.cssFallback);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const bindAttrib = (program: WebGLProgram) => {
      const loc = gl.getAttribLocation(program, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    };

    let scene = createTarget(gl, 4, 4);
    let blurA = createTarget(gl, 4, 4);
    let blurB = createTarget(gl, 4, 4);

    const mouse = { x: 0.58, y: 0.55 };
    const current = { x: 0.58, y: 0.55 };
    const prev = { x: 0.58, y: 0.55 };
    const vel = { x: 0, y: 0 };
    let raf = 0;
    const start = performance.now();
    let visible = true;

    // Fixed rich orange — never reads a yellow-leaning accent
    const ORANGE: [number, number, number] = [1.0, 0.2, 0.0];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, wrap.clientWidth);
      const h = Math.max(1, wrap.clientHeight);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const bw = Math.max(1, Math.floor(canvas.width * 0.5));
      const bh = Math.max(1, Math.floor(canvas.height * 0.5));

      gl.deleteTexture(scene.tex);
      gl.deleteFramebuffer(scene.fbo);
      gl.deleteTexture(blurA.tex);
      gl.deleteFramebuffer(blurA.fbo);
      gl.deleteTexture(blurB.tex);
      gl.deleteFramebuffer(blurB.fbo);

      scene = createTarget(gl, canvas.width, canvas.height);
      blurA = createTarget(gl, bw, bh);
      blurB = createTarget(gl, bw, bh);
    };

    const onMove = (e: MouseEvent) => {
      if (coarse) return;
      const rect = wrap.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      mouse.y = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    const drawQuad = () => gl.drawArrays(gl.TRIANGLES, 0, 6);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      prev.x = current.x;
      prev.y = current.y;
      current.x += (mouse.x - current.x) * 0.07;
      current.y += (mouse.y - current.y) * 0.07;
      vel.x = current.x - prev.x;
      vel.y = current.y - prev.y;

      const t = reduced ? 0 : (now - start) / 1000;

      gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fbo);
      gl.viewport(0, 0, scene.w, scene.h);
      gl.useProgram(sceneProg.program);
      bindAttrib(sceneProg.program);
      gl.uniform2f(gl.getUniformLocation(sceneProg.program, "u_res"), scene.w, scene.h);
      gl.uniform2f(gl.getUniformLocation(sceneProg.program, "u_mouse"), current.x, current.y);
      gl.uniform2f(gl.getUniformLocation(sceneProg.program, "u_mouseVel"), vel.x, vel.y);
      gl.uniform1f(gl.getUniformLocation(sceneProg.program, "u_time"), t);
      drawQuad();

      gl.bindFramebuffer(gl.FRAMEBUFFER, blurA.fbo);
      gl.viewport(0, 0, blurA.w, blurA.h);
      gl.useProgram(blurProg.program);
      bindAttrib(blurProg.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, scene.tex);
      gl.uniform1i(gl.getUniformLocation(blurProg.program, "u_tex"), 0);
      gl.uniform2f(gl.getUniformLocation(blurProg.program, "u_res"), blurA.w, blurA.h);
      gl.uniform2f(gl.getUniformLocation(blurProg.program, "u_dir"), 1, 0);
      gl.uniform1f(gl.getUniformLocation(blurProg.program, "u_amount"), 2.4);
      drawQuad();

      gl.bindFramebuffer(gl.FRAMEBUFFER, blurB.fbo);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, blurA.tex);
      gl.uniform2f(gl.getUniformLocation(blurProg.program, "u_dir"), 0, 1);
      gl.uniform1f(gl.getUniformLocation(blurProg.program, "u_amount"), 2.4);
      drawQuad();

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(compProg.program);
      bindAttrib(compProg.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, scene.tex);
      gl.uniform1i(gl.getUniformLocation(compProg.program, "u_scene"), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, blurB.tex);
      gl.uniform1i(gl.getUniformLocation(compProg.program, "u_bloom"), 1);
      gl.uniform1f(gl.getUniformLocation(compProg.program, "u_bloomStr"), 0.55);
      gl.uniform3f(
        gl.getUniformLocation(compProg.program, "u_orange"),
        ORANGE[0],
        ORANGE[1],
        ORANGE[2],
      );
      drawQuad();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(wrap);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      gl.deleteProgram(sceneProg.program);
      gl.deleteProgram(blurProg.program);
      gl.deleteProgram(compProg.program);
      gl.deleteShader(sceneProg.vs);
      gl.deleteShader(sceneProg.fs);
      gl.deleteShader(blurProg.vs);
      gl.deleteShader(blurProg.fs);
      gl.deleteShader(compProg.vs);
      gl.deleteShader(compProg.fs);
      gl.deleteBuffer(buffer);
      gl.deleteTexture(scene.tex);
      gl.deleteFramebuffer(scene.fbo);
      gl.deleteTexture(blurA.tex);
      gl.deleteFramebuffer(blurA.fbo);
      gl.deleteTexture(blurB.tex);
      gl.deleteFramebuffer(blurB.fbo);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.bg} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.cssAurora} />
      <div className={styles.haze} />
      <div className={styles.noise} />
    </div>
  );
}
