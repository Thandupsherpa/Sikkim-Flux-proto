import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroFlux3DProps {
  activeMode: number;
  className?: string;
}

// Reusable math helpers outside the animation loop (zero per-frame GC)
const _dummy = new THREE.Object3D();
const _targetTilt = new THREE.Vector2();
const _currentTilt = new THREE.Vector2();
const _modeTilt = new THREE.Vector3();

function createLightningShape(): THREE.Shape {
  const shape = new THREE.Shape();
  // Crisp kinetic bolt matching the SIKKIM FLUX emblem proportions
  shape.moveTo(0.28, 1.48);
  shape.lineTo(-0.72, 0.08);
  shape.lineTo(-0.08, 0.08);
  shape.lineTo(-0.42, -1.48);
  shape.lineTo(0.76, -0.02);
  shape.lineTo(0.12, -0.02);
  shape.closePath();
  return shape;
}

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const HeroFlux3D: React.FC<HeroFlux3DProps> = ({ activeMode, className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(activeMode);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let width = Math.max(container.clientWidth, 1);
    let height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(0x070707, 0.065);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    const updateCameraFraming = (w: number, h: number) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.35);
      camera.aspect = aspect;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const tanHalfV = Math.tan(vFovRad / 2);
      const baseZ = 7.3;
      const boundRadius = 2.72;
      const fitWidthZ = boundRadius / (tanHalfV * aspect);
      const fitHeightZ = boundRadius / tanHalfV;
      const targetZ = Math.max(baseZ, fitWidthZ * 1.04, fitHeightZ * 0.94);
      camera.position.set(0, 0.12, targetZ);
      fog.density = 0.065 * (baseZ / targetZ);
      camera.updateProjectionMatrix();
    };
    updateCameraFraming(width, height);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Procedural studio environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Three-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdce6f5, 0x1a1710, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1c9, 3.2);
    keyLight.position.set(4.5, 5.5, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 4.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf9dc28, 2.6);
    rimLight.position.set(-5.0, -2.5, -4.0);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 14, 18, 2);
    fillLight.position.set(-3.5, 2.8, 3.8);
    scene.add(fillLight);

    // Materials with clear roughness/metalness separation
    const yellowMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf9dc28,
      metalness: 0.86,
      roughness: 0.19,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      emissive: 0x3b3100,
      emissiveIntensity: 0.35,
    });

    const obsidianSteelMat = new THREE.MeshPhysicalMaterial({
      color: 0x181818,
      metalness: 0.92,
      roughness: 0.34,
      clearcoat: 0.4,
      clearcoatRoughness: 0.25,
    });

    const chromeWhiteMat = new THREE.MeshPhysicalMaterial({
      color: 0xf2f2f2,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });

    const satinGraphiteMat = new THREE.MeshStandardMaterial({
      color: 0x262626,
      metalness: 0.82,
      roughness: 0.46,
    });

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf9dc28,
      metalness: 0.65,
      roughness: 0.12,
      clearcoat: 1.0,
      emissive: 0x292100,
      emissiveIntensity: 0.25,
    });

    // Root hero composite group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Centerpiece beveled kinetic lightning bolt (front yellow + rear obsidian chassis)
    const boltGroup = new THREE.Group();
    const boltShape = createLightningShape();

    const boltFrontGeo = new THREE.ExtrudeGeometry(boltShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.045,
      bevelSegments: 4,
    });
    boltFrontGeo.center();
    const boltFrontMesh = new THREE.Mesh(boltFrontGeo, yellowMetalMat);
    boltFrontMesh.position.z = 0.08;
    boltFrontMesh.castShadow = !isSoftwareGl;
    boltFrontMesh.receiveShadow = !isSoftwareGl;
    boltGroup.add(boltFrontMesh);

    const boltBackGeo = new THREE.ExtrudeGeometry(boltShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.085,
      bevelSegments: 3,
    });
    boltBackGeo.center();
    const boltBackMesh = new THREE.Mesh(boltBackGeo, obsidianSteelMat);
    boltBackMesh.position.z = -0.09;
    boltBackMesh.scale.set(1.03, 1.03, 1);
    boltGroup.add(boltBackMesh);

    // Fine white highlight spine along inner core
    const coreRingGeo = new THREE.TorusGeometry(0.46, 0.018, 12, 48);
    const coreRingMesh = new THREE.Mesh(coreRingGeo, chromeWhiteMat);
    coreRingMesh.position.set(0, 0.02, 0);
    boltGroup.add(coreRingMesh);

    rootGroup.add(boltGroup);

    // 2. Three counter-rotating gyroscopic studio aperture rings
    const outerRingGroup = new THREE.Group();
    const outerTorusGeo = new THREE.TorusGeometry(2.12, 0.055, 16, 96);
    const outerTorus = new THREE.Mesh(outerTorusGeo, obsidianSteelMat);
    outerRingGroup.add(outerTorus);

    // 36 instanced radial aperture ticks around outer gimbal ring
    const tickGeo = new THREE.BoxGeometry(0.028, 0.14, 0.06);
    const tickCount = 36;
    const ticksMesh = new THREE.InstancedMesh(tickGeo, chromeWhiteMat, tickCount);
    const accentColor = new THREE.Color(0xf9dc28);
    const whiteColor = new THREE.Color(0xd8d8d8);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const r = 2.12;
      _dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0.06);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const isMajor = i % 9 === 0;
      _dummy.scale.set(isMajor ? 1.5 : 0.85, isMajor ? 1.45 : 0.8, 1);
      _dummy.updateMatrix();
      ticksMesh.setMatrixAt(i, _dummy.matrix);
      ticksMesh.setColorAt(i, isMajor ? accentColor : whiteColor);
    }
    ticksMesh.instanceMatrix.needsUpdate = true;
    if (ticksMesh.instanceColor) ticksMesh.instanceColor.needsUpdate = true;
    ticksMesh.computeBoundingSphere();
    outerRingGroup.add(ticksMesh);
    outerRingGroup.rotation.set(0.38, -0.25, 0);
    rootGroup.add(outerRingGroup);

    // Middle yellow anodized ring with 4 machined collars
    const midRingGroup = new THREE.Group();
    const midTorusGeo = new THREE.TorusGeometry(1.78, 0.032, 14, 84);
    const midTorus = new THREE.Mesh(midTorusGeo, yellowMetalMat);
    midRingGroup.add(midTorus);

    const collarGeo = new THREE.BoxGeometry(0.24, 0.12, 0.12);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const collar = new THREE.Mesh(collarGeo, obsidianSteelMat);
      collar.position.set(Math.cos(a) * 1.78, Math.sin(a) * 1.78, 0);
      collar.rotation.z = a + Math.PI / 2;
      midRingGroup.add(collar);
    }
    midRingGroup.rotation.set(-0.55, 0.42, 0.3);
    rootGroup.add(midRingGroup);

    // Inner precision white chrome ring
    const innerRingGroup = new THREE.Group();
    const innerTorusGeo = new THREE.TorusGeometry(1.42, 0.022, 12, 72);
    const innerTorus = new THREE.Mesh(innerTorusGeo, chromeWhiteMat);
    innerRingGroup.add(innerTorus);
    innerRingGroup.rotation.set(0.9, 0.35, 0);
    rootGroup.add(innerRingGroup);

    // 3. Six faceted Himalayan peak crystal satellites representing the core service pillars
    const nodeGroup = new THREE.Group();
    const shardGeo = new THREE.OctahedronGeometry(0.13, 0);
    const nodePivots: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const mat = i % 2 === 0 ? crystalMat : chromeWhiteMat;
      const shard = new THREE.Mesh(shardGeo, mat);
      const angle = (i / 6) * Math.PI * 2;
      const radius = 2.48;
      shard.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.55, Math.sin(angle) * 0.9);
      const s = 0.85 + (i % 3) * 0.22;
      shard.scale.set(s, s * 1.45, s);
      nodeGroup.add(shard);
      nodePivots.push(shard);
    }
    rootGroup.add(nodeGroup);

    // 4. Subtle instanced golden dust / micro-node field
    const particleCount = 90;
    const particleGeo = new THREE.OctahedronGeometry(0.022, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xf9dc28,
      transparent: true,
      opacity: 0.58,
    });
    const particlesMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const particleSeeds: { x: number; y: number; z: number; s: number; phase: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.3 + Math.random() * 2.5;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.85;
      const z = r * Math.cos(phi) * 0.7;
      const s = 0.45 + Math.random() * 0.95;
      particleSeeds.push({ x, y, z, s, phase: Math.random() * Math.PI * 2 });
      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      particlesMesh.setMatrixAt(i, _dummy.matrix);
    }
    particlesMesh.instanceMatrix.needsUpdate = true;
    particlesMesh.computeBoundingSphere();
    particlesMesh.frustumCulled = false;
    scene.add(particlesMesh);

    // Subtle matte backdrop ring far behind for depth grounding
    const haloDiscGeo = new THREE.TorusGeometry(2.82, 0.008, 8, 96);
    const haloDisc = new THREE.Mesh(haloDiscGeo, satinGraphiteMat);
    haloDisc.position.z = -1.2;
    scene.add(haloDisc);

    // Pointer hover + drag orbit state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotX = 0;
    let dragRotY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      _targetTilt.set(nx * 0.32, ny * 0.24);

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragRotY += dx * 0.009;
        dragRotX = THREE.MathUtils.clamp(dragRotX + dy * 0.007, -0.85, 0.85);
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      _targetTilt.set(0, 0);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // ResizeObserver for crisp container tracking
    const resizeObserver = new ResizeObserver(() => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      updateCameraFraming(width, height);
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    // Pacing helper for software WebGL
    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateAndRender(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      const motionFactor = reducedMotionRef.current ? 0.12 : 1;
      elapsed += dt * motionFactor;

      // Mode-reactive choreography (0=Brand, 1=Media, 2=Ads/Web, 3=SIKKIMOVA)
      const mode = modeRef.current;
      if (mode === 0) {
        _modeTilt.set(0.08, 0.0, 0.0);
      } else if (mode === 1) {
        _modeTilt.set(-0.22, 0.45, 0.12);
      } else if (mode === 2) {
        _modeTilt.set(0.28, -0.4, -0.1);
      } else {
        _modeTilt.set(-0.15, 0.0, 0.28);
      }

      // Smooth pointer + drag damping
      _currentTilt.x = THREE.MathUtils.damp(_currentTilt.x, _targetTilt.x, 5.5, dt);
      _currentTilt.y = THREE.MathUtils.damp(_currentTilt.y, _targetTilt.y, 5.5, dt);
      if (!isDragging) {
        dragRotY = THREE.MathUtils.damp(dragRotY, 0, 1.4, dt);
        dragRotX = THREE.MathUtils.damp(dragRotX, 0, 1.6, dt);
      }

      const speedBoost = mode === 1 ? 1.4 : mode === 2 ? 1.25 : mode === 3 ? 0.85 : 1.0;

      // Gentle hover float on entire sculpture
      rootGroup.position.y = Math.sin(elapsed * 1.15) * 0.1;
      rootGroup.rotation.y = THREE.MathUtils.damp(
        rootGroup.rotation.y,
        _modeTilt.y + _currentTilt.x + dragRotY + Math.sin(elapsed * 0.45) * 0.18,
        5,
        dt
      );
      rootGroup.rotation.x = THREE.MathUtils.damp(
        rootGroup.rotation.x,
        _modeTilt.x + _currentTilt.y + dragRotX + Math.cos(elapsed * 0.35) * 0.06,
        5,
        dt
      );
      rootGroup.rotation.z = THREE.MathUtils.damp(rootGroup.rotation.z, _modeTilt.z, 4.5, dt);

      // Center lightning bolt counter-sway
      boltGroup.rotation.y = Math.sin(elapsed * 0.9) * 0.28;
      boltGroup.rotation.z = Math.sin(elapsed * 0.55) * 0.04;
      coreRingMesh.rotation.z -= dt * 0.7 * speedBoost * motionFactor;

      // Three counter-rotating studio gimbal rings
      outerRingGroup.rotation.z += dt * 0.26 * speedBoost * motionFactor;
      outerRingGroup.rotation.x = 0.38 + Math.sin(elapsed * 0.4) * 0.12;

      midRingGroup.rotation.y -= dt * 0.44 * speedBoost * motionFactor;
      midRingGroup.rotation.x = -0.55 + Math.cos(elapsed * 0.5) * 0.16;

      innerRingGroup.rotation.z += dt * 0.62 * speedBoost * motionFactor;
      innerRingGroup.rotation.y += dt * 0.32 * speedBoost * motionFactor;

      // Subtle yellow pulse on emissive accent synced to mode
      const targetEmissive = mode === 0 ? 0.35 : mode === 1 ? 0.55 : mode === 2 ? 0.48 : 0.68;
      yellowMetalMat.emissiveIntensity = THREE.MathUtils.damp(
        yellowMetalMat.emissiveIntensity,
        targetEmissive + Math.sin(elapsed * 2.1) * 0.1,
        4,
        dt
      );

      // Orbital peak crystal shards
      nodeGroup.rotation.y += dt * 0.22 * speedBoost * motionFactor;
      nodeGroup.rotation.z = Math.sin(elapsed * 0.35) * 0.15;
      for (let i = 0; i < nodePivots.length; i++) {
        const shard = nodePivots[i];
        shard.rotation.y += dt * (0.9 + i * 0.12) * motionFactor;
        shard.rotation.x += dt * 0.5 * motionFactor;
      }

      // Gentle atmospheric drift
      for (let i = 0; i < particleCount; i++) {
        const p = particleSeeds[i];
        _dummy.position.set(
          p.x + Math.sin(elapsed * 0.4 + p.phase) * 0.08,
          p.y + Math.cos(elapsed * 0.35 + p.phase) * 0.12,
          p.z
        );
        _dummy.rotation.set(elapsed * 0.5 + p.phase, elapsed * 0.3, 0);
        _dummy.scale.setScalar(p.s);
        _dummy.updateMatrix();
        particlesMesh.setMatrixAt(i, _dummy.matrix);
      }
      particlesMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => updateAndRender(performance.now()));
      } else {
        frameId = requestAnimationFrame(updateAndRender);
      }
    }

    frameId = requestAnimationFrame(updateAndRender);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      boltFrontGeo.dispose();
      boltBackGeo.dispose();
      coreRingGeo.dispose();
      outerTorusGeo.dispose();
      tickGeo.dispose();
      midTorusGeo.dispose();
      collarGeo.dispose();
      innerTorusGeo.dispose();
      shardGeo.dispose();
      particleGeo.dispose();
      haloDiscGeo.dispose();

      yellowMetalMat.dispose();
      obsidianSteelMat.dispose();
      chromeWhiteMat.dispose();
      satinGraphiteMat.dispose();
      crystalMat.dispose();
      particleMat.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-pan-y cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D SIKKIM FLUX kinetic emblem sculpture. Drag to rotate."
      role="img"
    />
  );
};
