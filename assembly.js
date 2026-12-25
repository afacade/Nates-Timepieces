// G · Assembly: an unbranded skeleton chronograph in real-time 3D. It starts apart in layers, seen from the side,
// and assembles as the page scrolls, making most of a full turn before it faces the visitor. Units are millimetres; the dial faces +z.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const section = document.querySelector('.asm');
if (section) start(section).catch(function (e) { console.error(e); section.classList.add('no-gl'); });

async function start(section) {
  const canvas = section.querySelector('canvas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { section.classList.add('no-gl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 0);
  const ANISO = renderer.capabilities.getMaxAnisotropy();

  try { await document.fonts.load('500 64px Jost'); } catch (e) { /* the print falls back to the system sans */ }

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  // a dark studio with a few softboxes: steel reads as dark metal with bright edges, the way a product shot lights it
  function studio(bright) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.MeshBasicMaterial({ color: bright ? 0x4a5060 : 0x3a3d48, side: THREE.BackSide })));
    function box(w, h, x, y, z, I, tint) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint || 0xffffff).multiplyScalar(I), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    }
    box(190, 80, 0, 110, 40, 6);                 // overhead
    box(60, 170, -120, 20, 60, 4);             // left strip
    box(30, 140, 125, 0, -20, 2.4, 0xf6dfe1);    // right rim, a little red
    box(140, 90, 20, 20, 150, 1.1);               // front fill, behind the viewer
    box(180, 30, 0, -100, 60, 0.35);             // a low bounce
    box(100, 70, -14, 16, -80, 1.6);          // behind, so the case back reads as steel when the watch turns
    return s;
  }
  scene.environment = pmrem.fromScene(studio(), 0.02).texture;
  const stageEnv = scene.environment, gearEnv = pmrem.fromScene(studio(true), 0.02, 0.1, 1000).texture;   // the steel and the movement get a brighter room
  scene.environmentIntensity = 1;
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 2000);
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-60, 90, 120); scene.add(key);
  const rim = new THREE.DirectionalLight(0xf2dadd, 1.6); rim.position.set(110, -30, -60); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));

  // ───────────── helpers ─────────────
  function tex(w, h, draw, srgb, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = ANISO;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
    return t;
  }
  function lathe(pts, segs) {
    const g = new THREE.LatheGeometry(pts.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), segs || 160);
    g.rotateX(Math.PI / 2);
    return g;
  }
  function add(geo, mat, parent, x, y, z) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    parent.add(m);
    return m;
  }
  function extrude(shape, depth, bevel, segs) {
    return new THREE.ExtrudeGeometry(shape, {
      depth: depth, curveSegments: segs || 48, bevelEnabled: !!bevel,
      bevelThickness: bevel || 0, bevelSize: bevel || 0, bevelSegments: 2
    });
  }
  function ring(r0, r1) {
    const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, TAU, false);
    const h = new THREE.Path(); h.absarc(0, 0, r0, 0, TAU, true); s.holes.push(h);
    return s;
  }
  function disc(r, h, segs) { const g = new THREE.CylinderGeometry(r, r, h, segs || 48); g.rotateX(Math.PI / 2); return g; }
  // a wheel: trapezoid teeth, optional spokes cut out between hub and rim
  function gearShape(r, teeth, depth, hub, spokes, rim) {
    const s = new THREE.Shape(), n = teeth * 4;
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * TAU, k = i % 4, rr = k < 2 ? r : r - depth;
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
    }
    if (spokes) {
      const ro = r - depth - rim, ri = hub;
      for (let j = 0; j < spokes; j++) {
        const sw = 0.36 / ((ro + ri) / 2);
        const a0 = j / spokes * TAU + sw, a1 = (j + 1) / spokes * TAU - sw;
        const p = new THREE.Path();
        p.absarc(0, 0, ro, a0, a1, false);
        p.absarc(0, 0, ri, a1, a0, true);
        s.holes.push(p);
      }
    }
    return s;
  }
  // the outline around two circles, the shape of a bridge or a cock
  function arm(x1, y1, r1, x2, y2, r2) {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos((r1 - r2) / d);
    const s = new THREE.Shape();
    s.absarc(x1, y1, r1, a + b, a - b + TAU, false);
    s.absarc(x2, y2, r2, a - b, a + b, false);
    return s;
  }

  // ───────────── surfaces ─────────────
  const geneva = tex(512, 512, function (x, w, h) {
    for (let i = 0; i < 8; i++) {
      const g = x.createLinearGradient(i * 64, 0, i * 64 + 64, 0);
      g.addColorStop(0, '#b8bdc3'); g.addColorStop(0.5, '#f4f5f7'); g.addColorStop(1, '#b8bdc3');
      x.fillStyle = g; x.fillRect(i * 64, 0, 64, h);
    }
  }, true, 0.057);
  geneva.rotation = 0.5;
  const perlage = tex(1024, 1024, function (x, w, h) {
    x.fillStyle = '#a7adb3'; x.fillRect(0, 0, w, h);
    const step = 30;
    for (let row = 0, y = 0; y < h + step; y += step * 0.86, row++) {
      for (let X = (row % 2) * step / 2; X < w + step; X += step) {
        const g = x.createRadialGradient(X, y, 1, X, y, step * 0.72);
        g.addColorStop(0, '#e2e5e8'); g.addColorStop(0.35, '#99a0a6'); g.addColorStop(0.6, '#cfd3d7'); g.addColorStop(1, '#a2a8ae');
        x.fillStyle = g; x.beginPath(); x.arc(X, y, step * 0.72, 0, TAU); x.fill();
      }
    }
  }, true);
  const grain = tex(512, 512, function (x, w, h) {
    const d = x.createImageData(w, h);
    for (let i = 0; i < d.data.length; i += 4) { const v = 120 + Math.random() * 110; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0);
    x.globalAlpha = 0.5; x.drawImage(x.canvas, 1, 1); x.drawImage(x.canvas, -1, 0);
  }, false, 0.11);

  const M = {
    steel: new THREE.MeshStandardMaterial({ color: 0xdfe2e6, metalness: 1, roughness: 0.3, envMap: gearEnv, envMapIntensity: 0.6, side: THREE.DoubleSide }),
    polish: new THREE.MeshStandardMaterial({ color: 0xf0f2f4, metalness: 1, roughness: 0.1, envMap: gearEnv, envMapIntensity: 0.6, side: THREE.DoubleSide }),
    bridge: new THREE.MeshStandardMaterial({ color: 0xffffff, map: geneva, metalness: 1, roughness: 0.28 }),
    plate: new THREE.MeshStandardMaterial({ color: 0xffffff, map: perlage, metalness: 1, roughness: 0.5 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xe6b85e, metalness: 1, roughness: 0.24 }),
    goldDark: new THREE.MeshStandardMaterial({ color: 0xb98a3c, metalness: 1, roughness: 0.34 }),
    ruby: new THREE.MeshPhysicalMaterial({ color: 0xc4122e, metalness: 0, roughness: 0.06, clearcoat: 1, emissive: 0x1a0207 }),
    blued: new THREE.MeshStandardMaterial({ color: 0x2747a6, metalness: 1, roughness: 0.22 }),
    ceramic: new THREE.MeshPhysicalMaterial({ color: 0x0d0e10, metalness: 0, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide }),
    gunmetal: new THREE.MeshStandardMaterial({ color: 0x2a2f34, metalness: 0.7, roughness: 0.42 }),
    lume: new THREE.MeshStandardMaterial({ color: 0xf2f5ee, roughness: 0.55, emissive: 0x0b100c }),
    red: new THREE.MeshPhysicalMaterial({ color: 0xc81e2a, metalness: 0.2, roughness: 0.3, clearcoat: 0.6 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.55 }),
    brushed: new THREE.MeshStandardMaterial({ color: 0xd3d7dc, metalness: 1, roughness: 0.42, bumpMap: grain, bumpScale: 0.12, envMap: gearEnv, envMapIntensity: 0.6, side: THREE.DoubleSide }),
    midlink: new THREE.MeshStandardMaterial({ color: 0xf0f2f4, metalness: 1, roughness: 0.2, envMap: gearEnv, envMapIntensity: 0.75, side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 0.7, transparent: true, depthWrite: false,
      // sapphire: only its reflections show. Add light to the colour, leave alpha alone, so the page behind stays visible through it
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor })
  };
  function printMat(t) { return new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); }

  // ───────────── the watch ─────────────
  const pivot = new THREE.Group(); scene.add(pivot);       // framing: where the watch sits on screen
  const W = new THREE.Group(); pivot.add(W);              // pose: how it turns as it assembles
  const parts = [];
  function part(obj, off, a, b, spin) {
    parts.push({ obj: obj, base: obj.position.clone(), rz: obj.rotation.z, off: new THREE.Vector3(off[0], off[1], off[2]), a: a, b: b, spin: spin || 0, tilt: off[3] || 0 });
    return obj;
  }
  function group(parent) { const g = new THREE.Group(); (parent || W).add(g); return g; }

  // case middle, brushed, with a polished chamfer
  const caseG = group();
  add(lathe([[16.2, -5.6], [18.9, -5.6], [20.3, -5.0], [21.1, -3.6], [21.35, -1.5], [21.35, 2.0], [21.1, 3.5], [20.7, 4.4], [17.9, 4.4], [16.2, 3.0], [16.2, -5.6]]), M.steel, caseG);
  // lugs: a side profile, extruded across, polished at the edges
  const lugS = new THREE.Shape();
  [[15.2, -5.1], [21.4, -4.6], [25.4, -3.5], [26.7, -1.9], [26.6, 0.5], [25.4, 1.8], [20.6, 3.3], [15.2, 4.1]].forEach(function (p, i) { if (i) lugS.lineTo(p[0], p[1]); else lugS.moveTo(p[0], p[1]); });
  const lugG = extrude(lugS, 3.6, 0.42, 12);
  lugG.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  [[10.6, 1], [-14.2, 1], [10.6, -1], [-14.2, -1]].forEach(function (l) { const m = add(lugG, M.steel, caseG, l[0], 0, 0); m.scale.y = l[1]; });
  // case back
  const back = part(group(), [0, 0, -12], 0.0, 0.34);
  add(lathe([[0, -6.6], [15.6, -6.6], [16.6, -6.1], [16.9, -5.6], [0, -5.6]]), M.steel, back);
  add(disc(12.2, 0.12, 96), M.plate, back, 0, 0, -6.62);
  add(extrude(ring(11.9, 12.6), 0.2, 0.05, 96), M.polish, back, 0, 0, -6.8);

  // movement: perlage plate, gilt wheels, Geneva-striped bridges, rubies and blued screws
  const mv = part(group(), [0, 0, 5], 0.04, 0.44, -0.5);
  add(disc(15.9, 1.0, 96), M.plate, mv, 0, 0, -2.9);
  const wheels = [];
  function wheel(x, y, r, teeth, spokes, z, mat, speed) {
    const g = group(mv); g.position.set(x, y, z);
    add(extrude(gearShape(r, teeth, Math.min(0.32, r * 0.08), Math.max(0.6, r * 0.24), spokes, Math.max(0.35, r * 0.12)), 0.28, 0.03, 24), mat || M.gold, g);
    add(disc(Math.max(0.45, r * 0.16), 0.9, 24), M.polish, g, 0, 0, 0.2);
    wheels.push({ g: g, speed: speed || 0 });
    return g;
  }
  const barrel = group(mv); barrel.position.set(-4.8, 6.0, -2.1);
  add(disc(5.6, 1.1, 96), M.goldDark, barrel, 0, 0, 0.3);
  add(extrude(gearShape(6.1, 90, 0.3, 0, 0, 0), 0.3, 0.03, 24), M.gold, barrel, 0, 0, -0.1);
  wheel(0, 0, 4.6, 70, 5, -2.1, M.gold, TAU / 3600);
  wheel(-5.3, -3.8, 3.6, 60, 4, -1.9, M.gold, -TAU / 450);
  const fourth = wheel(-7.2, 0, 3.0, 54, 4, -2.0, M.gold, 0);
  const esc = wheel(-2.6, -7.6, 1.9, 20, 4, -1.8, M.gold, 0);
  wheel(1.9, 5.3, 2.8, 60, 5, -1.7, M.gold, 0);
  wheel(7.2, 0, 2.4, 48, 4, -2.0, M.gold, 0);
  // bridges
  [[-11.8, 8.8, 2.1, -1.2, 4.4, 1.6, 0.8], [-11.4, -5.2, 1.9, -2.3, -4.6, 1.4, 0.82], [3.0, 11.8, 1.7, 9.9, 5.0, 1.4, 0.84], [-1.8, -1.6, 1.2, 8.6, -4.4, 1.5, 0.86]].forEach(function (b) {
    add(extrude(arm(b[0], b[1], b[2], b[3], b[4], b[5]), b[6], 0.12, 32), M.bridge, mv, 0, 0, -1.25);
  });
  // ratchet wheel on the barrel bridge, polished with a blued screw
  const ratchet = group(mv); ratchet.position.set(-4.8, 6.0, -0.2);
  add(extrude(gearShape(3.7, 60, 0.26, 0, 0, 0), 0.32, 0.04, 24), M.polish, ratchet);
  add(disc(0.9, 0.35, 24), M.blued, ratchet, 0, 0, 0.45);
  // balance: gilt rim, three arms, timing screws, a blued hairspring, under a polished cock
  const balance = group(mv); balance.position.set(3.7, -8.0, -1.2);
  add(extrude(ring(3.55, 4.15), 0.5, 0.05, 64), M.gold, balance);
  for (let i = 0; i < 3; i++) { const s = add(new THREE.BoxGeometry(0.42, 7.2, 0.3), M.gold, balance, 0, 0, 0.1); s.rotation.z = i * TAU / 6; }
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; add(disc(0.28, 0.5, 12), M.goldDark, balance, Math.cos(a) * 4.3, Math.sin(a) * 4.3, 0.25).rotation.x = 0; }
  const spiral = new THREE.Curve(); spiral.getPoint = function (t, o) { const r = 0.55 + t * 2.5, a = t * 13 * TAU; return (o || new THREE.Vector3()).set(Math.cos(a) * r, Math.sin(a) * r, 0.62); };
  add(new THREE.TubeGeometry(spiral, 700, 0.045, 4, false), M.blued, balance);
  add(extrude(arm(10.2, -10.2, 2.3, 3.7, -8.0, 1.9), 0.7, 0.14, 32), M.polish, mv, 0, 0, 0.05);
  const fork = group(mv); fork.position.set(0.4, -8.6, -1.0);
  add(extrude(arm(-1.6, 0.5, 0.45, 1.6, -0.2, 0.32), 0.25, 0.03, 16), M.polish, fork);
  // column wheel of the chronograph
  const colW = group(mv); colW.position.set(5.0, 8.3, -1.4);
  add(extrude(gearShape(1.8, 7, 0.5, 0, 0, 0), 1.1, 0.06, 16), M.polish, colW);
  add(disc(0.9, 0.3, 24), M.blued, colW, 0, 0, 1.4);
  // levers
  add(extrude(arm(5.0, 8.3, 0.5, 10.4, 1.6, 0.6), 0.3, 0.05, 16), M.polish, mv, 0, 0, -0.9);
  add(extrude(arm(1.9, 5.3, 0.55, 8.4, 10.8, 0.5), 0.3, 0.05, 16), M.polish, mv, 0, 0, -0.75);
  // jewels in polished settings, blued screws
  [[-5.3, -3.8], [-2.6, -7.6], [3.7, -8.0], [1.9, 5.3], [-1.2, 4.4], [-2.3, -4.6], [8.6, -4.4], [-1.8, -1.6], [9.9, 5.0]].forEach(function (j) {
    const z = j[0] === 3.7 ? 0.95 : -0.15;
    add(disc(0.85, 0.2, 32), M.polish, mv, j[0], j[1], z);
    add(disc(0.36, 0.3, 24), M.ruby, mv, j[0], j[1], z + 0.06);
  });
  [[-11.8, 8.8], [-11.4, -5.2], [3.0, 11.8], [10.2, -10.2], [-9.2, 7.6], [6.8, -3.9]].forEach(function (s) {
    const g = group(mv); g.position.set(s[0], s[1], s[0] === 10.2 ? 0.95 : -0.2);
    add(disc(0.72, 0.35, 24), M.blued, g);
    const slot = add(new THREE.BoxGeometry(1.5, 0.16, 0.2), M.black, g, 0, 0, 0.12); slot.rotation.z = s[0] * 1.7;
  });

  // a plain polished rim, shown only when the movement is drawn on its own
  const rimG = group(); rimG.visible = false;
  add(lathe([[15.7, -4], [17.4, -4], [17.9, -3.2], [17.9, -0.4], [17.3, 0.4], [16.1, 0.4], [15.7, -0.2], [15.7, -4]], 200), M.steel, rimG);

  // flange with a printed seconds track
  const flangeT = tex(4096, 256, function (x, w, h) {
    x.fillStyle = '#1e2125'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#e8ebe7';
    for (let i = 0; i < 300; i++) { const big = i % 5 === 0; x.fillRect(i / 300 * w - (big ? 2.5 : 1), 4, big ? 5 : 2, big ? 56 : 32); }
  });
  const flange = part(group(), [0, 0, 11], 0.14, 0.54, 0.3);
  add(lathe([[15.9, 2.2], [17.6, 2.2], [17.6, 4.5], [17.45, 4.55], [15.9, 2.6]], 200), new THREE.MeshStandardMaterial({ map: flangeT, metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide }), flange);

  // skeleton dial: a chapter ring, two open counters, applied polished indices with lume
  const dial = part(group(), [0, 0, 16], 0.2, 0.6, 0.4);
  const dialPrint = tex(2048, 2048, function (x, w) {
    const c = w / 2, s = c / 15.9;
    x.translate(c, c); x.fillStyle = '#e8ebe7';
    for (let i = 0; i < 300; i++) { x.save(); x.rotate(i / 300 * TAU); if (i % 5 === 0) x.fillRect(-3, -15.75 * s, 6, 0.6 * s); else x.fillRect(-1.2, -15.75 * s, 2.4, 0.3 * s); x.restore(); }
  });
  add(extrude(ring(12.7, 15.9), 0.35, 0, 128), M.gunmetal, dial, 0, 0, 2.15);
  add(new THREE.RingGeometry(12.72, 15.88, 128), printMat(dialPrint), dial, 0, 0, 2.51);
  function counter(cx, n, hand) {
    const t = tex(512, 512, function (x, w) {
      const c = w / 2, s = c / 4.3; x.translate(c, c); x.fillStyle = '#e8ebe7';
      for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); const big = i % (n / 6) === 0; x.fillRect(big ? -3 : -1.5, -4.25 * s, big ? 6 : 3, (big ? 0.75 : 0.42) * s); x.restore(); }
    });
    add(extrude(ring(3.15, 4.3), 0.3, 0, 96), M.gunmetal, dial, cx, 0, 2.15);
    add(new THREE.RingGeometry(3.17, 4.28, 96), printMat(t), dial, cx, 0, 2.46);
    const sx = cx > 0 ? 11.2 : -12.9;
    add(new THREE.BoxGeometry(1.7, 1.1, 0.3), M.gunmetal, dial, sx + 0.85, 0, 2.3);
    const h = group(dial); h.position.set(cx, 0, 2.62);
    const hs = new THREE.Shape(); hs.moveTo(-0.16, -0.9); hs.lineTo(0.16, -0.9); hs.lineTo(0.12, 3.7); hs.lineTo(-0.12, 3.7);
    add(extrude(hs, 0.08, 0.02, 4), hand, h);
    add(disc(0.42, 0.25, 24), M.polish, h, 0, 0, 0.12);
    return h;
  }
  const smallSec = counter(-7.2, 60, M.lume);
  counter(7.2, 30, M.red);
  for (let i = 0; i < 12; i++) {
    const g = group(dial); g.rotation.z = -i / 12 * TAU; g.position.z = 2.5;
    const xs = i === 0 ? [-0.62, 0.62] : [0];
    xs.forEach(function (dx) {
      add(new THREE.BoxGeometry(0.95, 2.7, 0.5), M.polish, g, dx, 14.05, 0.25);
      add(new THREE.BoxGeometry(0.45, 2.1, 0.12), M.lume, g, dx, 14.1, 0.55);
    });
  }

  // hands: polished swords with lume, a red chronograph seconds hand parked at twelve
  function sword(len, wid, tail) {
    const s = new THREE.Shape();
    s.moveTo(-wid * 0.36, -tail); s.lineTo(wid * 0.36, -tail); s.lineTo(wid / 2, 0); s.lineTo(wid / 2, len * 0.8); s.lineTo(0, len); s.lineTo(-wid / 2, len * 0.8); s.lineTo(-wid / 2, 0);
    return s;
  }
  function lumeFill(len, wid) {
    const s = new THREE.Shape();
    s.moveTo(-wid * 0.26, len * 0.18); s.lineTo(wid * 0.26, len * 0.18); s.lineTo(wid * 0.26, len * 0.78); s.lineTo(0, len * 0.9); s.lineTo(-wid * 0.26, len * 0.78);
    return s;
  }
  const hands = part(group(), [0, 0, 21], 0.28, 0.66, 0);
  function hand(len, wid, tail, z) {
    const g = group(hands); g.position.z = z;
    add(extrude(sword(len, wid, tail), 0.14, 0.05, 4), M.polish, g);
    add(extrude(lumeFill(len, wid), 0.06, 0, 4), M.lume, g, 0, 0, 0.2);
    return g;
  }
  const hourH = hand(9.4, 1.7, 1.8, 3.15);
  const minH = hand(13.9, 1.35, 2.2, 3.55);
  const chrono = group(hands); chrono.position.z = 3.95;
  const cs = new THREE.Shape(); cs.moveTo(-0.18, -4.2); cs.lineTo(0.18, -4.2); cs.lineTo(0.1, 15.3); cs.lineTo(-0.1, 15.3);
  add(extrude(cs, 0.08, 0.03, 4), M.red, chrono);
  add(disc(0.95, 0.12, 24), M.red, chrono, 0, -3.3, 0.04);
  add(disc(0.9, 0.5, 32), M.polish, hands, 0, 0, 4.15);
  add(disc(0.5, 1.6, 24), M.polish, hands, 0, 0, 3.2);

  // gasket, bezel with a tachymeter scale, sapphire crystal
  const gasket = part(group(), [0, 0, 26], 0.34, 0.72, 0);
  add(new THREE.TorusGeometry(18.4, 0.32, 12, 160), M.black, gasket, 0, 0, 4.6);
  const bezelT = tex(2048, 2048, function (x, w) {
    const c = w / 2, s = c / 20.45; x.fillStyle = '#0b0c0e'; x.fillRect(0, 0, w, w);
    x.translate(c, c); x.fillStyle = '#eef0ec';
    for (let sec = 7; sec < 60; sec++) { x.save(); x.rotate(sec / 60 * TAU); x.fillRect(-1.6, -20.25 * s, 3.2, 0.55 * s); x.restore(); }
    x.font = '500 ' + Math.round(1.05 * s) + 'px Jost, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [500, 400, 300, 250, 200, 180, 160, 150, 140, 130, 120, 110, 100, 90, 80, 75, 70, 65].forEach(function (T) {
      x.save(); x.rotate(60 / T * TAU); x.fillText(String(T), 0, -18.85 * s); x.restore();
    });
    x.beginPath(); x.moveTo(0, -19.25 * s); x.lineTo(-0.55 * s, -20.25 * s); x.lineTo(0.55 * s, -20.25 * s); x.closePath(); x.fill();
  });
  const bezel = part(group(), [0, 0, 32], 0.4, 0.78, 0.9);
  add(lathe([[17.4, 4.4], [20.75, 4.4], [20.95, 5.0], [20.85, 5.95], [20.45, 6.45], [17.65, 6.45], [17.35, 5.6], [17.4, 4.4]], 200), M.ceramic, bezel);
  add(new THREE.RingGeometry(17.66, 20.44, 200), new THREE.MeshPhysicalMaterial({ map: bezelT, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04, polygonOffset: true, polygonOffsetFactor: -2 }), bezel, 0, 0, 6.46);
  const crystal = part(group(), [0, 0, 39], 0.46, 0.86, 0);
  add(lathe([[0, 5.6], [17.5, 5.6], [17.5, 6.6], [16.2, 6.92], [10, 7.18], [0, 7.3]], 128), M.glass, crystal);

  // crown, stem, chronograph pushers
  const crown = part(group(), [12, 0, 0], 0.3, 0.74, 0);
  const cg = extrude(gearShape(3.55, 36, 0.22, 0, 0, 0), 3.4, 0.12, 12); cg.rotateY(Math.PI / 2);
  add(cg, M.steel, crown, 22.9, 0, -0.6);
  const cap = add(disc(3.0, 0.4, 48), M.polish, crown, 26.5, 0, -0.6); cap.rotation.y = Math.PI / 2;
  const tube = add(new THREE.CylinderGeometry(1.7, 1.9, 1.9, 32), M.polish, caseG, 22.1, 0, -0.6); tube.rotation.z = Math.PI / 2;
  part(add(new THREE.CylinderGeometry(0.45, 0.45, 15, 12).rotateZ(Math.PI / 2), M.polish, group(), 15.5, 0, -0.6), [6, 0, 0], 0.3, 0.74, 0);
  [40, -40].forEach(function (deg) {
    const a = deg / 180 * Math.PI, g = group(); g.rotation.z = a;
    const p = group(g);
    const guard = add(new THREE.CylinderGeometry(2.1, 2.3, 1.6, 32), M.polish, g, 21.4, 0, -0.6); guard.rotation.z = Math.PI / 2;
    const rod = add(new THREE.CylinderGeometry(1.55, 1.55, 3.0, 32), M.steel, p, 23.4, 0, -0.6); rod.rotation.z = Math.PI / 2;
    const head = add(new THREE.SphereGeometry(1.7, 32, 16), M.polish, p, 24.9, 0, -0.6); head.scale.set(0.45, 1, 1);
    part(p, [Math.cos(0) * 7, 0, 0], 0.34, 0.76, 0);
  });

  // steel bracelet: three links to a row, brushed outside and polished in the middle, tapering to a clasp behind the wrist
  function bracelet(sign) {
    const g = group(); g.scale.y = sign;
    const path = new THREE.CatmullRomCurve3([[20.2, -1.2], [27, -2.6], [33.5, -7], [38, -14.5], [39.5, -24], [37.5, -35], [31.5, -45], [22, -52.5], [11, -56.6], [0, -57.8]].map(function (p) { return new THREE.Vector3(0, p[0], p[1]); }));
    const len = path.getLength(), rows = 17, pitch = len / rows, clasp = 3;   // the clasp covers the last three rows
    // one link seen from the side: a rounded bar with a gently domed face, extruded across the wrist
    function link(l, w) {
      const h = l / 2 - 0.22, r = 0.8, p = new THREE.Shape();
      p.moveTo(-h + r, -1.3); p.lineTo(h - r, -1.3); p.quadraticCurveTo(h, -1.3, h, -1.3 + r); p.lineTo(h, 0.7);
      p.quadraticCurveTo(h, 1.35, h - r, 1.45); p.quadraticCurveTo(0, 1.75, -h + r, 1.45); p.quadraticCurveTo(-h, 1.35, -h, 0.7); p.lineTo(-h, -1.3 + r); p.quadraticCurveTo(-h, -1.3, -h + r, -1.3);
      const e = new THREE.ExtrudeGeometry(p, { depth: w - 0.4, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.16, bevelSegments: 2 });
      e.translate(0, 0, -(w - 0.4) / 2);
      return e;
    }
    const X = new THREE.Vector3(1, 0, 0), P = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), m4 = new THREE.Matrix4();
    function place(mesh, k, at, dx) {
      const t = Math.min(1, at / len), taper = 1 - 0.2 * t;
      path.getPointAt(t, P); path.getTangentAt(t, T); B.set(0, -T.z, T.y);
      m4.makeBasis(T, B, X); m4.scale(new THREE.Vector3(1, 1, taper)); m4.setPosition(dx * taper, P.y, P.z);
      mesh.setMatrixAt(k, m4);
    }
    const n = rows - clasp;
    const outer = new THREE.InstancedMesh(link(pitch, 6.5), M.brushed, n * 2), mid = new THREE.InstancedMesh(link(pitch, 6.6), M.midlink, n + 1);
    for (let i = 0; i < n; i++) { place(outer, i * 2, (i + 0.5) * pitch, -6.7); place(outer, i * 2 + 1, (i + 0.5) * pitch, 6.7); }
    for (let i = 0; i <= n; i++) place(mid, i, i * pitch, 0);
    g.add(outer, mid);
    // half of the clasp: a curved plate that meets the other half behind the wrist
    const pts = []; for (let i = 0; i <= 12; i++) pts.push(path.getPointAt((n + 0.05 + (clasp - 0.1) * i / 12) / rows));
    const cs = new THREE.Shape(); cs.moveTo(-8.3, -1.4); cs.lineTo(8.3, -1.4); cs.lineTo(8.7, -1); cs.lineTo(8.7, 1.5); cs.lineTo(8.2, 2); cs.lineTo(-8.2, 2); cs.lineTo(-8.7, 1.5); cs.lineTo(-8.7, -1); cs.closePath();
    add(new THREE.ExtrudeGeometry(cs, { steps: 40, extrudePath: new THREE.CatmullRomCurve3(pts) }), M.brushed, g);
    return part(g, [0, 8 * sign, -4, -0.18 * sign], 0.0, 0.46, 0);
  }
  bracelet(1); bracelet(-1);

  // ───────────── motion ─────────────
  const ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  const TURN = 5.3;                                         // radians, about 300 degrees
  const turnEase = function (t) { return 0.7 * t + 0.3 * Math.sin(t * Math.PI / 2); };
  let leaving = 0;
  function assemble(p) {
    parts.forEach(function (q) {
      const e = 1 - ease(clamp((p - q.a) / (q.b - q.a)));
      q.obj.position.copy(q.base).addScaledVector(q.off, e);
      q.obj.rotation.z = q.rz + q.spin * e;
      if (q.tilt) q.obj.rotation.x = q.tilt * e;
    });
    const k = ease(p);
    // the turn runs at an even pace over the whole stage, and carries on a little as the watch scrolls away
    W.rotation.set(0.3 - 0.16 * k + py, -0.22 - TURN * (1 - turnEase(p)) + 0.5 * leaving + px, -0.14 * (1 - k));
    pivot.position.set(frame.x + frame.shift * (1 - k), frame.y + 6 * (1 - k), 0);
    // on a phone, keep the whole loop of the bracelet in view while it swings round the side
    if (frame.zoom) pivot.position.x += 24 * Math.min(0, Math.sin(W.rotation.y)) * (1 - Math.pow(p, 4));
    camera.position.z = frame.dist * (1 + frame.zoom * (1 - k));   // on a phone, step back while the parts are spread
  }

  const frame = { x: 0, y: 0, dist: 200, shift: 19, zoom: 0 };
  function fit() {
    const w = section.clientWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = Math.tan(camera.fov / 2 * Math.PI / 180), wide = camera.aspect >= 1;
    const dist = Math.max(50 / t, (wide ? 64 : 41) / (t * camera.aspect));
    camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    const halfW = dist * t * camera.aspect, halfH = dist * t;
    frame.x = wide ? halfW * 0.22 : 0;
    frame.y = wide ? halfH * 0.04 : halfH * 0.3;
    frame.dist = dist; frame.shift = wide ? 19 : 11; frame.zoom = wide ? 0 : 0.3;
  }

  let target = 0, shown = -1, px = 0, py = 0, tpx = 0, tpy = 0, running = false, last = performance.now(), first = true;
  function progress() {
    if (reduce) return 1;
    const r = section.getBoundingClientRect(), span = r.height - window.innerHeight;
    return span > 0 ? clamp(-r.top / span) : 1;
  }
  function tickClock(now) {
    const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    hourH.rotation.z = -h / 12 * TAU;
    minH.rotation.z = -m / 60 * TAU;
    const beat = Math.floor(s * 8) / 8;                     // 28,800 vibrations an hour: eight steps a second
    smallSec.rotation.z = -beat / 60 * TAU;
    fourth.rotation.z = -beat / 60 * TAU;
    esc.rotation.z = Math.floor(now / 125) / 40 * TAU;
    balance.rotation.z = reduce ? 0 : 4.1 * Math.sin(now / 1000 * TAU * 4);
    wheels.forEach(function (w) { if (w.speed) w.g.rotation.z = now / 1000 * w.speed; });
  }
  // The movement in the "Seen by Nate" section: the same model, drawn into a corner of the same WebGL canvas and copied across.
  const gearBox = document.querySelector('.gears'), gearCv = gearBox && gearBox.querySelector('canvas');
  const gearCtx = gearCv && !reduce ? gearCv.getContext('2d') : null;
  const gearCam = new THREE.PerspectiveCamera(22, 1, 10, 500);
  const size = new THREE.Vector2();
  function drawGears(now) {
    const t = now / 1000, dpr = renderer.getPixelRatio();
    renderer.getSize(size);
    const css = Math.min(gearBox.clientWidth, size.x, size.y), px2 = Math.round(css * dpr);
    if (!px2) return;
    if (gearCv.width !== px2) gearCv.width = gearCv.height = px2;
    // much faster than a real watch, so the eye can follow the train from the barrel to the balance
    const spin = [0.35, -0.6, 0.9, -1.6, -0.5, 0.7];
    wheels.forEach(function (w, i) { w.g.rotation.z = t * spin[i]; });
    barrel.rotation.z = -t * 0.18; ratchet.rotation.z = -t * 0.18; colW.rotation.z = t * 0.25;
    balance.rotation.z = 2.2 * Math.sin(t * TAU * 0.8);
    fork.rotation.z = 0.12 * Math.sign(Math.sin(t * TAU * 0.8));
    const hidden = W.children.filter(function (o) { return o !== mv && o !== rimG && o.visible; });
    hidden.forEach(function (o) { o.visible = false; });
    rimG.visible = true;
    const mp = mv.position.clone(), mr = mv.rotation.z;
    mv.position.set(0, 0, 0); mv.rotation.z = 0;
    pivot.position.set(0, 0, 0);
    W.rotation.set(-0.16 + 0.05 * Math.sin(t * 0.4), 0.14 * Math.sin(t * 0.3), 0);
    gearCam.position.set(0, 0, 100);
    renderer.setViewport(0, 0, css, css); renderer.setScissor(0, 0, css, css); renderer.setScissorTest(true);
    scene.environment = gearEnv; scene.environmentIntensity = 0.6;
    renderer.render(scene, gearCam);
    scene.environment = stageEnv; scene.environmentIntensity = 1;
    gearCtx.clearRect(0, 0, px2, px2);
    gearCtx.drawImage(canvas, 0, canvas.height - px2, px2, px2, 0, 0, px2, px2);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, size.x, size.y);
    hidden.forEach(function (o) { o.visible = true; });
    rimG.visible = false;
    mv.position.copy(mp); mv.rotation.z = mr;
    barrel.rotation.z = ratchet.rotation.z = colW.rotation.z = fork.rotation.z = 0;
    gearBox.classList.add('live');
  }
  const seen = { stage: true, gears: false };
  function frameLoop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    target = progress();
    shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.exp(-dt * 7));
    px += (tpx - px) * (1 - Math.exp(-dt * 3)); py += (tpy - py) * (1 - Math.exp(-dt * 3));
    if (seen.gears) drawGears(now);
    if (!seen.stage) { requestAnimationFrame(frameLoop); return; }
    leaving = reduce ? 0 : clamp(1 - section.getBoundingClientRect().bottom / window.innerHeight);
    assemble(shown);
    tickClock(now);
    renderer.render(scene, camera);
    if (first) { first = false; section.classList.add('ready'); }
    requestAnimationFrame(frameLoop);
  }
  function run(on) { if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(frameLoop); } else if (!on) running = false; }

  fit();
  window.addEventListener('resize', fit);
  if (!reduce) section.addEventListener('pointermove', function (e) {
    const r = section.getBoundingClientRect();
    tpx = ((e.clientX - r.left) / r.width - 0.5) * 0.12; tpy = ((e.clientY - r.top) / window.innerHeight - 0.5) * 0.08;
  });
  function watchFor(el, key) {
    new IntersectionObserver(function (es) { seen[key] = es[es.length - 1].isIntersecting; run(seen.stage || seen.gears); }).observe(el);
  }
  watchFor(section, 'stage');
  if (gearCtx) watchFor(gearBox, 'gears');
  run(true);
}
