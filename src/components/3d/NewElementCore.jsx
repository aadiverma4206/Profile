import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { soundFx } from '../../utils/audioEffects';
import { Globe2, Moon, Grid } from 'lucide-react';
import {
  getEarthTextures,
  createRealisticEarthMaterial,
  createRealisticCloudMaterial,
  createAtmosphereMaterial,
  createStarSpriteTexture
} from '../../utils/earthTextures';

export default function NewElementCore({ theme = 'dark' }) {
  const mountRef = useRef(null);
  const [activeMode, setActiveMode] = useState('daylight'); // 'daylight' | 'night' | 'grid'
  const modeRef = useRef(activeMode);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const isLight = theme === 'light';
    const baseSunDir = new THREE.Vector3(-1.0, 0.38, 0.72).normalize();

    const ambientLight = new THREE.AmbientLight(0x93c5fd, isLight ? 1.1 : 0.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 2.8);
    sunLight.position.copy(baseSunDir).multiplyScalar(12);
    scene.add(sunLight);

    // Earth Root Group
    const earthGroup = new THREE.Group();
    earthGroup.rotation.z = THREE.MathUtils.degToRad(23.4);
    scene.add(earthGroup);

    const textures = getEarthTextures();
    const earthRadius = 1.62;

    // 1. Photorealistic NASA Earth Sphere
    const earthGeo = new THREE.SphereGeometry(earthRadius, 72, 72);
    const earthMat = createRealisticEarthMaterial(textures, baseSunDir, {
      nightBoost: 1.5,
      ambientLevel: isLight ? 0.3 : 0.07
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // 2. Photorealistic Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.015, 72, 72);
    const cloudMat = createRealisticCloudMaterial(textures.cloudMap, baseSunDir);
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(cloudMesh);

    // 3. Sunlit Atmospheric Fresnel Halo
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.12, 72, 72);
    const atmosMat = createAtmosphereMaterial(
      baseSunDir,
      isLight ? 0x2563eb : 0x38bdf8,
      0.72
    );
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosMesh);

    // 4. Optional Geodesic Grid Overlay (for Grid mode)
    const gridGeo = new THREE.SphereGeometry(earthRadius * 1.028, 28, 20);
    const gridMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x2563eb : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.32
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.visible = false;
    earthGroup.add(gridMesh);

    // 6. Starfield Backdrop
    const starSprite = createStarSpriteTexture();
    const starCount = 160;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 14;
      starPositions[i + 1] = (Math.random() - 0.5) * 10;
      starPositions[i + 2] = -2 - Math.random() * 6;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: isLight ? 0x2563eb : 0xe0f2fe,
      map: starSprite,
      size: 0.08,
      transparent: true,
      opacity: isLight ? 0.35 : 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Mouse / Touch Interaction
    let targetRotationX = 0.14;
    let targetRotationY = -1.4;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      prevMouseY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    };

    const onPointerMove = (e) => {
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY;
      if (clientX == null || clientY == null) return;

      if (isDragging) {
        const deltaX = clientX - prevMouseX;
        const deltaY = clientY - prevMouseY;
        targetRotationY += deltaX * 0.01;
        targetRotationX = Math.max(-0.8, Math.min(0.8, targetRotationX + deltaY * 0.008));
        prevMouseX = clientX;
        prevMouseY = clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;
        targetRotationY += x * 0.006;
        targetRotationX = Math.max(-0.35, Math.min(0.45, -y * 0.4));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        targetRotationY += 0.003;
      }

      earthGroup.rotation.y += (targetRotationY - earthGroup.rotation.y) * 0.07;
      earthGroup.rotation.x += (targetRotationX - earthGroup.rotation.x) * 0.07;
      cloudMesh.rotation.y = elapsed * 0.02;

      // Adapt to selected view mode
      if (modeRef.current === 'night') {
        earthMat.uniforms.sunDirection.value.set(0.35, -0.1, -1.0).normalize();
        cloudMat.uniforms.sunDirection.value.set(0.35, -0.1, -1.0).normalize();
        atmosMat.uniforms.sunDirection.value.set(0.35, -0.1, -1.0).normalize();
        earthMat.uniforms.nightBoost.value = 2.0;
        cloudMat.uniforms.uOpacity.value = 0.35;
        gridMesh.visible = false;
      } else if (modeRef.current === 'grid') {
        earthMat.uniforms.sunDirection.value.copy(baseSunDir);
        cloudMat.uniforms.sunDirection.value.copy(baseSunDir);
        atmosMat.uniforms.sunDirection.value.copy(baseSunDir);
        earthMat.uniforms.nightBoost.value = 1.2;
        cloudMat.uniforms.uOpacity.value = 0.25;
        gridMesh.visible = true;
      } else {
        earthMat.uniforms.sunDirection.value.copy(baseSunDir);
        cloudMat.uniforms.sunDirection.value.copy(baseSunDir);
        atmosMat.uniforms.sunDirection.value.copy(baseSunDir);
        earthMat.uniforms.nightBoost.value = 1.5;
        cloudMat.uniforms.uOpacity.value = 0.92;
        gridMesh.visible = false;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [theme]);

  const modes = [
    { id: 'daylight', label: 'Earth', icon: Globe2 },
    { id: 'night', label: 'Night Lights', icon: Moon },
    { id: 'grid', label: 'Geo Grid', icon: Grid }
  ];

  const isLight = theme === 'light';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'grab'
      }}
    >
      {/* Top Controls & Status Bar */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          right: '16px',
          zIndex: 10,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 12px',
            borderRadius: '9999px',
            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(10, 16, 34, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-medium)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            pointerEvents: 'auto'
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              boxShadow: '0 0 6px #10b981'
            }}
          />
          <span>NASA 2K WebGL Earth</span>
        </div>

        {/* Mode Selector */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(10, 16, 34, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-medium)',
            borderRadius: '9999px',
            padding: '3px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
            pointerEvents: 'auto'
          }}
        >
          {modes.map((m) => {
            const Icon = m.icon;
            const active = activeMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  soundFx.playChirp(680);
                  setActiveMode(m.id);
                }}
                style={{
                  padding: '5px 10px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: active ? 'var(--brand-blue)' : 'transparent',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  transition: 'all 0.2s ease'
                }}
                title={m.label}
              >
                <Icon size={12} />
                <span className="mode-label-text">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* WebGL Canvas Container */}
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '380px',
          position: 'relative'
        }}
      />

      {/* Bottom Hint */}
      <div
        style={{
          position: 'absolute',
          bottom: '14px',
          left: '16px',
          right: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)'
        }}
      >
        <span>Interactive: Drag to spin Earth</span>
        <span>Day/Night Terminator • Clouds • Cities</span>
      </div>

      <style>{`
        @media (max-width: 540px) {
          .mode-label-text { display: none; }
        }
      `}</style>
    </div>
  );
}
