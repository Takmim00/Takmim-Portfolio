"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeDScene({ className = "" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 460;
    const height = currentMount.clientHeight || 460;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.8;

    // WebGL Renderer with Alpha & Antialias
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Outer Torus Knot with Cyber Wireframe
    const knotGeometry = new THREE.TorusKnotGeometry(1.05, 0.32, 140, 24, 2, 3);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0xfbbf24, // Amber-400
      emissive: 0xd97706, // Amber-600
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: true,
      wireframeLinewidth: 1.5,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    masterGroup.add(knotMesh);

    // 2. Inner Glowing Core (Icosahedron)
    const coreGeometry = new THREE.IcosahedronGeometry(0.55, 2);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0xff7700,
      emissive: 0xea580c,
      emissiveIntensity: 0.8,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    masterGroup.add(coreMesh);

    // 3. Orbiting Galaxy Particles
    const particleCount = 350;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.9;

      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      // Gold to Neon Orange gradient
      const isGold = Math.random() > 0.5;
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = isGold ? 0.8 : 0.4;
      colors[i * 3 + 2] = isGold ? 0.2 : 0.05;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    masterGroup.add(particleSystem);

    // 4. Second Elliptical Orbit Ring
    const ringGeo = new THREE.TorusGeometry(1.9, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    masterGroup.add(ringMesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xfbbf24, 3.5, 25);
    pointLight1.position.set(5, 4, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xea580c, 3.5, 25);
    pointLight2.position.set(-5, -4, 3);
    scene.add(pointLight2);

    // Mouse Tracking
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event) => {
      const rect = currentMount.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      targetRotationY = (x / rect.width) * 1.2;
      targetRotationX = -(y / rect.height) * 1.2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Scroll Tracking
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const delta = window.scrollY - lastScrollY;
      scrollVelocity = delta * 0.002;
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Responsive Resize
    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      if (newWidth && newHeight) {
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      }
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous rotation
      knotMesh.rotation.x = elapsedTime * 0.28 + scrollVelocity;
      knotMesh.rotation.y = elapsedTime * 0.38 + scrollVelocity;

      coreMesh.rotation.x = -elapsedTime * 0.35;
      coreMesh.rotation.y = -elapsedTime * 0.25;

      particleSystem.rotation.y = elapsedTime * 0.12;
      particleSystem.rotation.x = Math.sin(elapsedTime * 0.2) * 0.2;

      ringMesh.rotation.z = elapsedTime * 0.15;

      // Mouse damping
      masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y) * 0.06;
      masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x) * 0.06;

      // Gentle floating levitation
      masterGroup.position.y = Math.sin(elapsedTime * 1.4) * 0.14;

      // Decay scroll velocity
      scrollVelocity *= 0.95;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      knotGeometry.dispose();
      knotMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();

      if (currentMount && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
      style={{ minHeight: "380px" }}
    />
  );
}
