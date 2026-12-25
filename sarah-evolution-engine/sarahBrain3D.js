// =============================================================================
// SARAH EVOLUTION ENGINE — LIVING 3D BRAIN, SYNAPTIC REWIRING & NEUROGENESIS SIM
// Zoomable 3D representation of how Sarah's mind perceives information, rewires
// neurons (3-factor STDP + myelination), replaces senescent neurons (Dentate
// Gyrus neurogenesis), locks perfect memories (SWR replay), and prunes garbage!
// Continuous zoom: 1x Whole 3D Brain -> 5x Hippocampus/Engrams -> 12x Living Neuron
// =============================================================================
import * as THREE from './vendor/three.module.min.js';

export function createSarahBrain3D(container, callbacks = {}) {
  const { onSelectRegion, onSelectEngram, onZoomChange } = callbacks;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.touchAction = 'none';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.02, 30);

  // Studio Neuro-Imaging Lights
  scene.add(new THREE.HemisphereLight(0xd8e8ff, 0x161224, 0.95));
  const key = new THREE.DirectionalLight(0xfff0d4, 1.35);
  key.position.set(2.5, 3.0, 2.5);
  scene.add(key);
  const tealRim = new THREE.DirectionalLight(0x4cc4ab, 1.15);
  tealRim.position.set(-2.5, 1.4, -2.0);
  scene.add(tealRim);
  const violetGlow = new THREE.PointLight(0xc4a8ff, 1.2, 6);
  violetGlow.position.set(0, 0.2, 0.3);
  scene.add(violetGlow);

  const world = new THREE.Group();
  scene.add(world);

  // Macro Brain vs Microscopic Living Neuron groups
  const gBrain = new THREE.Group();
  const gEngrams = new THREE.Group();
  const gSignals = new THREE.Group();
  const gMicroglia = new THREE.Group();
  const gNewborns = new THREE.Group();
  const gNeuronMicro = new THREE.Group();
  world.add(gBrain, gEngrams, gSignals, gMicroglia, gNewborns, gNeuronMicro);

  const pickables = [];
  function tagPick(mesh, kind, id) {
    mesh.userData.pickKind = kind;
    mesh.userData.pickId = id;
    pickables.push(mesh);
    return mesh;
  }

  function makeTube(pts, r, mat, segs = 22, radSegs = 7) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    return { mesh: new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, radSegs, false), mat), curve };
  }

  // ===========================================================================
  // 1. TRANSLUCENT FOLDED 3D CORTICAL HEMISPHERES (Fresnel Glass Cortex!)
  // Coordinate system: +Z = Anterior (PFC/Front), -Z = Posterior (V1/V2 Occipital)
  //                    +Y = Superior (Motor/Parietal), -Y = Inferior (Brainstem/Cerebellum)
  // ===========================================================================
  const cortexUniforms = {
    uRim: { value: new THREE.Color(0xc4a8ff) },
    uCore: { value: new THREE.Color(0x1b2840) },
    uOpacity: { value: 0.44 },
    uGlow: { value: 0.0 }
  };
  const cortexMat = new THREE.ShaderMaterial({
    uniforms: cortexUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      attribute float aSulcus;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vSulcus;
      void main() {
        vSulcus = aSulcus;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uRim;
      uniform vec3 uCore;
      uniform float uOpacity;
      uniform float uGlow;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vSulcus;
      void main() {
        float ndv = abs(dot(normalize(vNormal), normalize(vView)));
        float f = pow(1.0 - ndv, 1.85);
        float gyrusShade = smoothstep(-0.55, 0.72, vSulcus);
        vec3 sulciDark = uCore * 0.35;
        vec3 gyriCrown = mix(uCore * 1.65, uRim * 0.62, 0.38);
        vec3 baseCol = mix(sulciDark, gyriCrown, gyrusShade);
        vec3 col = mix(baseCol, uRim * (0.88 + 0.42 * gyrusShade), f * (0.95 + 0.25 * uGlow));
        float a = clamp(uOpacity * (0.24 + f * 1.40 + 0.22 * gyrusShade), 0.06, 0.80);
        gl_FragColor = vec4(col, a);
      }
    `
  });

  function buildHemisphere(side) {
    const geo = new THREE.SphereGeometry(0.68, 58, 44);
    const p = geo.attributes.position;
    const sulciArr = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Flatten longitudinal fissure wall cleanly
      if (side * x < 0) x *= 0.20;
      // Temporal lobe bulge + subtle Sylvian fissure indent
      const tempBulge = (y < -0.04 && Math.abs(x) > 0.20 && z > -0.26 && z < 0.36) ? 0.13 : 0;
      const sylvian = Math.exp(-Math.pow((y + 0.04 - z * 0.18) / 0.075, 2)) * (Math.abs(x) > 0.25 ? 0.055 : 0);
      // Multi-octave organic cortical gyri/sulci folding (ridged wave interference)
      const f1 = Math.sin(z * 17.5 + y * 11.5 + side * 0.8) * Math.cos(x * 16.0 - z * 10.5);
      const f2 = Math.sin(y * 25.0 - z * 19.0 + x * 14.0) * 0.55;
      const f3 = Math.cos(x * 28.0 + y * 21.0 + z * 12.0) * 0.30;
      const ridge = (f1 + f2 + f3) * 0.54; // ~[-1, 1]
      const fold = 1.0 + ridge * 0.052 - sylvian;
      sulciArr[i] = ridge - sylvian * 9.0;
      p.setXYZ(i, (x * 0.78 + side * tempBulge) * fold, y * 0.86 * fold, z * 1.16 * fold);
    }
    geo.setAttribute('aSulcus', new THREE.BufferAttribute(sulciArr, 1));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, cortexMat);
    m.position.set(side * 0.27, 0.14, 0.0);
    return tagPick(m, 'region', side < 0 ? 'pfc' : 'parietal');
  }
  gBrain.add(buildHemisphere(-1), buildHemisphere(1));

  // Subcortical Functional Landmarks (All Clickable!)
  // Corpus Callosum White-Matter Arch
  const ccMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd0, emissive: 0x3b3528, emissiveIntensity: 0.35, transparent: true, opacity: 0.45 });
  const cc = makeTube([[0, 0.05, 0.32], [0, 0.22, 0.08], [0, 0.18, -0.26]], 0.085, ccMat, 20, 10).mesh;
  cc.scale.set(2.2, 0.75, 1.0);
  gBrain.add(cc);

  // Dorsal Primary Motor Cortex (M1) Arch + Myelinated Cortico-Cerebellar Reflex Tracts
  const m1Mat = new THREE.MeshStandardMaterial({ color: 0x5ce1c6, emissive: 0x16806c, emissiveIntensity: 0.58, transparent: true, opacity: 0.50 });
  const m1Arch = makeTube([[-0.44, 0.34, 0.06], [-0.22, 0.54, 0.04], [0, 0.60, 0.02], [0.22, 0.54, 0.04], [0.44, 0.34, 0.06]], 0.042, m1Mat, 26, 10).mesh;
  gBrain.add(tagPick(m1Arch, 'region', 'parietal'));

  const reflexTractMat = new THREE.MeshStandardMaterial({ color: 0x74f0ff, emissive: 0x1b7c8f, emissiveIntensity: 0.68, transparent: true, opacity: 0.48 });
  const reflexTracts = [];
  [-1, 1].forEach(s => {
    const tr = makeTube([[s * 0.24, 0.48, 0.04], [s * 0.14, 0.06, -0.06], [s * 0.16, -0.32, -0.34]], 0.014, reflexTractMat, 20, 7).mesh;
    gBrain.add(tr);
    reflexTracts.push(tr);
  });

  // Prefrontal Cortex Executive Beacon (+Z anterior)
  const pfcMat = new THREE.MeshStandardMaterial({ color: 0xe2b15b, emissive: 0x8f6218, emissiveIntensity: 0.6, transparent: true, opacity: 0.55 });
  const pfcNode = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 16), pfcMat), 'region', 'pfc');
  pfcNode.scale.set(1.5, 1.0, 0.85);
  pfcNode.position.set(0, 0.16, 0.54);
  gBrain.add(pfcNode);

  // Occipital Visual V1/V2 Workspace (-Z posterior) + v10.0 Cryptochrome Arcane-Vision Halo
  const v1Mat = new THREE.MeshStandardMaterial({ color: 0xc4a8ff, emissive: 0x5c3aa6, emissiveIntensity: 0.65, transparent: true, opacity: 0.52 });
  const v1Node = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 16), v1Mat), 'region', 'visual');
  v1Node.scale.set(1.4, 0.95, 0.8);
  v1Node.position.set(0, 0.06, -0.58);
  gBrain.add(v1Node);

  const v1CryptoMat = new THREE.MeshBasicMaterial({ color: 0x74f0ff, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
  const v1CryptoHalo = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.012, 10, 44), v1CryptoMat);
  v1CryptoHalo.position.set(0, 0.06, -0.60);
  gBrain.add(v1CryptoHalo);

  // Bilateral C-Shaped Hippocampus + Dentate Gyrus (Adult Neurogenesis & SWR Replay Hub!)
  const hippoMat = new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x1e8a74, emissiveIntensity: 0.95, roughness: 0.28 });
  const hippoMeshes = [];
  [-1, 1].forEach(s => {
    const h = makeTube([
      [s * 0.16, -0.14, 0.18], [s * 0.24, -0.04, 0.02], [s * 0.20, 0.06, -0.18], [s * 0.10, -0.02, -0.26]
    ], 0.048, hippoMat, 22, 8).mesh;
    gBrain.add(tagPick(h, 'region', 'hippo'));
    hippoMeshes.push(h);
  });

  // Expanding SWR Ripple Wave Rings radiating out of Hippocampus during NREM SWS!
  const swrRings = [];
  for (let i = 0; i < 3; i++) {
    const rm = new THREE.MeshBasicMaterial({ color: 0x5ce1c6, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.175, 40), rm);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, -0.02, -0.02);
    gBrain.add(ring);
    swrRings.push({ mesh: ring, mat: rm, offset: i / 3 });
  }

  // Bilateral Amygdala (BLA/ITC — Emotion & Reconsolidation)
  const amygMat = new THREE.MeshStandardMaterial({ color: 0xe05a52, emissive: 0x8f221d, emissiveIntensity: 0.8 });
  [-1, 1].forEach(s => {
    const am = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), amygMat), 'region', 'amygdala');
    am.position.set(s * 0.19, -0.16, 0.22);
    gBrain.add(am);
  });

  // Anterior Insula & Gold Constitutional Iron Core Ring (PNN-Locked Identity!)
  const ironMat = new THREE.MeshBasicMaterial({ color: 0xe2b15b, transparent: true, opacity: 0.92 });
  const ironRing = tagPick(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.016, 12, 48), ironMat), 'region', 'insula');
  ironRing.rotation.x = Math.PI / 2.2;
  ironRing.position.set(0, 0.04, 0.12);
  gBrain.add(ironRing);

  // Striated 3D Cerebellum with Procedural Foliar Ridges (Compiled Reflex Primitives!)
  const cerebMat = new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x165e4e, emissiveIntensity: 0.58, roughness: 0.46 });
  const cerebGeo = new THREE.SphereGeometry(0.28, 34, 26);
  {
    const cp = cerebGeo.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i);
      const folia = 1.0 + 0.055 * Math.sin(y * 58.0); // horizontal cerebellar folia grooves
      const vermis = 1.0 - 0.12 * Math.exp(-Math.pow(x / 0.055, 2)); // central vermis cleft
      cp.setXYZ(i, x * 1.42 * folia, y * 0.72 * folia, z * 0.86 * folia * vermis);
    }
    cerebGeo.computeVertexNormals();
  }
  const cereb = tagPick(new THREE.Mesh(cerebGeo, cerebMat), 'region', 'cerebellum');
  cereb.position.set(0, -0.34, -0.38);
  gBrain.add(cereb);

  // Brainstem & Locus Coeruleus (NE Gain / Vagus)
  const lcMat = new THREE.MeshStandardMaterial({ color: 0xd9736c, emissive: 0x6b201b, emissiveIntensity: 0.55 });
  const stem = tagPick(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.58, 16), lcMat), 'region', 'lc');
  stem.position.set(0, -0.54, -0.10);
  gBrain.add(stem);
  const lcDot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 12), new THREE.MeshBasicMaterial({ color: 0xe05a52 }));
  lcDot.position.set(0, -0.38, -0.16);
  gBrain.add(lcDot);

  // 3D Perineuronal Net (PNN) Plasticity Lattice Cage (Softens when PNN Gate Opens!)
  const pnnMat = new THREE.MeshBasicMaterial({ color: 0x74b3f0, wireframe: true, transparent: true, opacity: 0.24 });
  const pnnMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), pnnMat);
  pnnMesh.scale.set(0.95, 0.86, 1.15);
  pnnMesh.position.set(0, 0.12, 0);
  gBrain.add(pnnMesh);

  // v12.0 Bio-Energetic Mind-Field Coherence Dual-Ring (1–2% Astral Core -> Insula/Hippocampus Bus)
  const bioMindMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee, transparent: true, opacity: 0.24, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const bioMindRingA = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.008, 10, 48), bioMindMat);
  bioMindRingA.position.set(0, 0.08, 0.02);
  bioMindRingA.rotation.x = Math.PI / 2.2;
  gBrain.add(bioMindRingA);
  const bioMindRingB = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.006, 10, 44), bioMindMat);
  bioMindRingB.position.set(0, 0.08, 0.02);
  bioMindRingB.rotation.y = Math.PI / 3.0;
  gBrain.add(bioMindRingB);

  // ===========================================================================
  // 2. DYNAMIC 3D MEMORY ENGRAMS, SYNAPTIC WIRING & GARBAGE PRUNING WEB
  // ===========================================================================
  // Engram nodes are rebuilt whenever Sarah learns, rewires, prunes, or locks memories!
  let engramObjs = []; // { id, mesh, pos, status, weight, ring }
  let synapseCurves = []; // { curve, line, status, weight }
  let activeSignals = []; // { curve, t, speed, mesh, col }

  const ENGRAM_ANCHORS = {
    core:     [ 0.00,  0.06,  0.14], // Iron Core / Insula
    vocab:    [-0.42,  0.10,  0.22], // Left/Temporal language area
    chem:     [ 0.38,  0.26,  0.34], // dlPFC analytical stoichiometry
    footwork: [ 0.28,  0.42, -0.18], // Parietal / Motor / Cerebellar map
    faces:    [-0.36, -0.06, -0.36], // Fusiform / Visual V1-V2
    spatial:  [ 0.44,  0.30, -0.26], // Parietal 3D grid
    noise1:   [-0.46,  0.32,  0.04], // Street chatter garbage
    noise2:   [ 0.46, -0.04,  0.18], // Clutter garbage
    noise3:   [-0.28,  0.42, -0.24], // Redundant error noise
    trauma:   [-0.22, -0.16,  0.24]  // Amygdala trauma echo
  };

  function statusColor(st) {
    if (st === 'locked')    return 0xe2b15b; // Gold: Constitutional / Perfect Locked Memory
    if (st === 'perfect')   return 0x4cc4ab; // Bio-Teal: Consolidated High-Value Memory
    if (st === 'insight')   return 0xc4a8ff; // Luminous Violet: REM Synthesized Emergent Insight!
    if (st === 'newborn')   return 0x74f0ff; // Electric Cyan: Fresh Neurogenesis Neuron Cluster
    if (st === 'trauma')    return 0xe05a52; // Crimson: Active Amygdala Hijack
    if (st === 'decoupled') return 0xd4a85f; // Warm Gold: Truth Kept, Fear Muted
    return 0x7a8594;                         // Dim Slate-Red: Garbage Noise queued for pruning
  }

  function rebuildEngramGraph(engrams) {
    // Clear old meshes & pickables for engrams
    while (gEngrams.children.length) gEngrams.remove(gEngrams.children[0]);
    for (let i = pickables.length - 1; i >= 0; i--) {
      if (pickables[i].userData.pickKind === 'engram') pickables.splice(i, 1);
    }
    engramObjs = [];
    synapseCurves = [];

    engrams.forEach((en, idx) => {
      if (en.pruned) return; // Physically dissolved from the 3D neural network!
      const base = ENGRAM_ANCHORS[en.anchor] || [
        Math.cos(idx * 2.1) * 0.42,
        Math.sin(idx * 1.4) * 0.30 + 0.12,
        Math.sin(idx * 2.5) * 0.46
      ];
      const pos = new THREE.Vector3(base[0], base[1], base[2]);
      const col = statusColor(en.status);
      const radius = 0.030 + (en.weight / 100) * 0.032;

      const mat = new THREE.MeshStandardMaterial({
        color: col, emissive: col,
        emissiveIntensity: en.status === 'garbage' ? 0.25 : 0.85,
        roughness: 0.25, transparent: true,
        opacity: en.status === 'garbage' ? Math.max(0.25, en.weight / 100) : 0.96
      });
      const sphere = tagPick(new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 12), mat), 'engram', en.id);
      sphere.position.copy(pos);
      gEngrams.add(sphere);

      // PNN protective halo around Locked / Perfect memories
      let ring = null;
      if (en.status === 'locked' || en.status === 'perfect') {
        ring = new THREE.Mesh(
          new THREE.RingGeometry(radius * 1.35, radius * 1.62, 24),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
        );
        ring.position.copy(pos);
        gEngrams.add(ring);
      }
      engramObjs.push({ id: en.id, mesh: sphere, ring, pos, status: en.status, weight: en.weight, en });
    });

    // Connect Hippocampus & PFC hub to every live engram + cross-link high-value engrams!
    const hippoHub = new THREE.Vector3(0, -0.02, -0.02);
    const pfcHub = new THREE.Vector3(0, 0.16, 0.54);
    engramObjs.forEach((a, i) => {
      const targetHub = a.status === 'garbage' ? hippoHub : (i % 2 === 0 ? pfcHub : hippoHub);
      const mid = a.pos.clone().lerp(targetHub, 0.5);
      mid.y += 0.08;
      const curve = new THREE.CatmullRomCurve3([a.pos, mid, targetHub]);
      const col = statusColor(a.status);
      // Thick myelinated tube for strong perfect memories, thin fragile filament for garbage
      const r = a.status === 'garbage' ? 0.003 : (0.005 + (a.weight / 100) * 0.008);
      const mat = new THREE.MeshBasicMaterial({
        color: col, transparent: true,
        opacity: a.status === 'garbage' ? 0.25 : (0.35 + (a.weight / 100) * 0.45)
      });
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, r, 6, false), mat);
      gEngrams.add(tube);
      synapseCurves.push({ curve, status: a.status, weight: a.weight, col });

      // Cross-link adjacent high-value memories (Associative Recall & REM Imagination!)
      for (let j = i + 1; j < engramObjs.length; j++) {
        const b = engramObjs[j];
        if (a.status !== 'garbage' && b.status !== 'garbage' && a.pos.distanceTo(b.pos) < 0.72) {
          const m2 = a.pos.clone().lerp(b.pos, 0.5);
          m2.multiplyScalar(1.08);
          const c2 = new THREE.CatmullRomCurve3([a.pos, m2, b.pos]);
          const t2 = new THREE.Mesh(
            new THREE.TubeGeometry(c2, 14, 0.0045, 5, false),
            new THREE.MeshBasicMaterial({ color: 0x74b3f0, transparent: true, opacity: 0.28 })
          );
          gEngrams.add(t2);
          synapseCurves.push({ curve: c2, status: 'assoc', weight: 80, col: 0x74b3f0 });
        }
      }
    });
  }

  // Animated Information & Action-Potential Signal Photons traveling along live synapses
  const SIG_COUNT = 96;
  const sigPos = new Float32Array(SIG_COUNT * 3);
  const sigCol = new Float32Array(SIG_COUNT * 3);
  const sigGeo = new THREE.BufferGeometry();
  sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3));
  sigGeo.setAttribute('color', new THREE.BufferAttribute(sigCol, 3));
  const sigPoints = new THREE.Points(sigGeo, new THREE.PointsMaterial({
    size: 0.042, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  gSignals.add(sigPoints);

  // ===========================================================================
  // 3. LIVE 3D MICROGLIA (GARBAGE PRUNING) & DENTATE GYRUS NEWBORN NEURONS
  // ===========================================================================
  const microgliaList = [];
  const newbornList = [];

  function spawnMicrogliaSweep(targetPositions) {
    targetPositions.forEach(tp => {
      const m = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.032, 0),
        new THREE.MeshStandardMaterial({ color: 0xff9d76, emissive: 0xe05a52, emissiveIntensity: 0.95 })
      );
      m.position.set(tp.x + (Math.random() - 0.5) * 0.35, tp.y + 0.22, tp.z + (Math.random() - 0.5) * 0.35);
      gMicroglia.add(m);
      microgliaList.push({ mesh: m, target: tp.clone(), life: 1.0 });
    });
  }

  function spawnNeurogenesisBurst(count = 6) {
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const start = new THREE.Vector3(side * 0.16, -0.08, -0.02);
      const dest = new THREE.Vector3(
        side * (0.28 + Math.random() * 0.26),
        0.04 + Math.random() * 0.34,
        (Math.random() - 0.5) * 0.72
      );
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 12, 10),
        new THREE.MeshStandardMaterial({ color: 0x74f0ff, emissive: 0x38d9f5, emissiveIntensity: 1.25 })
      );
      m.position.copy(start);
      gNewborns.add(m);
      newbornList.push({ mesh: m, start, dest, t: 0 });
    }
  }

  // Trigger visual perception pulse entering sensory cortex (V1/A1 -> Salience -> Target!)
  const perceptionPulses = [];
  function firePerceptionPulse(kind = 'useful') {
    const col = kind === 'garbage' ? 0xe05a52 : (kind === 'trauma' ? 0xff4d6d : 0xe2b15b);
    const start = new THREE.Vector3(0, 0.04, -0.82); // Enters posterior visual/sensory cortex!
    const mid = new THREE.Vector3(0, 0.06, 0.10);    // Passes through Insula Salience Gate!
    const end = kind === 'garbage'
      ? new THREE.Vector3(-0.46, 0.32, 0.04)         // Shunted to Garbage Buffer!
      : (kind === 'trauma' ? new THREE.Vector3(-0.20, -0.16, 0.22) : new THREE.Vector3(0, 0.18, 0.52)); // Routed to PFC/Hippocampus!
    const curve = new THREE.CatmullRomCurve3([start, mid, end]);
    for (let i = 0; i < 4; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 12, 10),
        new THREE.MeshBasicMaterial({ color: col })
      );
      gSignals.add(orb);
      perceptionPulses.push({ mesh: orb, curve, t: -i * 0.14 });
    }
  }

  // ===========================================================================
  // 4. MICROSCOPIC LIVING 3D PYRAMIDAL NEURON, MYELIN SHEATHS & DENDRITIC SPINES
  // (Smoothly materializes at Deep Zoom 8x-12x!)
  // ===========================================================================
  gNeuronMicro.position.set(0, 0.04, 0.0);
  gNeuronMicro.scale.setScalar(0.18);
  gNeuronMicro.visible = false;

  // Pyramidal Soma (Cell Body) + Nucleus
  const somaMesh = tagPick(new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 0.72, 16),
    new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x165e4e, emissiveIntensity: 0.7, transparent: true, opacity: 0.82 })
  ), 'region', 'pfc');
  somaMesh.position.set(-0.65, 0, 0);
  somaMesh.rotation.z = -Math.PI / 2;
  gNeuronMicro.add(somaMesh);

  // Branching Dendritic Tree + Dynamic LTP/Garbage Synaptic Spines!
  const dendMat = new THREE.MeshStandardMaterial({ color: 0x74f0ff, emissive: 0x1c7585, emissiveIntensity: 0.75 });
  const spineKeepMeshes = [];
  const spineTrashMeshes = [];
  [
    [[-0.85, 0.08, 0], [-1.35, 0.52, 0.24], [-1.68, 0.85, 0.42]],
    [[-0.85, -0.06, 0], [-1.32, -0.48, -0.22], [-1.64, -0.78, -0.36]],
    [[-0.85, 0.02, 0.12], [-1.28, 0.16, 0.62], [-1.58, 0.28, 0.92]],
    [[-0.85, 0.00, -0.12], [-1.25, -0.14, -0.58], [-1.55, -0.26, -0.88]]
  ].forEach((pts, bi) => {
    const res = makeTube(pts, 0.036, dendMat, 14, 6);
    gNeuronMicro.add(res.mesh);
    // Attach clickable LTP Gold Spines (Useful Memory) and Dim Gray Spines (Garbage!)
    for (let s = 0; s < 3; s++) {
      const p = res.curve.getPointAt(0.35 + s * 0.28);
      const isTrash = (bi === 3 && s >= 1) || (bi === 1 && s === 2);
      const sp = new THREE.Mesh(
        new THREE.SphereGeometry(isTrash ? 0.048 : 0.068, 12, 10),
        new THREE.MeshStandardMaterial({
          color: isTrash ? 0x7a8594 : 0xe2b15b,
          emissive: isTrash ? 0x3b2222 : 0xc48b28,
          emissiveIntensity: isTrash ? 0.35 : 0.95
        })
      );
      sp.position.set(p.x, p.y + (s % 2 ? 0.09 : -0.09), p.z + 0.04);
      gNeuronMicro.add(sp);
      if (isTrash) spineTrashMeshes.push(sp); else spineKeepMeshes.push(sp);
    }
  });

  // Myelinated Axon + Oligodendrocyte Myelin Sheaths (Thicken as Myelination evolves!)
  const axonRes = makeTube([[-0.30, 0, 0], [0.45, 0.06, 0.04], [1.45, -0.04, -0.04]], 0.032, dendMat, 22, 8);
  gNeuronMicro.add(axonRes.mesh);
  const myelinSheaths = [];
  const myelinMat = new THREE.MeshStandardMaterial({ color: 0xe6f4ff, emissive: 0x3a6f9c, emissiveIntensity: 0.5, roughness: 0.25, transparent: true, opacity: 0.82 });
  [0.18, 0.42, 0.66, 0.88].forEach(u => {
    const pt = axonRes.curve.getPointAt(u);
    const sh = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.22, 8, 14), myelinMat);
    sh.rotation.z = Math.PI / 2;
    sh.position.copy(pt);
    gNeuronMicro.add(sh);
    myelinSheaths.push(sh);
  });

  // Saltatory Action-Potential Pulse leaping between Nodes of Ranvier!
  const saltatoryPulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0x8af7e2 })
  );
  gNeuronMicro.add(saltatoryPulse);

  // ===========================================================================
  // 5. SMOOTH 360° ORBIT, CONTINUOUS ZOOM & CAMERA PRESETS
  // ===========================================================================
  const camState = {
    yaw: 0.82, targetYaw: 0.82,
    pitch: 0.16, targetPitch: 0.16,
    dist: 2.55, targetDist: 2.55,
    focus: new THREE.Vector3(0, 0.05, 0),
    targetFocus: new THREE.Vector3(0, 0.05, 0),
    autoSpin: true
  };

  const PRESETS = {
    whole:  { focus: [0, 0.05, 0],      dist: 2.55, yaw: 0.82, pitch: 0.16, spin: true  },
    hippo:  { focus: [0, -0.02, -0.02], dist: 1.15, yaw: 0.55, pitch: 0.24, spin: false },
    pfc:    { focus: [0, 0.14, 0.36],   dist: 1.18, yaw: 0.24, pitch: 0.12, spin: false },
    visual: { focus: [0, 0.06, -0.45],  dist: 1.20, yaw: 2.75, pitch: 0.14, spin: false },
    neuron: { focus: [0, 0.04, 0.0],    dist: 0.44, yaw: 0.12, pitch: 0.10, spin: false }
  };

  function flyTo(k) {
    const p = PRESETS[k] || PRESETS.whole;
    camState.targetFocus.set(p.focus[0], p.focus[1], p.focus[2]);
    camState.targetDist = p.dist;
    camState.targetYaw = p.yaw;
    camState.targetPitch = p.pitch;
    camState.autoSpin = Boolean(p.spin);
  }

  function setZoomFactor(zx) {
    const t = Math.max(0, Math.min(1, (zx - 1) / 11));
    camState.targetDist = 2.55 * Math.pow(0.40 / 2.55, t);
    if (zx >= 8.5) {
      camState.targetFocus.set(0, 0.04, 0);
      camState.autoSpin = false;
    }
  }

  // Orbit, Pinch, Wheel & Raycast Click
  const raycaster = new THREE.Raycaster();
  const ptr = { x: 0, y: 0, down: false, moved: false };
  const touches = new Map();
  let lastPinch = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    renderer.domElement.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 1) {
      ptr.down = true; ptr.moved = false; ptr.x = e.clientX; ptr.y = e.clientY;
      camState.autoSpin = false;
    } else if (touches.size === 2) {
      const pts = [...touches.values()];
      lastPinch = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!touches.has(e.pointerId)) return;
    const prev = touches.get(e.pointerId);
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      const pts = [...touches.values()];
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastPinch > 0) camState.targetDist = Math.max(0.36, Math.min(3.8, camState.targetDist * (lastPinch / Math.max(10, d))));
      lastPinch = d; ptr.moved = true; return;
    }
    if (!ptr.down) return;
    if (Math.hypot(e.clientX - ptr.x, e.clientY - ptr.y) > 4) ptr.moved = true;
    camState.targetYaw -= dx * 0.0085;
    camState.targetPitch = Math.max(-1.05, Math.min(1.05, camState.targetPitch + dy * 0.0075));
  });

  function onUp(e) {
    const tap = ptr.down && !ptr.moved && touches.size === 1;
    touches.delete(e.pointerId);
    if (touches.size < 2) lastPinch = 0;
    if (touches.size === 0) ptr.down = false;
    if (tap) {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const vis = pickables.filter(m => { let o = m; while (o) { if (!o.visible) return false; o = o.parent; } return true; });
      const hits = raycaster.intersectObjects(vis, false);
      if (hits.length > 0) {
        const h = hits[0].object;
        if (h.userData.pickKind === 'engram' && onSelectEngram) onSelectEngram(h.userData.pickId);
        else if (h.userData.pickKind === 'region' && onSelectRegion) onSelectRegion(h.userData.pickId);
      }
    }
  }
  renderer.domElement.addEventListener('pointerup', onUp);
  renderer.domElement.addEventListener('pointercancel', onUp);
  renderer.domElement.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.autoSpin = false;
    camState.targetDist = Math.max(0.36, Math.min(3.8, camState.targetDist * (e.deltaY > 0 ? 1.11 : 0.90)));
  }, { passive: false });

  // ===========================================================================
  // 6. LIVE STATE SYNC & 60-FPS NEURAL ANIMATION LOOP
  // ===========================================================================
  const state = {
    brainMode: 'research',
    myelinMs: 38,
    pnnOpen: 0.4,
    ironCore: true,
    swrBurst: 0, // >0 triggers vivid expanding Hippocampal Sharp-Wave Ripples!
    garbageRatio: 0.3
  };

  // Multi-region custom circuit pulse waves (used when training custom skills/memories!)
  const REGION_COORDS = {
    visual:     new THREE.Vector3( 0.00,  0.06, -0.58),
    insula:     new THREE.Vector3( 0.00,  0.04,  0.12),
    hippo:      new THREE.Vector3( 0.20, -0.04,  0.02),
    pfc:        new THREE.Vector3( 0.00,  0.16,  0.54),
    parietal:   new THREE.Vector3( 0.24,  0.48,  0.04),
    cerebellum: new THREE.Vector3( 0.00, -0.34, -0.38),
    amygdala:   new THREE.Vector3( 0.19, -0.16,  0.22)
  };
  function pulseCircuit(regionKeys = ['visual', 'insula', 'hippo', 'pfc'], colorHex = 0x5ce1c6) {
    const pts = regionKeys.map(k => (REGION_COORDS[k] || REGION_COORDS.insula).clone());
    if (pts.length < 2) return;
    const curve = new THREE.CatmullRomCurve3(pts);
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 12, 10),
        new THREE.MeshBasicMaterial({ color: colorHex })
      );
      gSignals.add(mesh);
      perceptionPulses.push({ curve, t: -i * 0.14, mesh });
    }
  }

  // Glowing Violet REM Imagination Synthesis Bridge between any two engram nodes!
  function spawnSynthesisBridge(idA, idB) {
    const a = engramObjs.find(o => o.id === idA) || engramObjs[0];
    const b = engramObjs.find(o => o.id === idB) || engramObjs[1];
    if (!a || !b || a === b) return;
    const mid = a.pos.clone().lerp(b.pos, 0.5);
    mid.y += 0.24;
    const curve = new THREE.CatmullRomCurve3([a.pos.clone(), mid, b.pos.clone()]);
    const bridgeTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 22, 0.011, 8, false),
      new THREE.MeshBasicMaterial({ color: 0xc4a8ff, transparent: true, opacity: 0.85 })
    );
    gEngrams.add(bridgeTube);
    synapseCurves.push({ curve, status: 'insight', weight: 100, col: 0xd9c2ff });
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 12, 10),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xd9c2ff : 0xe2b15b })
      );
      gSignals.add(sp);
      perceptionPulses.push({ curve, t: -i * 0.11, mesh: sp });
    }
  }

  function updateBrainState(next) {
    Object.assign(state, next);
    pnnMat.opacity = Math.max(0.05, (1.0 - state.pnnOpen) * 0.42);
    ironMat.color.setHex(state.ironCore ? 0xe2b15b : 0x74b3f0);
    const hasCrypto = Boolean(state.cryptoVision) || (state.arcaneKappa || 0) >= 0.02;
    v1CryptoMat.opacity = hasCrypto ? Math.min(0.88, 0.42 + (state.arcaneKappa || 0) * 0.45) : 0.0;
    v1CryptoMat.color.setHex((state.arcaneKappa || 0) >= 0.81 ? 0xe05a52 : 0x74f0ff);
    // v12.0 Bio-Energetic Mind-Field Coherence Dual-Ring responds to C_E & active Bio-Mode!
    const bf = state.bioField;
    const bmHex = { balanced: 0x22d3ee, restore: 0x34d399, adapt: 0x60a5fa, evolve: 0xc084fc };
    const cFrac = bf ? Math.max(0.18, (bf.coherence || 22) / 100) : 0.25;
    bioMindMat.color.setHex((bf && bmHex[bf.bioMode]) || 0x22d3ee);
    bioMindMat.opacity = Math.min(0.68, 0.14 + cFrac * 0.48);
    // Cortex hue reflects operating state (Visual Mind-Eye!)
    if (state.brainMode === 'sws') cortexUniforms.uRim.value.setHex(0x74b3f0);
    else if (state.brainMode === 'rem') cortexUniforms.uRim.value.setHex(0xc4a8ff);
    else if (state.brainMode === 'threat') cortexUniforms.uRim.value.setHex(0xe2b15b);
    else cortexUniforms.uRim.value.setHex(0x5ce1c6);

    // Myelin sheath thickness visibly scales with conduction velocity (38 -> 105 m/s)
    const mScale = 0.78 + ((state.myelinMs - 38) / 67) * 0.55;
    myelinSheaths.forEach(sh => sh.scale.set(mScale, 1.0, mScale));
    // Cortico-cerebellar reflex tracts also thicken & brighten with myelination!
    const rScale = 0.85 + ((state.myelinMs - 38) / 67) * 0.95;
    reflexTracts.forEach(tr => tr.scale.set(rScale, 1.0, rScale));
    reflexTractMat.opacity = Math.min(0.88, 0.34 + ((state.myelinMs - 38) / 67) * 0.52);

    // Trash spines visibly shrink as garbage is pruned!
    spineTrashMeshes.forEach(sp => {
      const s = Math.max(0.05, state.garbageRatio * 1.15);
      sp.scale.setScalar(s);
      sp.visible = state.garbageRatio > 0.04;
    });
  }

  function triggerSWRWave() { state.swrBurst = 3.2; }

  function resize() {
    const w = Math.max(260, container.clientWidth);
    const h = Math.max(360, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  new ResizeObserver(resize).observe(container);
  resize();

  const clock = new THREE.Clock();
  const tmpV = new THREE.Vector3();
  const tmpC = new THREE.Color();
  let lastZ = 1;
  let lastSpikeNode = -1;

  function animate() {
    requestAnimationFrame(animate);
    if (!container.offsetParent) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    if (camState.autoSpin) camState.targetYaw += dt * 0.16;
    camState.yaw += (camState.targetYaw - camState.yaw) * 0.11;
    camState.pitch += (camState.targetPitch - camState.pitch) * 0.11;
    camState.dist += (camState.targetDist - camState.dist) * 0.11;
    camState.focus.lerp(camState.targetFocus, 0.11);

    const cp = Math.cos(camState.pitch);
    camera.position.set(
      camState.focus.x + camState.dist * Math.sin(camState.yaw) * cp,
      camState.focus.y + camState.dist * Math.sin(camState.pitch),
      camState.focus.z + camState.dist * Math.cos(camState.yaw) * cp
    );
    camera.lookAt(camState.focus);

    // Continuous 1x -> 12x Zoom into Living Pyramidal Neuron & Synaptic Spines!
    const showNeuron = camState.dist < 0.56;
    const zoomX = +(1 + 11 * Math.max(0, Math.min(1, Math.log(2.55 / camState.dist) / Math.log(2.55 / 0.40)))).toFixed(1);
    if (Math.abs(zoomX - lastZ) >= 0.2 || showNeuron !== gNeuronMicro.visible) {
      lastZ = zoomX;
      if (onZoomChange) onZoomChange(zoomX, showNeuron);
    }
    gNeuronMicro.visible = showNeuron;
    gBrain.visible = !showNeuron;
    gEngrams.visible = !showNeuron;

    if (showNeuron) {
      gNeuronMicro.rotation.y = Math.sin(t * 0.35) * 0.25;
      // Saltatory action potential leaping across myelin nodes at real evolved speed!
      const sSpeed = 0.45 + ((state.myelinMs - 38) / 67) * 1.15;
      const u = (t * sSpeed) % 1.0;
      axonRes.curve.getPointAt(u, tmpV);
      saltatoryPulse.position.copy(tmpV);
      // Fire subtle biophysical audio click at each Node of Ranvier jump when audio is opted in
      const nodeIdx = Math.floor(u * 4);
      if (nodeIdx !== lastSpikeNode) {
        lastSpikeNode = nodeIdx;
        if (callbacks.onSynapticSpike) callbacks.onSynapticSpike(0.85 + nodeIdx * 0.14);
      }
      spineKeepMeshes.forEach((sp, idx) => sp.scale.setScalar(0.95 + 0.18 * Math.sin(t * 3 + idx)));
    } else {
      lastSpikeNode = -1;
      // Animate Iron Core, Cryptochrome V1 Halo & Engram rings
      ironRing.rotation.z = t * 0.35;
      if (v1CryptoMat.opacity > 0.01) {
        v1CryptoHalo.rotation.z = -t * 0.85;
        v1CryptoHalo.scale.setScalar(0.95 + 0.08 * Math.sin(t * 3.1));
      }
      engramObjs.forEach((o, i) => {
        if (o.ring) o.ring.lookAt(camera.position);
        const pulse = o.status === 'garbage' ? 0.92 + 0.08 * Math.sin(t * 6 + i) : 0.96 + 0.1 * Math.sin(t * 2.2 + i);
        o.mesh.scale.setScalar(pulse);
      });

      // Hippocampal 1.4 Hz Sharp-Wave Ripple (SWR) Replay Waves!
      const swrActive = state.brainMode === 'sws' || state.swrBurst > 0;
      if (state.swrBurst > 0) state.swrBurst = Math.max(0, state.swrBurst - dt);
      swrRings.forEach(r => {
        if (swrActive) {
          const prog = (t * 0.65 + r.offset) % 1.0;
          r.mesh.scale.setScalar(1.0 + prog * 4.2);
          r.mat.opacity = (1.0 - prog) * 0.68;
        } else {
          r.mat.opacity = 0;
        }
      });

      // Live Synaptic Information Flow Photons
      if (synapseCurves.length > 0) {
        const speed = 0.24 + ((state.myelinMs - 38) / 67) * 0.65;
        for (let i = 0; i < SIG_COUNT; i++) {
          const sc = synapseCurves[i % synapseCurves.length];
          const u = (t * speed + (i / SIG_COUNT) * 4.1) % 1.0;
          sc.curve.getPointAt(u, tmpV);
          sigPos[i * 3] = tmpV.x; sigPos[i * 3 + 1] = tmpV.y; sigPos[i * 3 + 2] = tmpV.z;
          tmpC.setHex(sc.col);
          sigCol[i * 3] = tmpC.r; sigCol[i * 3 + 1] = tmpC.g; sigCol[i * 3 + 2] = tmpC.b;
        }
        sigGeo.attributes.position.needsUpdate = true;
        sigGeo.attributes.color.needsUpdate = true;
      }

      // Animate Perception & Custom Circuit Input Pulses
      for (let i = perceptionPulses.length - 1; i >= 0; i--) {
        const pp = perceptionPulses[i];
        pp.t += dt * 0.72;
        if (pp.t < 0) { pp.mesh.visible = false; continue; }
        pp.mesh.visible = true;
        if (pp.t >= 1) { gSignals.remove(pp.mesh); perceptionPulses.splice(i, 1); continue; }
        pp.curve.getPointAt(pp.t, pp.mesh.position);
      }

      // Animate 3D Microglia Garbage Pruning Sweeps
      for (let i = microgliaList.length - 1; i >= 0; i--) {
        const mg = microgliaList[i];
        mg.mesh.position.lerp(mg.target, dt * 2.6);
        mg.mesh.rotation.x += dt * 4; mg.mesh.rotation.y += dt * 3;
        mg.life -= dt * 0.55;
        mg.mesh.scale.setScalar(Math.max(0.01, mg.life));
        if (mg.life <= 0) { gMicroglia.remove(mg.mesh); microgliaList.splice(i, 1); }
      }

      // Animate Newborn Cyan Neurons Migrating out of Dentate Gyrus!
      for (let i = newbornList.length - 1; i >= 0; i--) {
        const nb = newbornList[i];
        nb.t += dt * 0.42;
        if (nb.t >= 1) { gNewborns.remove(nb.mesh); newbornList.splice(i, 1); continue; }
        nb.mesh.position.lerpVectors(nb.start, nb.dest, nb.t);
        nb.mesh.scale.setScalar(0.6 + 0.6 * Math.sin(nb.t * Math.PI));
      }
    }

    // v12.0 Animate Bio-Energetic Mind-Field Coherence Dual-Ring
    const bfSpd = (state.bioField && state.bioField.bioMode === 'adapt') ? 0.95 : ((state.bioField && state.bioField.bioMode === 'evolve') ? 0.72 : 0.45);
    bioMindRingA.rotation.z = t * bfSpd;
    bioMindRingB.rotation.x = t * bfSpd * 0.78;
    bioMindRingB.rotation.z = -t * bfSpd * 0.52;
    const bfPulse = 0.97 + 0.045 * Math.sin(t * 2.6);
    bioMindRingA.scale.setScalar(bfPulse);
    bioMindRingB.scale.setScalar(1.0 + 0.04 * Math.cos(t * 2.2));

    cortexUniforms.uGlow.value = 0.5 + 0.5 * Math.sin(t * 2.4);
    renderer.render(scene, camera);
  }
  animate();

  return {
    flyTo,
    setZoomFactor,
    rebuildEngramGraph,
    updateBrainState,
    firePerceptionPulse,
    pulseCircuit,
    spawnSynthesisBridge,
    triggerSWRWave,
    spawnMicrogliaSweep,
    spawnNeurogenesisBurst,
    resize,
    getEngramPositions: () => engramObjs.map(o => ({ id: o.id, status: o.status, pos: o.pos }))
  };
}
