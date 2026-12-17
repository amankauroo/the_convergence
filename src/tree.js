/* The Convergence: Road to Avengers: Doomsday 3D living multiverse tree (v1.0).
   - Crisp NormalBlending jewel-tone core tubes + restrained additive halos (no white blob).
   - Per-branch pivot groups with smooth "fold-down & fade-away" isolation animation.
   - Piecewise vertical scale for clean MCU spacing + golden Avengers: Doomsday apex crown. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const TAU = 6.4;        // organic outward-to-upward sweep timescale (years)
const GOLDEN = 2.39996; // golden angle, radians
const FLOOR_Y = -2.8;

const VS = `
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vY;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vY = wp.y; vUv = uv;
  vN = normalize(normalMatrix * normal);
  vec4 mv = viewMatrix * wp;
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FS = `
uniform vec3 uColor; uniform vec3 uCore; uniform vec3 uTrunkCol;
uniform float uOpacity, uGlow, uFlow, uFiber, uLen, uTime, uCut, uFut, uRootBlend;
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying float vY;
void main(){
  float ndv = abs(dot(normalize(vN), normalize(vV)));
  float core = pow(ndv, 2.0);
  float fresnel = pow(1.0 - ndv, 2.2);
  float rootMix = uRootBlend * (1.0 - smoothstep(0.05, 0.36, vUv.y));
  vec3 col = mix(uColor, uTrunkCol, rootMix);
  vec3 coreC = mix(uCore, mix(uTrunkCol, vec3(1.0), 0.36), rootMix);
  float fiber = uFiber * (0.5 + 0.5 * sin(vUv.x * 37.699 + vUv.y * uLen * 2.0 - uTime * 0.85));
  float pulse = uFlow * pow(0.5 + 0.5 * sin(vUv.y * uLen * 0.44 - uTime * 1.45), 6.0);
  vec3 rich = col * (0.58 + 0.42 * core + 0.25 * fiber);
  vec3 c = mix(rich, coreC, core * 0.48 + pulse * 0.65) + col * fresnel * 0.35;
  float a = uGlow > 0.5 ? pow(ndv, 1.75) * 0.22 : (0.84 + 0.16 * core);
  a *= uOpacity;
  a *= mix(1.0, 0.14, step(uCut, vY));
  a *= mix(1.0, 0.55 + 0.12 * sin(uTime * 1.6), step(uFut, vY));
  if (a < 0.01) discard;
  gl_FragColor = vec4(c, a);
}`;

const SPORE_VS = `
attribute float aSeed; uniform float uTime, uH, uPx; varying float vA; varying float vS;
void main(){
  vec3 p = position;
  float t = mod(p.y + uTime * (0.38 + aSeed * 0.78), uH);
  p.y = t - 3.2;
  float swirl = uTime * (0.14 + aSeed * 0.1) + t * 0.035;
  float cs = cos(swirl), sn = sin(swirl);
  p.xz = mat2(cs, -sn, sn, cs) * p.xz;
  p.x += sin(uTime * 0.32 + aSeed * 20.0 + t * 0.2) * 1.0;
  p.z += cos(uTime * 0.26 + aSeed * 17.0 + t * 0.16) * 1.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uPx * (1.2 + aSeed * 2.4) * (58.0 / max(10.0, -mv.z));
  vA = smoothstep(0.0, 6.0, t) * smoothstep(uH, uH - 9.0, t) * (0.3 + 0.6 * aSeed);
  vS = aSeed;
  gl_Position = projectionMatrix * mv;
}`;

const SPORE_FS = `
varying float vA; varying float vS;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d); a *= a;
  vec3 emerald = vec3(0.32, 0.94, 0.62);
  vec3 lime = vec3(0.68, 0.98, 0.42);
  vec3 gold = vec3(0.98, 0.80, 0.36);
  vec3 c = vS > 0.72 ? gold : mix(emerald, lime, vS / 0.72);
  gl_FragColor = vec4(c, a * vA * 0.48);
}`;

const easeInOutCubic = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function initTree(ctx) {
  const {
    $, esc, reduced, state, unis, byId, filmById, R, CORE, SHORT, uname,
    X0, X1, DOOM_X, MCU, MCU_KEY, connections, doomsdayConvergences = [], convById = {},
    select, selectConvergence, openDoomsday
  } = ctx;

  const stage = $('#stage'), canvas = stage.querySelector('canvas');
  const layer = $('#labels'), co = $('#callout'), tip = $('#tip');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const targetDpr = () => Math.min(devicePixelRatio || 1, window.innerWidth < 900 ? 1.5 : 2);
  renderer.setPixelRatio(targetDpr());
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 8;
  controls.maxDistance = 220;
  controls.minPolarAngle = 0.28;
  controls.maxPolarAngle = Math.PI * 0.58;
  controls.autoRotateSpeed = 0.36;

  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const fit = (w, h) => Math.max(w / 2 / (tan * camera.aspect), h / 2 / tan);
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  // C-infinity smooth vertical time scale (softplus ramp around 2007.5):
  // zero kinks/elbows on multi-decade branches while keeping 2008-2029 spacious (~2x height)!
  const SOFT_K = 3.6;
  const softplus = x => SOFT_K * Math.log(1 + Math.exp(x / SOFT_K));
  const SOFT_BASE = softplus(X0 - 2007.5);
  const yOf = yr => (yr - X0) * 0.72 + 1.15 * (softplus(yr - 2007.5) - SOFT_BASE);
  const H = yOf(X1);
  const WHITE = new THREE.Color(1, 1, 1);

  const uTime = { value: 0 }, uCut = { value: 1e6 }, uFut = { value: yOf(DOOM_X) + 0.6 };
  let root, S, sList = [], hits, rings, convItems, crown, selRing, cursor, labels = [], api;
  let tw = null, moved = false, focused = false, anchor = null, camLeft = V(-1, 0, 0), spores;
  let hoveredCid = null, lastFrameMs = 0, stageW = 0, stageH = 0, coBox = null;
  const noticeEl = $('#welcome-notice');
  const cv = V();

  /* ---------- shared textures & geometries ---------- */
  const gc = document.createElement('canvas'); gc.width = gc.height = 64;
  {
    const g = gc.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,0.95)');
    gr.addColorStop(0.28, 'rgba(255,255,255,0.34)');
    gr.addColorStop(0.62, 'rgba(255,255,255,0.07)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }
  const glow = new THREE.CanvasTexture(gc);
  const sphereGeo = new THREE.SphereGeometry(1, 16, 12);
  const diamondGeo = new THREE.OctahedronGeometry(1.12, 0);

  const glowSprite = (color, scale, opacity) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity
    }));
    s.scale.setScalar(scale);
    return s;
  };

  // Core tubes use NormalBlending so distinct neon colors NEVER blow out into one white blob;
  // outer glow halos use restrained AdditiveBlending.
  const TRUNK_COL = new THREE.Color('#2cc978');
  const tubeMat = (color, o = {}) => {
    const c = new THREE.Color(color);
    const isGlow = !!o.glow;
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: c },
        uCore: { value: c.clone().lerp(WHITE, o.coreMix ?? (isGlow ? 0.35 : 0.46)) },
        uTrunkCol: { value: TRUNK_COL },
        uRootBlend: { value: o.rootBlend ?? 0 },
        uOpacity: { value: o.opacity ?? 1 },
        uGlow: { value: isGlow ? 1 : 0 },
        uFlow: { value: o.flow ?? 0 },
        uFiber: { value: o.fiber ?? 0 },
        uLen: { value: o.len ?? 10 },
        uTime, uCut, uFut
      },
      vertexShader: VS, fragmentShader: FS,
      transparent: true,
      depthWrite: !isGlow,
      blending: isGlow ? THREE.AdditiveBlending : THREE.NormalBlending,
      side: THREE.DoubleSide
    });
  };

  function taperTube(curve, segs, rad, rfn) {
    const fr = curve.computeFrenetFrames(segs, false);
    const pos = [], nor = [], uv = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs, p = curve.getPointAt(u);
      const N = fr.normals[i], B = fr.binormals[i], r = rfn(u);
      for (let j = 0; j <= rad; j++) {
        const a = j / rad * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        const nx = c * N.x + s * B.x, ny = c * N.y + s * B.y, nz = c * N.z + s * B.z;
        pos.push(p.x + nx * r, p.y + ny * r, p.z + nz * r);
        nor.push(nx, ny, nz);
        uv.push(j / rad, u);
      }
    }
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < rad; j++) {
        const a = i * (rad + 1) + j, b = a + rad + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }

  const hitTube = (curve, segs, r, data) => {
    const m = new THREE.Mesh(
      new THREE.TubeGeometry(curve, segs, r, 6, false),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    m.userData = data;
    return m;
  };

  const ringLoop = (r, y, color, opacity, n = 128) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      p.push(Math.cos(a) * r, y, Math.sin(a) * r);
    }
    return new THREE.LineLoop(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false })
    );
  };

  /* ---------- Botanical living-tree geometry rules (Shigo collar + da Vinci pipe taper + phototropic S-arch) ---------- */
  const smootherstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * t * (t * (t * 6 - 15) + 10);
  };
  const sway = y => ({
    x: Math.sin(y * 0.105) * 0.92 + Math.sin(y * 0.25 + 1.2) * 0.28,
    z: Math.cos(y * 0.088 + 0.45) * 0.88 + Math.sin(y * 0.21) * 0.26
  });
  const trunkPt = y => { const s = sway(y); return V(s.x, y, s.z); };
  // Stronger rooted lower bole carrying vascular flow for primary boughs (da Vinci area-sum taper)
  const trunkR = y => {
    const t = Math.max(0, Math.min(1, y / H));
    return 0.30 + 0.78 * Math.pow(1 - t, 1.48) + 0.88 * Math.exp(-y / 3.4);
  };

  // Evenly spaced 6-spoke canopy around the Earth-616 trunk, angled off the default camera axis (+1.30 / -1.84 rad)
  // so NO core branch hides behind the trunk — Fox X-Men sweeps heroically left, Earth-828 sweeps heroically right!
  const CORE_ANGLES = {
    'fox-xmen': 2.87,
    'raimi-spider': 1.82,
    'spider-verse': 0.78,
    'ff-first-steps': -0.27,
    'webb-spider': -1.32,
    'sony-spider-adjacent': -2.36
  };

  // Real botanical bough curve:
  // 1) Starts embedded INSIDE the trunk core (r=0) well below the first movie
  // 2) Peels VERY SLOWLY out of the trunk bark through a swollen vascular fork collar
  // 3) Sweeps outward naturally, then curves gently skyward (phototropic S-arch) in the upper canopy!
  function makeSpine(base, end, theta, rmax, seed) {
    const span = Math.max(3.6, end - base);
    return yr => {
      const s = Math.max(0, Math.min(1.06, (yr - base) / span));
      const y = yOf(yr);
      const tc = trunkPt(y);
      const slowPeel = smootherstep(0.08, 0.98, s);
      const halfExp = Math.pow(Math.max(0, (s - 0.06) / 0.94), 2.05);
      const u = 0.52 * slowPeel + 0.48 * halfExp;
      const r = rmax * u;
      // Gentle natural limb twist & organic wood-grain wander (zero deflection while embedded in trunk!)
      const freeMask = smootherstep(0.14, 0.55, s);
      const th = theta + 0.22 * Math.pow(s, 1.45) + Math.sin(s * Math.PI * 1.5 + seed) * 0.09 * freeMask;
      const wob = (Math.sin(s * Math.PI * 2.0 + seed) * 0.55 + Math.cos(s * Math.PI * 3.1 + seed * 1.7) * 0.22) * freeMask;
      const lift = Math.sin(s * Math.PI * 1.4 + seed * 1.3) * 0.22 * freeMask;
      return V(
        tc.x + Math.cos(th) * r - Math.sin(th) * wob,
        y + lift,
        tc.z + Math.sin(th) * r + Math.cos(th) * wob
      );
    };
  }

  /* ---------- projected HTML labels with priority declutter ---------- */
  function addLabel(o) {
    const el = document.createElement(o.onclick ? 'button' : 'span');
    el.className = 'lbl off ' + (o.cls || '');
    el.innerHTML = o.html;
    if (o.color) el.style.setProperty('--c', o.color);
    if (o.onclick) {
      el.type = 'button';
      el.tabIndex = -1;
      el.addEventListener('click', e => { e.stopPropagation(); o.onclick(); });
      if (o.aria) el.setAttribute('aria-label', o.aria);
    }
    layer.appendChild(el);
    const l = { ax: 0.5, ay: 1, prio: 1, active: () => true, ...o, el, w: 0, h: 0, on: false, rect: null };
    labels.push(l);
    return l;
  }

  let blocked = null;
  function measure() {
    labels.forEach(l => { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; });
    const t = $('#taxis');
    if (t) {
      const a = t.getBoundingClientRect(), b = stage.getBoundingClientRect();
      blocked = [a.left - b.left - 6, a.top - b.top - 28, a.right - b.left + 52, a.bottom - b.top + 8];
    }
  }

  const tmpV = V();
  function placeLabels() {
    const w = stageW || stage.clientWidth, h = stageH || stage.clientHeight, cand = [];
    if (!w || !h) return;
    const dockReserve = stage.classList.contains('has-dock') ? (w < 640 ? 156 : 186) : 42;
    for (const l of labels) {
      if (!l.w) { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; }
      if (!l.active()) { l.rect = null; continue; }
      tmpV.copy(l.at()).project(camera);
      if (tmpV.z > 1) { l.rect = null; continue; }
      const px = (tmpV.x * 0.5 + 0.5) * w, py = (-tmpV.y * 0.5 + 0.5) * h;
      l.x = px - l.ax * l.w; l.y = py - l.ay * l.h; l.rect = true;
      cand.push(l);
    }
    const prioOf = l => (typeof l.prio === 'function' ? l.prio() : l.prio);
    cand.sort((a, b) => prioOf(b) - prioOf(a));
    const taken = blocked ? [blocked] : [];
    // Use mathematically projected callout box (zero getBoundingClientRect reflows per frame!)
    if (!co.hidden && coBox) taken.push(coBox);
    for (const l of cand) {
      const x0 = l.x - 5, y0 = l.y - 3, x1 = l.x + l.w + 5, y1 = l.y + l.h + 3;
      const inside = x0 > 4 && y0 > 44 && x1 < w - 4 && y1 < h - dockReserve;
      const clash = taken.some(t => x0 < t[2] && x1 > t[0] && y0 < t[3] && y1 > t[1]);
      l.show = inside && !clash;
      if (l.show) {
        taken.push([x0, y0, x1, y1]);
        if (Math.abs((l.lx ?? -9999) - l.x) >= 0.25 || Math.abs((l.ly ?? -9999) - l.y) >= 0.25) {
          l.lx = l.x; l.ly = l.y;
          l.el.style.transform = `translate3d(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px,0)`;
        }
      }
    }
    for (const l of labels) {
      const on = !!(l.rect && l.show);
      if (on !== l.on) {
        l.on = on;
        l.el.classList.toggle('off', !on);
        if (l.el.tagName === 'BUTTON') l.el.tabIndex = on ? 0 : -1;
      }
    }
  }

  /* ---------- build scene ---------- */
  function dispose() {
    if (!root) return;
    scene.remove(root);
    root.traverse(o => {
      if (o.geometry && o.geometry !== sphereGeo && o.geometry !== diamondGeo) o.geometry.dispose();
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.filter(Boolean).forEach(m => {
        if (m.map && m.map !== glow) m.map.dispose();
        m.dispose();
      });
    });
    layer.innerHTML = '';
    labels = [];
  }

  function build() {
    dispose();
    root = new THREE.Group();
    scene.add(root);
    S = {}; hits = []; rings = []; convItems = [];

    const list = state.set === 'all' ? unis : unis.filter(u => CORE.includes(u.id));
    const mcu = byId[MCU];
    const others = list.filter(u => u.id !== MCU).sort((a, b) => a.films[0].release_year - b.films[0].release_year || a.i - b.i);

    /* Subtle cosmic atmosphere (restrained so branches stand out sharply!) */
    [
      [0.2, 22, '#1c9b63', 0.055],
      [0.55, 24, '#2dc67e', 0.045],
      [0.88, 20, '#d9a944', 0.055]
    ].forEach(([t, s, c, o]) => {
      const g = glowSprite(c, s, o);
      g.position.copy(trunkPt(H * t));
      root.add(g);
    });

    /* Starfield */
    {
      const starN = 240, sp = [];
      for (let i = 0; i < starN; i++) {
        const r = 60 + Math.random() * 90, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        sp.push(r * Math.sin(ph) * Math.cos(th), H * 0.45 + r * Math.cos(ph) * 0.65, r * Math.sin(ph) * Math.sin(th));
      }
      const sg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
      root.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xaef7d4, size: 0.38, transparent: true, opacity: 0.28, depthWrite: false })));
    }

    /* Universe field floor */
    const floorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(82, 82),
      new THREE.MeshBasicMaterial({ map: glow, color: 0x22a86b, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.y = FLOOR_Y + 0.02;
    root.add(floorGlow);

    const field = new THREE.Group();
    root.add(field);
    [7, 15, 24, 33].forEach((r, i) => field.add(ringLoop(r, FLOOR_Y, i === 0 ? 0xf0be52 : 0x48c994, 0.18 - i * 0.035)));
    {
      const p = [];
      for (let i = 0; i < 28; i++) {
        const a = i / 28 * Math.PI * 2;
        p.push(Math.cos(a) * 3.5, FLOOR_Y, Math.sin(a) * 3.5, Math.cos(a) * 33, FLOOR_Y, Math.sin(a) * 33);
      }
      field.add(new THREE.LineSegments(
        new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)),
        new THREE.LineBasicMaterial({ color: 0x48c994, transparent: true, opacity: 0.07, depthWrite: false })
      ));
    }

    /* Woven cosmic roots */
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + (i % 2 ? 0.12 : -0.12);
      const len = 8.5 + (i % 3) * 4.0;
      const pts = [trunkPt(2.4)];
      for (let k = 1; k <= 6; k++) {
        const t = k / 6;
        const twist = Math.sin(t * 4.0 + i) * 0.25;
        const r = len * Math.pow(t, 0.85);
        const y = 2.2 * Math.pow(1 - t, 1.55) + FLOOR_Y * (1 - Math.pow(1 - t, 1.35)) + Math.sin(t * 4.8 + i) * 0.18;
        pts.push(V(Math.cos(a + twist) * r, y, Math.sin(a + twist) * r));
      }
      const c = new THREE.CatmullRomCurve3(pts);
      const m = new THREE.Mesh(
        taperTube(c, 32, 7, u => 0.035 + 0.32 * Math.pow(1 - u, 1.5)),
        tubeMat(i % 4 === 0 ? '#74e680' : '#2ea86f', { opacity: 0.65, fiber: 0.25, flow: 0.25, len: 14, coreMix: 0.28 })
      );
      root.add(m);
    }

    /* Drifting spores */
    {
      const n = window.innerWidth < 900 ? 90 : 160, pos = [], seed = [];
      for (let i = 0; i < n; i++) {
        const r = 3 + Math.random() * 28, a = Math.random() * Math.PI * 2;
        pos.push(Math.cos(a) * r, Math.random() * (H + 8), Math.sin(a) * r);
        seed.push(Math.random());
      }
      const g = new THREE.BufferGeometry()
        .setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
        .setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1));
      spores = new THREE.Points(g, new THREE.ShaderMaterial({
        uniforms: { uTime, uH: { value: H + 8 }, uPx: { value: renderer.getPixelRatio() } },
        vertexShader: SPORE_VS, fragmentShader: SPORE_FS,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      spores.frustumCulled = false;
      root.add(spores);
    }

    /* Decade reference rings */
    [1990, 2000, 2010, 2020].forEach(yr => {
      root.add(ringLoop(22, yOf(yr), 0x62d9a8, 0.08));
      addLabel({ html: yr, cls: 'yr', at: () => V(0, yOf(yr), 0).addScaledVector(camLeft, 22.5), ax: 1, ay: 0.5, prio: 28 });
    });

    /* ---------- TRUNK: Earth-616 / Sacred Timeline ---------- */
    const trunkGroup = new THREE.Group();
    root.add(trunkGroup);
    const tc = new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, k) => trunkPt(k / 79 * H)));
    const trunkLen = tc.getLength();
    const trunk = new THREE.Mesh(
      taperTube(tc, 150, 14, u => trunkR(u * H) * 0.78),
      tubeMat('#2cc978', { fiber: 0.55, flow: 0.45, len: trunkLen, opacity: 0.92, coreMix: 0.34 })
    );
    const trunkHalo = new THREE.Mesh(
      taperTube(tc, 90, 10, u => trunkR(u * H) * 1.55 + 0.16),
      tubeMat('#4ce890', { glow: true, opacity: 0.16 })
    );
    trunkGroup.add(trunkHalo, trunk);

    // 4 crisp braided emerald-gold Yggdrasil strands (spaced cleanly so they never wash out into white!)
    const trunkStrands = [];
    for (let s = 0; s < 4; s++) {
      const phase = (s / 4) * Math.PI * 2;
      const dir = s % 2 === 0 ? 1 : -1;
      const pts = [];
      for (let k = 0; k <= 72; k++) {
        const u = k / 72, y = u * H, c = trunkPt(y);
        const crownFlare = u > 0.87 ? Math.pow((u - 0.87) / 0.13, 1.5) * 4.4 : 0;
        const rootFlare = u < 0.12 ? Math.pow((0.12 - u) / 0.12, 1.5) * 3.4 : 0;
        const rad = trunkR(y) * 1.25 + 0.24 + crownFlare + rootFlare;
        const ang = phase + dir * u * 9.8;
        pts.push(V(c.x + Math.cos(ang) * rad, y, c.z + Math.sin(ang) * rad));
      }
      const sc = new THREE.CatmullRomCurve3(pts);
      const col = s % 2 === 0 ? '#eab84c' : '#6df29e';
      const strand = new THREE.Mesh(
        taperTube(sc, 100, 6, u => 0.042 + 0.065 * (1 - u * 0.5)),
        tubeMat(col, { flow: 0.55, len: sc.getLength(), opacity: 0.82, coreMix: 0.35 })
      );
      trunkGroup.add(strand);
      trunkStrands.push(strand);
    }

    const trunkHit = hitTube(tc, 40, 1.65, { uid: MCU });
    trunkGroup.add(trunkHit);
    hits.push(trunkHit);
    S[MCU] = {
      u: mcu, group: trunkGroup, origin: V(0, 0, 0), hinge: V(1, 0, 0),
      body: trunk, halo: trunkHalo, strands: trunkStrands,
      twigMat: tubeMat('#52e592', { opacity: 0.9, flow: 0.3, coreMix: 0.38 }),
      nodes: [], pts: [trunkPt(0), trunkPt(H)], theta: 0,
      fold: 0, foldTarget: 0, isTrunk: true
    };

    /* ---------- BRANCHES (trunk-woven botanical boughs with vascular collars & Fold-Down pivot groups!) ---------- */
    let extraIdx = 0;
    others.forEach((u, k) => {
      const first = u.films[0].release_year, last = u.films[u.films.length - 1].release_year;
      const count = u.films.length;
      const isCore = CORE.includes(u.id);
      // Major branches (like Fox X-Men's 11-film limb) start much deeper inside the main trunk
      // so their vascular base braids seamlessly into the trunk bark before slowly peeling away!
      const embed = Math.min(9.5, 3.0 + Math.pow(count, 0.78) * 0.92);
      const base = Math.max(X0 + 0.6, first - embed);
      const end = Math.min(X1 - 0.5, Math.max(last + 2.0, first + 4.8));
      const theta = CORE_ANGLES[u.id] !== undefined
        ? CORE_ANGLES[u.id]
        : (extraIdx++ * GOLDEN + 0.85) % (Math.PI * 2);
      const dy = Math.max(4.5, yOf(end) - yOf(base));
      const rmax = Math.min(20.5, Math.max(isCore ? 10.5 : 8.5, dy * 0.50 + Math.min(count, 12) * 0.30));
      const spine = makeSpine(base, end, theta, rmax, k * 1.7 + 1);
      const origin = trunkPt(yOf(base));
      const baseTrunkR = trunkR(yOf(base));
      // Tangent hinge axis perpendicular to branch outward direction for smooth downward folding!
      const hinge = V(-Math.sin(theta), 0, Math.cos(theta)).normalize();

      const branchGroup = new THREE.Group();
      branchGroup.position.copy(origin);
      root.add(branchGroup);

      const n = Math.max(26, Math.ceil((end - base) * 3.6));
      const worldPts = [], localPts = [];
      for (let q = 0; q <= n; q++) {
        const wp = spine(base + (end - base) * q / n);
        worldPts.push(wp);
        localPts.push(wp.clone().sub(origin));
      }
      const localCurve = new THREE.CatmullRomCurve3(localPts);
      const len = localCurve.getLength();
      // da Vinci subtree-proportional thickness: Fox X-Men (11 films) is a thick, commanding primary limb!
      const rb = 0.26 + Math.pow(Math.min(count, 14), 0.72) * 0.105;
      const limbRadius = t => {
        const startR = Math.min(baseTrunkR * 0.68, rb * 0.82);
        const collar = Math.exp(-Math.pow((t - 0.22) / 0.14, 2)) * (0.16 + rb * 0.24);
        const taper = 0.072 + (rb - 0.072) * Math.pow(1 - t, 1.32);
        const rootFade = smootherstep(0.0, 0.16, t);
        return startR * (1 - rootFade) + (taper + collar) * rootFade;
      };

      const body = new THREE.Mesh(
        taperTube(localCurve, Math.max(48, n * 2), 12, limbRadius),
        tubeMat(u.color, { fiber: 0.42, flow: 0.42, len, opacity: 0.94, coreMix: 0.34, rootBlend: 0.92 })
      );
      const halo = new THREE.Mesh(
        taperTube(localCurve, Math.max(28, n), 8, t => limbRadius(t) * 1.9 + 0.09),
        tubeMat(u.color, { glow: true, opacity: 0.15, rootBlend: 0.85 })
      );
      branchGroup.add(halo, body);

      // Intertwined bark-hugging vascular strands that spiral UP out of the trunk bark & along the limb!
      const strands = [];
      const strandCount = count >= 5 ? 3 : (isCore || count >= 2 ? 2 : 1);
      for (let si = 0; si < strandCount; si++) {
        const phase = (si / strandCount) * Math.PI * 2 + k * 0.9;
        const dirSign = si % 2 === 0 ? 1 : -1;
        const fPts = [];
        for (let q = 0; q <= 44; q++) {
          const t = q / 44;
          const p = localCurve.getPointAt(t);
          const ang = phase + dirSign * t * (6.2 + strandCount * 1.1);
          // Hugs tightly onto the trunk & branch bark (never floats awkwardly out in empty space!)
          const off = limbRadius(t) * (0.94 + 0.18 * (1 - t));
          fPts.push(V(p.x + Math.cos(ang) * off, p.y + Math.sin(ang * 0.65) * off * 0.38, p.z + Math.sin(ang) * off));
        }
        const fc = new THREE.CatmullRomCurve3(fPts);
        const fm = new THREE.Mesh(
          taperTube(fc, 52, 5, t => (0.022 + 0.055 * Math.pow(1 - t, 1.15)) * (count >= 5 ? 1.25 : 1.0)),
          tubeMat(si === 0 ? u.color : '#6df29e', { flow: 0.58, len: fc.getLength(), opacity: si === 0 ? 0.82 : 0.68, coreMix: 0.44, rootBlend: si === 0 ? 0.95 : 0.4 })
        );
        branchGroup.add(fm);
        strands.push(fm);
      }

      // Organic trunk-to-bough buttress tendrils on big limbs (like Fox X-Men & Sony SSU)
      // visually weaving the lower shoulder & underside of the fork straight into the main trunk!
      if (count >= 4) {
        for (let bi = 0; bi < 2; bi++) {
          const sideSign = bi === 0 ? 1 : -1;
          const bPts = [];
          for (let q = 0; q <= 18; q++) {
            const uT = q / 18;
            const sLimb = 0.04 + uT * 0.44;
            const pLimb = localCurve.getPointAt(sLimb);
            const yrHere = base + (end - base) * sLimb;
            const pTrunk = trunkPt(yOf(yrHere)).sub(origin);
            // Starts wrapped around trunk bark, seamlessly merges into the bough collar & underside!
            const blend = smootherstep(0.18, 0.88, uT);
            const pt = pTrunk.clone().lerp(pLimb, blend);
            const trHere = trunkR(yOf(yrHere)) * 0.88;
            const spreadAng = theta + sideSign * (0.85 * (1 - blend) + 0.22);
            const barkOff = trHere * (1 - blend) + limbRadius(sLimb) * 0.86 * blend;
            pt.x += Math.cos(spreadAng) * barkOff;
            pt.z += Math.sin(spreadAng) * barkOff;
            pt.y -= (1 - blend) * 0.55;
            bPts.push(pt);
          }
          const bc = new THREE.CatmullRomCurve3(bPts);
          const bm = new THREE.Mesh(
            taperTube(bc, 28, 6, t => 0.03 + 0.14 * Math.sin(Math.min(1, t * 0.92) * Math.PI) + 0.09 * (1 - t)),
            tubeMat(u.color, { fiber: 0.35, flow: 0.4, len: bc.getLength(), opacity: 0.86, coreMix: 0.3, rootBlend: 0.96 })
          );
          branchGroup.add(bm);
          strands.push(bm);
        }
      }

      // Delicate natural canopy split-twigs near the crown tip of multi-film limbs
      if (count >= 3) {
        const pFork = localCurve.getPointAt(0.84);
        const pTip = localCurve.getPointAt(1.0);
        const dirTip = pTip.clone().sub(pFork).normalize();
        const perpTip = V(-dirTip.z, 0, dirTip.x);
        if (perpTip.lengthSq() < 1e-4) perpTip.set(1, 0, 0);
        perpTip.normalize();
        for (let ci = 0; ci < 2; ci++) {
          const sgn = ci === 0 ? 1 : -1;
          const cp1 = pFork.clone().addScaledVector(dirTip, 1.3).addScaledVector(perpTip, sgn * 0.45).add(V(0, 0.55, 0));
          const cp2 = pFork.clone().addScaledVector(dirTip, 2.5).addScaledVector(perpTip, sgn * 1.15).add(V(0, 1.25, 0));
          const cc = new THREE.CatmullRomCurve3([pFork.clone(), cp1, cp2]);
          const cm = new THREE.Mesh(
            taperTube(cc, 14, 5, t => 0.075 * Math.pow(1 - t, 1.35) + 0.015),
            tubeMat(u.color, { flow: 0.4, len: cc.getLength(), opacity: 0.72, coreMix: 0.45 })
          );
          branchGroup.add(cm);
          strands.push(cm);
        }
      }

      const hit = hitTube(localCurve, 32, 1.2, { uid: u.id });
      branchGroup.add(hit);
      hits.push(hit);

      S[u.id] = {
        u, group: branchGroup, origin, hinge,
        body, halo, strands,
        twigMat: tubeMat(u.color, { opacity: 0.92, flow: 0.34, coreMix: 0.4 }),
        nodes: [], pts: worldPts, spine, theta,
        fold: 0, foldTarget: 0, isTrunk: false
      };

      const tipPt = worldPts[worldPts.length - 1];
      addLabel({
        uid: u.id,
        html: esc((SHORT[u.id] || uname(u)).toUpperCase()),
        cls: 'tchip',
        color: u.color,
        aria: `Select ${uname(u)}`,
        onclick: () => select(u.id),
        at: () => tipPt.clone().add(V(0, 1.0, 0)),
        ay: 1,
        prio: () => {
          const ac = state.cid ? convById[state.cid] : null;
          if (state.uid === u.id || (ac && (ac.source_universe === u.id || ac.target_universe === u.id))) return 92;
          return (isCore ? 66 : 44) + Math.min(u.films.length, 14);
        },
        active: () => {
          if (state.cid) {
            const ac = convById[state.cid];
            return !!ac && (ac.source_universe === u.id || ac.target_universe === u.id);
          }
          return state.uid ? state.uid === u.id : (CORE.includes(u.id) || state.set === 'all');
        }
      });
    });

    addLabel({
      uid: MCU,
      html: 'EARTH-616 &middot; SACRED TIMELINE',
      cls: 'tchip trunk',
      color: mcu.color,
      aria: 'Select Earth-616, the Sacred Timeline',
      onclick: () => select(MCU),
      at: () => trunkPt(yOf(1998)).addScaledVector(camLeft, 3.8),
      ax: 1, ay: 0.5, prio: 74,
      active: () => {
        if (state.cid) {
          const ac = convById[state.cid];
          return !!ac && (ac.source_universe === MCU || ac.target_universe === MCU);
        }
        return !state.uid || state.uid === MCU;
      }
    });

    /* ---------- SUB-BRANCHES (built in each branch's local coordinate space so they fold with their limb!) ---------- */
    [mcu, ...others].forEach(u => {
      const sx = S[u.id], isTrunk = sx.isTrunk, cnt = {}, seen = {};
      u.films.forEach(f => { cnt[f.release_year] = (cnt[f.release_year] || 0) + 1; });
      u.films.forEach((f, k) => {
        const j = seen[f.release_year] = (seen[f.release_year] || 0) + 1;
        const yr = f.release_year + (cnt[f.release_year] > 1 ? (j - 1) / cnt[f.release_year] * 0.82 : 0);
        const P = isTrunk ? trunkPt(yOf(yr)) : sx.spine(yr);
        const P2 = isTrunk ? trunkPt(yOf(yr + 0.12)) : sx.spine(yr + 0.12);
        const P0 = isTrunk ? trunkPt(yOf(yr - 0.12)) : sx.spine(yr - 0.12);
        const T = P2.clone().sub(P0).normalize();
        const centre = isTrunk ? trunkPt(P.y) : trunkPt(yOf(Math.max(X0, yr - 3)));
        let O = V(P.x - centre.x, 0, P.z - centre.z);
        if (O.lengthSq() < 1e-4) O.set(1, 0, 0);
        O.addScaledVector(T, -O.dot(T)).normalize();
        const B = V().crossVectors(T, O);
        const phi = isTrunk ? k * GOLDEN : ((k * GOLDEN) % 4.0) - 2.0;
        const dir = O.clone().multiplyScalar(Math.cos(phi)).addScaledVector(B, Math.sin(phi)).normalize();
        const isDoom = !!R[f.id]?.dp;
        const isSeries = f.medium === 'series';
        // Wide alternating golden-angle tiers on the main Sacred Timeline trunk so bubbles breathe cleanly in 3D space!
        const L = isTrunk
          ? (3.6 + (k % 3) * 1.45 + 0.9 * ((k * 0.618) % 1) + (isDoom ? 1.15 : 0))
          : (2.25 + (k % 2) * 0.9 + 0.85 * ((k * 0.618) % 1) + (isDoom ? 0.65 : 0));
        const up = V(0, 1, 0);
        // Botanical phototropic film shoots: leave limb cleanly along tangent, swell at collar, and arch gently skyward!
        const p1 = P.clone().addScaledVector(T, L * 0.34).addScaledVector(dir, L * 0.28).addScaledVector(up, L * 0.14);
        const p2 = P.clone().addScaledVector(T, L * 0.44).addScaledVector(dir, L * 0.70).addScaledVector(up, L * 0.40);
        const p3 = P.clone().addScaledVector(T, L * 0.46).addScaledVector(dir, L * 0.98).addScaledVector(up, L * 0.62);

        const lp0 = P.clone().sub(sx.origin), lp1 = p1.clone().sub(sx.origin), lp2 = p2.clone().sub(sx.origin), lp3 = p3.clone().sub(sx.origin);
        const tc2 = new THREE.CatmullRomCurve3([lp0, lp1, lp2, lp3]);
        const twigMat = isDoom ? tubeMat('#f0c25b', { opacity: 0.92, flow: 0.45, len: L * 1.4, coreMix: 0.44 }) : sx.twigMat;
        const twig = new THREE.Mesh(
          taperTube(tc2, 16, 6, t => (isDoom ? 0.092 : 0.064) * Math.pow(1 - t * 0.72, 1.12) + 0.042 * Math.exp(-t * 11)),
          twigMat
        );
        sx.group.add(twig);

        const col = new THREE.Color(u.color);
        const goldCol = new THREE.Color('#ffd66b');
        const nodeColor = isDoom ? col.clone().lerp(goldCol, 0.82) : col.clone().lerp(WHITE, 0.32);
        const m = new THREE.Mesh(
          isSeries ? diamondGeo : sphereGeo,
          new THREE.MeshBasicMaterial({ color: nodeColor, transparent: true })
        );
        m.position.copy(lp3);
        m.scale.setScalar(isDoom ? 0.31 : 0.22);
        const gl = glowSprite(isDoom ? '#ffcb57' : u.color, isDoom ? 1.85 : 1.18, 0.66);
        gl.position.copy(lp3);
        const hit = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ visible: false }));
        hit.position.copy(lp3);
        hit.scale.setScalar(0.9);
        hit.userData = { uid: u.id, fid: f.id };
        sx.group.add(m, gl, hit);
        hits.push(hit);

        const nd = { f, u, m, gl, hit, twig, customTwigMat: isDoom ? twigMat : null, p: p3.clone(), spinePt: P.clone(), yr, big: isDoom, isSeries };
        sx.nodes.push(nd);

        const key = isTrunk && MCU_KEY.includes(f.id);
        addLabel({
          html: `<b>${f.release_year}</b> ${esc(f.title.replace(/^(Avengers|Captain America|Spider-Man): /, '$1: '))}`,
          cls: 'flbl' + (key ? ' key' : '') + (isDoom ? ' doom-lbl' : ''),
          color: isDoom ? '#f0c25b' : u.color,
          at: () => nd.p.clone().add(V(0, 0.56, 0)),
          ay: 1,
          prio: () => (state.fid === f.id ? 96 : key ? 50 : isDoom ? 40 : 24),
          active: () => {
            if (!nd.m.visible || !sx.group.visible) return false;
            if (state.cid) {
              const ac = convById[state.cid];
              return !!ac && ac.event_film_id === f.id;
            }
            if (state.uid && state.uid !== u.id) return false;
            // Avoid duplicating the focused film label right underneath #callout!
            if (state.fid === f.id && !co.hidden) return false;
            return stage.clientWidth < 520
              ? state.fid === f.id || (state.uid === u.id && (isDoom || !isTrunk))
              : state.fid === f.id || (state.uid === u.id && (!isTrunk || key || (state.doom && isDoom))) || (key && !state.uid && state.twig) || (state.doom && isDoom && !state.uid);
          }
        });
      });
    });

    /* ---------- CONVERGENCE THREADS (Welded Branch-Spine-to-Branch-Spine Arcs — ZERO Floating Dead Ends!) ---------- */
    const nodeOf = id => Object.values(S).flatMap(s => s.nodes).find(n => n.f.id === id);
    const makeThread = (group, A, B, color, w = 0.055, lift = 0.22, cid = null) => {
      const mid = A.clone().lerp(B, 0.5), d = A.distanceTo(B);
      mid.y += d * lift;
      const side = V(B.z - A.z, 0, A.x - B.x);
      if (side.lengthSq() > 1e-4) mid.add(side.normalize().multiplyScalar(d * 0.13));
      const c = new THREE.CatmullRomCurve3([A.clone(), A.clone().lerp(mid, 0.55), mid, mid.clone().lerp(B, 0.45), B.clone()]);
      const len = c.getLength();
      const mesh = new THREE.Mesh(
        taperTube(c, 48, 6, u => w * (0.72 + 0.58 * Math.sin(u * Math.PI))),
        tubeMat(color, { flow: 0.78, len, opacity: 0.78, coreMix: 0.48 })
      );
      const halo = new THREE.Mesh(
        taperTube(c, 32, 6, u => w * 2.75 * (0.72 + 0.58 * Math.sin(u * Math.PI))),
        tubeMat(color, { glow: true, opacity: 0.14 })
      );
      const midPt = c.getPointAt(0.5);
      const beadCol = new THREE.Color(color).lerp(WHITE, 0.35);
      const orb = new THREE.Mesh(
        diamondGeo,
        new THREE.MeshBasicMaterial({ color: beadCol, transparent: true, opacity: 0.92 })
      );
      orb.position.copy(midPt);
      orb.scale.setScalar(0.24);
      const orbGlow = glowSprite(color, 1.35, 0.65);
      orbGlow.position.copy(midPt);

      // Welded glowing junction beads directly on BOTH branch spines so arcs visibly connect even with Film shoots OFF!
      const startBead = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ color: beadCol, transparent: true, opacity: 0.95 }));
      startBead.position.copy(A);
      startBead.scale.setScalar(0.22);
      const endBead = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ color: beadCol, transparent: true, opacity: 0.95 }));
      endBead.position.copy(B);
      endBead.scale.setScalar(0.24);
      const startGlow = glowSprite(color, 1.15, 0.55);
      startGlow.position.copy(A);
      const endGlow = glowSprite(color, 1.3, 0.62);
      endGlow.position.copy(B);

      group.add(halo, mesh, orb, orbGlow, startBead, endBead, startGlow, endGlow);

      if (cid) {
        const hit = hitTube(c, 32, 0.92, { cid });
        const midHit = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ visible: false }));
        midHit.position.copy(midPt);
        midHit.scale.setScalar(1.25);
        midHit.userData = { cid };
        group.add(hit, midHit);
        hits.push(hit, midHit);
      }
      return { mesh, halo, orb, orbGlow, startBead, endBead, startGlow, endGlow, curve: c, mid: midPt.clone(), from: A.clone(), to: B.clone(), color };
    };

    connections.forEach(c => {
      const a = byId[c.source_universe], b = byId[c.target_universe];
      if (!a || !b || a === b || !S[a.id] || !S[b.id]) return;
      const to = nodeOf(c.event_film_id);
      const fromNodes = S[a.id].nodes;
      const from = fromNodes[fromNodes.length - 1];
      if (!to || !from) return;
      const g = new THREE.Group();
      root.add(g);
      const tCol = c.type === 'crossover' ? '#38d9ff' : '#ff79d6';
      // Anchor directly on BOTH branch/trunk spines (spinePt -> spinePt) so turning Nodes OFF NEVER creates dead ends!
      const thread = makeThread(g, from.spinePt, to.spinePt, tCol, 0.052, 0.2, c.id);
      const r = new THREE.Mesh(
        new THREE.RingGeometry(0.65, 0.92, 36),
        new THREE.MeshBasicMaterial({ color: c.type === 'crossover' ? 0x38d9ff : 0xff79d6, side: THREE.DoubleSide, transparent: true, opacity: 0.52, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      r.rotation.x = -Math.PI / 2;
      r.position.copy(to.spinePt);
      g.add(r);
      rings.push(r);
      convItems.push({
        id: c.id, c, group: g, a: a.id, b: b.id, thread, ring: r,
        isDoomApex: false, fromNode: from, toNode: to,
        evYear: to.f.release_year, fromYear: from.f.release_year
      });
    });

    /* ---------- AVENGERS: DOOMSDAY GOLDEN CROWN & INTERACTIVE APEX CONVERGENCE ARCS ---------- */
    crown = new THREE.Group();
    const cp = trunkPt(yOf(DOOM_X));
    crown.position.copy(cp);
    root.add(crown);
    crown.add(glowSprite('#f0be52', 9.2, 0.58), glowSprite('#fff3c4', 3.4, 0.72));
    [1.4, 2.25, 3.1].forEach((r, i) => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(r, r + 0.1, 64),
        new THREE.MeshBasicMaterial({ color: i === 2 ? 0x7effc5 : 0xf0be52, side: THREE.DoubleSide, transparent: true, opacity: 0.85 - i * 0.24, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      m.rotation.set(i === 1 ? -Math.PI * 0.42 : -Math.PI / 2, 0, i === 1 ? 0.3 : 0);
      crown.add(m);
      rings.push(m);
    });
    const crownHit = new THREE.Mesh(sphereGeo, new THREE.MeshBasicMaterial({ visible: false }));
    crownHit.scale.setScalar(2.6);
    crownHit.userData = { doom: true };
    crown.add(crownHit);
    hits.push(crownHit);

    doomsdayConvergences.forEach(dc => {
      const n = S[dc.source_universe]?.nodes;
      if (!n?.length) return;
      const from = n[n.length - 1];
      const g = new THREE.Group();
      root.add(g);
      const thread = makeThread(g, from.spinePt, cp.clone(), '#f0c25b', 0.064, 0.14, dc.id);
      convItems.push({
        id: dc.id, c: dc, group: g, a: dc.source_universe, b: dc.target_universe,
        thread, ring: null, isDoomApex: true, fromNode: from, toNode: null,
        evYear: 2026, fromYear: from.f.release_year
      });
    });

    addLabel({
      html: 'AVENGERS: DOOMSDAY',
      cls: 'tchip tdoom',
      aria: 'Open the Avengers: Doomsday briefing & watchlist',
      onclick: () => openDoomsday(),
      at: () => cp.clone().add(V(0, 2.6, 0)),
      ay: 1, prio: 94,
      active: () => {
        if (state.cid) return convById[state.cid]?.event_film_id === 'avengers-doomsday';
        return !state.uid || state.uid === MCU;
      }
    });

    /* ---------- SELECTION RETICLE RING ---------- */
    selRing = new THREE.Group();
    selRing.visible = false;
    const sr1 = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.72, 48),
      new THREE.MeshBasicMaterial({ color: 0x7effc5, side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const sr2 = new THREE.Mesh(
      new THREE.RingGeometry(0.88, 0.94, 48),
      new THREE.MeshBasicMaterial({ color: 0xf0c25b, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    selRing.add(sr1, sr2);
    root.add(selRing);

    /* ---------- TIME CURSOR RING ---------- */
    cursor = new THREE.Group();
    root.add(cursor);
    const cr = new THREE.Mesh(
      new THREE.RingGeometry(21.6, 22.0, 128),
      new THREE.MeshBasicMaterial({ color: 0x7effc5, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const cd = new THREE.Mesh(
      new THREE.CircleGeometry(21.8, 64),
      new THREE.MeshBasicMaterial({ color: 0x7effc5, side: THREE.DoubleSide, transparent: true, opacity: 0.045, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    cr.rotation.x = cd.rotation.x = -Math.PI / 2;
    cursor.add(cr, cd);
    addLabel({
      html: '', cls: 'cur',
      at: () => V(0, cursor.position.y, 0).addScaledVector(camLeft, 22.5).add(V(0, 0.9, 0)),
      ax: 1, ay: 1, prio: 85,
      active: () => cursor.visible
    });

    sList = Object.values(S);
    measure();
  }

  /* ---------- camera navigation ---------- */
  const go = (target, dir, dist, instant) => {
    const to = { t: target, p: target.clone().add(dir.clone().normalize().multiplyScalar(dist)) };
    if (instant || reduced()) {
      controls.target.copy(to.t);
      camera.position.copy(to.p);
      controls.update();
      tw = null;
      return;
    }
    tw = { t0: performance.now(), ft: controls.target.clone(), fp: camera.position.clone(), to };
  };

  const overview = (instant, keep) => {
    if (!keep) { anchor = null; co.classList.remove('is-conv'); if (selRing) selRing.visible = false; }
    focused = false;
    const portrait = camera.aspect < 0.85;
    go(V(0, H * (portrait ? 0.47 : 0.48), 0), V(0.28, 0.11, 1), Math.max(fit(portrait ? 55 : 60, H + 15), 34) * 1.04, instant);
  };

  controls.addEventListener('start', () => { tw = null; moved = true; });

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    stageW = w; stageH = h;
    const dpr = targetDpr();
    if (renderer.getPixelRatio() !== dpr) {
      renderer.setPixelRatio(dpr);
      if (spores?.material?.uniforms?.uPx) spores.material.uniforms.uPx.value = dpr;
    }
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    measure();
    if (!moved && !focused) overview(true, true);
  };
  new ResizeObserver(resize).observe(stage);
  if (document.fonts) {
    document.fonts.ready.then(measure);
    document.fonts.addEventListener?.('loadingdone', measure);
  }
  setTimeout(() => measure(), 500);

  /* ---------- convergence arc visual styling (selected / hovered / default) ---------- */
  function styleConvItem(ci) {
    const isSel = state.cid === ci.id;
    const isHov = hoveredCid === ci.id;
    const th = ci.thread;
    th.mesh.material.uniforms.uOpacity.value = isSel ? 1.0 : isHov ? 0.96 : (ci.isDoomApex ? 0.84 : 0.74);
    th.halo.material.uniforms.uOpacity.value = isSel ? 0.44 : isHov ? 0.30 : 0.14;
    th.orb.scale.setScalar(isSel ? 0.44 : isHov ? 0.34 : 0.23);
    th.orb.material.opacity = isSel ? 1.0 : isHov ? 1.0 : 0.88;
    th.orbGlow.scale.setScalar(isSel ? 2.65 : isHov ? 2.0 : 1.3);
    th.orbGlow.material.opacity = isSel ? 0.94 : isHov ? 0.85 : 0.6;
    if (th.startBead) {
      th.startBead.scale.setScalar(isSel ? 0.34 : isHov ? 0.28 : 0.22);
      th.endBead.scale.setScalar(isSel ? 0.36 : isHov ? 0.30 : 0.24);
      th.startGlow.material.opacity = isSel ? 0.9 : isHov ? 0.75 : 0.52;
      th.endGlow.material.opacity = isSel ? 0.92 : isHov ? 0.78 : 0.58;
    }
    if (ci.ring) ci.ring.material.opacity = isSel ? 0.88 : isHov ? 0.72 : 0.52;
  }

  /* ---------- raycasting & hover tooltips ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  const pick = e => {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const activeHits = hits.filter(h => {
      let p = h;
      while (p) { if (p.visible === false) return false; p = p.parent; }
      return true;
    });
    const all = ray.intersectObjects(activeHits, false);
    const doomHit = all.find(h => h.object.userData.doom);
    const nodeHit = all.find(h => h.object.userData.fid);
    const convHit = all.find(h => h.object.userData.cid);
    const any = doomHit || nodeHit || convHit || all[0];
    return any?.object.userData;
  };

  let down = null;
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) return;
    const d = pick(e);
    if (!d) return;
    if (d.doom) openDoomsday();
    else if (d.cid) selectConvergence?.(d.cid);
    else select(d.uid, d.fid || null);
  });

  let hoverRaf = 0, hoverEvt = null;
  function runHover() {
    hoverRaf = 0;
    const e = hoverEvt;
    if (!e) return;
    const d = pick(e);
    const nextHover = d?.cid || null;
    if (nextHover !== hoveredCid) {
      hoveredCid = nextHover;
      convItems.forEach(styleConvItem);
    }
    canvas.style.cursor = d ? 'pointer' : '';
    if (!d) { tip.hidden = true; return; }
    if (d.doom) tip.textContent = 'Avengers: Doomsday (Dec 18, 2026) — Open Briefing';
    else if (d.cid) {
      const c = convById[d.cid];
      const sa = SHORT[c?.source_universe] || uname(byId[c?.source_universe]);
      const sb = c?.event_film_id === 'avengers-doomsday'
        ? 'Avengers: Doomsday'
        : (SHORT[c?.target_universe] || uname(byId[c?.target_universe]));
      tip.textContent = `⇄ ${c?.title || 'Convergence'} · ${sa} → ${sb} (Click for details)`;
    } else if (d.fid) {
      const f = filmById[d.fid];
      tip.textContent = `${f.title} (${f.release_year})${f.medium === 'series' ? ' · Disney+ Series' : ''}${R[d.fid]?.dp ? ' · Doomsday Path' : ''}`;
    } else {
      tip.textContent = `${uname(byId[d.uid])}${d.uid === MCU ? ' (Sacred Timeline Trunk)' : ' (Click to isolate branch)'}`;
    }
    const r = stage.getBoundingClientRect();
    const x = Math.min(r.width - 240, Math.max(8, e.clientX - r.left + 14));
    const y = Math.min(r.height - 44, Math.max(8, e.clientY - r.top + 14));
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
    tip.hidden = false;
  }

  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) {
      hoverEvt = null;
      if (hoveredCid) { hoveredCid = null; convItems.forEach(styleConvItem); }
      tip.hidden = true;
      return;
    }
    hoverEvt = e;
    if (!hoverRaf) hoverRaf = requestAnimationFrame(runHover);
  }, { passive: true });
  canvas.addEventListener('pointerleave', () => {
    hoverEvt = null;
    if (hoveredCid) { hoveredCid = null; convItems.forEach(styleConvItem); }
    tip.hidden = true;
  });

  /* ---------- per-branch fold-down transform update ---------- */
  function applyFoldVisuals(o) {
    if (o.isTrunk) return;
    const e = easeInOutCubic(o.fold);
    const vis = o.fold < 0.985;
    o.group.visible = vis;
    if (!vis) return;
    // Fold downward toward trunk & retract gracefully like pruning/closing branches!
    o.group.setRotationFromAxisAngle(o.hinge, -e * 0.95);
    const sx = 1 - e * 0.86, sy = 1 - e * 0.68;
    o.group.scale.set(sx, sy, sx);
    const alpha = Math.pow(1 - e, 1.5);
    const ac = state.cid ? convById[state.cid] : null;
    const isActiveBranch = state.uid === o.u.id || (!!ac && (ac.source_universe === o.u.id || ac.target_universe === o.u.id));
    o.body.material.uniforms.uOpacity.value = 0.96 * alpha;
    o.halo.material.uniforms.uOpacity.value = (isActiveBranch ? 0.28 : 0.16) * alpha;
    o.strands.forEach(st => { st.material.uniforms.uOpacity.value = 0.8 * alpha; });
    o.twigMat.uniforms.uOpacity.value = 0.92 * alpha;
    o.nodes.forEach(n => {
      if (n.customTwigMat) n.customTwigMat.uniforms.uOpacity.value = 0.95 * alpha;
      n.m.material.opacity = (n.baseOp ?? 1) * alpha;
      n.gl.material.opacity = (n.baseGlOp ?? 0.78) * alpha;
    });
  }

  /* ---------- render loop (auto-pauses when hidden or covered!) ---------- */
  document.addEventListener('visibilitychange', () => { if (document.hidden) lastFrameMs = 0; });

  renderer.setAnimationLoop(t => {
    if (
      document.hidden ||
      document.body.dataset.view !== '3d' ||
      document.body.classList.contains('mobile-detail-open') ||
      stage.classList.contains('branch-expanded') ||
      (noticeEl && !noticeEl.hidden)
    ) {
      lastFrameMs = 0;
      return;
    }
    const dt = lastFrameMs ? Math.min(0.05, (t - lastFrameMs) / 1000) : 0.016;
    lastFrameMs = t;
    const isReduced = reduced();
    uTime.value = isReduced ? 0 : t / 1000;

    // Animate fold-down / unfold transitions smoothly on every branch
    for (let i = 0; i < sList.length; i++) {
      const o = sList[i];
      if (o.isTrunk) continue;
      if (o.fold !== o.foldTarget) {
        if (isReduced) o.fold = o.foldTarget;
        else {
          const step = dt * 1.75; // ~0.58s dramatic fold/unfold
          o.fold = o.fold < o.foldTarget ? Math.min(o.foldTarget, o.fold + step) : Math.max(o.foldTarget, o.fold - step);
        }
        applyFoldVisuals(o);
      }
    }

    if (tw) {
      const k = Math.min(1, (performance.now() - tw.t0) / 840);
      const e = easeInOutCubic(k);
      controls.target.lerpVectors(tw.ft, tw.to.t, e);
      camera.position.lerpVectors(tw.fp, tw.to.p, e);
      if (k === 1) tw = null;
    }

    controls.autoRotate = !isReduced && !moved && !state.uid && !state.cid && !tw;
    if (!isReduced) {
      for (let i = 0; i < rings.length; i++) rings[i].scale.setScalar(1 + 0.11 * Math.sin(t / 460 + i));
      for (let i = 0; i < convItems.length; i++) {
        const ci = convItems[i];
        if (!ci.group.visible) continue;
        ci.thread.orb.rotation.y = t * 0.0018;
        ci.thread.orb.rotation.x = Math.sin(t * 0.001) * 0.35;
      }
      for (let i = 0; i < sList.length; i++) {
        const s = sList[i];
        if (!s.group.visible) continue;
        const nodes = s.nodes;
        for (let j = 0; j < nodes.length; j++) {
          const n = nodes[j];
          if (n.isSeries && n.m.visible) n.m.rotation.y = t * 0.0012;
        }
      }
    }

    controls.update();
    if (selRing && selRing.visible) {
      selRing.lookAt(camera.position);
      if (!isReduced) selRing.scale.setScalar(1 + 0.08 * Math.sin(t / 300));
    }
    renderer.render(scene, camera);
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    camLeft.set(-e[0], 0, -e[2]).normalize();

    const w = stageW || stage.clientWidth, h = stageH || stage.clientHeight;
    if (anchor && window.innerWidth >= 900 && !stage.classList.contains('branch-expanded')) {
      cv.copy(anchor).project(camera);
      const px = (cv.x * 0.5 + 0.5) * w;
      const py = (-cv.y * 0.5 + 0.5) * h;
      const bottomGuard = stage.classList.contains('has-dock') ? 175 : 44;
      const isLeft = px > w * 0.55;
      const hideCo = cv.z > 1 || py < 58 || py > h - bottomGuard;
      co.hidden = hideCo;
      if (!hideCo) {
        co.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`;
        co.classList.toggle('l', isLeft);
        const isConv = co.classList.contains('is-conv');
        const cw = isConv ? 248 : 210, ch = isConv ? 104 : 84;
        const bx = isLeft ? (px - cw - 12) : (px + 10);
        const by = py - ch - 4;
        coBox = [bx - 6, by - 6, bx + cw + 6, by + ch + 6];
      } else {
        coBox = null;
      }
    } else {
      co.hidden = true;
      coBox = null;
    }
    placeLabels();
  });

  build();

  return api = {
    resize,
    overview,
    resetCamera() { moved = false; overview(false, false); },
    rebuild() {
      build();
      api.sync();
      moved = false;
      focused = false;
      overview(true, true);
      if (state.cid && convById[state.cid]) api.focusConvergence(convById[state.cid], false);
      else if (state.uid && S[state.uid]) api.focus(filmById[state.fid], byId[state.uid], false);
    },
    sync() {
      const activeConv = state.cid ? convById[state.cid] : null;
      const activeConvItem = activeConv ? convItems.find(ci => ci.id === activeConv.id) : null;
      const activeUnis = new Set();
      if (activeConv) {
        activeUnis.add(activeConv.source_universe);
        activeUnis.add(activeConv.target_universe);
      } else if (state.uid) {
        activeUnis.add(state.uid);
      }
      const has = activeUnis.size > 0;

      uCut.value = state.year >= X1 ? 1e6 : yOf(state.year + 0.5);
      cursor.visible = state.year < X1;
      cursor.position.y = yOf(state.year + 0.5);
      const cur = labels.find(l => l.cls === 'cur');
      if (cur) cur.el.textContent = `Time cursor · ${state.year}`;

      Object.entries(S).forEach(([id, o]) => {
        const on = activeUnis.has(id);
        const isolatingOther = has && !on;
        if (!o.isTrunk) {
          o.foldTarget = isolatingOther ? 1 : 0;
        } else {
          // Sacred Timeline trunk stays as subtle ghost anchor when isolating unrelated side branches
          o.body.material.uniforms.uOpacity.value = isolatingOther ? 0.2 : 0.92;
          o.halo.material.uniforms.uOpacity.value = isolatingOther ? 0.04 : (on ? 0.24 : 0.16);
          o.strands.forEach(st => { st.material.uniforms.uOpacity.value = isolatingOther ? 0.12 : 0.82; });
          o.twigMat.uniforms.uOpacity.value = isolatingOther ? 0.0 : 0.92;
        }

        o.nodes.forEach(n => {
          const y = n.f.release_year;
          const okEra = state.era === 'all' || Math.floor(y / 10) * 10 === +state.era;
          const okMed = state.med === 'all' || (state.med === 'series' ? n.isSeries : !n.isSeries);
          const isConvEnd = !!activeConv && (
            n.f.id === activeConv.event_film_id ||
            (activeConvItem && (n === activeConvItem.fromNode || n === activeConvItem.toNode))
          );
          const sel = n.f.id === state.fid || isConvEnd;
          const isDoom = !!R[n.f.id]?.dp;
          const fade = activeConv
            ? !isConvEnd
            : (y > state.year || (state.doom && !isDoom));
          const hideForIsolation = o.isTrunk && isolatingOther;
          const vis = !hideForIsolation && ((okEra && okMed && (state.twig || (state.doom && isDoom) || on)) || sel);
          n.twig.visible = n.m.visible = n.gl.visible = n.hit.visible = vis;
          n.baseOp = fade ? (activeConv ? 0.34 : 0.16) : 1.0;
          n.baseGlOp = fade ? (activeConv ? 0.16 : 0.05) : (sel ? 0.92 : 0.62);
          if (n.customTwigMat) n.customTwigMat.uniforms.uOpacity.value = fade ? 0.2 : (sel ? 1.0 : 0.88);
          n.m.scale.setScalar((n.big ? 0.30 : 0.21) * (sel ? 1.55 : (state.doom && isDoom) ? 1.16 : 1));
          n.m.material.opacity = n.baseOp;
          n.gl.scale.setScalar((n.big ? 1.75 : 1.15) * (sel ? 1.55 : (state.doom && isDoom) ? 1.12 : 1));
          n.gl.material.opacity = n.baseGlOp;
        });

        if (!o.isTrunk) applyFoldVisuals(o);
      });

      convItems.forEach(ci => {
        if (activeConv) {
          ci.group.visible = ci.id === activeConv.id;
        } else {
          // NEVER render a dangling dead-end arc: BOTH endpoint branches must be unfolded/visible AND within the Time Cursor!
          const sa = S[ci.a], sb = S[ci.b];
          const bothEndpointsOpen = !!sa && !!sb && (sa.isTrunk || sa.foldTarget === 0) && (sb.isTrunk || sb.foldTarget === 0);
          const inTime = state.year >= X1 || ci.evYear <= state.year;
          const layerOn = ci.isDoomApex ? (state.conv || state.doom) : state.conv;
          const matchesIsolation = !has || ci.a === state.uid || ci.b === state.uid;
          ci.group.visible = layerOn && bothEndpointsOpen && inTime && matchesIsolation;
        }
        styleConvItem(ci);
      });
      const hasVisibleDoomApex = convItems.some(ci => ci.isDoomApex && ci.group.visible);
      const crownInTime = state.year >= 2026 || state.year >= X1 || !!(activeConv?.event_film_id === 'avengers-doomsday');
      crown.visible = crownInTime && (!has || activeUnis.has(MCU) || hasVisibleDoomApex || !!(activeConv?.event_film_id === 'avengers-doomsday'));

      labels.forEach(l => {
        if (l.uid) {
          const isSelChip = activeUnis.has(l.uid);
          l.el.classList.toggle('sel', isSelChip);
          l.el.classList.toggle('dimmed', has && !isSelChip);
        }
      });
    },
    focusConvergence(c, fly = true) {
      const ci = convItems.find(x => x.id === c.id);
      const srcName = SHORT[c.source_universe] || uname(byId[c.source_universe]);
      const tgtName = c.event_film_id === 'avengers-doomsday'
        ? 'Avengers: Doomsday'
        : (SHORT[c.target_universe] || uname(byId[c.target_universe]));
      const evFilm = filmById[c.event_film_id];
      const evTxt = evFilm ? `${evFilm.title} (${evFilm.release_year})` : 'Avengers: Doomsday (Dec 18, 2026)';
      const badge = c.type === 'doomsday_convergence' ? 'Doomsday Convergence'
        : c.type === 'crossover' ? 'Crossover Convergence' : 'Multiverse Breach';

      if (!ci) {
        // Intra-universe multiverse web (e.g. Spider-Verse) falls back to its event film node
        const u = byId[c.source_universe];
        const f = filmById[c.event_film_id];
        if (u) api.focus(f || null, u, fly);
        co.classList.add('is-conv');
        co.innerHTML = `<span class="co-tag">${esc(badge)}</span><b>${esc(c.title || 'Multiverse Convergence')}</b><small>${esc(srcName)}</small><small class="co-ev">${esc(evTxt)}</small>`;
        return;
      }

      anchor = ci.thread.mid.clone();
      if (selRing) {
        selRing.position.copy(ci.thread.mid);
        selRing.visible = true;
      }
      co.classList.add('is-conv');
      co.innerHTML = `<span class="co-tag">${esc(badge)}</span><b>${esc(c.title || 'Multiverse Convergence')}</b><small>${esc(srcName)} &rarr; ${esc(tgtName)}</small><small class="co-ev">${esc(evTxt)}</small>`;

      if (!fly) return;
      focused = true;
      const box = new THREE.Box3().expandByPoint(ci.thread.from).expandByPoint(ci.thread.mid).expandByPoint(ci.thread.to);
      const ctr = box.getCenter(V()), sz = box.getSize(V());
      // Compute a clear perpendicular camera angle so the full glowing arc sweeps wide across the screen!
      const chord = ci.thread.to.clone().sub(ci.thread.from);
      let perp = V(-chord.z, 0, chord.x);
      if (perp.lengthSq() < 0.01) perp.set(0.5, 0, 1);
      perp.normalize();
      // Keep camera on the outward-facing side of the arc midpoint
      if (perp.dot(ci.thread.mid) < 0) perp.negate();
      const dir = perp.add(V(0, 0.22, 0)).normalize();
      const span = Math.max(sz.x, sz.z, 12);
      const d = Math.max(28, fit(span + 12, Math.max(sz.y, 10) + 12) * 1.28);
      go(ctr, dir, Math.min(d, 96));
    },
    focus(f, u, fly = true) {
      co.classList.remove('is-conv');
      const so = S[u.id];
      if (!so) return;
      const nd = f
        ? so.nodes.find(q => q.f.id === f.id)
        : (u.id === MCU ? so.nodes.find(q => q.f.id === 'loki-s2') || so.nodes.find(q => q.f.id === 'endgame') || so.nodes[so.nodes.length >> 1] : so.nodes[so.nodes.length >> 1]);
      anchor = f && nd ? nd.p.clone() : null;
      if (selRing) {
        if (f && nd) { selRing.position.copy(nd.p); selRing.visible = true; }
        else selRing.visible = false;
      }
      const a = u.films[0], z = u.films[u.films.length - 1], mcu = u.id === MCU;
      co.innerHTML = f
        ? `<b>${esc(f.title)}</b><small>${esc(uname(u))} &middot; ${f.release_year}${R[f.id]?.dp ? ' &middot; Doomsday Path' : ''}</small>`
        : `<b>${esc(SHORT[u.id] || uname(u))}</b><small>${mcu ? 'Sacred Timeline trunk · Iron Man (2008) to Brand New Day (2026)' : `${esc(a.title)} to ${esc(z.title)} (${a.release_year}–${z.release_year})`}</small>`;
      if (!fly) return;
      focused = true;
      if (f && nd) {
        const out = V(nd.p.x - trunkPt(nd.p.y).x, 0, nd.p.z - trunkPt(nd.p.y).z);
        if (out.lengthSq() < 0.01) out.set(1, 0, 0.25);
        // Slightly further, cleaner diagonal framing on the dense main Earth-616 trunk so bubbles never crowd the camera!
        const camDist = mcu ? 35 : 27;
        const focusPt = nd.p.clone().add(V(0, -1.2, 0));
        go(focusPt, out.normalize().add(V(0, 0.22, 0)), camDist);
      } else {
        const box = new THREE.Box3();
        so.pts.forEach(p => box.expandByPoint(p));
        so.nodes.forEach(n => box.expandByPoint(n.p));
        const ctr = box.getCenter(V()), sz = box.getSize(V());
        // Shift target slightly downward so branch sits comfortably above the bottom poster dock!
        ctr.y -= sz.y * 0.12 + 1.4;
        const out = mcu
          ? V(0.36, 0.1, 1)
          : V(ctr.x - trunkPt(ctr.y).x, 0.14, ctr.z - trunkPt(ctr.y).z).applyAxisAngle(V(0, 1, 0), (so.theta % 2 ? -1 : 1) * 0.42);
        if (out.lengthSq() < 0.01) out.set(0.4, 0.1, 1);
        const d = Math.max(26, fit(Math.max(sz.x, sz.z) + 12, sz.y + 16) * 1.24);
        go(ctr, out, Math.min(d, 118));
      }
    }
  };
}
