/**
 * hero.js — Real-time Three.js hero for Sin's portfolio 3D rebuild.
 *
 * OWNER: 3D hero engineer. This file ONLY. Do not put index.html / styles.css here.
 *
 * HOW IT LOADS (index.html is owned by a teammate — this file assumes it):
 *   1. index.html must include this import map BEFORE loading hero.js as a module
 *      (three.js 0.160.0, vendored locally under ./vendor/three/ — no CDN):
 *        <script type="importmap">
 *        {
 *          "imports": {
 *            "three": "./vendor/three/build/three.module.js",
 *            "three/addons/": "./vendor/three/examples/jsm/"
 *          }
 *        }
 *        </script>
 *        <script type="module" src="./hero.js"></script>
 *   2. index.html must include <canvas id="hero-canvas"></canvas> inside the hero
 *      section (a static-hero CSS fallback sits behind it; see failure handling).
 *   3. The GLB lives at ./assets/hero.glb relative to the PAGE (index.html).
 *      A teammate is placing a CC0 GLB there. If it is missing / fails to load,
 *      a procedural laptop + terminal hero (Three.js primitives) is shown instead,
 *      so the hero is never blank.
 *
 * BEHAVIOUR
 * - PBR MeshStandardMaterial, studio key + rim + fill lights, soft shadows,
 *   dark-studio background #0a0a0f, RoomEnvironment for subtle env lighting.
 * - Scroll-driven camera across 4 waypoints (window.scrollY vs document height);
 *   scrolling back reverses cleanly. Gentle idle float/rotation on top.
 * - prefers-reduced-motion: renders ONE static frame at waypoint 0, stops the loop.
 * - WebGL / CDN failure: canvas is hidden, the page's static-hero CSS fallback
 *   shows, and NO uncaught error is thrown.
 * - Light: pixel ratio capped at 2, no post-processing, nothing disposed per frame.
 * - Sets window.__heroReady = true once the first frame renders (QA hook).
 */

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const GLB_URL = 'assets/hero.glb';
const BG_COLOR = 0x0a0a0f;
const MAX_PIXEL_RATIO = 2;

// Camera waypoints: [position, lookAt]. Index 0 = hero view, 3 = closing view.
const WAYPOINTS = [
  { pos: [0.0, 1.7, 7.6], look: [0.0, 0.9, 0.0] }, // front hero
  { pos: [4.6, 2.4, 5.2], look: [0.0, 0.8, 0.0] }, // three-quarter right
  { pos: [-4.2, 3.1, 4.6], look: [0.0, 0.7, 0.0] }, // high left
  { pos: [0.0, 5.6, 4.2], look: [0.0, 0.0, 0.0] }, // top-down pull-back
];

// ---------------------------------------------------------------------------
// Small helpers (no THREE dependency, so they work even if the CDN is down)
// ---------------------------------------------------------------------------
function hideCanvas(canvas) {
  if (canvas) {
    canvas.style.display = 'none';
    canvas.setAttribute('aria-hidden', 'true');
  }
}

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

/** Scroll progress 0..1 across the whole document (0 = top, 1 = bottom). */
function scrollProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return clamp01(window.scrollY / max);
}

/** Interpolated camera pose for a given progress (0..1) across the waypoints. */
function poseAt(progress, outPos, outLook) {
  const n = WAYPOINTS.length - 1;
  const scaled = clamp01(progress) * n;
  const i = Math.min(n - 1, Math.floor(scaled));
  const t = smoothstep(scaled - i);
  const a = WAYPOINTS[i];
  const b = WAYPOINTS[i + 1];
  for (let k = 0; k < 3; k++) {
    outPos[k] = a.pos[k] + (b.pos[k] - a.pos[k]) * t;
    outLook[k] = a.look[k] + (b.look[k] - a.look[k]) * t;
  }
}

// ---------------------------------------------------------------------------
// Procedural fallback hero: stylised laptop + terminal, Three.js primitives.
// Built immediately so the hero is never blank; replaced if the GLB loads.
// ---------------------------------------------------------------------------
function makeCodeTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = '#0d1117';
  g.fillRect(0, 0, 512, 320);
  // Window dots.
  const dots = ['#ff5f56', '#ffbd2e', '#27c93f'];
  dots.forEach((col, i) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(24 + i * 22, 22, 7, 0, Math.PI * 2);
    g.fill();
  });
  // Fake code lines.
  const palette = ['#7ee787', '#79c0ff', '#ff7b72', '#d2a8ff', '#e3b341', '#8b949e'];
  const lines = [
    'const sin = new Developer();',
    'sin.skills.push("java", "react",',
    '  "python", "three.js");',
    '',
    'async function build() {',
    '  await sin.ship(portfolio);',
    '  return "hired ✓";',
    '}',
    '',
    '> npm run dev  // let\'s go',
  ];
  g.font = '600 19px ui-monospace, Menlo, Consolas, monospace';
  lines.forEach((line, i) => {
    g.fillStyle = palette[i % palette.length];
    g.fillText(line, 22, 62 + i * 25);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildProceduralHero(THREE) {
  const group = new THREE.Group();
  group.name = 'procedural-hero';

  const aluminium = new THREE.MeshStandardMaterial({
    color: 0x9aa3b2, metalness: 0.85, roughness: 0.35,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x2a2f3a, metalness: 0.7, roughness: 0.45,
  });
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x1b1e26, metalness: 0.3, roughness: 0.6,
  });

  // Laptop base.
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 2.3), aluminium);
  base.position.y = 0.08;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Keyboard: a recessed dark slab + a grid of small keys.
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.03, 1.5), darkMetal);
  deck.position.set(0, 0.17, 0.25);
  deck.receiveShadow = true;
  group.add(deck);
  const keyGeo = new THREE.BoxGeometry(0.22, 0.04, 0.22);
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 11; col++) {
      const key = new THREE.Mesh(keyGeo, keyMat);
      key.position.set(-1.25 + col * 0.25, 0.2, -0.28 + r * 0.27);
      key.castShadow = true;
      group.add(key);
    }
  }
  // Trackpad.
  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.02, 0.7), darkMetal);
  pad.position.set(0, 0.17, 0.78);
  group.add(pad);

  // Screen: hinged lid tilted back ~100°, with a glowing code display.
  const lid = new THREE.Group();
  lid.position.set(0, 0.16, -1.12); // hinge line at the back of the base
  lid.rotation.x = -0.32; // tilt back (~18° past vertical)
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 0.1), aluminium);
  lidMesh.position.y = 1.1;
  lidMesh.castShadow = true;
  lid.add(lidMesh);
  const screenTex = makeCodeTexture(THREE);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(3.15, 1.95),
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: 0xffffff,
      emissiveMap: screenTex,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.0,
    }),
  );
  screen.position.set(0, 1.1, 0.06);
  lid.add(screen);
  group.add(lid);

  // Floating accent: a thin ring + a few small cubes orbiting the laptop.
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.03, 12, 80),
    new THREE.MeshStandardMaterial({ color: 0x7c5cff, metalness: 0.9, roughness: 0.25, emissive: 0x2a1a66, emissiveIntensity: 0.6 }),
  );
  ring.rotation.x = Math.PI / 2.4;
  ring.position.y = 1.1;
  ring.name = 'accent-ring';
  group.add(ring);

  const cubeMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, metalness: 0.6, roughness: 0.3, emissive: 0x0e7490, emissiveIntensity: 0.5 });
  const orbiters = [];
  for (let i = 0; i < 3; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), cubeMat);
    cube.castShadow = true;
    cube.name = `orbiter-${i}`;
    group.add(cube);
    orbiters.push(cube);
  }
  group.userData.orbiters = orbiters;

  return group;
}

// ---------------------------------------------------------------------------
// Main boot — dynamic import so a CDN failure is caught, not an uncaught error.
// ---------------------------------------------------------------------------
async function boot() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) {
    // No canvas in the page: nothing to render into. Static CSS hero stays.
    return;
  }

  let THREE;
  let GLTFLoader;
  let RoomEnvironment;
  try {
    THREE = await import('three');
    ({ GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js'));
    ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js'));
  } catch (err) {
    // CDN / import-map failure: hide the canvas, let the static hero show.
    console.warn('[hero] Three.js failed to load, showing static hero fallback.', err);
    hideCanvas(canvas);
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Renderer (WebGL context creation is the fallible step) ---
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    // Force context creation now so a failure is caught here, not mid-frame.
    renderer.getContext();
  } catch (err) {
    console.warn('[hero] WebGL unavailable, showing static hero fallback.', err);
    hideCanvas(canvas);
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // --- Scene / camera ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG_COLOR);
  scene.fog = new THREE.Fog(BG_COLOR, 12, 26);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const startPos = new Float32Array(3);
  const startLook = new Float32Array(3);
  poseAt(0, startPos, startLook);
  camera.position.set(startPos[0], startPos[1], startPos[2]);
  camera.lookAt(startLook[0], startLook[1], startLook[2]);

  // Subtle environment lighting (no HDR file needed).
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
    pmrem.dispose();
  } catch (err) {
    // Env is a nicety, not a requirement — lights below still carry the scene.
    console.warn('[hero] RoomEnvironment failed, continuing with lights only.', err);
  }

  // --- Studio lighting: key + rim + fill ---
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(5, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 25;
  key.shadow.bias = -0.0004;
  key.shadow.radius = 4; // soft shadows (PCFSoft)
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x7c5cff, 1.6);
  rim.position.set(-6, 4, -5);
  scene.add(rim);

  const fill = new THREE.DirectionalLight(0x22d3ee, 0.55);
  fill.position.set(-4, 2, 6);
  scene.add(fill);

  scene.add(new THREE.AmbientLight(0x223044, 0.5));

  // --- Ground: dark studio floor catching soft shadows ---
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(9, 64),
    new THREE.MeshStandardMaterial({ color: 0x0d0d16, metalness: 0.1, roughness: 0.9 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // --- Hero content ---
  const heroGroup = new THREE.Group();
  heroGroup.name = 'hero-content';
  scene.add(heroGroup);

  // Procedural hero first: the page is never blank while the GLB loads.
  const procedural = buildProceduralHero(THREE);
  heroGroup.add(procedural);

  // GLB (teammate-supplied, CC0). On success it replaces the procedural hero;
  // on any failure the procedural hero simply stays.
  const loader = new GLTFLoader();
  loader.load(
    GLB_URL,
    (gltf) => {
      const model = gltf.scene;
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
      // Normalise scale: fit the model into a ~3.5-unit box, centred at origin.
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 3.5 / maxDim;
      model.scale.setScalar(scale);
      // Kenney laptop, verified by a 4-angle render (qa/debug-angles.png):
      // the screen faces -Z in model space, away from the waypoint-0 camera
      // at +Z — from the front only the blank back of the lid was visible.
      // Turn it 180° so the screen faces the camera; the base/keyboard then
      // sits in front, below the screen, and reads as a laptop.
      // NOTE: rotate BEFORE centring — the model's local origin is not its
      // bbox centre, so rotating after the position offset would swing the
      // whole laptop sideways (x +3.5, z -3.18 on the first attempt).
      model.rotation.y = Math.PI;
      // Re-measure after the rotation and centre on the rotated bounds.
      const rbox = new THREE.Box3().setFromObject(model);
      const centre = new THREE.Vector3();
      rbox.getCenter(centre);
      model.position.sub(centre);
      // Rest the model on the floor (lowest point at y = 0), not centred in it.
      model.position.y = (size.y * scale) / 2;
      // Code-textured screen on the GLB laptop's display face — the Kenney
      // model ships a blank screen. Face measured from the GLB: lid slab
      // x [-0.246,-0.018], y [0.029,0.146], front (-Z) face tilted ~21°
      // back (top toward +Z). Plane is parented to the model so it follows
      // the rotation/scale/centring above; kept slightly inside the bezel
      // and offset just off the face so a small tilt error can't clip it.
      const screenTex = makeCodeTexture(THREE);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.19, 0.095),
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: 0xffffff,
          emissiveMap: screenTex,
          emissiveIntensity: 0.9,
          roughness: 0.25,
          metalness: 0.0,
        }),
      );
      screen.position.set(-0.132, 0.089, 0.188);
      screen.rotation.set(0.366, Math.PI, 0);
      model.add(screen);
      heroGroup.remove(procedural);
      heroGroup.add(model);
    },
    undefined,
    (err) => {
      console.warn('[hero] assets/hero.glb not loaded — keeping procedural hero.', err);
    },
  );

  // --- Resize ---
  function onResize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', onResize);
  onResize();

  // --- Render loop ---
  const targetPos = new Float32Array(3);
  const targetLook = new Float32Array(3);
  const smoothPos = new Float32Array(3);
  const smoothLook = new Float32Array(3);
  poseAt(scrollProgress(), smoothPos, smoothLook);
  let currentProgress = scrollProgress();
  let firstFrame = true;
  const clock = new THREE.Clock();

  function renderFrame(elapsed) {
    // Scroll-driven camera: damped toward the scroll target so scrubbing
    // back reverses cleanly instead of snapping.
    const target = scrollProgress();
    const damp = 1 - Math.exp(-6 * Math.min(0.05, clock.getDelta() || 0.016));
    currentProgress += (target - currentProgress) * damp;
    poseAt(currentProgress, targetPos, targetLook);
    for (let k = 0; k < 3; k++) {
      smoothPos[k] += (targetPos[k] - smoothPos[k]) * damp;
      smoothLook[k] += (targetLook[k] - smoothLook[k]) * damp;
    }
    camera.position.set(smoothPos[0], smoothPos[1], smoothPos[2]);
    camera.lookAt(smoothLook[0], smoothLook[1], smoothLook[2]);

    // Gentle idle float / rotation (skipped under reduced motion).
    if (!reducedMotion) {
      heroGroup.position.y = Math.sin(elapsed * 0.8) * 0.05;
      heroGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.04;
      const ring = heroGroup.getObjectByName('accent-ring');
      if (ring) ring.rotation.z = elapsed * 0.15;
      const orbiters = procedural.userData.orbiters || [];
      orbiters.forEach((cube, i) => {
        const a = elapsed * 0.4 + (i * Math.PI * 2) / 3;
        cube.position.set(Math.cos(a) * 2.6, 1.1 + Math.sin(elapsed * 0.9 + i) * 0.25, Math.sin(a) * 2.6);
        cube.rotation.x = elapsed * 0.6 + i;
        cube.rotation.y = elapsed * 0.8 + i;
      });
    }

    renderer.render(scene, camera);

    if (firstFrame) {
      firstFrame = false;
      window.__heroReady = true;
    }
  }

  if (reducedMotion) {
    // ONE static frame at waypoint 0, then stop. No animation loop.
    currentProgress = 0;
    poseAt(0, smoothPos, smoothLook);
    camera.position.set(smoothPos[0], smoothPos[1], smoothPos[2]);
    camera.lookAt(smoothLook[0], smoothLook[1], smoothLook[2]);
    renderer.render(scene, camera);
    window.__heroReady = true;
    return;
  }

  renderer.setAnimationLoop(() => {
    renderFrame(clock.elapsedTime);
  });
}

// Boot, and guarantee no uncaught error escapes this module.
boot().catch((err) => {
  console.warn('[hero] Hero failed to start, showing static hero fallback.', err);
  hideCanvas(document.getElementById('hero-canvas'));
});
