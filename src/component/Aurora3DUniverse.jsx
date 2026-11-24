"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Aurora3DUniverse() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene & Perspective Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.8);

    // High Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    currentMount.appendChild(renderer.domElement);

    // -------------------------------------------------------------
    // AURORA 3D SCENE OBJECTS
    // -------------------------------------------------------------
    const universeGroup = new THREE.Group();
    scene.add(universeGroup);

    // 1. Primary Aurora Holographic Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.3, 0.36, 180, 36, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x00f5a0, // Aurora Emerald
      emissive: 0x00d9f5, // Electric Cyan
      emissiveIntensity: 0.55,
      metalness: 0.92,
      roughness: 0.12,
      wireframe: true,
      wireframeLinewidth: 1.5,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    universeGroup.add(knotMesh);

    // 2. Inner Glowing Core (Icosahedron Crystal)
    const coreGeo = new THREE.IcosahedronGeometry(0.72, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7928ca, // Neon Purple
      emissive: 0xa855f7, // Vivid Violet
      emissiveIntensity: 0.95,
      metalness: 0.85,
      roughness: 0.15,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    universeGroup.add(coreMesh);

    // 3. Cyber Ring 1 (Cyan)
    const ring1Geo = new THREE.TorusGeometry(2.4, 0.02, 16, 140);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00d9f5,
      transparent: true,
      opacity: 0.55,
      wireframe: true,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI / 3;
    universeGroup.add(ring1Mesh);

    // 4. Cyber Ring 2 (Violet)
    const ring2Geo = new THREE.TorusGeometry(2.85, 0.015, 16, 140);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.45,
      wireframe: true,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI / 4;
    ring2Mesh.rotation.x = Math.PI / 6;
    universeGroup.add(ring2Mesh);

    // 5. Surrounding Aurora Constellation (1,000 Particles)
    const particleCount = 1000;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const auroraPalette = [
      new THREE.Color(0x00f5a0), // Emerald
      new THREE.Color(0x00d9f5), // Cyan
      new THREE.Color(0x7928ca), // Purple
      new THREE.Color(0xa855f7), // Violet
      new THREE.Color(0x38bdf8), // Sky Blue
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = radius * Math.sin(phi) - Math.random() * 5;

      const pickColor = auroraPalette[Math.floor(Math.random() * auroraPalette.length)];
      colors[i * 3] = pickColor.r;
      colors[i * 3 + 1] = pickColor.g;
      colors[i * 3 + 2] = pickColor.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // -------------------------------------------------------------
    // LIGHTING: MULTI-COLORED AURORA BEAMS
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x00d9f5, 4.5, 35);
    cyanLight.position.set(6, 5, 6);
    scene.add(cyanLight);

    const emeraldLight = new THREE.PointLight(0x00f5a0, 4.5, 35);
    emeraldLight.position.set(-6, -4, 5);
    scene.add(emeraldLight);

    const violetLight = new THREE.PointLight(0xa855f7, 4.5, 35);
    violetLight.position.set(0, 6, -3);
    scene.add(violetLight);

    // -------------------------------------------------------------
    // SCROLL & MOUSE INTERACTION
    // -------------------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        targetScrollProgress = window.scrollY / totalScroll;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------
    // RENDER LOOP
    // -------------------------------------------------------------
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth Lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06;

      // -----------------------------------------------------------
      // MULTI-STAGE 3D FLIGHT PATH ACROSS SECTIONS:
      // 0.00 -> 0.22 [Hero]: Center-right, glowing emerald/cyan
      // 0.22 -> 0.48 [About]: Glides left, rotates to showcase bio
      // 0.48 -> 0.74 [Skills]: Expands to center, constellation matrix
      // 0.74 -> 0.90 [Projects]: Glides right, illuminating projects
      // 0.90 -> 1.00 [Contact]: Focus center, pulsing beacon
      // -----------------------------------------------------------
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetScale = 1;

      if (scrollProgress < 0.22) {
        // Hero
        const t = scrollProgress / 0.22;
        targetX = THREE.MathUtils.lerp(1.9, -2.6, t);
        targetY = THREE.MathUtils.lerp(0.3, -0.3, t);
        targetZ = THREE.MathUtils.lerp(0.2, -0.6, t);
        targetScale = THREE.MathUtils.lerp(1.1, 0.88, t);
      } else if (scrollProgress < 0.48) {
        // About
        const t = (scrollProgress - 0.22) / 0.26;
        targetX = THREE.MathUtils.lerp(-2.6, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.3, 0.4, t);
        targetZ = THREE.MathUtils.lerp(-0.6, -1.9, t);
        targetScale = THREE.MathUtils.lerp(0.88, 1.35, t);
      } else if (scrollProgress < 0.76) {
        // Skills
        const t = (scrollProgress - 0.48) / 0.28;
        targetX = THREE.MathUtils.lerp(0.0, 2.7, t);
        targetY = THREE.MathUtils.lerp(0.4, -0.2, t);
        targetZ = THREE.MathUtils.lerp(-1.9, -0.3, t);
        targetScale = THREE.MathUtils.lerp(1.35, 0.92, t);
      } else {
        // Projects -> Contact
        const t = (scrollProgress - 0.76) / 0.24;
        targetX = THREE.MathUtils.lerp(2.7, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.2, 0.35, t);
        targetZ = THREE.MathUtils.lerp(-0.3, 0.3, t);
        targetScale = THREE.MathUtils.lerp(0.92, 1.15, t);
      }

      universeGroup.position.x += (targetX - universeGroup.position.x) * 0.08;
      universeGroup.position.y += (targetY - universeGroup.position.y) * 0.08;
      universeGroup.position.z += (targetZ - universeGroup.position.z) * 0.08;

      const currentScale = universeGroup.scale.x;
      const newScale = currentScale + (targetScale - currentScale) * 0.08;
      universeGroup.scale.set(newScale, newScale, newScale);

      // Rotation driven by time + scroll
      const scrollBoost = scrollProgress * Math.PI * 4;
      knotMesh.rotation.x = elapsedTime * 0.32 + scrollBoost * 0.35;
      knotMesh.rotation.y = elapsedTime * 0.46 + scrollBoost * 0.55;

      coreMesh.rotation.x = -elapsedTime * 0.45;
      coreMesh.rotation.y = -elapsedTime * 0.35;

      ring1Mesh.rotation.z = elapsedTime * 0.25 + scrollBoost * 0.25;
      ring2Mesh.rotation.z = -elapsedTime * 0.3 - scrollBoost * 0.25;

      // Particle Drift
      particleSystem.rotation.y = elapsedTime * 0.07 + scrollProgress * 1.8;
      particleSystem.position.y = -scrollProgress * 4.5;

      // Camera look with mouse inertia
      camera.position.x = mouseX * 0.45;
      camera.position.y = -mouseY * 0.45;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (currentMount && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
