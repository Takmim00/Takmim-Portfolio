"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useStudioTheme } from "../context/ThemeContext";

/**
 * AmbientIce3DBackground
 * Seamless full-viewport 3D architectural background motion.
 * Features sculpted frosted-ice / brushed-titanium polyhedra, subtle precision rings,
 * and cool glacial micro-particles drifting gently with scroll & pointer depth.
 */
export default function AmbientIce3DBackground() {
  const mountRef = useRef(null);
  const { theme } = useStudioTheme();
  const matsRef = useRef(null);

  useEffect(() => {
    if (!matsRef.current) return;
    const isLight = theme === "light";
    matsRef.current.core.color.setHex(isLight ? 0xdbeafe : 0x0f1926);
    matsRef.current.core.emissive.setHex(isLight ? 0xbae6fd : 0x0c2438);
    matsRef.current.wire.color.setHex(isLight ? 0x0284c7 : 0x7dd3fc);
    matsRef.current.wire.opacity = isLight ? 0.22 : 0.2;
    matsRef.current.ring1.color.setHex(isLight ? 0x0284c7 : 0x93c5fd);
    matsRef.current.ring2.color.setHex(isLight ? 0x475569 : 0x5eead4);
    matsRef.current.particles.opacity = isLight ? 0.35 : 0.55;
  }, [theme]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const isLight = document.documentElement.classList.contains("light");

    // Sculptural Group
    const cluster = new THREE.Group();
    cluster.position.set(2.4, 0.4, 0);
    scene.add(cluster);

    // Primary Frosted Ice Crystal Core (Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.65, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xdbeafe : 0x0f1926,
      emissive: isLight ? 0xbae6fd : 0x0c2438,
      emissiveIntensity: 0.35,
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cluster.add(coreMesh);

    // Crisp Ice Edge Facet Lines
    const edgeGeo = new THREE.EdgesGeometry(coreGeo, 12);
    const wireMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x0284c7 : 0x7dd3fc,
      transparent: true,
      opacity: isLight ? 0.22 : 0.2,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, wireMat);
    edgeLines.scale.setScalar(1.015);
    coreMesh.add(edgeLines);

    // Precision Orbit Ring 1 (Brushed Glacier Steel)
    const ring1Geo = new THREE.TorusGeometry(2.55, 0.012, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x0284c7 : 0x93c5fd,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(1.15, 0.35, 0);
    cluster.add(ring1);

    // Precision Orbit Ring 2
    const ring2Geo = new THREE.TorusGeometry(3.05, 0.009, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x475569 : 0x5eead4,
      transparent: true,
      opacity: 0.16,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-0.7, 0.85, 0.2);
    cluster.add(ring2);

    // Secondary Distant Ice Shard (Left Depth Counterweight)
    const shardGeo = new THREE.OctahedronGeometry(0.85, 0);
    const shardMesh = new THREE.Mesh(shardGeo, coreMat);
    shardMesh.position.set(-3.4, -1.6, -2.5);
    const shardEdges = new THREE.LineSegments(new THREE.EdgesGeometry(shardGeo), wireMat);
    shardMesh.add(shardEdges);
    scene.add(shardMesh);

    // Subtle Glacial Dust Field (220 lightweight points)
    const count = 220;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.032,
      transparent: true,
      opacity: isLight ? 0.35 : 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    matsRef.current = {
      core: coreMat,
      wire: wireMat,
      ring1: ring1Mat,
      ring2: ring2Mat,
      particles: pMat,
    };

    // Cool Arctic Studio Lighting
    const ambient = new THREE.AmbientLight(0xe0f2fe, 0.9);
    scene.add(ambient);

    const iceKeyLight = new THREE.DirectionalLight(0xbae6fd, 2.8);
    iceKeyLight.position.set(5, 6, 6);
    scene.add(iceKeyLight);

    const coolRimLight = new THREE.PointLight(0x38bdf8, 3.2, 22);
    coolRimLight.position.set(-5, -3, 4);
    scene.add(coolRimLight);

    const frostTopLight = new THREE.PointLight(0xf8fafc, 2.2, 20);
    frostTopLight.position.set(2, 5, 3);
    scene.add(frostTopLight);

    let targetMX = 0;
    let targetMY = 0;
    let mx = 0;
    let my = 0;
    let targetScroll = 0;
    let scroll = 0;

    const onMouseMove = (e) => {
      targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = max > 0 ? window.scrollY / max : 0;
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();
      mx += (targetMX - mx) * 0.04;
      my += (targetMY - my) * 0.04;
      scroll += (targetScroll - scroll) * 0.05;

      // Smoothly glide 3D ice cluster across background depth on scroll
      const targetX = THREE.MathUtils.lerp(2.4, -2.1, Math.sin(scroll * Math.PI));
      const targetY = THREE.MathUtils.lerp(0.45, -0.4, scroll);
      const targetZ = THREE.MathUtils.lerp(0, -1.6, Math.sin(scroll * Math.PI));

      cluster.position.x += (targetX - cluster.position.x) * 0.06;
      cluster.position.y += (targetY - cluster.position.y) * 0.06;
      cluster.position.z += (targetZ - cluster.position.z) * 0.06;

      coreMesh.rotation.y = t * 0.18 + scroll * 2.4 + mx * 0.25;
      coreMesh.rotation.x = t * 0.12 + scroll * 1.4 + my * 0.2;

      ring1.rotation.z = t * 0.14 + scroll * 1.8;
      ring2.rotation.z = -t * 0.11 - scroll * 1.5;

      shardMesh.rotation.y = -t * 0.22 + scroll * 2.0;
      shardMesh.rotation.x = t * 0.15;
      shardMesh.position.y = -1.6 + Math.sin(t * 0.7) * 0.35 + scroll * 2.2;

      particles.rotation.y = t * 0.02 + mx * 0.06;
      particles.position.y = scroll * 1.8;

      camera.position.x = mx * 0.28;
      camera.position.y = -my * 0.22;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      [coreGeo, edgeGeo, ring1Geo, ring2Geo, shardGeo, pGeo].forEach((g) => g.dispose());
      [coreMat, wireMat, ring1Mat, ring2Mat, pMat].forEach((m) => m.dispose());
      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}
