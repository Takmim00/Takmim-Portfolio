"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useStudioTheme } from "../context/ThemeContext";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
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

  // Compact 2D Simplex Noise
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

    // Scroll-scrubbed flow + velocity warp
    float scrollDrift = uScroll * 2.4;
    float velWarp = clamp(uVelocity * 0.06, -0.35, 0.35);

    vec2 q = vec2(
      fbm(p * 1.35 + vec2(uTime * 0.08, -scrollDrift * 0.65)),
      fbm(p * 1.35 + vec2(-uTime * 0.06, scrollDrift * 0.45) + vec2(3.1, 1.4))
    );

    float n = fbm(p * 1.6 + q * (1.25 + abs(velWarp)) + vec2(0.0, -scrollDrift * 0.5));
    float ribbon = smoothstep(-0.25, 0.72, n);

    // Subtle pointer caustic glow
    vec2 mouseP = (uMouse - 0.5) * vec2(aspect, 1.0);
    float mouseGlow = exp(-length(p - mouseP) * 2.6);

    // 4-Stage Scroll-Morphed Dark Palette (Bambuk Organic-Tech -> Teal -> Cobalt -> Volcanic Forest)
    vec3 dBase0 = vec3(0.031, 0.063, 0.051); // Hero: Deep Botanical Obsidian
    vec3 dAcc0  = vec3(0.11, 0.32, 0.18);   // Forest Emerald
    vec3 dHi0   = vec3(0.784, 1.0, 0.18);   // Electric Acid Lime

    vec3 dBase1 = vec3(0.035, 0.075, 0.086); // About: Deep Glacial Teal
    vec3 dAcc1  = vec3(0.06, 0.31, 0.35);
    vec3 dHi1   = vec3(0.369, 0.918, 0.831); // Mint Teal

    vec3 dBase2 = vec3(0.045, 0.052, 0.098); // Skills/Projects: Midnight Cobalt
    vec3 dAcc2  = vec3(0.14, 0.22, 0.45);
    vec3 dHi2   = vec3(0.22, 0.74, 0.97);    // Electric Sky

    vec3 dBase3 = vec3(0.047, 0.063, 0.051); // Contact/Footer: Deep Pine
    vec3 dAcc3  = vec3(0.22, 0.30, 0.14);
    vec3 dHi3   = vec3(0.784, 1.0, 0.18);    // Acid Lime return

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

    // Vignette for crisp typography legibility
    float vig = smoothstep(1.35, 0.25, length(p * 0.85));
    darkCol *= mix(0.68, 1.04, vig);

    // Light Mode: Warm Editorial Stone with organic sage & lime wash
    vec3 lBase = vec3(0.949, 0.937, 0.906);
    vec3 lAcc  = mix(vec3(0.84, 0.93, 0.85), vec3(0.83, 0.91, 0.93), clamp(uScroll, 0.0, 1.0));
    vec3 lHi   = vec3(0.784, 1.0, 0.18);
    vec3 lightCol = mix(lBase, lAcc, ribbon * 0.48);
    lightCol = mix(lightCol, lHi, pow(max(n, 0.0), 3.2) * 0.16 + mouseGlow * 0.07);

    vec3 finalCol = mix(darkCol, lightCol, uLightMode);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

export default function LivingScrollBackground() {
  const containerRef = useRef(null);
  const { theme } = useStudioTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Soft fluid shader upscales seamlessly at 0.55x scale, cutting GPU fill cost by ~70%
    renderer.setPixelRatio(0.55);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Scene 1: Full-screen fluid GLSL shader backdrop
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(width, height) },
      uLightMode: { value: themeRef.current === "light" ? 1.0 : 0.0 },
    };

    const bgQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        depthWrite: false,
        depthTest: false,
      })
    );
    bgScene.add(bgQuad);

    // Scene 2: Depth-layered 3D Fireflies / Bokeh + Scroll-Driven Kinetic Rings
    const fgScene = new THREE.Scene();
    const fgCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    fgCamera.position.set(0, 0, 12);

    const fgGroup = new THREE.Group();
    fgScene.add(fgGroup);

    // Floating luminous particles (Bambuk firefly vibe)
    const particleCount = width < 768 ? 35 : 65;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.25 + Math.random() * 0.75;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color(0xc8ff2e),
      size: width < 768 ? 0.085 : 0.11,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    fgGroup.add(particles);

    // Sculptural Organic Wireframe Orbital Rings (subtle depth parallax)
    const ringGeo1 = new THREE.TorusGeometry(4.4, 0.012, 8, 84);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xc8ff2e),
      transparent: true,
      opacity: 0.14,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.position.set(3.2, -0.4, -2.5);
    ring1.rotation.set(1.1, 0.4, 0);
    fgGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(6.2, 0.01, 8, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x5eead4),
      transparent: true,
      opacity: 0.11,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.position.set(-3.8, 0.8, -4.0);
    ring2.rotation.set(0.65, -0.5, 0.2);
    fgGroup.add(ring2);

    const mouseTarget = { x: 0.5, y: 0.5 };
    const mouseSmooth = { x: 0.5, y: 0.5 };
    let smoothScroll = 0;
    let smoothVel = 0;
    let smoothLight = themeRef.current === "light" ? 1 : 0;

    const onPointerMove = (e) => {
      mouseTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      mouseTarget.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    let cachedMaxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      fgCamera.aspect = width / height;
      fgCamera.updateProjectionMatrix();
      cachedMaxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId;
    let renderedInitial = false;
    let prevIsLight = null;
    const clock = new THREE.Clock();
    renderer.autoClear = false;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      // Render 1 initial frame behind the preloader, then pause GPU work until preloader lifts
      const preloaderLocked =
        document.documentElement.classList.contains("preloader-active");
      if (preloaderLocked && renderedInitial) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const rawScroll =
        typeof window.__scrollProgress === "number"
          ? window.__scrollProgress
          : window.scrollY / cachedMaxScroll;
      const rawVel =
        typeof window.__scrollVelocity === "number" ? window.__scrollVelocity : 0;

      smoothScroll += (rawScroll - smoothScroll) * 0.075;
      smoothVel += (rawVel - smoothVel) * 0.09;
      mouseSmooth.x += (mouseTarget.x - mouseSmooth.x) * 0.06;
      mouseSmooth.y += (mouseTarget.y - mouseSmooth.y) * 0.06;

      const targetLight = themeRef.current === "light" ? 1.0 : 0.0;
      smoothLight += (targetLight - smoothLight) * 0.08;

      uniforms.uTime.value = elapsed;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uVelocity.value = smoothVel;
      uniforms.uMouse.value.set(mouseSmooth.x, mouseSmooth.y);
      uniforms.uLightMode.value = smoothLight;

      // Update particles: idle upward float + scroll velocity boost
      const posArr = particleGeo.attributes.position.array;
      const velBoost = Math.max(-0.25, Math.min(0.25, smoothVel * 0.012));
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += dt * 0.28 * speeds[i] + velBoost * speeds[i];
        posArr[i * 3] += Math.sin(elapsed * 0.4 + i) * dt * 0.06;
        if (posArr[i * 3 + 1] > 7.5) posArr[i * 3 + 1] = -7.5;
        if (posArr[i * 3 + 1] < -7.5) posArr[i * 3 + 1] = 7.5;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Adapt foreground colors only when theme crosses threshold
      const isLight = smoothLight > 0.5;
      if (isLight !== prevIsLight) {
        prevIsLight = isLight;
        particleMat.color.setHex(isLight ? 0x146346 : 0xc8ff2e);
        particleMat.opacity = isLight ? 0.28 : 0.52;
        particleMat.blending = isLight
          ? THREE.NormalBlending
          : THREE.AdditiveBlending;

        ringMat1.color.setHex(isLight ? 0x146346 : 0xc8ff2e);
        ringMat1.opacity = isLight ? 0.1 : 0.15;
        ringMat2.color.setHex(isLight ? 0x0d9488 : 0x5eead4);
        ringMat2.opacity = isLight ? 0.08 : 0.12;
      }

      // Scroll-scrubbed orbital choreography
      ring1.rotation.z = elapsed * 0.08 + smoothScroll * Math.PI * 1.4;
      ring1.rotation.x = 1.05 + smoothScroll * 0.7;
      ring1.position.x = 3.4 - smoothScroll * 6.5;
      ring1.position.y = -0.3 + Math.sin(smoothScroll * Math.PI * 2) * 1.4;

      ring2.rotation.z = -elapsed * 0.06 - smoothScroll * Math.PI * 1.2;
      ring2.position.x = -3.8 + smoothScroll * 6.8;
      ring2.position.y = 0.8 - Math.cos(smoothScroll * Math.PI * 2) * 1.2;

      fgCamera.position.x = (mouseSmooth.x - 0.5) * 0.85;
      fgCamera.position.y = (mouseSmooth.y - 0.5) * 0.65;
      fgCamera.lookAt(0, 0, 0);

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(fgScene, fgCamera);
      if (!renderedInitial) {
        renderedInitial = true;
        container.style.opacity = "1";
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      bgQuad.geometry.dispose();
      bgQuad.material.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500 ease-out"
    />
  );
}
