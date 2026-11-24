"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function UnseenFluidShader3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // -------------------------------------------------------------
    // SCENE & PERSPECTIVE CAMERA
    // -------------------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.2);

    // -------------------------------------------------------------
    // HIGH-PERFORMANCE WEBGL RENDERER (ACES FILMIC)
    // -------------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    currentMount.appendChild(renderer.domElement);

    // Master Group for 3D fluid sculpture
    const fluidGroup = new THREE.Group();
    scene.add(fluidGroup);

    // -------------------------------------------------------------
    // HIGH-RES MORPHING ORGANIC SPHERE (UNSEEN / SHADER STYLE)
    // Detail level 20 = 4,002 vertices, silky 60fps deformation
    // -------------------------------------------------------------
    const sphereRadius = 1.65;
    const geometry = new THREE.IcosahedronGeometry(sphereRadius, 20);

    // Store original vertex coordinates for noise calculation
    const originalPositions = geometry.attributes.position.clone();

    // Iridescent Liquid Chrome Material
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x050a16,
      emissive: 0x011b22,
      emissiveIntensity: 0.4,
      metalness: 0.95,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
      wireframe: false,
    });
    const fluidMesh = new THREE.Mesh(geometry, material);
    fluidGroup.add(fluidMesh);

    // Glowing Inner Cyber Crystal Core
    const innerGeo = new THREE.IcosahedronGeometry(0.85, 2);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7928ca,
      emissiveIntensity: 0.85,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    fluidGroup.add(innerMesh);

    // Cyber Orbital Gyro Ring 1 (Emerald Aurora)
    const halo1Geo = new THREE.TorusGeometry(2.5, 0.012, 16, 160);
    const halo1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f5a0,
      transparent: true,
      opacity: 0.5,
      wireframe: true,
    });
    const halo1Mesh = new THREE.Mesh(halo1Geo, halo1Mat);
    halo1Mesh.rotation.x = Math.PI / 3;
    fluidGroup.add(halo1Mesh);

    // Cyber Orbital Gyro Ring 2 (Electric Cyan)
    const halo2Geo = new THREE.TorusGeometry(2.9, 0.009, 16, 160);
    const halo2Mat = new THREE.MeshBasicMaterial({
      color: 0x00d9f5,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    });
    const halo2Mesh = new THREE.Mesh(halo2Geo, halo2Mat);
    halo2Mesh.rotation.y = Math.PI / 4;
    halo2Mesh.rotation.x = Math.PI / 6;
    fluidGroup.add(halo2Mesh);

    // Floating Starlight Nebula Particles (800 points)
    const particleCount = 800;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color(0x00f5a0), // Emerald
      new THREE.Color(0x00d9f5), // Cyan
      new THREE.Color(0xa855f7), // Neon Violet
      new THREE.Color(0x38bdf8), // Celestial Sky
      new THREE.Color(0xffffff), // Starlight
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePos[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      particlePos[i * 3 + 2] = r * Math.sin(phi) - Math.random() * 4.5;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // -------------------------------------------------------------
    // STUDIO LIGHTING (CINEMATIC REFLECTIONS)
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    // Cyan Key Light
    const cyanLight = new THREE.PointLight(0x00d9f5, 6.5, 35);
    cyanLight.position.set(5.5, 5.0, 5.0);
    scene.add(cyanLight);

    // Emerald Rim Light
    const emeraldLight = new THREE.PointLight(0x00f5a0, 6.0, 35);
    emeraldLight.position.set(-6.0, -4.0, 4.5);
    scene.add(emeraldLight);

    // Violet Fill Light
    const violetLight = new THREE.PointLight(0xa855f7, 5.5, 35);
    violetLight.position.set(0, 7.5, -4.0);
    scene.add(violetLight);

    // -------------------------------------------------------------
    // INTERACTION & SCROLL STATE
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

    // Procedural wave noise function for fluid deformation
    const noise = (x, y, z, time) => {
      return (
        Math.sin(x * 1.5 + time) * 0.18 +
        Math.cos(y * 1.8 + time * 1.2) * 0.16 +
        Math.sin(z * 2.0 + time * 0.8) * 0.14
      );
    };

    // -------------------------------------------------------------
    // RENDER LOOP (60FPS DEFORMATION & TRAJECTORY)
    // -------------------------------------------------------------
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth mouse & scroll lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06;

      // 1. VERTEX DISPLACEMENT (MORPHING LIQUID EFFECT)
      const pos = geometry.attributes.position;
      const orig = originalPositions;
      const count = pos.count;
      const displacementSpeed = 1.35 + scrollProgress * 2.8;

      for (let i = 0; i < count; i++) {
        const ox = orig.getX(i);
        const oy = orig.getY(i);
        const oz = orig.getZ(i);

        const d = noise(ox, oy, oz, time * displacementSpeed);
        const normalScale = 1.0 + d;

        pos.setXYZ(i, ox * normalScale, oy * normalScale, oz * normalScale);
      }
      pos.needsUpdate = true;
      geometry.computeVertexNormals();

      // 2. 3D CAMERA & SCULPTURE TRAJECTORY ACROSS SECTIONS:
      // Hero (0 - 0.22): Positioned right-center, majestically floating
      // Story (0.22 - 0.48): Positioned left, framing narrative
      // Arsenal (0.48 - 0.74): Expands & dives backward into matrix
      // Creations (0.74 - 0.90): Glides to right with rim lighting
      // Connect (0.90 - 1.00): Returns to center, radiant
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetScale = 1;

      if (scrollProgress < 0.22) {
        const t = scrollProgress / 0.22;
        targetX = THREE.MathUtils.lerp(1.9, -2.6, t);
        targetY = THREE.MathUtils.lerp(0.25, -0.3, t);
        targetZ = THREE.MathUtils.lerp(0.3, -0.6, t);
        targetScale = THREE.MathUtils.lerp(1.1, 0.88, t);
      } else if (scrollProgress < 0.48) {
        const t = (scrollProgress - 0.22) / 0.26;
        targetX = THREE.MathUtils.lerp(-2.6, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.3, 0.4, t);
        targetZ = THREE.MathUtils.lerp(-0.6, -1.8, t);
        targetScale = THREE.MathUtils.lerp(0.88, 1.3, t);
      } else if (scrollProgress < 0.76) {
        const t = (scrollProgress - 0.48) / 0.28;
        targetX = THREE.MathUtils.lerp(0.0, 2.65, t);
        targetY = THREE.MathUtils.lerp(0.4, -0.2, t);
        targetZ = THREE.MathUtils.lerp(-1.8, -0.3, t);
        targetScale = THREE.MathUtils.lerp(1.3, 0.95, t);
      } else {
        const t = (scrollProgress - 0.76) / 0.24;
        targetX = THREE.MathUtils.lerp(2.65, 0.0, t);
        targetY = THREE.MathUtils.lerp(-0.2, 0.35, t);
        targetZ = THREE.MathUtils.lerp(-0.3, 0.4, t);
        targetScale = THREE.MathUtils.lerp(0.95, 1.15, t);
      }

      fluidGroup.position.x += (targetX - fluidGroup.position.x) * 0.08;
      fluidGroup.position.y += (targetY - fluidGroup.position.y) * 0.08;
      fluidGroup.position.z += (targetZ - fluidGroup.position.z) * 0.08;

      const currScale = fluidGroup.scale.x;
      const s = currScale + (targetScale - currScale) * 0.08;
      fluidGroup.scale.set(s, s, s);

      // Rotations
      const scrollSpin = scrollProgress * Math.PI * 4;
      fluidMesh.rotation.y = time * 0.35 + scrollSpin * 0.4;
      fluidMesh.rotation.x = time * 0.2 + scrollSpin * 0.2;

      innerMesh.rotation.y = -time * 0.4;
      innerMesh.rotation.x = -time * 0.3;

      halo1Mesh.rotation.z = time * 0.25 + scrollSpin * 0.3;
      halo2Mesh.rotation.z = -time * 0.3 - scrollSpin * 0.3;

      // Particle Drift
      particleSystem.rotation.y = time * 0.05 + scrollProgress * 1.5;
      particleSystem.position.y = -scrollProgress * 4;

      // Camera look with subtle mouse inertia
      camera.position.x = mouseX * 0.4;
      camera.position.y = -mouseY * 0.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      material.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      halo1Geo.dispose();
      halo1Mat.dispose();
      halo2Geo.dispose();
      halo2Mat.dispose();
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
