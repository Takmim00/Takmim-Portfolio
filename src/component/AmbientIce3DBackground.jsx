"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { useStudioTheme } from "../context/ThemeContext";

/**
 * AmbientIce3DBackground
 * Integrates an open-source stylized cartoon 3D character (`RobotExpressive.glb`)
 * custom-shaded in Frosted Arctic Ice-Ceramic & Obsidian Titanium, perched on a
 * levitating glacial ice disc surrounded by floating ice shards & orbital rings.
 *
 * - Hero (top): Frames the right column cleanly, waves hello, and tracks cursor.
 * - Scroll: Smoothly glides across depth quadrants with gentle expressive states.
 * - Custom window event `takmim-bot-emote` allows triggering Wave / ThumbsUp / Jump / Dance!
 */
export default function AmbientIce3DBackground() {
  const mountRef = useRef(null);
  const { theme } = useStudioTheme();
  const sceneMaterialsRef = useRef(null);

  useEffect(() => {
    if (!sceneMaterialsRef.current) return;
    const isLight = theme === "light";
    const m = sceneMaterialsRef.current;
    m.shell.color.setHex(isLight ? 0xf8fbff : 0xdbeeff);
    m.shell.emissive.setHex(isLight ? 0xbae6fd : 0x0d2538);
    m.joint.color.setHex(isLight ? 0x334155 : 0x162231);
    m.iceCrystal.color.setHex(isLight ? 0xbae6fd : 0x13293d);
    m.iceWire.color.setHex(isLight ? 0x0284c7 : 0x7dd3fc);
    m.snow.opacity = isLight ? 0.35 : 0.6;
  }, [theme]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 9.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    mount.appendChild(renderer.domElement);

    const isLight = document.documentElement.classList.contains("light");

    // Custom Arctic Ice-Titanium Materials for Stylized Cartoon 3D Bot & Shards
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xf8fbff : 0xdbeeff,
      emissive: isLight ? 0xbae6fd : 0x0d2538,
      emissiveIntensity: 0.22,
      roughness: 0.24,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const jointMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x334155 : 0x162231,
      roughness: 0.32,
      metalness: 0.78,
    });

    const visorEyeMat = new THREE.MeshStandardMaterial({
      color: 0x050b14,
      emissive: 0x7dd3fc,
      emissiveIntensity: 1.45,
      roughness: 0.15,
    });

    const iceCrystalMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xbae6fd : 0x13293d,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.32,
      roughness: 0.14,
      metalness: 0.35,
      clearcoat: 1.0,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });

    const iceWireMat = new THREE.LineBasicMaterial({
      color: isLight ? 0x0284c7 : 0x7dd3fc,
      transparent: true,
      opacity: 0.26,
    });

    // Master Rig (holds Stylized Cartoon Bot + Levitating Ice Platform + Orbiting Ice Shards)
    const stageRig = new THREE.Group();
    const isDesktopInit = width >= 1024;
    stageRig.position.set(isDesktopInit ? 2.45 : 0, isDesktopInit ? -0.85 : -1.2, isDesktopInit ? 0 : -1.8);
    scene.add(stageRig);

    // Levitating Frosted-Ice Pedestal Disc under the Stylized Character
    const pedestalGroup = new THREE.Group();
    stageRig.add(pedestalGroup);

    const discGeo = new THREE.CylinderGeometry(1.42, 1.18, 0.16, 6);
    const discMesh = new THREE.Mesh(discGeo, iceCrystalMat);
    discMesh.position.y = -0.09;
    pedestalGroup.add(discMesh);

    const discEdges = new THREE.LineSegments(new THREE.EdgesGeometry(discGeo), iceWireMat);
    discMesh.add(discEdges);

    // Precision Glacial Orbit Rings around Pedestal
    const ring1Geo = new THREE.TorusGeometry(1.95, 0.014, 16, 96);
    const ring1 = new THREE.Mesh(ring1Geo, visorEyeMat);
    ring1.rotation.x = Math.PI / 2.15;
    ring1.position.y = 0.2;
    pedestalGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.45, 0.009, 16, 96);
    const ring2 = new THREE.Mesh(
      ring2Geo,
      new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.22 })
    );
    ring2.rotation.set(1.25, 0.35, 0);
    ring2.position.y = 1.0;
    pedestalGroup.add(ring2);

    // 4 Floating Stylized Low-Poly Ice Crystals orbiting in depth
    const shards = [];
    const shardGeo = new THREE.OctahedronGeometry(0.28, 0);
    const shardEdgeGeo = new THREE.EdgesGeometry(shardGeo);
    const shardOffsets = [
      { x: -1.85, y: 1.85, z: -0.4, s: 1.1, speed: 1.1 },
      { x: 1.9, y: 2.25, z: -0.6, s: 0.85, speed: 1.4 },
      { x: -1.55, y: 0.55, z: 0.85, s: 0.7, speed: 0.9 },
      { x: 1.75, y: 0.75, z: 0.7, s: 0.95, speed: 1.25 },
    ];
    shardOffsets.forEach((cfg) => {
      const m = new THREE.Mesh(shardGeo, iceCrystalMat);
      m.scale.setScalar(cfg.s);
      m.position.set(cfg.x, cfg.y, cfg.z);
      m.add(new THREE.LineSegments(shardEdgeGeo, iceWireMat));
      stageRig.add(m);
      shards.push({ mesh: m, cfg });
    });

    // Ambient Snow / Ice-Dust Field across viewport
    const snowCount = 240;
    const snowGeo = new THREE.BufferGeometry();
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 20;
      snowPos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.036,
      transparent: true,
      opacity: isLight ? 0.35 : 0.6,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    sceneMaterialsRef.current = {
      shell: shellMat,
      joint: jointMat,
      iceCrystal: iceCrystalMat,
      iceWire: iceWireMat,
      snow: snowMat,
    };

    // Load Stylized Cartoon 3D Model (`RobotExpressive.glb`)
    let mixer = null;
    const actions = {};
    let activeAction = null;
    let headBone = null;
    let robotRoot = null;
    let disposed = false;

    const fadeToAction = (name, duration = 0.35, once = false) => {
      const next = actions[name];
      if (!next) return;
      const prev = activeAction;
      activeAction = next;

      if (prev && prev !== next) {
        prev.fadeOut(duration);
      }

      next.reset();
      if (once) {
        next.setLoop(THREE.LoopOnce, 1);
        next.clampWhenFinished = true;
      } else {
        next.setLoop(THREE.LoopRepeat, Infinity);
      }
      next.fadeIn(duration).play();
    };

    const loader = new GLTFLoader();
    loader.load(
      "/models/RobotExpressive.glb",
      (gltf) => {
        if (disposed) return;
        robotRoot = gltf.scene;
        robotRoot.scale.setScalar(0.56);
        robotRoot.position.set(0, 0, 0);
        robotRoot.rotation.y = -0.32;

        // Apply our custom Arctic Ice-Ceramic & Obsidian Visor styling
        robotRoot.traverse((child) => {
          if (child.isBone && child.name.toLowerCase().includes("head")) {
            headBone = child;
          }
          if (child.isMesh && child.material) {
            const matName = child.material.name || "";
            if (matName === "Main") {
              child.material = shellMat;
            } else if (matName === "Grey") {
              child.material = jointMat;
            } else if (matName === "Black") {
              child.material = visorEyeMat;
            }
          }
        });

        stageRig.add(robotRoot);

        mixer = new THREE.AnimationMixer(robotRoot);
        gltf.animations.forEach((clip) => {
          actions[clip.name] = mixer.clipAction(clip);
        });

        // Return automatically to smooth Idle after any one-shot expressive emote
        mixer.addEventListener("finished", () => {
          fadeToAction("Idle", 0.4, false);
        });

        // Friendly greeting wave on initial arrival!
        if (actions.Wave) {
          fadeToAction("Wave", 0.25, true);
        } else if (actions.Idle) {
          fadeToAction("Idle", 0.25, false);
        }
      },
      undefined,
      () => {
        // Fallback crystal core if GLB fails
      }
    );

    // Listen for interactive emote triggers from UI ("Wave", "ThumbsUp", "Jump", "Dance")
    const emotes = ["ThumbsUp", "Wave", "Jump", "Yes", "Dance"];
    let emoteIdx = 0;
    const onBotEmote = (e) => {
      const requested = e?.detail?.action || emotes[emoteIdx % emotes.length];
      emoteIdx += 1;
      if (actions[requested]) {
        fadeToAction(requested, 0.22, true);
      }
    };
    window.addEventListener("takmim-bot-emote", onBotEmote);

    // Cool Arctic Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x08121e, 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf0f9ff, 2.6);
    keyLight.position.set(4.5, 7.5, 6.5);
    scene.add(keyLight);

    const iceRimLight = new THREE.PointLight(0x38bdf8, 3.8, 22);
    iceRimLight.position.set(-4.5, 2.5, 4.0);
    scene.add(iceRimLight);

    const mintBackLight = new THREE.PointLight(0x5eead4, 2.4, 18);
    mintBackLight.position.set(3.0, -1.5, -3.5);
    scene.add(mintBackLight);

    // Interaction & Scroll Choreography
    let targetMX = 0;
    let targetMY = 0;
    let mx = 0;
    let my = 0;
    let targetScroll = 0;
    let scroll = 0;
    let lastScrollBucket = 0;

    const onMouseMove = (e) => {
      targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = max > 0 ? window.scrollY / max : 0;

      // Subtle section milestone reaction
      const bucket = Math.floor(targetScroll * 4);
      if (bucket !== lastScrollBucket) {
        lastScrollBucket = bucket;
        if (bucket === 2 && actions.Yes && activeAction === actions.Idle) {
          fadeToAction("Yes", 0.3, true);
        } else if (bucket === 3 && actions.ThumbsUp && activeAction === actions.Idle) {
          fadeToAction("ThumbsUp", 0.3, true);
        }
      }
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

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (mixer) mixer.update(delta);

      mx += (targetMX - mx) * 0.06;
      my += (targetMY - my) * 0.06;
      scroll += (targetScroll - scroll) * 0.055;

      const isDesktop = width >= 1024;

      // Smooth Section Choreography:
      // At Hero (scroll = 0): Prominently framed on Right Stage (x = 2.45, z = 0.15)
      // As user scrolls down: Smoothly recedes into ambient background depth & glides across sides
      let destX = 0;
      let destY = -0.95;
      let destZ = -2.2;
      let destRotY = -0.35;

      if (isDesktop) {
        if (scroll < 0.2) {
          const t = scroll / 0.2;
          destX = THREE.MathUtils.lerp(2.42, -2.6, t);
          destY = THREE.MathUtils.lerp(-0.92, -1.15, t);
          destZ = THREE.MathUtils.lerp(0.25, -1.9, t);
          destRotY = THREE.MathUtils.lerp(-0.38, 0.42, t);
        } else if (scroll < 0.55) {
          const t = (scroll - 0.2) / 0.35;
          destX = THREE.MathUtils.lerp(-2.6, 2.75, t);
          destY = THREE.MathUtils.lerp(-1.15, -1.05, t);
          destZ = THREE.MathUtils.lerp(-1.9, -2.1, t);
          destRotY = THREE.MathUtils.lerp(0.42, -0.45, t);
        } else {
          const t = (scroll - 0.55) / 0.45;
          destX = THREE.MathUtils.lerp(2.75, 2.3, t);
          destY = THREE.MathUtils.lerp(-1.05, -0.95, t);
          destZ = THREE.MathUtils.lerp(-2.1, -1.4, t);
          destRotY = THREE.MathUtils.lerp(-0.45, -0.32, t);
        }
      } else {
        // Mobile: stays gently recessed behind content so typography stays 100% readable
        destX = THREE.MathUtils.lerp(0.0, 0.3, scroll);
        destY = -1.25;
        destZ = THREE.MathUtils.lerp(-1.6, -2.8, Math.min(1, scroll * 2));
        destRotY = -0.15;
      }

      // Gentle levitation bob
      const floatBob = Math.sin(elapsed * 1.45) * 0.08;
      stageRig.position.x += (destX - stageRig.position.x) * 0.07;
      stageRig.position.y += (destY + floatBob - stageRig.position.y) * 0.07;
      stageRig.position.z += (destZ - stageRig.position.z) * 0.07;

      // Turn rig gently toward cursor
      stageRig.rotation.y += (destRotY + mx * 0.28 - stageRig.rotation.y) * 0.07;
      stageRig.rotation.x = my * 0.08;

      if (headBone) {
        headBone.rotation.y = THREE.MathUtils.clamp(mx * 0.45, -0.5, 0.5);
        headBone.rotation.x = THREE.MathUtils.clamp(my * 0.28, -0.3, 0.3);
      }

      // Animate Pedestal Rings & Orbiting Ice Shards
      discMesh.rotation.y = elapsed * 0.22;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.24;

      shards.forEach(({ mesh, cfg }, idx) => {
        mesh.position.y = cfg.y + Math.sin(elapsed * cfg.speed + idx) * 0.16;
        mesh.rotation.y = elapsed * 0.5 * cfg.speed;
        mesh.rotation.x = elapsed * 0.35;
      });

      snowPoints.rotation.y = elapsed * 0.018 + mx * 0.04;
      snowPoints.position.y = (scroll * 2.2) % 3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("takmim-bot-emote", onBotEmote);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      [discGeo, ring1Geo, ring2Geo, shardGeo, shardEdgeGeo, snowGeo].forEach((g) =>
        g.dispose()
      );
      [shellMat, jointMat, visorEyeMat, iceCrystalMat, iceWireMat, snowMat].forEach((m) =>
        m.dispose()
      );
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
