"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Clean3DFloatingUniverse
 * A modern, friendly, aesthetically pleasing 3D ambient canvas.
 * Features:
 * - Floating iridescent 3D Torus Knot & Geodesic Sphere that gently float and respond to mouse/scroll.
 * - Smooth orbiting rings with soft glowing materials.
 * - 400 soft ambient light particles floating gently in depth.
 * - Buttery smooth 60fps performance and responsive resize.
 */
export default function Clean3DFloatingUniverse() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

    // 2. High-performance renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    currentMount.appendChild(renderer.domElement);

    // 3. Master Floating 3D Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Primary 3D Object: Smooth Curved Torus Knot with Soft Glass/Metallic look
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.38, 140, 24, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b, // Deep indigo
      emissive: 0x312e81,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.15,
      reflectivity: 0.9,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    masterGroup.add(knotMesh);

    // Soft Floating Circular Ring 1 (Electric Violet)
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.02, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.6,
      wireframe: true,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI / 3;
    masterGroup.add(ring1Mesh);

    // Soft Floating Circular Ring 2 (Cyan Aqua)
    const ring2Geo = new THREE.TorusGeometry(2.7, 0.015, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.45,
      wireframe: true,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI / 4;
    ring2Mesh.rotation.x = Math.PI / 6;
    masterGroup.add(ring2Mesh);

    // Secondary Floating Sphere in background
    const sphereGeo = new THREE.IcosahedronGeometry(0.7, 3);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.25,
      metalness: 0.9,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(-2.8, -1.8, -2);
    scene.add(sphereMesh);

    // Soft Ambient Floating Particle Constellation (400 points)
    const particleCount = 400;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x818cf8), // Soft indigo
      new THREE.Color(0xa78bfa), // Soft violet
      new THREE.Color(0x38bdf8), // Soft sky blue
      new THREE.Color(0x34d399), // Soft mint emerald
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 6.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePos[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      particlePos[i * 3 + 2] = radius * Math.sin(phi) - Math.random() * 4;

      const c = palette[Math.floor(Math.random() * palette.length)];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 4. Soft Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Soft Key Lights
    const violetLight = new THREE.PointLight(0x8b5cf6, 5.0, 30);
    violetLight.position.set(5, 5, 5);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 4.5, 30);
    cyanLight.position.set(-5, -4, 4);
    scene.add(cyanLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 3.5, 25);
    emeraldLight.position.set(0, 6, -3);
    scene.add(emeraldLight);

    // 5. Interaction Listeners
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
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        targetScrollProgress = window.scrollY / maxScroll;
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

    // 6. Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth lerp for mouse and scroll
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06;

      // Section-based 3D position trajectory:
      // Hero: Upper right (framing text)
      // About: Mid left
      // Skills: Center depth
      // Projects: Right side
      // Contact: Center
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetScale = 1;

      if (scrollProgress < 0.22) {
        const t = scrollProgress / 0.22;
        targetX = THREE.MathUtils.lerp(1.85, -2.2, t);
        targetY = THREE.MathUtils.lerp(0.3, -0.2, t);
        targetZ = THREE.MathUtils.lerp(0.2, -0.5, t);
        targetScale = THREE.MathUtils.lerp(1.05, 0.85, t);
      } else if (scrollProgress < 0.48) {
        const t = (scrollProgress - 0.22) / 0.26;
        targetX = THREE.MathUtils.lerp(-2.2, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.2, 0.35, t);
        targetZ = THREE.MathUtils.lerp(-0.5, -1.5, t);
        targetScale = THREE.MathUtils.lerp(0.85, 1.2, t);
      } else if (scrollProgress < 0.76) {
        const t = (scrollProgress - 0.48) / 0.28;
        targetX = THREE.MathUtils.lerp(0.0, 2.3, t);
        targetY = THREE.MathUtils.lerp(0.35, -0.2, t);
        targetZ = THREE.MathUtils.lerp(-1.5, -0.3, t);
        targetScale = THREE.MathUtils.lerp(1.2, 0.9, t);
      } else {
        const t = (scrollProgress - 0.76) / 0.24;
        targetX = THREE.MathUtils.lerp(2.3, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.2, 0.3, t);
        targetZ = THREE.MathUtils.lerp(-0.3, 0.2, t);
        targetScale = THREE.MathUtils.lerp(0.9, 1.08, t);
      }

      masterGroup.position.x += (targetX - masterGroup.position.x) * 0.08;
      masterGroup.position.y += (targetY - masterGroup.position.y) * 0.08;
      masterGroup.position.z += (targetZ - masterGroup.position.z) * 0.08;

      const currentScale = masterGroup.scale.x;
      const s = currentScale + (targetScale - currentScale) * 0.08;
      masterGroup.scale.set(s, s, s);

      // Smooth organic rotation
      const scrollSpin = scrollProgress * Math.PI * 3;
      knotMesh.rotation.x = time * 0.25 + scrollSpin * 0.25;
      knotMesh.rotation.y = time * 0.35 + scrollSpin * 0.35;

      ring1Mesh.rotation.z = time * 0.2 + scrollSpin * 0.2;
      ring2Mesh.rotation.z = -time * 0.25 - scrollSpin * 0.2;

      sphereMesh.rotation.y = time * 0.2;
      sphereMesh.position.y = -1.8 + Math.sin(time * 0.8) * 0.25;

      // Particle Drift
      particles.rotation.y = time * 0.04 + scrollProgress * 1.2;
      particles.position.y = -scrollProgress * 3.5;

      // Gentle camera mouse parallax
      camera.position.x = mouseX * 0.35;
      camera.position.y = -mouseY * 0.35;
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
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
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
