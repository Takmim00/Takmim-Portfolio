"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useStudioTheme } from "../context/ThemeContext";

/**
 * Ambient3DStage
 * 60fps-optimized Three.js Arctic Ice & Glass 3D background.
 * Features a sculptural frosted-ice Torus Knot (ior 1.31), peripheral floating
 * faceted ice crystals, and glacial orbital light rings — positioned cleanly
 * in background depth so foreground typography stays 100% crisp and legible.
 */
export default function Ambient3DStage() {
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
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio environment map for crisp real-time ice & crystal reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Physical Frosted Ice Material (Real Ice IOR = 1.31)
    const iceCrystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xbae6fd),
      emissive: new THREE.Color(0x0c2d48),
      emissiveIntensity: 0.25,
      metalness: 0.12,
      roughness: 0.14,
      ior: 1.31,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.45,
      iridescenceIOR: 1.31,
      transparent: true,
      opacity: 0.62,
      flatShading: false,
    });

    const facetedShardMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xe0f2fe),
      emissive: new THREE.Color(0x075985),
      emissiveIntensity: 0.22,
      metalness: 0.18,
      roughness: 0.16,
      ior: 1.31,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.56,
      flatShading: true,
    });

    const iceRingMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.18,
      transparent: true,
      opacity: 0.72,
    });

    const wireAccentMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });

    const disposables = [];
    const floaters = [];

    // 1. Hero Right-Side Sculptural 3D Ice Torus Knot + Orbital Halo
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.18, 0.32, 92, 18);
    const torusKnot = new THREE.Mesh(torusKnotGeo, iceCrystalMat);
    torusKnot.position.set(width >= 1024 ? 4.35 : 2.1, 1.55, -2.4);
    rootGroup.add(torusKnot);
    disposables.push(torusKnotGeo);
    floaters.push({
      mesh: torusKnot,
      baseY: torusKnot.position.y,
      rx: 0.0032,
      ry: 0.0048,
      amp: 0.22,
      speed: 0.7,
      offset: 0,
    });

    // Subtle Luminous Glacial Ring orbiting the Torus Knot
    const mainRingGeo = new THREE.TorusGeometry(2.35, 0.018, 16, 112);
    const mainRing = new THREE.Mesh(mainRingGeo, iceRingMat);
    mainRing.position.copy(torusKnot.position);
    mainRing.rotation.set(Math.PI * 0.36, Math.PI * 0.15, 0);
    rootGroup.add(mainRing);
    disposables.push(mainRingGeo);

    // 2. Peripheral Floating 3D Ice Shards, Torus & Octahedrons (cleanly framing content)
    const shapes = [
      {
        geo: new THREE.TorusGeometry(0.95, 0.24, 18, 64),
        mat: iceCrystalMat,
        pos: [-5.1, -1.7, -3.2],
        rx: 0.004,
        ry: 0.003,
        amp: 0.26,
        speed: 0.62,
        offset: 1.2,
      },
      {
        geo: new THREE.OctahedronGeometry(0.78, 0),
        mat: facetedShardMat,
        pos: [-4.4, 2.55, -3.6],
        rx: 0.005,
        ry: 0.006,
        amp: 0.24,
        speed: 0.85,
        offset: 2.4,
      },
      {
        geo: new THREE.IcosahedronGeometry(0.72, 0),
        mat: facetedShardMat,
        pos: [4.9, -2.25, -3.1],
        rx: -0.004,
        ry: 0.005,
        amp: 0.22,
        speed: 0.78,
        offset: 3.7,
      },
      {
        geo: new THREE.OctahedronGeometry(0.46, 0),
        mat: facetedShardMat,
        pos: [0.4, -3.15, -4.4],
        rx: 0.006,
        ry: -0.005,
        amp: 0.18,
        speed: 0.95,
        offset: 4.9,
      },
    ];

    shapes.forEach((cfg) => {
      const mesh = new THREE.Mesh(cfg.geo, cfg.mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);

      // Add subtle crystal wireframe rim to faceted shards
      if (cfg.mat === facetedShardMat) {
        const wire = new THREE.Mesh(cfg.geo, wireAccentMat);
        wire.scale.setScalar(1.03);
        mesh.add(wire);
      }

      rootGroup.add(mesh);
      disposables.push(cfg.geo);
      floaters.push({
        mesh,
        baseY: cfg.pos[1],
        rx: cfg.rx,
        ry: cfg.ry,
        amp: cfg.amp,
        speed: cfg.speed,
        offset: cfg.offset,
      });
    });

    // 3. Delicate Arctic Frost Dust Motes
    const particleCount = width < 768 ? 55 : 115;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.042,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo);

    // Arctic Studio Lighting Rig
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.2);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x38bdf8, 18, 28);
    cyanRim.position.set(5, 2, 4);
    scene.add(cyanRim);

    const mintRim = new THREE.PointLight(0x5eead4, 12, 26);
    mintRim.position.set(-6, -3, 3);
    scene.add(mintRim);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollNorm = 0;
    let isHidden = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onVisibility = () => {
      isHidden = document.hidden;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    onScroll();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (isHidden) return;

      const t = clock.getElapsedTime();
      const isLight = themeRef.current === "light";

      // Keep crisp contrast in both dark & light frost modes
      iceCrystalMat.opacity = isLight ? 0.34 : 0.62;
      facetedShardMat.opacity = isLight ? 0.3 : 0.56;
      iceRingMat.opacity = isLight ? 0.35 : 0.72;
      particleMat.opacity = isLight ? 0.25 : 0.48;

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      // Subtle depth parallax & gentle scroll drift
      rootGroup.position.x = -pointer.x * 0.42;
      rootGroup.position.y = -pointer.y * 0.28 + scrollNorm * 1.1;
      rootGroup.rotation.y = pointer.x * 0.06 + scrollNorm * 0.45;

      // Animate all floating 3D ice sculptures
      floaters.forEach((item) => {
        item.mesh.rotation.x += item.rx;
        item.mesh.rotation.y += item.ry;
        item.mesh.position.y =
          item.baseY + Math.sin(t * item.speed + item.offset) * item.amp;
      });

      mainRing.position.y = torusKnot.position.y;
      mainRing.rotation.z = t * 0.25 + scrollNorm * 1.6;

      particles.rotation.y = t * 0.02 + pointer.x * 0.04;
      particles.rotation.x = pointer.y * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);

      disposables.forEach((geo) => geo.dispose());
      iceCrystalMat.dispose();
      facetedShardMat.dispose();
      iceRingMat.dispose();
      wireAccentMat.dispose();
      particleMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    />
  );
}
