import * as THREE from 'three';

let cachedEarthAssets = null;

/**
 * Loads and caches official 2K NASA planet textures from /textures/.
 */
export function getEarthTextures() {
  if (cachedEarthAssets) return cachedEarthAssets;

  const loader = new THREE.TextureLoader();

  const loadTex = (url, isColor = false) => {
    const tex = loader.load(url);
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.anisotropy = 8;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  };

  cachedEarthAssets = {
    dayMap: loadTex('/textures/earth_day.jpg', true),
    normalMap: loadTex('/textures/earth_normal.jpg', false),
    specularMap: loadTex('/textures/earth_specular.jpg', false),
    cloudMap: loadTex('/textures/earth_clouds.png', true),
    nightMap: loadTex('/textures/earth_lights.png', true),
    moonMap: loadTex('/textures/moon.jpg', true)
  };

  return cachedEarthAssets;
}

/**
 * Creates a physically-inspired Day/Night Earth ShaderMaterial with:
 * - Real NASA satellite day albedo & normal relief
 * - Ocean specular sun-glint
 * - Warm twilight terminator
 * - Golden city lights restricted to the night hemisphere
 * - Sunlit atmospheric rim scattering
 */
export function createRealisticEarthMaterial(textures, sunDirection, options = {}) {
  const { nightBoost = 1.35, ambientLevel = 0.08 } = options;

  return new THREE.ShaderMaterial({
    uniforms: {
      dayTexture: { value: textures.dayMap },
      nightTexture: { value: textures.nightMap },
      specularTexture: { value: textures.specularMap },
      normalTexture: { value: textures.normalMap },
      sunDirection: { value: sunDirection.clone().normalize() },
      nightBoost: { value: nightBoost },
      ambientLevel: { value: ambientLevel }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D dayTexture;
      uniform sampler2D nightTexture;
      uniform sampler2D specularTexture;
      uniform sampler2D normalTexture;
      uniform vec3 sunDirection;
      uniform float nightBoost;
      uniform float ambientLevel;

      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(sunDirection);
        vec3 V = normalize(cameraPosition - vWorldPosition);

        // Subtle terrain micro-relief from normal map
        vec3 nSample = texture2D(normalTexture, vUv).xyz * 2.0 - 1.0;
        float relief = clamp(1.0 + nSample.x * 0.14 + nSample.y * 0.14, 0.78, 1.22);

        float dotNL = dot(N, L);
        float dayFactor = smoothstep(-0.18, 0.28, dotNL);
        float nightFactor = smoothstep(0.12, -0.26, dotNL);

        vec3 dayColor = texture2D(dayTexture, vUv).rgb * relief;
        vec3 nightColor = texture2D(nightTexture, vUv).rgb * nightBoost;
        float oceanMask = texture2D(specularTexture, vUv).r;

        // Enrich ocean sapphire-blue depth on sunlit side
        vec3 richOcean = max(dayColor, vec3(0.03, 0.14, 0.38)) * vec3(0.9, 1.15, 1.45);
        dayColor = mix(dayColor, richOcean, oceanMask * 0.45);

        // Ocean sun-glint
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 38.0) * oceanMask * dayFactor * 0.6;

        // Rayleigh atmospheric limb scattering on sunlit edge
        float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);
        float sunLimb = smoothstep(-0.25, 0.55, dotNL);
        vec3 atmosTint = vec3(0.24, 0.65, 1.0) * fresnel * (0.35 + 0.9 * sunLimb);

        // Warm twilight band near terminator
        float twilight = exp(-pow(dotNL * 5.0, 2.0)) * 0.10;
        vec3 twilightTint = vec3(0.95, 0.45, 0.2) * twilight;

        vec3 litDay = dayColor * (ambientLevel + dayFactor * 1.22) + vec3(0.78, 0.90, 1.0) * spec;
        vec3 finalColor = litDay + nightColor * nightFactor + atmosTint + twilightTint;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `
  });
}

/**
 * Outer atmospheric halo shader that peaks at Earth's horizon and fades smoothly
 * to 0.0 at the outer boundary (no hard ring or cutoff).
 */
export function createAtmosphereMaterial(
  sunDirection = new THREE.Vector3(-1, 0.4, 0.8),
  colorHex = 0x38bdf8,
  intensity = 0.72
) {
  return new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(colorHex) },
      sunDirection: { value: sunDirection.clone().normalize() },
      intensity: { value: intensity }
    },
    vertexShader: `
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      uniform vec3 sunDirection;
      uniform float intensity;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPosition);
        vec3 L = normalize(sunDirection);

        // On BackSide, dot(N, V) is 0.0 at the outer edge and negative toward center.
        // Smoothly fade to 0.0 at the outer boundary so there is zero hard ring.
        float ndotv = dot(N, V);
        float outerFade = smoothstep(0.0, -0.52, ndotv);
        float rim = pow(outerFade, 2.6);

        float sunSide = smoothstep(-0.3, 0.65, dot(N, L));
        float alpha = rim * intensity * (0.14 + 0.86 * sunSide);

        gl_FragColor = vec4(glowColor, alpha);
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false
  });
}

/**
 * Curved orbital connection arcs & glowing surface nodes.
 */
export function createEarthNetworkArcs(earthRadius, arcCount = 8, colorHex = 0x38bdf8) {
  const group = new THREE.Group();

  const latLonToVec3 = (latDeg, lonDeg, r) => {
    const phi = (90 - latDeg) * (Math.PI / 180);
    const theta = (lonDeg + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  };

  const hubs = [
    [28.6, 77.2],
    [37.7, -122.4],
    [51.5, -0.1],
    [35.6, 139.7],
    [1.3, 103.8],
    [-23.5, -46.6],
    [25.2, 55.2],
    [40.7, -74.0],
    [-33.8, 151.2],
    [48.8, 2.3]
  ];

  const nodeGeo = new THREE.SphereGeometry(earthRadius * 0.015, 10, 10);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

  hubs.forEach(([lat, lon]) => {
    const pos = latLonToVec3(lat, lon, earthRadius * 1.008);
    const node = new THREE.Mesh(nodeGeo, nodeMat);
    node.position.copy(pos);
    group.add(node);
  });

  const arcMat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.42
  });

  for (let i = 0; i < Math.min(arcCount, hubs.length - 1); i++) {
    const [lat1, lon1] = hubs[i];
    const [lat2, lon2] = hubs[(i + 2) % hubs.length];
    const start = latLonToVec3(lat1, lon1, earthRadius * 1.006);
    const end = latLonToVec3(lat2, lon2, earthRadius * 1.006);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(earthRadius + dist * 0.25);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const points = curve.getPoints(36);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    group.add(new THREE.Line(lineGeo, arcMat));
  }

  return group;
}

let cachedStarSprite = null;
let cachedNebulaSprite = null;

/**
 * Soft circular radial star sprite (eliminates square PointsMaterial artifacts).
 */
export function createStarSpriteTexture() {
  if (cachedStarSprite) return cachedStarSprite;

  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const center = size / 2;
  const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.18, 'rgba(224, 242, 254, 0.9)');
  grad.addColorStop(0.45, 'rgba(125, 211, 252, 0.28)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  cachedStarSprite = new THREE.CanvasTexture(canvas);
  return cachedStarSprite;
}

/**
 * Soft volumetric cosmic nebula / solar corona cloud sprite.
 */
export function createNebulaSpriteTexture() {
  if (cachedNebulaSprite) return cachedNebulaSprite;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Layered soft organic clouds
  const puffs = [
    { x: 128, y: 128, r: 120, a: 0.45 },
    { x: 96, y: 110, r: 88, a: 0.32 },
    { x: 162, y: 144, r: 92, a: 0.30 },
    { x: 118, y: 158, r: 78, a: 0.24 },
    { x: 146, y: 96, r: 74, a: 0.22 }
  ];

  puffs.forEach(({ x, y, r, a }) => {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0.0, `rgba(255, 255, 255, ${a})`);
    grad.addColorStop(0.45, `rgba(255, 255, 255, ${a * 0.4})`);
    grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  cachedNebulaSprite = new THREE.CanvasTexture(canvas);
  return cachedNebulaSprite;
}

/**
 * Photorealistic Lunar ShaderMaterial with NASA crater albedo, UV-derived
 * crater relief, crisp crescent terminator, subtle earthshine, and silver rim.
 */
export function createRealisticMoonMaterial(moonMap, sunDirection) {
  return new THREE.ShaderMaterial({
    uniforms: {
      moonTexture: { value: moonMap },
      sunDirection: { value: sunDirection.clone().normalize() }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D moonTexture;
      uniform vec3 sunDirection;

      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(sunDirection);
        vec3 V = normalize(cameraPosition - vWorldPosition);

        // Sample lunar albedo + neighbor taps for crisp crater micro-relief
        float eps = 0.002;
        vec3 albedo = texture2D(moonTexture, vUv).rgb;
        float hC = dot(albedo, vec3(0.299, 0.587, 0.114));
        float hX = dot(texture2D(moonTexture, vUv + vec2(eps, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
        float hY = dot(texture2D(moonTexture, vUv + vec2(0.0, eps)).rgb, vec3(0.299, 0.587, 0.114));
        float craterRelief = clamp(1.0 + (hC - hX) * 2.8 + (hC - hY) * 2.8, 0.68, 1.38);

        float dotNL = dot(N, L);
        float lit = smoothstep(-0.08, 0.22, dotNL);

        // Subtle cool earthshine on the dark side + crisp silver-white sunlit side
        vec3 earthshine = albedo * vec3(0.08, 0.11, 0.18);
        vec3 sunlit = albedo * craterRelief * lit * vec3(1.08, 1.06, 1.02);

        // Subtle silver-blue lunar rim glow on the sunlit edge
        float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.6);
        vec3 rimGlow = vec3(0.72, 0.84, 1.0) * fresnel * (0.12 + 0.35 * lit);

        gl_FragColor = vec4(earthshine + sunlit + rimGlow, 1.0);
      }
    `
  });
}

/**
 * Full-screen GLSL domain-warped FBM cosmic nebula shader (magenta, violet,
 * rose-pink, and deep indigo filaments with dense micro-stars).
 */
export function createCosmicNebulaMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.9999, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec2 uResolution;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 6; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 uv = (vUv - 0.5) * vec2(aspect, 1.0);

        // Diagonal cosmic nebula band from bottom-left to top-right
        float diag = uv.x * 0.65 - uv.y * 0.75;
        float bandMask = exp(-diag * diag * 2.2);

        vec2 p = uv * 2.1 + vec2(uTime * 0.008, -uTime * 0.005);
        vec2 q = vec2(fbm(p + vec2(1.7, 9.2)), fbm(p + vec2(8.3, 2.8)));
        float n = fbm(p + 2.2 * q);
        float detail = fbm(p * 2.6 - q * 1.8);

        // Deep velvety space base
        vec3 col = vec3(0.014, 0.022, 0.055);

        // Cosmic indigo & violet gas clouds
        float cloud = smoothstep(0.28, 0.82, n) * (0.35 + 0.65 * bandMask);
        col += vec3(0.11, 0.16, 0.48) * cloud * 0.85;
        col += vec3(0.45, 0.14, 0.58) * smoothstep(0.42, 0.88, detail) * bandMask * 0.9;

        // Rose-magenta & pink nebula filaments
        float pinkFilament = smoothstep(0.52, 0.86, n * 0.65 + detail * 0.45) * bandMask;
        col += vec3(0.88, 0.34, 0.62) * pinkFilament * 0.78;

        // Bright warm star-forming core in upper-right
        vec2 corePos = vec2(0.42 * aspect, 0.38);
        float coreDist = length(uv - corePos);
        float coreGlow = exp(-coreDist * 2.6) * (0.55 + 0.45 * detail);
        col += vec3(0.98, 0.72, 0.86) * coreGlow * 0.72;

        // Subtle dark dust lanes for depth
        float dustLane = smoothstep(0.48, 0.78, fbm(p * 3.1 + 4.0));
        col *= 1.0 - dustLane * 0.32 * bandMask;

        // Dense pinpoint stars in shader
        vec2 starGrid = uv * 95.0;
        vec2 cell = floor(starGrid);
        vec2 local = fract(starGrid) - 0.5;
        float rnd = hash(cell);
        if (rnd > 0.972) {
          float d = length(local);
          float star = smoothstep(0.22, 0.0, d) * (0.6 + 0.4 * sin(uTime * 2.0 + rnd * 40.0));
          vec3 sCol = rnd > 0.992 ? vec3(0.55, 0.88, 1.0) : rnd > 0.984 ? vec3(1.0, 0.78, 0.92) : vec3(1.0);
          col += sCol * star * 1.1;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthWrite: false,
    depthTest: false
  });
}

/**
 * Photorealistic Cloud Layer ShaderMaterial using NASA MODIS cloud imagery:
 * - Crisp sunlit white cloud tops with subtle micro-relief shadows
 * - Warm twilight scattering along the day/night terminator
 * - Clean fade on the night side so city lights shine through naturally
 */
export function createRealisticCloudMaterial(cloudMap, sunDirection) {
  return new THREE.ShaderMaterial({
    uniforms: {
      cloudTexture: { value: cloudMap },
      sunDirection: { value: sunDirection.clone().normalize() },
      uOpacity: { value: 0.92 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D cloudTexture;
      uniform vec3 sunDirection;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vWorldNormal;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(sunDirection);

        // earth_clouds_1024.png stores cloud density strictly in the alpha channel
        float c = texture2D(cloudTexture, vUv).a;
        float cShift = texture2D(cloudTexture, vUv + vec2(0.0018, 0.001)).a;
        float puffShade = clamp(1.0 + (c - cShift) * 1.2, 0.78, 1.2);

        float dotNL = dot(N, L);
        float sunLit = smoothstep(-0.15, 0.35, dotNL);

        // Warm golden-rose twilight scattering near the terminator
        float twilight = exp(-pow(dotNL * 5.2, 2.0)) * 0.35;
        vec3 cloudColor = mix(vec3(0.96, 0.98, 1.0), vec3(1.0, 0.72, 0.54), twilight);
        cloudColor *= puffShade * (0.04 + 1.08 * sunLit);

        float alpha = c * uOpacity * (0.06 + 0.94 * sunLit);

        gl_FragColor = vec4(cloudColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false
  });
}
