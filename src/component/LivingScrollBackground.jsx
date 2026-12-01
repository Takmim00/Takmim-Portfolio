"use client";

import { useEffect, useRef } from "react";
import { useStudioTheme } from "../context/ThemeContext";

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uLightMode;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * snoise(p);
      p = rot * p * 1.85 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float scrollDrift = uScroll * 2.4;
    float velWarp = clamp(uVelocity * 0.06, -0.35, 0.35);

    vec2 q = vec2(
      fbm(p * 1.35 + vec2(uTime * 0.08, -scrollDrift * 0.65)),
      fbm(p * 1.35 + vec2(-uTime * 0.06, scrollDrift * 0.45) + vec2(3.1, 1.4))
    );

    float n = fbm(p * 1.6 + q * (1.25 + abs(velWarp)) + vec2(0.0, -scrollDrift * 0.5));
    float ribbon = smoothstep(-0.25, 0.72, n);

    vec2 mouseP = (uMouse - 0.5) * vec2(aspect, 1.0);
    float mouseGlow = exp(-length(p - mouseP) * 2.6);

    vec3 dBase0 = vec3(0.031, 0.063, 0.051);
    vec3 dAcc0  = vec3(0.11, 0.32, 0.18);
    vec3 dHi0   = vec3(0.784, 1.0, 0.18);

    vec3 dBase1 = vec3(0.035, 0.075, 0.086);
    vec3 dAcc1  = vec3(0.06, 0.31, 0.35);
    vec3 dHi1   = vec3(0.369, 0.918, 0.831);

    vec3 dBase2 = vec3(0.045, 0.052, 0.098);
    vec3 dAcc2  = vec3(0.14, 0.22, 0.45);
    vec3 dHi2   = vec3(0.22, 0.74, 0.97);

    vec3 dBase3 = vec3(0.047, 0.063, 0.051);
    vec3 dAcc3  = vec3(0.22, 0.30, 0.14);
    vec3 dHi3   = vec3(0.784, 1.0, 0.18);

    float s = clamp(uScroll, 0.0, 1.0) * 3.0;
    vec3 dBase, dAcc, dHi;
    if (s < 1.0) {
      dBase = mix(dBase0, dBase1, smoothstep(0.0, 1.0, s));
      dAcc  = mix(dAcc0,  dAcc1,  smoothstep(0.0, 1.0, s));
      dHi   = mix(dHi0,   dHi1,   smoothstep(0.0, 1.0, s));
    } else if (s < 2.0) {
      float t = s - 1.0;
      dBase = mix(dBase1, dBase2, smoothstep(0.0, 1.0, t));
      dAcc  = mix(dAcc1,  dAcc2,  smoothstep(0.0, 1.0, t));
      dHi   = mix(dHi1,   dHi2,   smoothstep(0.0, 1.0, t));
    } else {
      float t = s - 2.0;
      dBase = mix(dBase2, dBase3, smoothstep(0.0, 1.0, t));
      dAcc  = mix(dAcc2,  dAcc3,  smoothstep(0.0, 1.0, t));
      dHi   = mix(dHi2,   dHi3,   smoothstep(0.0, 1.0, t));
    }

    vec3 darkCol = mix(dBase, dAcc, ribbon * 0.52);
    darkCol += dHi * pow(max(n, 0.0), 3.0) * (0.16 + abs(velWarp) * 0.2);
    darkCol += dHi * mouseGlow * 0.085;

    float vig = smoothstep(1.35, 0.25, length(p * 0.85));
    darkCol *= mix(0.68, 1.04, vig);

    vec3 lBase = vec3(0.949, 0.937, 0.906);
    vec3 lAcc  = mix(vec3(0.84, 0.93, 0.85), vec3(0.83, 0.91, 0.93), clamp(uScroll, 0.0, 1.0));
    vec3 lHi   = vec3(0.784, 1.0, 0.18);
    vec3 lightCol = mix(lBase, lAcc, ribbon * 0.48);
    lightCol = mix(lightCol, lHi, pow(max(n, 0.0), 3.2) * 0.16 + mouseGlow * 0.07);

    vec3 finalCol = mix(darkCol, lightCol, uLightMode);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function LivingScrollBackground() {
  const glCanvasRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const { theme } = useStudioTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!glCanvas || !fxCanvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const gl = glCanvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });

    const ctx2d = fxCanvas.getContext("2d", { alpha: true });

    // Detect software WebGL (e.g., Headless Chromium SwiftShader) to prevent CPU frame blocking
    let isSoftwareGL = false;
    if (gl) {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      if (dbg) {
        const rendererStr = String(
          gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || ""
        ).toLowerCase();
        isSoftwareGL =
          rendererStr.includes("swiftshader") ||
          rendererStr.includes("llvmpipe") ||
          rendererStr.includes("software") ||
          rendererStr.includes("basic render");
      }
    }

    let program = null;
    let quadBuffer = null;
    let uniforms = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (vs && fs) {
        program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          quadBuffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(program, "aPosition");
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          uniforms = {
            uTime: gl.getUniformLocation(program, "uTime"),
            uScroll: gl.getUniformLocation(program, "uScroll"),
            uVelocity: gl.getUniformLocation(program, "uVelocity"),
            uMouse: gl.getUniformLocation(program, "uMouse"),
            uResolution: gl.getUniformLocation(program, "uResolution"),
            uLightMode: gl.getUniformLocation(program, "uLightMode"),
          };
        } else {
          gl.deleteProgram(program);
          program = null;
        }
      }
    }

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxScroll = Math.max(
      document.documentElement.scrollHeight - vh,
      1
    );

    const resizeCanvases = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);

      // Half-resolution WebGL fluid surface (capped at 720px wide) for 5x lower GPU/CPU load
      const glScale = isSoftwareGL ? 0.25 : 0.45;
      const gw = Math.min(Math.max(Math.round(vw * glScale), 240), 720);
      const gh = Math.max(Math.round((gw * vh) / Math.max(vw, 1)), 160);
      glCanvas.width = gw;
      glCanvas.height = gh;
      if (gl) {
        gl.viewport(0, 0, gw, gh);
      }

      fxCanvas.width = vw;
      fxCanvas.height = vh;
    };

    resizeCanvases();

    // Floating firefly particles
    const particleCount = vw < 768 ? 28 : 54;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.0 + Math.random() * 1.8,
      speed: 0.015 + Math.random() * 0.032,
      phase: Math.random() * Math.PI * 2,
    }));

    const mouseTarget = { x: 0.5, y: 0.5 };
    const mouseSmooth = { x: 0.5, y: 0.5 };
    let smoothScroll = 0;
    let smoothVel = 0;
    let smoothLight = themeRef.current === "light" ? 1 : 0;
    let needsDraw = true;

    const onPointerMove = (e) => {
      mouseTarget.x = e.clientX / Math.max(vw, 1);
      mouseTarget.y = 1.0 - e.clientY / Math.max(vh, 1);
      needsDraw = true;
    };

    const onScrollEvent = () => {
      needsDraw = true;
    };

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      });
      ro.observe(document.documentElement);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScrollEvent, { passive: true });
    window.addEventListener("resize", resizeCanvases, { passive: true });

    let rafId;
    let lastTime = performance.now();
    const startTime = lastTime;

    const renderFrame = (now) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      const rawScroll =
        typeof window.__scrollProgress === "number"
          ? window.__scrollProgress
          : window.scrollY / maxScroll;
      const rawVel =
        typeof window.__scrollVelocity === "number"
          ? window.__scrollVelocity
          : 0;

      smoothScroll += (rawScroll - smoothScroll) * 0.08;
      smoothVel += (rawVel - smoothVel) * 0.09;
      mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * 0.07;
      mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * 0.07;

      const targetLight = themeRef.current === "light" ? 1.0 : 0.0;
      smoothLight += (targetLight - smoothLight) * 0.09;

      if (gl && program && uniforms) {
        gl.uniform1f(uniforms.uTime, elapsed);
        gl.uniform1f(uniforms.uScroll, smoothScroll);
        gl.uniform1f(uniforms.uVelocity, smoothVel);
        gl.uniform2f(uniforms.uMouse, mouseSmooth.x, mouseSmooth.y);
        gl.uniform2f(uniforms.uResolution, glCanvas.width, glCanvas.height);
        gl.uniform1f(uniforms.uLightMode, smoothLight);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      if (ctx2d) {
        ctx2d.clearRect(0, 0, vw, vh);
        const isLight = smoothLight > 0.5;

        // Scroll-driven orbital wireframe rings
        const ringColor1 = isLight
          ? "rgba(20, 99, 70, 0.11)"
          : "rgba(200, 255, 46, 0.14)";
        const ringColor2 = isLight
          ? "rgba(13, 148, 136, 0.09)"
          : "rgba(94, 234, 212, 0.11)";

        const mx = (mouseSmooth.x - 0.5) * 26;
        const my = (0.5 - mouseSmooth.y) * 20;

        ctx2d.lineWidth = 1;
        ctx2d.strokeStyle = ringColor1;
        ctx2d.save();
        ctx2d.translate(
          vw * (0.76 - smoothScroll * 0.48) + mx,
          vh * (0.52 - Math.sin(smoothScroll * Math.PI * 2) * 0.12) + my
        );
        ctx2d.rotate(elapsed * 0.07 + smoothScroll * Math.PI * 1.1);
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, Math.min(vw * 0.28, 360), Math.min(vw * 0.14, 170), 0, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();

        ctx2d.strokeStyle = ringColor2;
        ctx2d.save();
        ctx2d.translate(
          vw * (0.22 + smoothScroll * 0.52) - mx * 0.8,
          vh * (0.44 + Math.cos(smoothScroll * Math.PI * 2) * 0.1) - my * 0.8
        );
        ctx2d.rotate(-elapsed * 0.05 - smoothScroll * Math.PI * 0.9);
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, Math.min(vw * 0.34, 440), Math.min(vw * 0.17, 210), 0, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();

        // Floating fireflies
        const velBoost = Math.max(-0.08, Math.min(0.08, smoothVel * 0.002));
        ctx2d.fillStyle = isLight
          ? "rgba(20, 99, 70, 0.34)"
          : "rgba(200, 255, 46, 0.55)";
        ctx2d.beginPath();
        for (let i = 0; i < particleCount; i++) {
          const p = particles[i];
          p.y -= p.speed * dt - velBoost * p.speed;
          p.x += Math.sin(elapsed * 0.45 + p.phase) * dt * 0.004;
          if (p.y < -0.02) p.y = 1.02;
          if (p.y > 1.02) p.y = -0.02;
          const px = p.x * vw;
          const py = p.y * vh;
          ctx2d.moveTo(px + p.r, py);
          ctx2d.arc(px, py, p.r, 0, Math.PI * 2);
        }
        ctx2d.fill();
      }
    };

    const loop = (now) => {
      rafId = requestAnimationFrame(loop);
      if (document.hidden) return;
      // On software WebGL (e.g. headless Lighthouse), only redraw on interaction instead of hogging CPU
      if (isSoftwareGL) {
        if (!needsDraw) return;
        needsDraw = false;
      }
      renderFrame(now);
    };

    renderFrame(performance.now());
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScrollEvent);
      window.removeEventListener("resize", resizeCanvases);
      if (gl) {
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <canvas
        ref={glCanvasRef}
        className="absolute inset-0 w-full h-full block"
      />
      <canvas
        ref={fxCanvasRef}
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
}
