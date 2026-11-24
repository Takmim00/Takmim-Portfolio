"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GlobalThreeDCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Dimensions
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    currentMount.appendChild(renderer.domElement);

    // ---------------------------------------------------------
    // 3D OBJECTS & GEOMETRY
    // ---------------------------------------------------------

    // Main 3D World Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Primary Cyber Torus Knot (Hero & Anchor)
    const knotGeo = new THREE.TorusKnotGeometry(1.25, 0.38, 160, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b, // Amber-500
      emissive: 0xd97706,
      emissiveIntensity: 0.5,
      metalness: 0.95,
      roughness: 0.15,
      wireframe: true,
      wireframeLinewidth: 1.5,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    worldGroup.add(knotMesh);

    // 2. Inner Glowing Core Polyhedron
    const coreGeo = new THREE.IcosahedronGeometry(0.7, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      emissive: 0xea580c,
      emissiveIntensity: 0.9,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    worldGroup.add(coreMesh);

    // 3. Second Orbiting Cyber Ring
    const ringGeo = new THREE.TorusGeometry(2.3, 0.02, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.4,
      wireframe: true,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    worldGroup.add(ringMesh);

    // 4. Third Tilted Ring
    const ring2Geo = new THREE.TorusGeometry(2.7, 0.015, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xea580c,
      transparent: true,
      opacity: 0.3,
      wireframe: true,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI / 4;
    ring2Mesh.rotation.x = Math.PI / 6;
    worldGroup.add(ring2Mesh);

    // 5. Surrounding Deep Space Particle Constellation
    const particleCount = 700;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Cylindrical & Spherical distribution spreading across z-depth
      const radius = 2.5 + Math.random() * 5.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12; // Spread along vertical scroll path
      positions[i * 3 + 2] = radius * Math.sin(phi) - Math.random() * 4;

      const isGold = Math.random() > 0.4;
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = isGold ? 0.75 + Math.random() * 0.2 : 0.35;
      colors[i * 3 + 2] = isGold ? 0.2 : 0.05;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // ---------------------------------------------------------
    // LIGHTING
    // ---------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xfbbf24, 4, 30);
    goldLight.position.set(6, 4, 6);
    scene.add(goldLight);

    const orangeLight = new THREE.PointLight(0xea580c, 4, 30);
    orangeLight.position.set(-6, -4, 4);
    scene.add(orangeLight);

    // ---------------------------------------------------------
    // INTERACTION & SCROLL MAPPING (FEY / APPLE 3D JOURNEY)
    // ---------------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Scroll progress normalized 0.0 -> 1.0
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        targetScrollProgress = window.scrollY / totalScroll;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Window Resize
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // ---------------------------------------------------------
    // RENDER LOOP WITH SCROLL INTERPOLATION
    // ---------------------------------------------------------
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth damping for mouse & scroll
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06;

      // -------------------------------------------------------
      // DYNAMIC 3D SCROLL PATH:
      // Scroll 0.00 - 0.20 (Hero): Center-stage, large, floating
      // Scroll 0.20 - 0.45 (About): Moves to Left, tilts, frames right text
      // Scroll 0.45 - 0.70 (Skills): Expands, rotates fast, galaxy widens
      // Scroll 0.70 - 0.90 (Projects): Moves to Right, framing left cards
      // Scroll 0.90 - 1.00 (Contact): Center, warm beacon, radiating
      // -------------------------------------------------------

      // X Position (sways between center, left, right based on scroll)
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetScale = 1;

      if (scrollProgress < 0.22) {
        // Hero
        const t = scrollProgress / 0.22;
        targetX = THREE.MathUtils.lerp(1.8, -2.4, t);
        targetY = THREE.MathUtils.lerp(0.2, -0.4, t);
        targetZ = THREE.MathUtils.lerp(0, -0.5, t);
        targetScale = THREE.MathUtils.lerp(1.05, 0.85, t);
      } else if (scrollProgress < 0.5) {
        // About -> Skills
        const t = (scrollProgress - 0.22) / 0.28;
        targetX = THREE.MathUtils.lerp(-2.4, 0, t);
        targetY = THREE.MathUtils.lerp(-0.4, 0.5, t);
        targetZ = THREE.MathUtils.lerp(-0.5, -1.8, t);
        targetScale = THREE.MathUtils.lerp(0.85, 1.25, t);
      } else if (scrollProgress < 0.78) {
        // Skills -> Projects
        const t = (scrollProgress - 0.5) / 0.28;
        targetX = THREE.MathUtils.lerp(0, 2.5, t);
        targetY = THREE.MathUtils.lerp(0.5, -0.2, t);
        targetZ = THREE.MathUtils.lerp(-1.8, -0.4, t);
        targetScale = THREE.MathUtils.lerp(1.25, 0.9, t);
      } else {
        // Contact
        const t = (scrollProgress - 0.78) / 0.22;
        targetX = THREE.MathUtils.lerp(2.5, 0, t);
        targetY = THREE.MathUtils.lerp(-0.2, 0.3, t);
        targetZ = THREE.MathUtils.lerp(-0.4, 0.2, t);
        targetScale = THREE.MathUtils.lerp(0.9, 1.1, t);
      }

      // Smoothly apply position & scale to worldGroup
      worldGroup.position.x += (targetX - worldGroup.position.x) * 0.08;
      worldGroup.position.y += (targetY - worldGroup.position.y) * 0.08;
      worldGroup.position.z += (targetZ - worldGroup.position.z) * 0.08;

      const currentScale = worldGroup.scale.x;
      const newScale = currentScale + (targetScale - currentScale) * 0.08;
      worldGroup.scale.set(newScale, newScale, newScale);

      // Continuous rotation accelerated by scroll
      const scrollSpeedBoost = scrollProgress * Math.PI * 4;
      knotMesh.rotation.x = elapsedTime * 0.3 + scrollSpeedBoost * 0.4;
      knotMesh.rotation.y = elapsedTime * 0.45 + scrollSpeedBoost * 0.6;

      coreMesh.rotation.x = -elapsedTime * 0.4;
      coreMesh.rotation.y = -elapsedTime * 0.3;

      ringMesh.rotation.z = elapsedTime * 0.2 + scrollSpeedBoost * 0.2;
      ring2Mesh.rotation.z = -elapsedTime * 0.25 - scrollSpeedBoost * 0.2;

      // Particle system gently revolves with scroll depth
      particleSystem.rotation.y = elapsedTime * 0.06 + scrollProgress * 1.5;
      particleSystem.position.y = -scrollProgress * 4; // Parallax particle drift

      // Mouse LookAt / Tilt reaction
      camera.position.x = mouseX * 0.4;
      camera.position.y = -mouseY * 0.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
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
