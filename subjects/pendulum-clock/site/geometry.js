// Procedural 3D horological geometry, PBR materials, studio lighting env map,
// dial canvas texture, and assembled movement hierarchy.

import * as THREE from './vendor/three.module.js';
import { CLOCK, L_NOMINAL } from './physics.js';

// Build a warm workshop light-box PMREM environment map with zero external assets.
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#1d140e');

  const panelGeo = new THREE.PlaneGeometry(1, 1);
  const addPanel = (color, intensity, pos, scale, lookAt = [0, 0, 0]) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(panelGeo, mat);
    m.position.set(...pos);
    m.scale.set(...scale);
    m.lookAt(...lookAt);
    envScene.add(m);
  };

  // Warm overhead softbox + warm brass right fill + cool-teal left rim for Atlas harmony
  addPanel('#fff1d6', 2.8, [0, 10, 4], [14, 10, 1]);
  addPanel('#ffd39b', 1.9, [11, 2, 7], [10, 12, 1]);
  addPanel('#9ed7cd', 1.35, [-11, 3, 5], [9, 10, 1]);
  addPanel('#7b5234', 1.0, [0, -9, 3], [16, 12, 1]);
  addPanel('#f6d7a6', 1.2, [0, 4, -10], [12, 8, 1]);

  const target = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  panelGeo.dispose();
  envScene.traverse((o) => {
    if (o.material) o.material.dispose();
  });
  return target.texture;
}

// Create subtle procedural walnut wood-grain texture.
function createWalnutTexture() {
  const w = 256;
  const h = 512;
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const g = cv.getContext('2d');
  g.fillStyle = '#4e3120';
  g.fillRect(0, 0, w, h);

  for (let x = 0; x < w; x++) {
    const wave =
      Math.sin(x * 0.17) * 0.5 +
      Math.sin(x * 0.063 + 1.2) * 0.35 +
      Math.sin(x * 0.39 + 0.5) * 0.15;
    const shade = Math.round(wave * 18);
    g.fillStyle = `rgb(${78 + shade}, ${49 + Math.round(shade * 0.65)}, ${32 + Math.round(shade * 0.45)})`;
    g.fillRect(x, 0, 1, h);
  }
  // Fine horizontal pores
  g.fillStyle = 'rgba(26, 14, 8, 0.18)';
  for (let i = 0; i < 160; i++) {
    const x = (i * 53) % w;
    const y = (i * 97) % h;
    g.fillRect(x, y, 2, 10 + (i % 14));
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// High-resolution enamel clock face with minute track, numerals, and 12 o'clock seconds sub-dial.
function createDialTexture() {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;
  const rEdge = size * 0.48;
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const g = cv.getContext('2d');

  // Warm ivory enamel background with gentle radial depth
  const grad = g.createRadialGradient(cx, cy - 30, 40, cx, cy, size * 0.52);
  grad.addColorStop(0, '#f8f0dc');
  grad.addColorStop(0.75, '#efe2c3');
  grad.addColorStop(1, '#d8c59e');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
  g.fill();

  // Outer brass-tinted ring & railway minute track
  g.strokeStyle = '#2d1e14';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(cx, cy, rEdge * 0.94, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 2.5;
  g.beginPath();
  g.arc(cx, cy, rEdge * 0.885, 0, Math.PI * 2);
  g.stroke();

  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const r0 = rEdge * (isHour ? 0.855 : 0.885);
    const r1 = rEdge * 0.94;
    g.strokeStyle = '#2a1b12';
    g.lineWidth = isHour ? 6 : 2.5;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    g.stroke();
  }

  // Hour numerals (bold serif, easy to read at 3/4 view)
  g.fillStyle = '#23160f';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '600 66px Georgia, "Times New Roman", serif';
  for (let h = 1; h <= 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    const rn = rEdge * 0.725;
    g.fillText(String(h), cx + Math.cos(a) * rn, cy + Math.sin(a) * rn + 3);
  }

  // Seconds sub-dial aligned directly with the Escape Arbor (0, +1.72)
  const subScale = (size * 0.5) / CLOCK.dialRadius;
  const sx = cx;
  const sy = cy - CLOCK.arbors.escape.y * subScale;
  const sr = 0.78 * subScale;

  g.fillStyle = '#efe1bf';
  g.beginPath();
  g.arc(sx, sy, sr, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#6c5236';
  g.lineWidth = 2.5;
  g.stroke();
  g.strokeStyle = '#2d1e14';
  g.lineWidth = 1.6;
  g.beginPath();
  g.arc(sx, sy, sr * 0.88, 0, Math.PI * 2);
  g.stroke();

  for (let s = 0; s < 60; s++) {
    const a = (s / 60) * Math.PI * 2 - Math.PI / 2;
    const major = s % 5 === 0;
    g.lineWidth = major ? 3 : 1.3;
    g.beginPath();
    g.moveTo(sx + Math.cos(a) * sr * (major ? 0.77 : 0.82), sy + Math.sin(a) * sr * (major ? 0.77 : 0.82));
    g.lineTo(sx + Math.cos(a) * sr * 0.88, sy + Math.sin(a) * sr * 0.88);
    g.stroke();
  }
  g.font = '600 22px Georgia, "Times New Roman", serif';
  g.fillStyle = '#2b1c13';
  const labels = [
    [0, '60'],
    [15, '15'],
    [30, '30'],
    [45, '45'],
  ];
  for (const [sec, txt] of labels) {
    const a = (sec / 60) * Math.PI * 2 - Math.PI / 2;
    g.fillText(txt, sx + Math.cos(a) * sr * 0.58, sy + Math.sin(a) * sr * 0.58 + 1);
  }

  // Subtle engraving at bottom
  g.font = '500 24px Inter, system-ui, sans-serif';
  g.fillStyle = '#5c4630';
  g.fillText('SECONDS BEAT', cx, cy + rEdge * 0.41);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.center.set(0.5, 0.5);
  tex.rotation = Math.PI / 2;
  return tex;
}

// Create an extruded spur gear with tooth 0 centered on +X (local angle 0).
export function createGearGeometry(teeth, module, thickness, opts = {}) {
  const rp = (module * teeth) / 2;
  const rOut = rp + 0.82 * module;
  const rRoot = Math.max(0.06, rp - 1.04 * module);
  const pitch = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    const aRootL = a - 0.30 * pitch;
    const aTipL = a - 0.16 * pitch;
    const aTipR = a + 0.16 * pitch;
    const aRootR = a + 0.30 * pitch;
    const aVal = a + 0.50 * pitch;

    const p = (r, ang) => [r * Math.cos(ang), r * Math.sin(ang)];
    if (i === 0) shape.moveTo(...p(rRoot, aRootL));
    else shape.lineTo(...p(rRoot, aRootL));
    shape.lineTo(...p(rOut, aTipL));
    shape.lineTo(...p(rOut, aTipR));
    shape.lineTo(...p(rRoot, aRootR));
    shape.lineTo(...p(rRoot, aVal));
  }
  shape.closePath();

  // Arbor hole
  const bore = opts.bore ?? Math.min(0.06, rRoot * 0.32);
  if (bore > 0.015) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, bore, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  // Spoke cutouts on larger wheels so gears read unmistakably as clockwork
  const spokeCount = opts.spokes ?? (rp > 0.5 ? 5 : 0);
  if (spokeCount > 0) {
    const rInner = opts.hubRadius ?? Math.max(bore + 0.08, rp * 0.24);
    const rOuterCut = rRoot - (opts.rimWidth ?? Math.max(0.08, rp * 0.11));
    if (rOuterCut - rInner > 0.12) {
      const sector = (Math.PI * 2) / spokeCount;
      const halfGap = sector * 0.34;
      for (let s = 0; s < spokeCount; s++) {
        const c = s * sector;
        const cut = new THREE.Path();
        const a0 = c - halfGap;
        const a1 = c + halfGap;
        const segs = 10;
        for (let k = 0; k <= segs; k++) {
          const ang = a0 + (a1 - a0) * (k / segs);
          const x = rOuterCut * Math.cos(ang);
          const y = rOuterCut * Math.sin(ang);
          if (k === 0) cut.moveTo(x, y);
          else cut.lineTo(x, y);
        }
        for (let k = segs; k >= 0; k--) {
          const ang = a0 + (a1 - a0) * (k / segs) * 0.92 + (a1 - a0) * 0.04;
          cut.lineTo(rInner * Math.cos(ang), rInner * Math.sin(ang));
        }
        cut.closePath();
        shape.holes.push(cut);
      }
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: Math.min(0.012, thickness * 0.12),
    bevelSize: Math.min(0.008, module * 0.18),
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// 30-tooth forward-raked Graham escape wheel (rotates CW = negative rotation.z).
export function createEscapeWheelGeometry(teeth, rTip, rRoot, thickness) {
  const pitch = (Math.PI * 2) / teeth;
  const rake = 0.24 * pitch; // tip leans forward in CW (-angle) direction
  const shape = new THREE.Shape();

  for (let i = 0; i < teeth; i++) {
    const base = i * pitch;
    const tipAng = base - rake;
    const undercutRootAng = base + 0.05 * pitch;
    const valleyEndAng = base + 0.56 * pitch;

    const pt = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
    if (i === 0) shape.moveTo(...pt(rTip, tipAng));
    else shape.lineTo(...pt(rTip, tipAng));
    shape.lineTo(...pt(rRoot, undercutRootAng));
    shape.lineTo(...pt(rRoot, valleyEndAng));
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.055, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  const spokes = 5;
  const rIn = 0.17;
  const rOut = rRoot - 0.075;
  const sector = (Math.PI * 2) / spokes;
  for (let s = 0; s < spokes; s++) {
    const c = s * sector;
    const cut = new THREE.Path();
    const a0 = c - sector * 0.37;
    const a1 = c + sector * 0.37;
    for (let k = 0; k <= 10; k++) {
      const ang = a0 + (a1 - a0) * (k / 10);
      if (k === 0) cut.moveTo(rOut * Math.cos(ang), rOut * Math.sin(ang));
      else cut.lineTo(rOut * Math.cos(ang), rOut * Math.sin(ang));
    }
    for (let k = 10; k >= 0; k--) {
      const ang = a0 + (a1 - a0) * (k / 10);
      cut.lineTo(rIn * Math.cos(ang), rIn * Math.sin(ang));
    }
    cut.closePath();
    shape.holes.push(cut);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Deadbeat Graham anchor centered on pivot (0, 0) spanning +/-45 deg to meet escape wheel tips cleanly.
function createAnchorGeometry() {
  const R = CLOCK.anchor.lockRadius; // 0.92 from anchor pivot to escape wheel tangents
  const shape = new THREE.Shape();

  // Trace graceful inverted-U deadbeat anchor arms with locking arcs at radius R
  const pts = [
    [0, 0.24],
    [0.24, 0.16],
    [0.62, -0.14],
    [0.86, -0.46],
    // Right (exit) pallet outer curve -> tip
    [0.77, -0.68],
    [0.68, -0.76],
    // Right impulse bevel facing inward/downward
    [0.58, -0.71],
    [0.60, -0.60],
    // Inner right arm curve back toward hub
    [0.70, -0.43],
    [0.48, -0.20],
    [0.14, -0.05],
    [0, -0.10],
    [-0.14, -0.05],
    [-0.48, -0.20],
    [-0.70, -0.43],
    // Left (entry) pallet inner curve -> tip
    [-0.60, -0.60],
    [-0.58, -0.71],
    // Left impulse bevel
    [-0.68, -0.76],
    [-0.77, -0.68],
    // Left outer arm back to top hub
    [-0.86, -0.46],
    [-0.62, -0.14],
    [-0.24, 0.16],
  ];
  // Scale pallet tips cleanly so tangent point lies right at radius R
  const tipDist = Math.hypot(0.65, 0.65);
  const k = R / tipDist;
  shape.moveTo(pts[0][0] * k, pts[0][1] * k);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0] * k, pts[i][1] * k);
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.055, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.07);
  return geo;
}

// Ratchet wheel with directional sawtooth notches for one-way winding.
function createRatchetGeometry(teeth, rOut, rRoot, thickness) {
  const pitch = (Math.PI * 2) / teeth;
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    const x0 = rRoot * Math.cos(a);
    const y0 = rRoot * Math.sin(a);
    const x1 = rOut * Math.cos(a + 0.08 * pitch);
    const y1 = rOut * Math.sin(a + 0.08 * pitch);
    const x2 = rRoot * Math.cos(a + 0.92 * pitch);
    const y2 = rRoot * Math.sin(a + 0.92 * pitch);
    if (i === 0) shape.moveTo(x0, y0);
    else shape.lineTo(x0, y0);
    shape.lineTo(x1, y1);
    shape.lineTo(x2, y2);
  }
  shape.closePath();
  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.11, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Rounded arched skeletonized movement plate tucked neatly inside the 3.20 dial radius.
function createSkeletonPlateGeometry(thickness) {
  const shape = new THREE.Shape();
  const w = 2.42;
  const yBot = -2.18;
  const yTop = 0.72;
  shape.moveTo(-w, yBot);
  shape.lineTo(w, yBot);
  shape.lineTo(w, yTop);
  shape.absarc(0, yTop, w, 0, Math.PI, false);
  shape.lineTo(-w, yBot);
  shape.closePath();

  // Arched weight-saving window cutouts leaving strong bridges between arbors
  const addWindow = (pts) => {
    const hole = new THREE.Path();
    hole.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) hole.lineTo(pts[i][0], pts[i][1]);
    hole.closePath();
    shape.holes.push(hole);
  };
  addWindow([
    [-1.92, -1.85],
    [-0.5, -1.85],
    [-0.45, -0.58],
    [-1.92, -0.4],
  ]);
  addWindow([
    [0.5, -1.85],
    [1.92, -1.85],
    [1.92, -0.4],
    [0.45, -0.58],
  ]);
  addWindow([
    [-1.9, 0.35],
    [-0.52, 0.52],
    [-0.52, 1.9],
    [-1.6, 1.55],
  ]);
  addWindow([
    [0.52, 0.52],
    [1.9, 0.35],
    [1.6, 1.55],
    [0.52, 1.9],
  ]);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Ornate spade/lancet watchmaker hand pointing straight up (+Y) at rotation.z = 0.
function createHandGeometry(length, baseWidth, tailLength, thickness) {
  const shape = new THREE.Shape();
  shape.moveTo(-baseWidth * 0.7, -tailLength);
  shape.lineTo(baseWidth * 0.7, -tailLength);
  shape.lineTo(baseWidth, 0);
  shape.lineTo(baseWidth * 0.55, length * 0.68);
  shape.lineTo(baseWidth * 1.15, length * 0.77);
  shape.lineTo(0, length);
  shape.lineTo(-baseWidth * 1.15, length * 0.77);
  shape.lineTo(-baseWidth * 0.55, length * 0.68);
  shape.lineTo(-baseWidth, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

// Tag every descendant mesh with a partId for raycasting & group opacity updates.
function tagAssembly(group, partId) {
  group.userData.partId = partId;
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.partId = partId;
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  return group;
}

// Build complete PBR materials and cloneable per-part opacity control.
function createMaterials() {
  const walnutTex = createWalnutTexture();
  const dialTex = createDialTexture();

  const mkStd = (color, metalness, roughness, extra = {}) =>
    new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      transparent: true,
      opacity: 1,
      ...extra,
    });

  return {
    brass: mkStd('#dfb255', 0.86, 0.25),
    brassTrain: mkStd('#d9a94b', 0.85, 0.28),
    brassBob: mkStd('#e6bd62', 0.88, 0.2),
    brassDark: mkStd('#9c773c', 0.8, 0.38),
    copper: mkStd('#e17c47', 0.84, 0.26),
    steel: mkStd('#b2c3cc', 0.88, 0.28),
    bluedSteel: mkStd('#5aa0b5', 0.82, 0.22),
    cord: mkStd('#b99c6e', 0.05, 0.9),
    walnut: mkStd('#ffffff', 0.06, 0.72, { map: walnutTex }),
    dial: new THREE.MeshStandardMaterial({
      map: dialTex,
      roughness: 0.32,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#dceef0',
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    }),
  };
}

// Clone materials per assembly group so fading one assembly never dims another.
function isolateGroupMaterials(group) {
  const cache = new Map();
  const cloneOne = (mat) => {
    if (!cache.has(mat.uuid)) {
      const cloned = mat.clone();
      cloned.userData.baseOpacity = cloned.opacity;
      cache.set(mat.uuid, cloned);
    }
    return cache.get(mat.uuid);
  };
  group.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (obj.userData.ignoreOpacity) return;
    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(cloneOne);
    } else {
      obj.material = cloneOne(obj.material);
    }
  });
  group.userData.materials = Array.from(cache.values());
}

export function buildClockScene() {
  const sharedMats = createMaterials();
  const root = new THREE.Group();
  const parts = {};
  const refs = {};

  // === 1. WALNUT ARCHITECTURAL CASE ===
  const caseGroup = new THREE.Group();
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(7.2, 13.8, 0.35), sharedMats.walnut);
  backPanel.position.set(0, -1.6, -2.0);
  caseGroup.add(backPanel);

  // Side columns
  const colGeo = new THREE.BoxGeometry(0.45, 13.8, 2.2);
  for (const sx of [-3.4, 3.4]) {
    const col = new THREE.Mesh(colGeo, sharedMats.walnut);
    col.position.set(sx, -1.6, -0.95);
    caseGroup.add(col);
  }
  // Top crown molding & bottom plinth
  const topPlinth = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.55, 2.7), sharedMats.walnut);
  topPlinth.position.set(0, 5.4, -0.9);
  caseGroup.add(topPlinth);
  // Simpler pediment bar for clean architectural silhouette
  const crestBar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.65, 2.4), sharedMats.walnut);
  crestBar.position.set(0, 5.9, -0.9);
  caseGroup.add(crestBar);
  const bottomPlinth = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.6, 2.65), sharedMats.walnut);
  bottomPlinth.position.set(0, -8.55, -0.9);
  caseGroup.add(bottomPlinth);

  // Brass bezel ring around dial edge
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(CLOCK.dialRadius + 0.08, 0.14, 18, 64), sharedMats.brass);
  bezel.position.set(0, 0, CLOCK.z.bezel - 0.1);
  caseGroup.add(bezel);

  // Faint crystal glass cover
  const glass = new THREE.Mesh(new THREE.CircleGeometry(CLOCK.dialRadius + 0.02, 64), sharedMats.glass);
  glass.position.set(0, 0, CLOCK.z.bezel);
  glass.userData.ignoreHighlight = true;
  caseGroup.add(glass);

  tagAssembly(caseGroup, 'case');
  isolateGroupMaterials(caseGroup);
  parts.case = caseGroup;
  root.add(caseGroup);

  // === 2. BACK PLATE + PILLARS ===
  const backPlateGroup = new THREE.Group();
  const plateGeo = createSkeletonPlateGeometry(0.14);
  const backPlateMesh = new THREE.Mesh(plateGeo, sharedMats.brassDark);
  backPlateMesh.position.set(0, 0, CLOCK.z.backPlate);
  backPlateGroup.add(backPlateMesh);

  // Four corner spacing pillars joining back and front plates
  const pillarLen = CLOCK.z.frontPlate - CLOCK.z.backPlate;
  const pillarGeo = new THREE.CylinderGeometry(0.13, 0.13, pillarLen, 20);
  pillarGeo.rotateX(Math.PI / 2);
  const pillarZ = (CLOCK.z.backPlate + CLOCK.z.frontPlate) / 2;
  for (const [px, py] of [
    [-2.1, -1.9],
    [2.1, -1.9],
    [-1.95, 1.48],
    [1.95, 1.48],
  ]) {
    const pillar = new THREE.Mesh(pillarGeo, sharedMats.brass);
    pillar.position.set(px, py, pillarZ);
    backPlateGroup.add(pillar);
  }
  // Brass pivot jewel/bushing collars at arbor positions on back plate
  const bushGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.2, 20);
  bushGeo.rotateX(Math.PI / 2);
  for (const arbor of Object.values(CLOCK.arbors)) {
    const b = new THREE.Mesh(bushGeo, sharedMats.steel);
    b.position.set(arbor.x, arbor.y, CLOCK.z.backPlate + 0.04);
    backPlateGroup.add(b);
  }

  tagAssembly(backPlateGroup, 'backPlate');
  isolateGroupMaterials(backPlateGroup);
  parts.backPlate = backPlateGroup;
  root.add(backPlateGroup);

  // === 3. FRONT PLATE ===
  const frontPlateGroup = new THREE.Group();
  const frontPlateMesh = new THREE.Mesh(plateGeo, sharedMats.brassDark);
  frontPlateMesh.position.set(0, 0, CLOCK.z.frontPlate);
  frontPlateGroup.add(frontPlateMesh);
  for (const arbor of [CLOCK.arbors.center, CLOCK.arbors.great, CLOCK.arbors.third, CLOCK.arbors.escape]) {
    const b = new THREE.Mesh(bushGeo, sharedMats.steel);
    b.position.set(arbor.x, arbor.y, CLOCK.z.frontPlate + 0.04);
    frontPlateGroup.add(b);
  }
  // 4 slender dial feet / pillars
  const footGeo = new THREE.CylinderGeometry(0.08, 0.08, CLOCK.z.dial - CLOCK.z.frontPlate, 14);
  footGeo.rotateX(Math.PI / 2);
  for (const [fx, fy] of [
    [-1.85, -1.65],
    [1.85, -1.65],
    [-1.68, 1.48],
    [1.68, 1.48],
  ]) {
    const foot = new THREE.Mesh(footGeo, sharedMats.brass);
    foot.position.set(fx, fy, (CLOCK.z.frontPlate + CLOCK.z.dial) / 2);
    frontPlateGroup.add(foot);
  }
  tagAssembly(frontPlateGroup, 'frontPlate');
  isolateGroupMaterials(frontPlateGroup);
  parts.frontPlate = frontPlateGroup;
  root.add(frontPlateGroup);

  // === 4. PENDULUM ASSEMBLY ===
  const pendulumGroup = new THREE.Group();
  // Suspension bracket anchored to upper frame
  const suspBracket = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, 0.55), sharedMats.brassDark);
  suspBracket.position.set(0, CLOCK.arbors.anchor.y + 0.55, CLOCK.z.pendulum + 0.22);
  pendulumGroup.add(suspBracket);

  // Flexible spring steel ribbon
  const springMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.025), sharedMats.steel);
  springMesh.position.set(0, CLOCK.arbors.anchor.y + 0.32, CLOCK.z.pendulum);
  pendulumGroup.add(springMesh);

  // Pivoting pendulum assembly
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, CLOCK.arbors.anchor.y, CLOCK.z.pendulum);
  pendulumGroup.add(pendulumPivot);

  // Crutch fork connecting anchor pivot down to rod
  const crutchArm = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.72, 12), sharedMats.steel);
  crutchArm.rotation.x = Math.PI / 2;
  crutchArm.position.set(0, -0.05, 0.34);
  pendulumPivot.add(crutchArm);

  // Scalable rod group (pivot at y=0, extends along -Y)
  const rodLengthBase = 7.4; // visual length matching L_NOMINAL = 0.99362 m
  const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 1, 16), sharedMats.steel);
  rodMesh.position.set(0, -0.5, 0);
  const rodHolder = new THREE.Group();
  rodHolder.add(rodMesh);
  rodHolder.scale.set(1, rodLengthBase, 1);
  pendulumPivot.add(rodHolder);

  // Turned lenticular brass bob
  const bobGroup = new THREE.Group();
  bobGroup.position.set(0, -rodLengthBase, 0);
  const bobGeo = new THREE.SphereGeometry(0.95, 36, 24);
  bobGeo.scale(1, 1, 0.34);
  const bobMesh = new THREE.Mesh(bobGeo, sharedMats.brassBob);
  bobGroup.add(bobMesh);
  const bobRim = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.05, 14, 48), sharedMats.brass);
  bobGroup.add(bobRim);
  const ratingNut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.24, 16), sharedMats.brassDark);
  ratingNut.position.set(0, -1.1, 0);
  bobGroup.add(ratingNut);
  pendulumPivot.add(bobGroup);

  refs.pendulumPivot = pendulumPivot;
  refs.rodHolder = rodHolder;
  refs.bobGroup = bobGroup;
  refs.bobMesh = bobMesh;
  refs.setPendulumVisual = (lengthM, massKg = 1.8) => {
    const L = Math.max(0.25, Math.min(1.6, lengthM));
    const visLen = 2.8 + (L / L_NOMINAL) * 5.8; // classic regulator drop inside walnut case
    rodHolder.scale.set(1, visLen, 1);
    bobGroup.position.y = -visLen;
    // Scale bob subtly with mass (cube root of mass ratio for realistic solid disc feel)
    const mScale = Math.pow(Math.max(0.4, massKg) / 1.8, 1 / 3);
    bobGroup.scale.set(mScale, mScale, 0.8 + 0.55 * (mScale - 0.5));
  };
  refs.setPendulumVisual(L_NOMINAL, 1.8);

  tagAssembly(pendulumGroup, 'pendulum');
  isolateGroupMaterials(pendulumGroup);
  parts.pendulum = pendulumGroup;
  root.add(pendulumGroup);

  // === 5. POWER: GREAT WHEEL, WEIGHT DRUM, RATCHET/CLICK, CORD & WEIGHT ===
  const powerGroup = new THREE.Group();
  const gPos = CLOCK.arbors.great;
  const greatArbor = new THREE.Group();
  greatArbor.position.set(gPos.x, gPos.y, 0);
  powerGroup.add(greatArbor);

  const gw = CLOCK.gears.greatWheel;
  const greatWheelMesh = new THREE.Mesh(
    createGearGeometry(gw.teeth, gw.module, gw.thickness, { spokes: 5 }),
    sharedMats.brass
  );
  greatWheelMesh.position.z = CLOCK.z.greatWheel;
  greatArbor.add(greatWheelMesh);

  // Grooved brass drum coaxial with Great Wheel
  const drumGeo = new THREE.CylinderGeometry(CLOCK.drum.radius, CLOCK.drum.radius, 0.42, 32);
  drumGeo.rotateX(Math.PI / 2);
  const drumMesh = new THREE.Mesh(drumGeo, sharedMats.brassDark);
  drumMesh.position.z = CLOCK.z.drum;
  greatArbor.add(drumMesh);

  // Wound cord grooves on drum surface
  const wrapGeo = new THREE.TorusGeometry(CLOCK.drum.radius + 0.015, 0.025, 8, 32);
  for (let i = -3; i <= 3; i++) {
    const wRing = new THREE.Mesh(wrapGeo, sharedMats.cord);
    wRing.position.z = CLOCK.z.drum + i * 0.05;
    greatArbor.add(wRing);
  }

  // Sawtooth ratchet wheel on front face of drum
  const ratchetMesh = new THREE.Mesh(
    createRatchetGeometry(CLOCK.drum.ratchetTeeth, CLOCK.drum.ratchetRadius, CLOCK.drum.ratchetRadius - 0.1, 0.1),
    sharedMats.steel
  );
  ratchetMesh.position.z = CLOCK.z.drum + 0.25;
  greatArbor.add(ratchetMesh);

  // Spring-loaded pawl click riding on the ratchet wheel
  const clickPivot = new THREE.Group();
  clickPivot.position.set(gPos.x + 0.56, gPos.y + 0.46, CLOCK.z.drum + 0.25);
  const pawlBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.08), sharedMats.steel);
  pawlBody.position.set(-0.2, -0.02, 0);
  clickPivot.add(pawlBody);
  const pawlPin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 12), sharedMats.brass);
  pawlPin.rotation.x = Math.PI / 2;
  clickPivot.add(pawlPin);
  powerGroup.add(clickPivot);

  // Great arbor steel shaft joining back and front plates
  const shaftGeo = new THREE.CylinderGeometry(0.07, 0.07, CLOCK.z.frontPlate - CLOCK.z.backPlate + 0.35, 16);
  shaftGeo.rotateX(Math.PI / 2);
  const greatShaft = new THREE.Mesh(shaftGeo, sharedMats.steel);
  greatShaft.position.set(gPos.x, gPos.y, (CLOCK.z.frontPlate + CLOCK.z.backPlate) / 2);
  powerGroup.add(greatShaft);

  // Hanging cord straight down from LEFT tangent of drum so gravity torque is CCW (+Z)
  const cordX = gPos.x - CLOCK.drum.radius;
  const cordTopY = gPos.y;
  const cordZ = CLOCK.z.drum;
  const cordMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 10), sharedMats.cord);
  powerGroup.add(cordMesh);

  // Heavy turned brass drive weight
  const weightGroup = new THREE.Group();
  const wCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(CLOCK.drum.weightRadius, CLOCK.drum.weightRadius, CLOCK.drum.weightHeight, 28),
    sharedMats.brassBob
  );
  weightGroup.add(wCyl);
  const wCapTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.16, 24), sharedMats.brass);
  wCapTop.position.y = CLOCK.drum.weightHeight / 2 + 0.08;
  weightGroup.add(wCapTop);
  const wHook = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 10, 20), sharedMats.steel);
  wHook.position.y = CLOCK.drum.weightHeight / 2 + 0.23;
  weightGroup.add(wHook);
  const wCapBot = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.32, 0.14, 24), sharedMats.brass);
  wCapBot.position.y = -CLOCK.drum.weightHeight / 2 - 0.07;
  weightGroup.add(wCapBot);
  powerGroup.add(weightGroup);

  refs.greatWheel = greatWheelMesh;
  refs.drumMesh = drumMesh;
  refs.ratchetMesh = ratchetMesh;
  refs.clickPivot = clickPivot;
  refs.setWeightY = (y) => {
    const wy = Math.max(CLOCK.drum.bottomY, Math.min(CLOCK.drum.topY, y));
    weightGroup.position.set(cordX, wy, cordZ);
    const hookY = wy + CLOCK.drum.weightHeight / 2 + 0.2;
    const len = Math.max(0.2, cordTopY - hookY);
    cordMesh.position.set(cordX, hookY + len / 2, cordZ);
    cordMesh.scale.set(1, len, 1);
  };
  refs.setWeightY(-3.45);

  tagAssembly(powerGroup, 'power');
  isolateGroupMaterials(powerGroup);
  parts.power = powerGroup;
  root.add(powerGroup);

  // === 6. GOING TRAIN (Center Pinion/Wheel, Third Pinion/Wheel, Escape Pinion) ===
  const goingTrainGroup = new THREE.Group();
  const cPos = CLOCK.arbors.center;
  const tPos = CLOCK.arbors.third;
  const ePos = CLOCK.arbors.escape;

  const cp = CLOCK.gears.centerPinion;
  const centerPinionMesh = new THREE.Mesh(
    createGearGeometry(cp.teeth, cp.module, cp.thickness, { spokes: 0 }),
    sharedMats.steel
  );
  centerPinionMesh.position.set(cPos.x, cPos.y, CLOCK.z.centerPinion);
  goingTrainGroup.add(centerPinionMesh);

  const cw = CLOCK.gears.centerWheel;
  const centerWheelMesh = new THREE.Mesh(
    createGearGeometry(cw.teeth, cw.module, cw.thickness, { spokes: 5 }),
    sharedMats.brassTrain
  );
  centerWheelMesh.position.set(cPos.x, cPos.y, CLOCK.z.centerWheel);
  goingTrainGroup.add(centerWheelMesh);

  // Center steel shaft extends forward through front plate to carry Cannon Pinion + Minute Hand
  const centerShaftLen = CLOCK.z.minuteHand - CLOCK.z.backPlate + 0.2;
  const centerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, centerShaftLen, 16), sharedMats.steel);
  centerShaft.rotation.x = Math.PI / 2;
  centerShaft.position.set(cPos.x, cPos.y, (CLOCK.z.minuteHand + CLOCK.z.backPlate) / 2);
  goingTrainGroup.add(centerShaft);

  const tp = CLOCK.gears.thirdPinion;
  const thirdPinionMesh = new THREE.Mesh(
    createGearGeometry(tp.teeth, tp.module, tp.thickness, { spokes: 0 }),
    sharedMats.steel
  );
  thirdPinionMesh.position.set(tPos.x, tPos.y, CLOCK.z.thirdPinion);
  goingTrainGroup.add(thirdPinionMesh);

  const tw = CLOCK.gears.thirdWheel;
  const thirdWheelMesh = new THREE.Mesh(
    createGearGeometry(tw.teeth, tw.module, tw.thickness, { spokes: 5 }),
    sharedMats.brassTrain
  );
  thirdWheelMesh.position.set(tPos.x, tPos.y, CLOCK.z.thirdWheel);
  goingTrainGroup.add(thirdWheelMesh);

  const thirdShaft = new THREE.Mesh(shaftGeo, sharedMats.steel);
  thirdShaft.position.set(tPos.x, tPos.y, (CLOCK.z.frontPlate + CLOCK.z.backPlate) / 2);
  goingTrainGroup.add(thirdShaft);

  const ep = CLOCK.gears.escapePinion;
  const escapePinionMesh = new THREE.Mesh(
    createGearGeometry(ep.teeth, ep.module, ep.thickness, { spokes: 0 }),
    sharedMats.steel
  );
  escapePinionMesh.position.set(ePos.x, ePos.y, CLOCK.z.escapePinion);
  goingTrainGroup.add(escapePinionMesh);

  refs.centerPinion = centerPinionMesh;
  refs.centerWheel = centerWheelMesh;
  refs.thirdPinion = thirdPinionMesh;
  refs.thirdWheel = thirdWheelMesh;
  refs.escapePinion = escapePinionMesh;

  tagAssembly(goingTrainGroup, 'goingTrain');
  isolateGroupMaterials(goingTrainGroup);
  parts.goingTrain = goingTrainGroup;
  root.add(goingTrainGroup);

  // === 7. ESCAPEMENT (Copper Escape Wheel + Deadbeat Anchor + Force Cues) ===
  const escapementGroup = new THREE.Group();
  const ew = CLOCK.gears.escapeWheel;
  const escapeWheelMesh = new THREE.Mesh(
    createEscapeWheelGeometry(ew.teeth, ew.rTip, ew.rRoot, ew.thickness),
    sharedMats.copper
  );
  escapeWheelMesh.position.set(ePos.x, ePos.y, CLOCK.z.escapeWheel);
  escapementGroup.add(escapeWheelMesh);

  // Escape arbor extending through front plate to carry seconds hand
  const escapeShaftLen = CLOCK.z.secondsHand - CLOCK.z.backPlate + 0.14;
  const escapeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, escapeShaftLen, 16), sharedMats.steel);
  escapeShaft.rotation.x = Math.PI / 2;
  escapeShaft.position.set(ePos.x, ePos.y, (CLOCK.z.secondsHand + CLOCK.z.backPlate) / 2);
  escapementGroup.add(escapeShaft);

  // Deadbeat Anchor pivoted at (0, anchor.pivotY, z.anchor)
  const anchorGroup = new THREE.Group();
  anchorGroup.position.set(CLOCK.arbors.anchor.x, CLOCK.arbors.anchor.y, CLOCK.z.anchor);
  const anchorMesh = new THREE.Mesh(createAnchorGeometry(), sharedMats.copper);
  anchorGroup.add(anchorMesh);
  const anchorArbor = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.78, 16), sharedMats.steel);
  anchorArbor.rotation.x = Math.PI / 2;
  anchorArbor.position.z = -0.26;
  anchorGroup.add(anchorArbor);
  escapementGroup.add(anchorGroup);

  // 3D Force cue halos near left (entry) and right (exit) pallet tips (toggled in Chapter 4)
  const cueGeo = new THREE.RingGeometry(0.11, 0.185, 24);
  const leftCueMat = new THREE.MeshBasicMaterial({
    color: '#eda25e',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const rightCueMat = leftCueMat.clone();
  const leftCue = new THREE.Mesh(cueGeo, leftCueMat);
  leftCue.position.set(-0.66, ePos.y + 0.65, CLOCK.z.escapeWheel + 0.11);
  leftCue.userData.ignoreOpacity = true;
  leftCue.userData.ignoreHighlight = true;
  const rightCue = new THREE.Mesh(cueGeo, rightCueMat);
  rightCue.position.set(0.66, ePos.y + 0.65, CLOCK.z.escapeWheel + 0.11);
  rightCue.userData.ignoreOpacity = true;
  rightCue.userData.ignoreHighlight = true;
  escapementGroup.add(leftCue, rightCue);

  refs.escapeWheel = escapeWheelMesh;
  refs.anchorGroup = anchorGroup;
  refs.leftCue = leftCue;
  refs.rightCue = rightCue;

  tagAssembly(escapementGroup, 'escapement');
  isolateGroupMaterials(escapementGroup);
  parts.escapement = escapementGroup;
  root.add(escapementGroup);

  // === 8. MOTION WORK (12:1 reduction behind the dial) ===
  const motionGroup = new THREE.Group();
  const mPos = CLOCK.arbors.minute;

  const canP = CLOCK.gears.cannonPinion;
  const cannonPinionMesh = new THREE.Mesh(
    createGearGeometry(canP.teeth, canP.module, canP.thickness, { spokes: 0 }),
    sharedMats.steel
  );
  cannonPinionMesh.position.set(cPos.x, cPos.y, CLOCK.z.cannonPinion);
  motionGroup.add(cannonPinionMesh);

  const mw = CLOCK.gears.minuteWheel;
  const minuteWheelMesh = new THREE.Mesh(
    createGearGeometry(mw.teeth, mw.module, mw.thickness, { spokes: 4 }),
    sharedMats.brass
  );
  minuteWheelMesh.position.set(mPos.x, mPos.y, CLOCK.z.minuteWheel);
  motionGroup.add(minuteWheelMesh);

  const mp = CLOCK.gears.minutePinion;
  const minutePinionMesh = new THREE.Mesh(
    createGearGeometry(mp.teeth, mp.module, mp.thickness, { spokes: 0 }),
    sharedMats.steel
  );
  minutePinionMesh.position.set(mPos.x, mPos.y, CLOCK.z.minutePinion);
  motionGroup.add(minutePinionMesh);

  const minStud = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.9, 14), sharedMats.steel);
  minStud.rotation.x = Math.PI / 2;
  minStud.position.set(mPos.x, mPos.y, 1.12);
  motionGroup.add(minStud);

  const hw = CLOCK.gears.hourWheel;
  const hourWheelMesh = new THREE.Mesh(
    createGearGeometry(hw.teeth, hw.module, hw.thickness, { spokes: 4, bore: 0.105 }),
    sharedMats.brass
  );
  hourWheelMesh.position.set(cPos.x, cPos.y, CLOCK.z.hourWheel);
  motionGroup.add(hourWheelMesh);

  // Hollow hour sleeve wrapping around the center minute shaft up to the hour hand
  const sleeveLen = CLOCK.z.hourHand - CLOCK.z.hourWheel;
  const hourSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, sleeveLen, 20, 1, false),
    sharedMats.brassDark
  );
  hourSleeve.rotation.x = Math.PI / 2;
  hourSleeve.position.set(cPos.x, cPos.y, CLOCK.z.hourWheel + sleeveLen / 2);
  motionGroup.add(hourSleeve);

  refs.cannonPinion = cannonPinionMesh;
  refs.minuteWheel = minuteWheelMesh;
  refs.minutePinion = minutePinionMesh;
  refs.hourWheel = hourWheelMesh;
  refs.hourSleeve = hourSleeve;

  tagAssembly(motionGroup, 'motionWork');
  isolateGroupMaterials(motionGroup);
  parts.motionWork = motionGroup;
  root.add(motionGroup);

  // === 9. ENAMEL DIAL ===
  const dialGroup = new THREE.Group();
  const dialDisc = new THREE.Mesh(new THREE.CylinderGeometry(CLOCK.dialRadius, CLOCK.dialRadius, 0.08, 64), [
    sharedMats.brass,
    sharedMats.dial,
    sharedMats.brassDark,
  ]);
  dialDisc.rotation.x = Math.PI / 2;
  dialDisc.position.set(0, 0, CLOCK.z.dial);
  dialGroup.add(dialDisc);

  refs.dialDisc = dialDisc;
  tagAssembly(dialGroup, 'dial');
  isolateGroupMaterials(dialGroup);
  parts.dial = dialGroup;
  root.add(dialGroup);

  // === 10. HANDS (Hour, Seconds Sub-Dial, Minute) ===
  const handsGroup = new THREE.Group();
  const hourHandMesh = new THREE.Mesh(createHandGeometry(1.75, 0.115, 0.34, 0.05), sharedMats.bluedSteel);
  hourHandMesh.position.set(0, 0, CLOCK.z.hourHand);
  handsGroup.add(hourHandMesh);

  const minuteHandMesh = new THREE.Mesh(createHandGeometry(2.65, 0.088, 0.44, 0.05), sharedMats.bluedSteel);
  minuteHandMesh.position.set(0, 0, CLOCK.z.minuteHand);
  handsGroup.add(minuteHandMesh);

  const secondsHandMesh = new THREE.Mesh(createHandGeometry(0.66, 0.03, 0.18, 0.035), sharedMats.copper);
  secondsHandMesh.position.set(ePos.x, ePos.y, CLOCK.z.secondsHand);
  handsGroup.add(secondsHandMesh);

  // Center collet nut & seconds collet
  const centerNut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 20), sharedMats.brass);
  centerNut.rotation.x = Math.PI / 2;
  centerNut.position.set(0, 0, CLOCK.z.minuteHand + 0.06);
  handsGroup.add(centerNut);
  const secNut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 16), sharedMats.brass);
  secNut.rotation.x = Math.PI / 2;
  secNut.position.set(ePos.x, ePos.y, CLOCK.z.secondsHand + 0.04);
  handsGroup.add(secNut);

  refs.hourHand = hourHandMesh;
  refs.minuteHand = minuteHandMesh;
  refs.secondsHand = secondsHandMesh;

  tagAssembly(handsGroup, 'hands');
  isolateGroupMaterials(handsGroup);
  parts.hands = handsGroup;
  root.add(handsGroup);

  return { root, parts, refs };
}
