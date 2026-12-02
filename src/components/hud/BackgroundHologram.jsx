import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  getEarthTextures,
  createRealisticEarthMaterial,
  createRealisticCloudMaterial,
  createAtmosphereMaterial,
  createCosmicNebulaMaterial,
  createStarSpriteTexture
} from '../../utils/earthTextures';

export default function BackgroundHologram({ theme = 'dark' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    let width = window.innerWidth;
    let height = window.innerHeight;

    const getResponsiveCameraZ = (w, h) => {
      const aspect = w / Math.max(h, 1);
      if (aspect >= 1) return 18;
      return Math.min(35, 18 / Math.max(aspect, 0.52));
    };

    const getMoonPos = (w) => ({
      x: w > 900 ? -6.2 : w > 560 ? -3.4 : -2.1,
      y: w > 560 ? 3.4 : 5.3
    });

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, getResponsiveCameraZ(width, height));

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'light' ? 1.05 : 1.15;
    container.appendChild(renderer.domElement);

    const isLight = false;
    const sunDirection = new THREE.Vector3(0.82, 0.45, 0.55).normalize();

    // 0. FULL-SCREEN COSMIC NEBULA BACKDROP (GLSL FBM Magenta/Violet/Indigo Nebula)
    const nebulaGeo = new THREE.PlaneGeometry(2, 2);
    const nebulaMat = createCosmicNebulaMaterial();
    const nebulaQuad = new THREE.Mesh(nebulaGeo, nebulaMat);
    nebulaQuad.frustumCulled = false;
    nebulaQuad.renderOrder = -10;
    scene.add(nebulaQuad);

    // Lighting for clouds & Moon (low ambient for crisp lunar terminator)
    const ambientLight = new THREE.AmbientLight(0x93c5fd, 0.16);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaf0, 3.2);
    sunLight.position.copy(sunDirection).multiplyScalar(30);
    scene.add(sunLight);

    // 1. REALISTIC 3D EARTH GROUP (Centered cleanly in cosmic nebula)
    const earthGroup = new THREE.Group();
    earthGroup.position.set(0, -0.25, 0);
    earthGroup.rotation.z = THREE.MathUtils.degToRad(18.0);
    scene.add(earthGroup);

    const textures = getEarthTextures();
    const earthRadius = 4.55;

    // A. Photorealistic Day/Night Earth Sphere
    const earthGeo = new THREE.SphereGeometry(earthRadius, 72, 72);
    const earthMat = createRealisticEarthMaterial(textures, sunDirection, {
      nightBoost: isLight ? 0.5 : 1.45,
      ambientLevel: isLight ? 0.35 : 0.06
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.rotation.y = -1.6;
    earthGroup.add(earthMesh);

    // B. Photorealistic Swirling Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(earthRadius * 1.015, 72, 72);
    const cloudMat = createRealisticCloudMaterial(textures.cloudMap, sunDirection);
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.rotation.y = -1.6;
    earthGroup.add(cloudMesh);

    // C. Sunlit Atmospheric Fresnel Rim Halo
    const atmosGeo = new THREE.SphereGeometry(earthRadius * 1.12, 72, 72);
    const atmosMat = createAtmosphereMaterial(
      sunDirection,
      isLight ? 0x2563eb : 0x38bdf8,
      isLight ? 0.35 : 0.72
    );
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    earthGroup.add(atmosMesh);

    const starSprite = createStarSpriteTexture();

    // 2. REALISTIC 3D MOON (Physically-based NASA albedo + crater bump map)
    const moonGroup = new THREE.Group();
    const initialMoon = getMoonPos(width);
    let moonBaseX = initialMoon.x;
    let moonBaseY = initialMoon.y;
    moonGroup.position.set(moonBaseX, moonBaseY, -5.2);
    scene.add(moonGroup);

    const moonGeo = new THREE.SphereGeometry(0.62, 64, 64);
    const moonMat = new THREE.MeshStandardMaterial({
      map: textures.moonMap,
      bumpMap: textures.moonMap,
      bumpScale: 0.032,
      roughness: 0.96,
      metalness: 0.0
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.rotation.y = -0.8;
    moonMesh.rotation.z = THREE.MathUtils.degToRad(6.7);
    moonGroup.add(moonMesh);

    // 3. DEEP SPACE STARFIELD, COSMIC NEBULA & DISTANT SUN
    const spaceGroup = new THREE.Group();
    scene.add(spaceGroup);

    // A. Far Pinpoint Starfield (900 stars + Milky Way dust band)
    const farCount = 900;
    const farPositions = new Float32Array(farCount * 3);
    const farColors = new Float32Array(farCount * 3);
    const whiteStar = new THREE.Color(isLight ? 0x2563eb : 0xf8fafc);
    const blueStar = new THREE.Color(isLight ? 0x0284c7 : 0x7dd3fc);
    const warmStar = new THREE.Color(isLight ? 0x6366f1 : 0xfdba74);

    for (let i = 0; i < farCount; i++) {
      const i3 = i * 3;
      const inBand = i < 360;
      const x = (Math.random() - 0.5) * 76;
      const y = inBand
        ? x * 0.32 + (Math.random() - 0.5) * 14
        : (Math.random() - 0.5) * 46;
      const z = -10 - Math.random() * 34;

      farPositions[i3] = x;
      farPositions[i3 + 1] = y;
      farPositions[i3 + 2] = z;

      const c = i % 9 === 0 ? warmStar : i % 3 === 0 ? blueStar : whiteStar;
      farColors[i3] = c.r;
      farColors[i3 + 1] = c.g;
      farColors[i3 + 2] = c.b;
    }

    const farStarGeo = new THREE.BufferGeometry();
    farStarGeo.setAttribute('position', new THREE.BufferAttribute(farPositions, 3));
    farStarGeo.setAttribute('color', new THREE.BufferAttribute(farColors, 3));
    const farStarMat = new THREE.PointsMaterial({
      size: isLight ? 0.16 : 0.22,
      map: starSprite,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.35 : 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const farStars = new THREE.Points(farStarGeo, farStarMat);
    spaceGroup.add(farStars);

    // B. Bright Foreground Hero Stars (soft glowing halos)
    const heroCount = 130;
    const heroPositions = new Float32Array(heroCount * 3);
    const heroColors = new Float32Array(heroCount * 3);
    for (let i = 0; i < heroCount; i++) {
      const i3 = i * 3;
      heroPositions[i3] = (Math.random() - 0.5) * 56;
      heroPositions[i3 + 1] = (Math.random() - 0.5) * 34;
      heroPositions[i3 + 2] = -6 - Math.random() * 18;
      const c = i % 5 === 0 ? warmStar : i % 2 === 0 ? blueStar : whiteStar;
      heroColors[i3] = c.r;
      heroColors[i3 + 1] = c.g;
      heroColors[i3 + 2] = c.b;
    }

    const heroStarGeo = new THREE.BufferGeometry();
    heroStarGeo.setAttribute('position', new THREE.BufferAttribute(heroPositions, 3));
    heroStarGeo.setAttribute('color', new THREE.BufferAttribute(heroColors, 3));
    const heroStarMat = new THREE.PointsMaterial({
      size: isLight ? 0.28 : 0.42,
      map: starSprite,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.28 : 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const heroStars = new THREE.Points(heroStarGeo, heroStarMat);
    spaceGroup.add(heroStars);

    // C. Remove extra sprite clouds (handled by GLSL FBM nebula backdrop above)
    const nebulaSprites = [];

    // 4. CURSOR DRAG-TO-ROTATE (360° with inertia) & PARALLAX HANDLERS
    let targetRotationX = 0;
    let targetRotationY = 0;
    let scrollRotationY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let velocityX = 0;
    let velocityY = 0;

    const isInteractiveTarget = (target) => {
      if (!target || typeof target.closest !== 'function') return false;
      return Boolean(
        target.closest('a, button, input, textarea, select, label, [role="button"], .modern-card')
      );
    };

    const onPointerDown = (e) => {
      if (isInteractiveTarget(e.target)) return;
      isDragging = true;
      prevPointerX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      prevPointerY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
      velocityX = 0;
      velocityY = 0;
      document.body.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      const clientX = e.clientX ?? e.touches?.[0]?.clientX;
      const clientY = e.clientY ?? e.touches?.[0]?.clientY;
      if (clientX == null || clientY == null) return;

      if (isDragging) {
        const dx = clientX - prevPointerX;
        const dy = clientY - prevPointerY;
        velocityY = dx * 0.0085;
        velocityX = dy * 0.0065;
        targetRotationY += velocityY;
        targetRotationX = Math.max(-0.95, Math.min(0.95, targetRotationX + velocityX));
        prevPointerX = clientX;
        prevPointerY = clientY;
      }
    };

    const onPointerUp = () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.cursor = '';
      }
    };

    const onScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      scrollRotationY = scrollY * 0.0008;
    };

    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.position.z = getResponsiveCameraZ(width, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      nebulaMat.uniforms.uResolution.value.set(width, height);
      earthGroup.position.x = 0;
      const nextMoon = getMoonPos(width);
      moonBaseX = nextMoon.x;
      moonBaseY = nextMoon.y;
      moonGroup.position.x = moonBaseX;
    };
    window.addEventListener('resize', onResize, { passive: true });

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      earthMesh.rotation.y = -1.6 + elapsed * 0.04;
      cloudMesh.rotation.y = -1.6 + elapsed * 0.052;

      if (!isDragging) {
        targetRotationY += velocityY;
        targetRotationX = Math.max(-0.95, Math.min(0.95, targetRotationX + velocityX));
        velocityY *= 0.94;
        velocityX *= 0.94;
      }

      nebulaMat.uniforms.uTime.value = elapsed;

      moonMesh.rotation.y = -0.8 + elapsed * 0.035;
      moonGroup.position.y = moonBaseY + Math.sin(elapsed * 0.35) * 0.14;
      moonGroup.position.x = moonBaseX + Math.cos(elapsed * 0.25) * 0.1;

      earthGroup.rotation.y += (targetRotationY + scrollRotationY - earthGroup.rotation.y) * 0.09;
      earthGroup.rotation.x += (targetRotationX - earthGroup.rotation.x) * 0.09;
      earthGroup.position.y = -0.25;

      // Gentle space drift & star twinkle
      spaceGroup.rotation.y = elapsed * 0.003 + targetRotationY * 0.04;
      spaceGroup.rotation.x = targetRotationX * 0.03;
      heroStarMat.opacity = isLight ? 0.28 : 0.78 + Math.sin(elapsed * 1.6) * 0.14;
      nebulaSprites.forEach((n, idx) => {
        n.mat.opacity = n.baseOpacity + Math.sin(elapsed * 0.45 + idx) * (n.baseOpacity * 0.12);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      document.body.style.cursor = '';
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      nebulaGeo.dispose();
      nebulaMat.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      moonGeo.dispose();
      moonMat.dispose();
      farStarGeo.dispose();
      farStarMat.dispose();
      heroStarGeo.dispose();
      heroStarMat.dispose();
      nebulaSprites.forEach((n) => n.mat.dispose());
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: isLight
          ? 'radial-gradient(circle at 72% 24%, rgba(37, 99, 235, 0.06) 0%, rgba(2, 132, 199, 0.03) 35%, transparent 65%)'
          : 'radial-gradient(circle at 18% 42%, rgba(249, 115, 22, 0.16) 0%, rgba(168, 85, 247, 0.10) 22%, rgba(37, 99, 235, 0.14) 45%, rgba(5, 8, 20, 0.96) 76%)'
      }}
    >
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.55 : 0.96
        }}
      />
    </div>
  );
}
