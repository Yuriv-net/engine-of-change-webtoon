// =============================================================================
// SARAH EVOLUTION ENGINE — LIVING 3D ZOOMABLE VISUAL MIND-MAP (Three.js WebGL)
// Anatomically proportioned 3D female body (Sarah Brennan: 21F, 173 cm, 59 kg)
// Continuous zoom: Full 3D Body (1x) -> Organs (3x) -> 3D Brain (6x) -> 3D Cell (12x)
// =============================================================================
import * as THREE from './vendor/three.module.min.js';

export function createSarah3D(container, callbacks = {}) {
  const { onSelectOrgan, onSelectBrain, onSelectCell, onZoomChange } = callbacks;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.touchAction = 'none';

  const scene = new THREE.Scene();

  // Camera
  const camera = new THREE.PerspectiveCamera(36, 1, 0.02, 20);

  // Subtle Arcane-Noir Studio Lighting
  const hemi = new THREE.HemisphereLight(0xcbe0ff, 0x1a1510, 0.9);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
  keyLight.position.set(1.8, 2.4, 2.2);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x4cc4ab, 1.1);
  rimLight.position.set(-2.0, 1.6, -1.8);
  scene.add(rimLight);
  const fillLight = new THREE.PointLight(0xc4a8ff, 0.65, 5);
  fillLight.position.set(0, 1.65, 0.8);
  scene.add(fillLight);

  // Root groups
  const world = new THREE.Group();
  scene.add(world);

  // Subtle circular anatomical floor plinth (spatial grounding at y = 0)
  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.31, 64),
    new THREE.MeshBasicMaterial({ color: 0xe2b15b, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.005;
  world.add(floorRing);

  const floorGrid = new THREE.PolarGridHelper(0.45, 8, 4, 48, 0x3b485c, 0x1e2836);
  floorGrid.position.y = 0.003;
  world.add(floorGrid);

  // System layer groups
  const gSkin     = new THREE.Group();
  const gSkeletal = new THREE.Group();
  const gOrgans   = new THREE.Group();
  const gVascular = new THREE.Group();
  const gNervous  = new THREE.Group();
  const gThermal  = new THREE.Group();
  const gEvoFX    = new THREE.Group();
  const gMicro    = new THREE.Group();
  world.add(gSkin, gSkeletal, gOrgans, gVascular, gNervous, gThermal, gEvoFX, gMicro);

  // Raycast pickable meshes
  const pickables = [];
  function tagPick(mesh, kind, id) {
    mesh.userData.pickKind = kind;
    mesh.userData.pickId = id;
    pickables.push(mesh);
    return mesh;
  }

  // Helper: Lofted anatomical limb/torso builder
  function buildLoftedMesh(rings, radialSegs, material) {
    // rings: [{ y, cx, cz, rx, rz, bust?, hip? }, ...]
    const pos = [];
    const idx = [];
    const nRings = rings.length;
    for (let i = 0; i < nRings; i++) {
      const r = rings[i];
      const cx = r.cx || 0;
      const cz = r.cz || 0;
      for (let j = 0; j <= radialSegs; j++) {
        const a = (j / radialSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        let x = cx + ca * r.rx;
        let z = cz + sa * r.rz;
        // Subtle anatomical anterior female bust sculpting (only on front hemisphere sa > 0)
        if (r.bust && sa > 0.1) {
          const lobe = Math.pow(Math.sin(Math.min(Math.PI, Math.abs(a - Math.PI / 2) * 1.6 + 0.45)), 2);
          const pair = 0.55 + 0.45 * Math.cos((ca * 2.4) * Math.PI * 0.5);
          z += r.bust * sa * (0.65 + 0.35 * pair) * (0.4 + 0.6 * lobe);
        }
        // Subtle spinal furrow on back (sa < -0.5)
        if (r.spineDip && sa < -0.45) {
          const centerBack = Math.max(0, 1 - Math.abs(ca) * 3.2);
          z += r.spineDip * centerBack * Math.abs(sa);
        }
        pos.push(x, r.y, z);
      }
    }
    const stride = radialSegs + 1;
    for (let i = 0; i < nRings - 1; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * stride + j;
        const b = a + 1;
        const c = (i + 1) * stride + j;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, material);
  }

  // Helper: Smooth 3D tube from point array
  function makeTube(pts, radius, mat, segs = 28, radSegs = 8) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const geo = new THREE.TubeGeometry(curve, segs, radius, radSegs, false);
    return { mesh: new THREE.Mesh(geo, mat), curve };
  }

  // ===========================================================================
  // 1. ANATOMICALLY SCULPTED FEMALE SILHOUETTE (Fresnel Holographic Skin Shader)
  // Sarah Brennan: 21F, 173 cm (y: 0.00 -> 1.73), 59 kg lean female proportions
  // ===========================================================================
  const skinUniforms = {
    uRimColor:  { value: new THREE.Color(0xe2b15b) },
    uCoreColor: { value: new THREE.Color(0x162436) },
    uOpacity:   { value: 0.32 },
    uPulse:     { value: 0.0 }
  };
  const skinMat = new THREE.ShaderMaterial({
    uniforms: skinUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uRimColor;
      uniform vec3 uCoreColor;
      uniform float uOpacity;
      uniform float uPulse;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndv, 2.35);
        vec3 col = mix(uCoreColor, uRimColor, fresnel * (0.95 + 0.15 * uPulse));
        float alpha = clamp(uOpacity * (0.14 + fresnel * 1.45), 0.03, 0.78);
        gl_FragColor = vec4(col, alpha);
      }
    `
  });

  // Female Torso + Neck loft (y = 0.80 -> 1.54)
  const torsoRings = [
    { y: 0.79, rx: 0.132, rz: 0.088, cz: -0.008 },
    { y: 0.84, rx: 0.168, rz: 0.106, cz: -0.012, spineDip: 0.012 },
    { y: 0.90, rx: 0.178, rz: 0.112, cz: -0.014, spineDip: 0.014 }, // Wide female hips
    { y: 0.96, rx: 0.162, rz: 0.102, cz: -0.008, spineDip: 0.014 },
    { y: 1.03, rx: 0.132, rz: 0.090, cz:  0.002, spineDip: 0.015 },
    { y: 1.09, rx: 0.122, rz: 0.088, cz:  0.006, spineDip: 0.014 }, // Slender female waist
    { y: 1.15, rx: 0.134, rz: 0.096, cz:  0.004, spineDip: 0.012 },
    { y: 1.21, rx: 0.148, rz: 0.106, cz:  0.004, bust: 0.022, spineDip: 0.010 },
    { y: 1.26, rx: 0.154, rz: 0.110, cz:  0.004, bust: 0.040, spineDip: 0.009 }, // Bust contour
    { y: 1.31, rx: 0.156, rz: 0.106, cz:  0.002, bust: 0.024, spineDip: 0.008 },
    { y: 1.37, rx: 0.174, rz: 0.094, cz: -0.002 },
    { y: 1.42, rx: 0.184, rz: 0.078, cz: -0.004 }, // Female shoulders
    { y: 1.45, rx: 0.105, rz: 0.062, cz:  0.000 },
    { y: 1.48, rx: 0.056, rz: 0.056, cz:  0.002 }, // Neck base
    { y: 1.54, rx: 0.049, rz: 0.052, cz:  0.004 }
  ];
  gSkin.add(buildLoftedMesh(torsoRings, 44, skinMat));

  // Sculpted Female Head + Hair Bun (y = 1.53 -> 1.73)
  const headRings = [
    { y: 1.535, rx: 0.048, rz: 0.054, cz: 0.006 },
    { y: 1.560, rx: 0.058, rz: 0.072, cz: 0.014 }, // Chin / jawline
    { y: 1.600, rx: 0.072, rz: 0.088, cz: 0.012 }, // Cheekbones
    { y: 1.645, rx: 0.076, rz: 0.094, cz: 0.006 }, // Forehead / temples
    { y: 1.690, rx: 0.066, rz: 0.082, cz: 0.000 },
    { y: 1.725, rx: 0.036, rz: 0.046, cz: -0.004 },
    { y: 1.736, rx: 0.004, rz: 0.004, cz: -0.004 }
  ];
  gSkin.add(buildLoftedMesh(headRings, 36, skinMat));

  // Sarah's knotted dark-brown hair bun at occiput
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.046, 20, 16), skinMat);
  bun.scale.set(1.05, 0.92, 0.88);
  bun.position.set(0, 1.595, -0.096);
  gSkin.add(bun);

  // Arms (Anatomical Right = -X, Anatomical Left = +X)
  function buildArm(side) {
    // side = -1 (anatomical right, viewer's left -> Right Palm Pin 01), +1 (anatomical left -> Left Forearm Burn)
    const armRings = [
      { y: 1.40, cx: side * 0.175, cz: -0.004, rx: 0.048, rz: 0.048 }, // Deltoid
      { y: 1.32, cx: side * 0.205, cz: -0.006, rx: 0.042, rz: 0.043 },
      { y: 1.20, cx: side * 0.228, cz: -0.004, rx: 0.037, rz: 0.038 }, // Mid upper arm
      { y: 1.10, cx: side * 0.244, cz:  0.004, rx: 0.034, rz: 0.035 }, // Elbow
      { y: 1.00, cx: side * 0.264, cz:  0.020, rx: 0.033, rz: 0.032 }, // Forearm
      { y: 0.90, cx: side * 0.284, cz:  0.038, rx: 0.024, rz: 0.022 }, // Wrist
      { y: 0.84, cx: side * 0.294, cz:  0.046, rx: 0.030, rz: 0.015 }, // Palm
      { y: 0.78, cx: side * 0.298, cz:  0.050, rx: 0.022, rz: 0.010 }, // Fingers
      { y: 0.76, cx: side * 0.299, cz:  0.050, rx: 0.004, rz: 0.004 }
    ];
    return buildLoftedMesh(armRings, 24, skinMat);
  }
  gSkin.add(buildArm(-1), buildArm(1));

  // Legs (y = 0.82 -> 0.01)
  function buildLeg(side) {
    const legRings = [
      { y: 0.84, cx: side * 0.095, cz: -0.006, rx: 0.080, rz: 0.084 }, // Upper thigh
      { y: 0.72, cx: side * 0.094, cz:  0.000, rx: 0.072, rz: 0.075 },
      { y: 0.58, cx: side * 0.088, cz:  0.004, rx: 0.058, rz: 0.060 },
      { y: 0.48, cx: side * 0.084, cz:  0.008, rx: 0.049, rz: 0.052 }, // Knee
      { y: 0.36, cx: side * 0.082, cz: -0.006, rx: 0.052, rz: 0.056 }, // Calf
      { y: 0.20, cx: side * 0.080, cz: -0.004, rx: 0.036, rz: 0.038 },
      { y: 0.08, cx: side * 0.080, cz:  0.000, rx: 0.031, rz: 0.034 }, // Ankle
      { y: 0.02, cx: side * 0.080, cz:  0.032, rx: 0.036, rz: 0.068 }, // Foot
      { y: 0.01, cx: side * 0.080, cz:  0.034, rx: 0.006, rz: 0.006 }
    ];
    return buildLoftedMesh(legRings, 24, skinMat);
  }
  gSkin.add(buildLeg(-1), buildLeg(1));

  // ===========================================================================
  // 2. 3D SKELETAL & MARROW SYSTEM
  // ===========================================================================
  const boneMat = new THREE.MeshStandardMaterial({
    color: 0xe6dfd0, roughness: 0.55, metalness: 0.08, transparent: true, opacity: 0.58
  });

  // Cranial vault wireframe hint
  const skull = new THREE.Mesh(
    new THREE.SphereGeometry(0.074, 24, 18),
    new THREE.MeshStandardMaterial({ color: 0xe6dfd0, transparent: true, opacity: 0.16, roughness: 0.6, depthWrite: false })
  );
  skull.scale.set(0.95, 1.12, 1.14);
  skull.position.set(0, 1.635, 0.004);
  gSkeletal.add(skull);

  // 22 Articulated Vertebrae (Cervical -> Thoracic -> Lumbar S-curve)
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const y = 0.90 + t * 0.63;
    const z = -0.055 + Math.sin(t * Math.PI * 2.0) * 0.018;
    const v = new THREE.Mesh(new THREE.CylinderGeometry(0.017 - t * 0.005, 0.018 - t * 0.005, 0.020, 10), boneMat);
    v.position.set(0, y, z);
    gSkeletal.add(v);
  }

  // Sternum & Clavicles
  const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.155, 0.012), boneMat);
  sternum.position.set(0, 1.32, 0.082);
  gSkeletal.add(sternum);
  [-1, 1].forEach(s => {
    gSkeletal.add(makeTube([
      [s * 0.012, 1.40, 0.075], [s * 0.085, 1.415, 0.052], [s * 0.165, 1.405, 0.006]
    ], 0.007, boneMat, 14, 6).mesh);
  });

  // 10 Pairs of Curved 3D Ribs
  for (let r = 0; r < 10; r++) {
    const frac = r / 9;
    const yBack = 1.39 - frac * 0.245;
    const yFront = yBack - 0.024;
    const rx = 0.095 + Math.sin(frac * Math.PI * 0.85) * 0.046;
    const rzFront = 0.078 - frac * 0.012;
    const isFloating = r >= 8;
    [-1, 1].forEach(s => {
      const pts = [
        [s * 0.014, yBack, -0.058],
        [s * rx * 0.78, yBack - 0.006, -0.036],
        [s * rx, yBack - 0.018, 0.012],
        isFloating
          ? [s * rx * 0.78, yFront - 0.008, 0.048]
          : [s * (0.018 + (r > 6 ? 0.025 : 0)), yFront, rzFront]
      ];
      gSkeletal.add(makeTube(pts, 0.0052, boneMat, 18, 6).mesh);
    });
  }

  // Female Pelvis / Iliac Wings (Iliac Marrow Vault!)
  [-1, 1].forEach(s => {
    const wing = makeTube([
      [0, 0.87, -0.052],
      [s * 0.105, 0.945, -0.026],
      [s * 0.145, 0.925,  0.026],
      [s * 0.095, 0.845,  0.056],
      [s * 0.015, 0.825,  0.058]
    ], 0.014, boneMat, 22, 8).mesh;
    gSkeletal.add(wing);
  });

  // Arm & Leg Long Bones + Patellae
  [-1, 1].forEach(s => {
    gSkeletal.add(makeTube([[s * 0.175, 1.40, -0.004], [s * 0.244, 1.10, 0.004]], 0.010, boneMat, 8, 6).mesh);
    gSkeletal.add(makeTube([[s * 0.242, 1.10, 0.006], [s * 0.282, 0.90, 0.038]], 0.007, boneMat, 8, 6).mesh);
    gSkeletal.add(makeTube([[s * 0.248, 1.10, -0.002], [s * 0.288, 0.90, 0.034]], 0.0065, boneMat, 8, 6).mesh);
    gSkeletal.add(makeTube([[s * 0.102, 0.85, -0.006], [s * 0.084, 0.48, 0.008]], 0.014, boneMat, 10, 8).mesh);
    gSkeletal.add(makeTube([[s * 0.084, 0.47, 0.006], [s * 0.080, 0.08, 0.000]], 0.012, boneMat, 10, 8).mesh);
    const patella = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), boneMat);
    patella.scale.set(1, 1.1, 0.55);
    patella.position.set(s * 0.084, 0.485, 0.044);
    gSkeletal.add(patella);
  });

  // ===========================================================================
  // 3. 3D LIVING VISCERAL ORGANS & FOLDED 3D BRAIN (All Raycast-Clickable!)
  // ===========================================================================

  // 3A. 3D FOLDED HUMAN BRAIN (Cortex, Corpus Callosum, Hippocampus, Amygdala, Cerebellum, PNN Cage, Iron Core)
  const brainGroup = new THREE.Group();
  brainGroup.position.set(0, 1.635, 0.004);
  gOrgans.add(brainGroup);

  function makeCortexHemi(side) {
    const geo = new THREE.SphereGeometry(0.056, 28, 22);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Flatten medial fissure wall
      if (side * x < 0) x *= 0.28;
      // Organic cortical gyri/sulci folding relief
      const fold = 1.0 + 0.055 * Math.sin(y * 95 + z * 65) * Math.cos(x * 80 - z * 55);
      p.setXYZ(i, x * 0.82 * fold, y * 0.92 * fold, z * 1.18 * fold);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xc4a8ff, emissive: 0x3b2868, emissiveIntensity: 0.45,
      roughness: 0.45, metalness: 0.1, transparent: true, opacity: 0.72
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(side * 0.022, 0.008, 0.002);
    return tagPick(m, 'brain', side < 0 ? 'pfc' : 'parietal');
  }
  const hemiR = makeCortexHemi(-1);
  const hemiL = makeCortexHemi(1);
  brainGroup.add(hemiR, hemiL);

  // Hippocampus glowing C-arches inside brain
  const hippoMat = new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x2a8e7a, emissiveIntensity: 0.85, roughness: 0.3 });
  [-1, 1].forEach(s => {
    const h = makeTube([
      [s * 0.018, -0.010, -0.018], [s * 0.024, 0.004, -0.002], [s * 0.018, -0.008, 0.018]
    ], 0.0055, hippoMat, 16, 6).mesh;
    brainGroup.add(tagPick(h, 'brain', 'hippo'));
  });

  // Amygdala nuclei
  const amygMat = new THREE.MeshStandardMaterial({ color: 0xe05a52, emissive: 0x8a221d, emissiveIntensity: 0.75 });
  [-1, 1].forEach(s => {
    const am = new THREE.Mesh(new THREE.SphereGeometry(0.0068, 12, 10), amygMat);
    am.position.set(s * 0.018, -0.014, 0.020);
    brainGroup.add(tagPick(am, 'brain', 'amygdala'));
  });

  // Cerebellum (posterior inferior)
  const cerebMat = new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x1a5e50, emissiveIntensity: 0.5, roughness: 0.55 });
  const cereb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 20, 14), cerebMat);
  cereb.scale.set(1.35, 0.72, 0.88);
  cereb.position.set(0, -0.036, -0.036);
  brainGroup.add(tagPick(cereb, 'brain', 'cerebellum'));

  // Brainstem & Locus Coeruleus
  const bstem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.009, 0.068, 12),
    new THREE.MeshStandardMaterial({ color: 0xd67c74, emissive: 0x5c201c, emissiveIntensity: 0.45 })
  );
  bstem.position.set(0, -0.056, -0.010);
  brainGroup.add(tagPick(bstem, 'brain', 'lc'));

  // 3D Perineuronal Net (PNN) Wireframe Cage (fades as plasticity opens!)
  const pnnCageMat = new THREE.MeshBasicMaterial({ color: 0x74b3f0, wireframe: true, transparent: true, opacity: 0.22 });
  const pnnCage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.072, 1), pnnCageMat);
  pnnCage.scale.set(0.95, 0.92, 1.15);
  pnnCage.position.set(0, 0.006, 0.002);
  brainGroup.add(pnnCage);

  // Gold Constitutional Iron Core Ring around Anterior Insula
  const ironCoreMat = new THREE.MeshBasicMaterial({ color: 0xe2b15b, transparent: true, opacity: 0.85 });
  const ironCoreRing = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0024, 10, 32), ironCoreMat);
  ironCoreRing.rotation.x = Math.PI / 2.2;
  ironCoreRing.position.set(0, -0.002, 0.012);
  brainGroup.add(tagPick(ironCoreRing, 'brain', 'insula'));

  // 3B. THYROID & SUPRACLAVICULAR UCP1 BROWN FAT
  const brownFatMat = new THREE.MeshStandardMaterial({
    color: 0xe2b15b, emissive: 0xb8761c, emissiveIntensity: 0.35, roughness: 0.4, transparent: true, opacity: 0.82
  });
  const thyroid = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 10, 18, Math.PI * 1.25), brownFatMat);
  thyroid.rotation.set(Math.PI / 2, 0, Math.PI * 0.88);
  thyroid.position.set(0, 1.468, 0.022);
  gOrgans.add(tagPick(thyroid, 'organ', 'brownfat'));
  const ucpPads = [];
  [-1, 1].forEach(s => {
    const pad = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10), brownFatMat);
    pad.scale.set(1.5, 0.55, 0.7);
    pad.position.set(s * 0.076, 1.422, 0.032);
    gOrgans.add(tagPick(pad, 'organ', 'brownfat'));
    ucpPads.push(pad);
  });

  // 3C. TRACHEA & BREATHING 3D LUNGS
  const lungMat = new THREE.MeshStandardMaterial({
    color: 0x74b3f0, emissive: 0x1d4d7c, emissiveIntensity: 0.38,
    roughness: 0.45, transparent: true, opacity: 0.52
  });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.145, 12), lungMat);
  trachea.position.set(0, 1.40, 0.010);
  gOrgans.add(tagPick(trachea, 'organ', 'lungs'));

  const lungsGroup = new THREE.Group();
  lungsGroup.position.set(0, 1.28, 0.006);
  gOrgans.add(lungsGroup);
  [-1, 1].forEach(s => {
    const geo = new THREE.SphereGeometry(0.068, 22, 18);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Taper apex at top, flatten diaphragm base at bottom
      const taper = y > 0 ? 1 - (y / 0.068) * 0.48 : 1.05;
      if (y < -0.048) y = -0.048 - (y + 0.048) * 0.25;
      // Cardiac notch on anatomical left lung (s = +1)
      if (s > 0 && x < 0 && y < 0.01) x += 0.016;
      p.setXYZ(i, x * 0.85 * taper, y * 1.48, z * 0.92 * taper);
    }
    geo.computeVertexNormals();
    const lung = new THREE.Mesh(geo, lungMat);
    lung.position.set(s * 0.066, 0, 0);
    lungsGroup.add(tagPick(lung, 'organ', 'lungs'));
  });

  // Live Breathing 3D Thoracic Diaphragm Dome (contracts downward on inhalation!)
  const diaphMat = new THREE.MeshStandardMaterial({
    color: 0xd47b6a, emissive: 0x6b281c, emissiveIntensity: 0.36,
    roughness: 0.5, transparent: true, opacity: 0.58, side: THREE.DoubleSide
  });
  const diaphGeo = new THREE.SphereGeometry(0.125, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.44);
  const diaphMesh = new THREE.Mesh(diaphGeo, diaphMat);
  diaphMesh.scale.set(1.06, 0.42, 0.72);
  diaphMesh.position.set(0, 1.158, 0.004);
  gOrgans.add(tagPick(diaphMesh, 'organ', 'lungs'));

  // 3D. LIVE BEATING 4-CHAMBER 3D HEART (anatomical left = +X)
  const heartGroup = new THREE.Group();
  heartGroup.position.set(0.022, 1.245, 0.032);
  gOrgans.add(heartGroup);
  const heartMat = new THREE.MeshStandardMaterial({
    color: 0xd94444, emissive: 0x8f1a1a, emissiveIntensity: 0.72, roughness: 0.32, metalness: 0.12
  });
  const heartGeo = new THREE.SphereGeometry(0.042, 22, 18);
  {
    const p = heartGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const apex = y < 0 ? 1.0 + (y / 0.042) * 0.45 : 1.0;
      p.setXYZ(i, x * 0.92 * apex + (y < 0 ? -y * 0.22 : 0), y * 1.22, z * 0.88 * apex);
    }
    heartGeo.computeVertexNormals();
  }
  const heartMesh = tagPick(new THREE.Mesh(heartGeo, heartMat), 'organ', 'heart');
  heartGroup.add(heartMesh);

  // Eccentric Cardiac Stroke-Volume Ring (visible when cardiac_sv evolved!)
  const heartRingMat = new THREE.MeshBasicMaterial({ color: 0xff8a80, transparent: true, opacity: 0.0 });
  const heartRing = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.0028, 10, 36), heartRingMat);
  heartGroup.add(heartRing);

  // 3E. LIVER (Anatomical Right = -X) + CYP450 Detox Aura
  const liverMat = new THREE.MeshStandardMaterial({
    color: 0xb0543c, emissive: 0x451a10, emissiveIntensity: 0.42, roughness: 0.42, transparent: true, opacity: 0.88
  });
  const liverGeo = new THREE.SphereGeometry(0.056, 20, 14);
  {
    const p = liverGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Wedge taper toward medial left (+X)
      const wedge = x > 0 ? Math.max(0.28, 1 - (x / 0.056) * 0.72) : 1.08;
      p.setXYZ(i, x * 1.28, y * 0.72 * wedge, z * 0.88 * wedge);
    }
    liverGeo.computeVertexNormals();
  }
  const liver = tagPick(new THREE.Mesh(liverGeo, liverMat), 'organ', 'liver');
  liver.position.set(-0.048, 1.125, 0.022);
  gOrgans.add(liver);

  const cypAuraMat = new THREE.MeshBasicMaterial({ color: 0x4cc4ab, transparent: true, opacity: 0.0, wireframe: true });
  const cypAura = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 10), cypAuraMat);
  cypAura.scale.set(1.25, 0.75, 0.9);
  cypAura.position.copy(liver.position);
  gEvoFX.add(cypAura);

  // 3F. STOMACH (Anatomical Left = +X) & SPLEEN (Far Left)
  const stomach = tagPick(new THREE.Mesh(
    new THREE.SphereGeometry(0.040, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0xe2b15b, emissive: 0x5c3e12, emissiveIntensity: 0.35, transparent: true, opacity: 0.78 })
  ), 'organ', 'stomach');
  stomach.scale.set(0.95, 1.22, 0.78);
  stomach.position.set(0.045, 1.105, 0.020);
  stomach.rotation.z = -0.32;
  gOrgans.add(stomach);

  const spleen = tagPick(new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x9b5fd6, emissive: 0x4e2678, emissiveIntensity: 0.65 })
  ), 'organ', 'spleen');
  spleen.scale.set(0.72, 1.35, 0.85);
  spleen.position.set(0.096, 1.132, -0.012);
  gOrgans.add(spleen);

  // 3G. BILATERAL KIDNEYS (Retroperitoneal)
  const kidneyMat = new THREE.MeshStandardMaterial({ color: 0xc46072, emissive: 0x4e1a24, emissiveIntensity: 0.45 });
  [-1, 1].forEach(s => {
    const k = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 12), kidneyMat), 'organ', 'kidneys');
    k.scale.set(0.72, 1.32, 0.68);
    k.position.set(s * 0.052, 1.045 + (s > 0 ? 0.008 : -0.004), -0.028);
    gOrgans.add(k);
  });

  // 3H. GI TRACT / INTESTINAL MATRIX
  const gutMat = new THREE.MeshStandardMaterial({ color: 0xd4a468, emissive: 0x443018, emissiveIntensity: 0.25, transparent: true, opacity: 0.62 });
  const gutCurve = makeTube([
    [-0.062, 0.93, 0.018], [-0.065, 1.03, 0.022], [0.062, 1.04, 0.026],
    [0.064, 0.93, 0.016], [0.0, 0.91, 0.006], [-0.032, 0.97, 0.030], [0.032, 0.99, 0.030]
  ], 0.015, gutMat, 40, 8).mesh;
  gOrgans.add(tagPick(gutCurve, 'organ', 'intestines'));

  // 3I. FEMALE PELVIC AXIS (Uterus, Fallopian Tubes & Ovaries) + Iliac Marrow Vault Shield
  const pelvicMat = new THREE.MeshStandardMaterial({ color: 0xf09bb6, emissive: 0x6b2840, emissiveIntensity: 0.55 });
  const uterus = tagPick(new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.044, 14), pelvicMat), 'organ', 'pelvic');
  uterus.rotation.x = Math.PI;
  uterus.position.set(0, 0.878, 0.016);
  gOrgans.add(uterus);
  [-1, 1].forEach(s => {
    gOrgans.add(tagPick(makeTube([[0, 0.892, 0.016], [s * 0.038, 0.898, 0.010], [s * 0.056, 0.885, 0.004]], 0.0038, pelvicMat, 10, 6).mesh, 'organ', 'pelvic'));
    const ov = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 10), pelvicMat), 'organ', 'pelvic');
    ov.position.set(s * 0.058, 0.880, 0.004);
    gOrgans.add(ov);
  });

  const marrowShieldMat = new THREE.MeshBasicMaterial({ color: 0x4cc4ab, transparent: true, opacity: 0.0, wireframe: true });
  const marrowShield = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 10, 28), marrowShieldMat);
  marrowShield.rotation.x = Math.PI / 2;
  marrowShield.position.set(0, 0.90, 0.0);
  gEvoFX.add(marrowShield);

  // ===========================================================================
  // 4. 3D VASCULAR TREE + LIVE SYSTOLIC BLOOD-PULSE PACKETS
  // ===========================================================================
  const artMat = new THREE.MeshStandardMaterial({ color: 0xd94444, emissive: 0x701515, emissiveIntensity: 0.55, transparent: true, opacity: 0.82 });
  const veinMat = new THREE.MeshStandardMaterial({ color: 0x467ec9, emissive: 0x163259, emissiveIntensity: 0.45, transparent: true, opacity: 0.72 });
  const bloodCurves = [];

  function addVessel(pts, r, isArt) {
    const res = makeTube(pts, r, isArt ? artMat : veinMat, 22, 6);
    gVascular.add(res.mesh);
    if (isArt) bloodCurves.push(res.curve);
  }
  // Aortic arch -> Descending aorta
  addVessel([[0.018, 1.27, 0.028], [0.004, 1.335, 0.012], [-0.012, 1.30, -0.018], [-0.010, 0.92, -0.016]], 0.0095, true);
  // Carotids
  addVessel([[-0.014, 1.33, 0.010], [-0.022, 1.56, 0.008]], 0.0048, true);
  addVessel([[ 0.014, 1.33, 0.010], [ 0.022, 1.56, 0.008]], 0.0048, true);
  // Arms (Right Radial Pin 01 + Left Brachial)
  [-1, 1].forEach(s => {
    addVessel([[s * 0.014, 1.33, 0.010], [s * 0.14, 1.38, 0.004], [s * 0.232, 1.12, 0.006], [s * 0.284, 0.90, 0.040]], 0.0048, true);
    addVessel([[s * 0.020, 1.31, 0.016], [s * 0.145, 1.37, 0.010], [s * 0.240, 1.11, 0.012], [s * 0.290, 0.90, 0.044]], 0.0042, false);
  });
  // Legs (Iliac -> Femoral -> Tibial)
  [-1, 1].forEach(s => {
    addVessel([[-0.010, 0.92, -0.016], [s * 0.088, 0.78, 0.002], [s * 0.084, 0.48, 0.004], [s * 0.080, 0.09, 0.002]], 0.0062, true);
    addVessel([[ 0.012, 0.92, -0.012], [s * 0.094, 0.78, 0.008], [s * 0.090, 0.48, 0.010], [s * 0.086, 0.09, 0.008]], 0.0056, false);
  });
  // Vena Cava
  addVessel([[0.014, 1.26, 0.016], [0.012, 0.92, -0.012]], 0.009, false);

  // Live Blood Pulse Packets
  const BLOOD_COUNT = 54;
  const bloodPos = new Float32Array(BLOOD_COUNT * 3);
  const bloodGeo = new THREE.BufferGeometry();
  bloodGeo.setAttribute('position', new THREE.BufferAttribute(bloodPos, 3));
  const bloodPoints = new THREE.Points(bloodGeo, new THREE.PointsMaterial({
    color: 0xff7b73, size: 0.016, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  gVascular.add(bloodPoints);

  // ===========================================================================
  // 5. 3D CENTRAL, VAGAL & PERIPHERAL NERVOUS SYSTEM + ACTION POTENTIAL PHOTONS
  // ===========================================================================
  const nerveMat = new THREE.MeshStandardMaterial({
    color: 0x5ce1c6, emissive: 0x1d947c, emissiveIntensity: 0.75, transparent: true, opacity: 0.76
  });
  const nerveCurves = [];
  function addNerve(pts, r = 0.0036) {
    const res = makeTube(pts, r, nerveMat, 24, 6);
    gNervous.add(res.mesh);
    nerveCurves.push(res.curve);
  }
  // Spinal Cord
  addNerve([[0, 1.58, -0.012], [0, 1.44, -0.044], [0, 1.24, -0.056], [0, 0.94, -0.048]], 0.0055);
  // Bilateral Vagus Nerve (CN X -> Heart, Lungs, Liver, Stomach, Spleen!)
  addNerve([[-0.012, 1.56, -0.008], [-0.016, 1.40, 0.012], [0.010, 1.25, 0.026], [-0.040, 1.13, 0.022]], 0.0038);
  addNerve([[ 0.012, 1.56, -0.008], [ 0.018, 1.40, 0.012], [0.032, 1.24, 0.024], [ 0.088, 1.13, -0.008]], 0.0038);
  // Brachial Plexus & Median/Ulnar Arm Nerves
  [-1, 1].forEach(s => {
    addNerve([[0, 1.42, -0.042], [s * 0.14, 1.38, -0.008], [s * 0.242, 1.10, 0.002], [s * 0.294, 0.84, 0.048]], 0.0034);
  });
  // Sciatic Leg Nerves
  [-1, 1].forEach(s => {
    addNerve([[0, 0.94, -0.046], [s * 0.092, 0.76, -0.018], [s * 0.086, 0.48, -0.012], [s * 0.080, 0.08, -0.006]], 0.0038);
  });
  // Fronto-Parietal-Cerebellar Brain Tracts
  addNerve([[-0.024, 1.64, 0.048], [0, 1.68, 0.006], [0.024, 1.63, -0.046], [0, 1.598, -0.034]], 0.0026);
  addNerve([[ 0.024, 1.64, 0.048], [0, 1.68, 0.006], [-0.024, 1.63, -0.046], [0, 1.598, -0.034]], 0.0026);

  // 140 Live Traveling Action-Potential Photons
  const SPARK_COUNT = 140;
  const sparkPos = new Float32Array(SPARK_COUNT * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkPoints = new THREE.Points(sparkGeo, new THREE.PointsMaterial({
    color: 0x8af7e2, size: 0.019, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  gNervous.add(sparkPoints);

  // ===========================================================================
  // 6. 3D CANON WOUND & THERMAL BLOOM SITES + PIN 01 WRIST RING
  // ===========================================================================
  const WOUND_POS = {
    palm:    new THREE.Vector3(-0.294, 0.84, 0.052),
    forearm: new THREE.Vector3( 0.268, 1.00, 0.030),
    ribs:    new THREE.Vector3( 0.116, 1.18, 0.052),
    knees:   new THREE.Vector3(-0.084, 0.485, 0.048)
  };
  const woundPins = {};
  Object.entries(WOUND_POS).forEach(([k, pos]) => {
    const pin = tagPick(new THREE.Mesh(
      new THREE.SphereGeometry(0.013, 14, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2b15b, emissive: 0xe2b15b, emissiveIntensity: 0.9 })
    ), 'organ', k);
    pin.position.copy(pos);
    gThermal.add(pin);
    woundPins[k] = pin;
  });

  const thermalHaloMat = new THREE.MeshBasicMaterial({
    color: 0xe2b15b, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const thermalHalo = new THREE.Mesh(new THREE.SphereGeometry(0.058, 20, 16), thermalHaloMat);
  thermalHalo.position.copy(WOUND_POS.palm);
  gThermal.add(thermalHalo);

  // Visible 3D Right-Palm Slag Tear + Scarless Collagen III -> I Cross-Lacing Fibers!
  const palmWoundGroup = new THREE.Group();
  palmWoundGroup.position.set(-0.294, 0.84, 0.056);
  palmWoundGroup.rotation.set(0.18, -0.45, -0.32);
  gThermal.add(palmWoundGroup);

  const hyperemiaMat = new THREE.MeshBasicMaterial({
    color: 0xe05a52, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const hyperemiaDisc = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), hyperemiaMat);
  hyperemiaDisc.scale.set(1.2, 1.85, 0.35);
  palmWoundGroup.add(tagPick(hyperemiaDisc, 'organ', 'palm'));

  const woundCleftMat = new THREE.MeshStandardMaterial({
    color: 0x9e1c1c, emissive: 0x6b1111, emissiveIntensity: 0.85, roughness: 0.35
  });
  const woundCleft = new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, 0.038, 6, 10), woundCleftMat);
  woundCleft.scale.set(1.0, 1.0, 0.35);
  palmWoundGroup.add(tagPick(woundCleft, 'organ', 'palm'));

  // 7 Living Collagen III -> I Cross-Weaving Fiber Bridges across the 2-inch Slag Tear
  const collagenFibers = [];
  const collagenMat = new THREE.MeshStandardMaterial({
    color: 0xe2b15b, emissive: 0x5ce1c6, emissiveIntensity: 0.72, transparent: true, opacity: 0.85
  });
  for (let i = 0; i < 7; i++) {
    const fy = -0.018 + (i / 6) * 0.036;
    const fib = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.017, 6), collagenMat);
    fib.position.set(0, fy, 0.0022);
    fib.rotation.z = Math.PI / 2 + (i % 2 === 0 ? 0.24 : -0.24);
    palmWoundGroup.add(fib);
    collagenFibers.push(fib);
  }

  // 24 Live Capillary Micro-Flow RBCs swirling around Right-Palm hyperemia healing bed!
  const CAP_COUNT = 24;
  const capPos = new Float32Array(CAP_COUNT * 3);
  const capGeo = new THREE.BufferGeometry();
  capGeo.setAttribute('position', new THREE.BufferAttribute(capPos, 3));
  const capMat = new THREE.PointsMaterial({
    color: 0xff6e63, size: 0.0045, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const palmCapPoints = new THREE.Points(capGeo, capMat);
  palmWoundGroup.add(palmCapPoints);

  // Live Brain -> Vagus Nerve -> Heart / Hands Reflex Pulses!
  const gReflexPulses = new THREE.Group();
  world.add(gReflexPulses);
  const reflexPulses = [];
  function triggerReflexPulse(kind = 'vagal_damp') {
    const colorMap = {
      vagal_damp: 0x5ce1c6,
      adrenaline: 0xe05a52,
      motor_reflex: 0x74f0ff,
      heal_dispatch: 0xe2b15b
    };
    const col = colorMap[kind] || 0x5ce1c6;
    // Target vagus (indices 1,2), spinal (0), or brachial arm nerves (3,4)
    const curveIndices = kind === 'vagal_damp' ? [1, 2, 1, 2] :
      kind === 'heal_dispatch' ? [0, 3, 4, 1] :
      kind === 'motor_reflex' ? [0, 3, 4, 5, 6] : [0, 1, 2, 3, 4];
    curveIndices.forEach((ci, idx) => {
      const curve = nerveCurves[ci % nerveCurves.length];
      if (!curve) return;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.014, 10, 8),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 })
      );
      gReflexPulses.add(orb);
      reflexPulses.push({ mesh: orb, curve, t: -idx * 0.14, speed: kind === 'motor_reflex' ? 1.55 : 1.05 });
    });
  }

  const pin01RingMat = new THREE.MeshBasicMaterial({ color: 0x5ce1c6, transparent: true, opacity: 0.0 });
  const pin01Ring = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.0028, 10, 32), pin01RingMat);
  pin01Ring.position.set(-0.284, 0.90, 0.040);
  pin01Ring.rotation.x = Math.PI / 2;
  gEvoFX.add(pin01Ring);

  // v10.0 3D BIO-ARCANE PIEZO-SHARD FASCIA LATTICE + CRYPTOCHROME HALO + PLANAR MOTES
  const gArcane = new THREE.Group();
  gEvoFX.add(gArcane);
  const PIEZO_COORDS = [
    [-0.105, 1.40,  0.036], [ 0.105, 1.40,  0.036], // Bilateral Clavicles
    [ 0.000, 1.30,  0.068], [ 0.000, 1.08, -0.056], // Sternum & Thoracic Spine
    [-0.255, 1.02,  0.028], [ 0.255, 1.02,  0.028], // Bilateral Forearms
    [-0.288, 0.87,  0.048], [ 0.288, 0.87,  0.048], // Bilateral Wrists (Pin 01 Locus)
    [-0.105, 0.94,  0.042], [ 0.105, 0.94,  0.042], // Bilateral Iliac Crests
    [-0.084, 0.48,  0.046], [ 0.084, 0.48,  0.046]  // Bilateral Patella / Shins
  ];
  const piezoNodeMat = new THREE.MeshStandardMaterial({
    color: 0x74f0ff, emissive: 0x5ce1c6, emissiveIntensity: 1.1, roughness: 0.18, metalness: 0.35, transparent: true, opacity: 0.0
  });
  const piezoNodes = PIEZO_COORDS.map(([x, y, z]) => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.014, 0), piezoNodeMat);
    m.position.set(x, y, z);
    gArcane.add(m);
    return m;
  });
  const piezoLineMat = new THREE.MeshBasicMaterial({ color: 0x74f0ff, transparent: true, opacity: 0.0 });
  const piezoLinks = [
    [[0, 1.30, 0.068], [-0.105, 1.40, 0.036], [-0.255, 1.02, 0.028], [-0.288, 0.87, 0.048]],
    [[0, 1.30, 0.068], [ 0.105, 1.40, 0.036], [ 0.255, 1.02, 0.028], [ 0.288, 0.87, 0.048]],
    [[0, 1.30, 0.068], [-0.105, 0.94, 0.042], [-0.084, 0.48, 0.046]],
    [[0, 1.30, 0.068], [ 0.105, 0.94, 0.042], [ 0.084, 0.48, 0.046]]
  ];
  piezoLinks.forEach(pts => gArcane.add(makeTube(pts, 0.0024, piezoLineMat, 18, 5).mesh));

  // Cryptochrome Radical-Pair Arcane-Vision Optic Halo around V1/Eyes
  const cryptoHaloMat = new THREE.MeshBasicMaterial({ color: 0xc4a8ff, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
  const cryptoHalo = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.0032, 10, 42), cryptoHaloMat);
  cryptoHalo.position.set(0, 1.635, 0.008);
  cryptoHalo.rotation.x = Math.PI / 2.4;
  gArcane.add(cryptoHalo);

  // 60 Live 3D Planar Ambient Field Motes (Syrania / Fernia / Irian / Dolurrh!)
  const PLANE_COUNT = 60;
  const planePos = new Float32Array(PLANE_COUNT * 3);
  const planeSeed = [];
  for (let i = 0; i < PLANE_COUNT; i++) {
    const ang = (i / PLANE_COUNT) * Math.PI * 2 + Math.random() * 0.4;
    const rad = 0.26 + Math.random() * 0.28;
    const y0 = 0.12 + Math.random() * 1.65;
    planeSeed.push({ ang, rad, y0, spd: 0.45 + Math.random() * 0.8 });
    planePos[i * 3] = Math.cos(ang) * rad;
    planePos[i * 3 + 1] = y0;
    planePos[i * 3 + 2] = Math.sin(ang) * rad;
  }
  const planeGeo = new THREE.BufferGeometry();
  planeGeo.setAttribute('position', new THREE.BufferAttribute(planePos, 3));
  const planeMat = new THREE.PointsMaterial({
    color: 0x74f0ff, size: 0.022, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const planeMotes = new THREE.Points(planeGeo, planeMat);
  gArcane.add(planeMotes);

  // v12.0 3D COUPLED BIO-ENERGETIC SYSTEM FIELD (1–2% Astral Core · 0% Mass · 0.000 INERT when confined!)
  const gBioField = new THREE.Group();
  gEvoFX.add(gBioField);
  const BIO_MODE_HEX = { balanced: 0x22d3ee, restore: 0x34d399, adapt: 0x60a5fa, evolve: 0xc084fc };
  const bioNexusMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.05, roughness: 0.16, metalness: 0.2,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const bioNexus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.036, 0.0045, 48, 8, 2, 3), bioNexusMat);
  bioNexus.position.set(0, 1.24, 0.048);
  gBioField.add(bioNexus);

  const bioMeridianMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const bioMeridianPaths = [
    [[0, 1.24, 0.048], [0, 1.44, 0.025], [0, 1.62, 0.01]],                           // Nexus -> Brain (Insula/ACC Telemetry)
    [[0, 1.24, 0.048], [0.14, 1.32, 0.035], [0.24, 1.04, 0.03], [0.295, 0.82, 0.055]], // Nexus -> Right Palm (Vm Restore)
    [[0, 1.24, 0.048], [-0.14, 1.32, 0.035], [-0.24, 1.04, 0.03], [-0.28, 0.84, 0.05]], // Nexus -> Left Arm
    [[0, 1.24, 0.048], [0.06, 1.12, 0.042], [0, 0.94, 0.03], [0, 0.72, 0.01]]          // Nexus -> Liver / Viscera / Marrow
  ];
  bioMeridianPaths.forEach(pts => gBioField.add(makeTube(pts, 0.0022, bioMeridianMat, 22, 5).mesh));

  // 3 Vertical Bio-Energetic Standing-Wave Scanning Rings (Vm Blueprint / Telemetry / Co-Evolution sweeps)
  const bioWaveRings = [0, 1, 2].map(idx => {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee, transparent: true, opacity: 0.16, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.0028, 8, 42), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.45 + idx * 0.42, 0.01);
    gBioField.add(ring);
    return { mesh: ring, mat, phase: idx / 3 };
  });

  // v13.0 GENESIS OPEN-ENDED EVOLUTION: 8 ANATOMICAL DE NOVO ORGAN NODES + EPOCH 4–5 HARMONIC SHELL
  const gGenesis = new THREE.Group();
  gEvoFX.add(gGenesis);
  const GENESIS_ANCHOR_POS = {
    torso:   [ 0.00, 1.18,  0.082],
    liver:   [-0.07, 1.07,  0.068],
    spine:   [ 0.00, 1.24, -0.072],
    head:    [ 0.00, 1.66,  0.020],
    sternum: [ 0.00, 1.29,  0.078],
    limbs:   [ 0.24, 0.98,  0.036],
    ribs:    [ 0.11, 1.16,  0.055],
    nexus:   [ 0.00, 1.24,  0.056]
  };
  const GENESIS_ANCHOR_HEX = {
    torso: 0x22d3ee, liver: 0xfb923c, spine: 0x34d399, head: 0xa78bfa,
    sternum: 0x60a5fa, limbs: 0xfbbf24, ribs: 0xe2e8f0, nexus: 0xe879f9
  };
  const genesisNodes = {};
  Object.entries(GENESIS_ANCHOR_POS).forEach(([key, [x, y, z]]) => {
    const col = GENESIS_ANCHOR_HEX[key];
    const mat = new THREE.MeshStandardMaterial({
      color: col, emissive: col, emissiveIntensity: 1.35, roughness: 0.15, metalness: 0.3,
      transparent: true, opacity: 0.0, depthWrite: false
    });
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.022, 0), mat);
    m.position.set(x, y, z);
    gGenesis.add(m);
    genesisNodes[key] = { mesh: m, mat, active: false };
  });
  const epochShellMat = new THREE.MeshBasicMaterial({
    color: 0xe879f9, wireframe: true, transparent: true, opacity: 0.0,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const epochShell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), epochShellMat);
  epochShell.scale.set(0.95, 2.35, 0.72);
  epochShell.position.set(0, 1.06, 0.01);
  gGenesis.add(epochShell);

  // ===========================================================================
  // 7. TRUE 3D MICROSCOPIC LIVING CELL (Cross-fades in at Deep Zoom > 8x!)
  // ===========================================================================
  gMicro.position.set(0, 1.24, 0.02);
  gMicro.scale.setScalar(0.14); // 14 cm visual bubble inside zoom space
  gMicro.visible = false;

  const cellMemMat = new THREE.MeshPhysicalMaterial({
    color: 0x4cc4ab, emissive: 0x0e3d35, emissiveIntensity: 0.45,
    roughness: 0.2, transmission: 0.65, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false
  });
  const cellMem = tagPick(new THREE.Mesh(new THREE.SphereGeometry(1.0, 36, 28), cellMemMat), 'cell', 'vmem');
  gMicro.add(cellMem);

  // 3D Translucent Nucleus + Animated 3D DNA Double-Helix + Multi-TP53 Proofreading Scanners!
  const nucMesh = tagPick(new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 26, 20),
    new THREE.MeshStandardMaterial({ color: 0xc4a8ff, emissive: 0x4a2e85, emissiveIntensity: 0.55, transparent: true, opacity: 0.30, depthWrite: false })
  ), 'cell', 'nucleus');
  gMicro.add(nucMesh);

  // Twin-strand 3D DNA Double-Helix inside the Nucleus
  const dnaGroup = new THREE.Group();
  const strandPtsA = [], strandPtsB = [];
  const HELIX_R = 0.115, HELIX_H = 0.52;
  for (let i = 0; i <= 24; i++) {
    const f = i / 24;
    const ang = f * Math.PI * 3.6;
    const y = (f - 0.5) * HELIX_H;
    strandPtsA.push([Math.cos(ang) * HELIX_R, y, Math.sin(ang) * HELIX_R]);
    strandPtsB.push([Math.cos(ang + Math.PI) * HELIX_R, y, Math.sin(ang + Math.PI) * HELIX_R]);
  }
  const dnaStrandMatA = new THREE.MeshStandardMaterial({ color: 0x74f0ff, emissive: 0x2689a3, emissiveIntensity: 0.9 });
  const dnaStrandMatB = new THREE.MeshStandardMaterial({ color: 0xd9c2ff, emissive: 0x6f42c1, emissiveIntensity: 0.9 });
  dnaGroup.add(makeTube(strandPtsA, 0.015, dnaStrandMatA, 32, 6).mesh);
  dnaGroup.add(makeTube(strandPtsB, 0.015, dnaStrandMatB, 32, 6).mesh);
  // 12 Color-coded Base-Pair Rungs (A-T gold / G-C teal / Evolved violet-magenta live from sarahDNA.js!)
  const dnaRungMats = [];
  for (let i = 1; i <= 12; i++) {
    const f = i / 13;
    const ang = f * Math.PI * 3.6;
    const y = (f - 0.5) * HELIX_H;
    const rMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xe2b15b : 0x4cc4ab });
    dnaRungMats.push(rMat);
    const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, HELIX_R * 2, 6), rMat);
    rung.position.set(0, y, 0);
    rung.rotation.z = Math.PI / 2;
    rung.rotation.y = -ang;
    dnaGroup.add(rung);
  }
  // 2 Glowing Emerald Multi-TP53 / Pol δ·ε Proofreading Scanner Rings sliding along the DNA strand!
  const tp53ScannerMat = new THREE.MeshBasicMaterial({ color: 0x5ce1c6, transparent: true, opacity: 0.95 });
  const tp53Scanners = [0, 1].map(() => {
    const sc = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.014, 8, 28), tp53ScannerMat);
    sc.rotation.x = Math.PI / 2;
    dnaGroup.add(sc);
    return sc;
  });
  gMicro.add(dnaGroup);

  const tp53Torus = tagPick(new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.022, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x4cc4ab, transparent: true, opacity: 0.85 })
  ), 'cell', 'nucleus');
  gMicro.add(tp53Torus);

  // 3D Mitochondria (98-99% Food ATP + UCP1)
  const microMitoMat = new THREE.MeshStandardMaterial({ color: 0xe05a52, emissive: 0x8f241c, emissiveIntensity: 0.72, roughness: 0.35 });
  const microMitos = [];
  [[-0.58, 0.28, 0.16], [-0.46, -0.44, -0.22], [0.46, -0.46, 0.26]].forEach(([x, y, z], idx) => {
    const m = tagPick(new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.24, 10, 16), microMitoMat), 'cell', 'mito');
    m.position.set(x, y, z);
    m.rotation.set(idx * 0.7, idx * 1.1, 0.5);
    gMicro.add(m);
    microMitos.push(m);
  });

  // 3D AMPK <-> mTORC1 Master Gate Ring
  const ampkMat = new THREE.MeshStandardMaterial({ color: 0x4cc4ab, emissive: 0x268f78, emissiveIntensity: 0.85 });
  const ampkGate = tagPick(new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.036, 12, 28), ampkMat), 'cell', 'ampk');
  ampkGate.position.set(0.58, 0.36, 0.14);
  gMicro.add(ampkGate);

  // 3D Ribosomes (Collagen III -> I Protein Beads)
  const riboGroup = new THREE.Group();
  const riboMat = new THREE.MeshStandardMaterial({ color: 0xe2b15b, emissive: 0x8f6218, emissiveIntensity: 0.75 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 1.4 - 0.7;
    const rb = tagPick(new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), riboMat), 'cell', 'ribosome');
    rb.position.set(0.56 + Math.cos(a) * 0.16, -0.05 + Math.sin(a) * 0.24, 0.22);
    riboGroup.add(rb);
  }
  gMicro.add(riboGroup);

  // 3D Strict 1–2% Bio-Energetic Pilot Light Core (0% mass · 0.000 INERT) + Hopfield Proofreading Beam -> DNA
  const pilotOrb = tagPick(new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 1),
    new THREE.MeshStandardMaterial({ color: 0xd9c2ff, emissive: 0x9b6eff, emissiveIntensity: 1.15, roughness: 0.15 })
  ), 'cell', 'pilot');
  pilotOrb.position.set(0.38, -0.52, -0.28);
  gMicro.add(pilotOrb);
  const pilotBeamMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const pilotBeam = makeTube([[0.38, -0.52, -0.28], [0.22, -0.28, -0.14], [0.0, 0.0, 0.0]], 0.018, pilotBeamMat, 16, 6).mesh;
  gMicro.add(pilotBeam);

  // ===========================================================================
  // 8. SMOOTH 3D ORBIT, CONTINUOUS ZOOM & CAMERA PRESETS
  // ===========================================================================
  const camState = {
    yaw: 0.26,       targetYaw: 0.26,
    pitch: 0.08,     targetPitch: 0.08,
    dist: 2.85,      targetDist: 2.85,
    focus: new THREE.Vector3(0, 0.96, 0),
    targetFocus: new THREE.Vector3(0, 0.96, 0),
    autoSpin: true
  };

  const PRESET_VIEWS = {
    full:    { focus: [0, 0.96, 0],       dist: 2.85, yaw: 0.26, pitch: 0.08, spin: true  },
    chest:   { focus: [0.01, 1.25, 0.02], dist: 0.78, yaw: 0.20, pitch: 0.05, spin: false },
    gut:     { focus: [0, 1.04, 0.01],    dist: 0.76, yaw: -0.18, pitch: 0.06, spin: false },
    brain:   { focus: [0, 1.635, 0.004],  dist: 0.44, yaw: 0.92, pitch: 0.06, spin: false },
    palm:    { focus: [-0.294, 0.84, 0.056], dist: 0.36, yaw: -0.45, pitch: 0.14, spin: false },
    forearm: { focus: [0.27, 1.00, 0.03], dist: 0.58, yaw: 0.38, pitch: 0.10, spin: false },
    cell:    { focus: [0, 1.24, 0.02],    dist: 0.34, yaw: 0.32, pitch: 0.16, spin: false }
  };

  function flyTo(presetKey) {
    const p = PRESET_VIEWS[presetKey] || PRESET_VIEWS.full;
    camState.targetFocus.set(p.focus[0], p.focus[1], p.focus[2]);
    camState.targetDist = p.dist;
    camState.targetYaw = p.yaw;
    camState.targetPitch = p.pitch;
    camState.autoSpin = Boolean(p.spin);
  }

  function setZoomFactor(zoomX) {
    // zoomX: 1.0 (full body 2.85m) -> 12.0 (micro cell 0.32m)
    const t = Math.max(0, Math.min(1, (zoomX - 1) / 11));
    camState.targetDist = 2.85 * Math.pow(0.32 / 2.85, t);
    if (zoomX >= 8.5) {
      camState.targetFocus.set(0, 1.24, 0.02);
      camState.autoSpin = false;
    }
  }

  // Pointer & Wheel interaction (Drag to orbit 360°, Shift-drag to pan, Wheel/Pinch to zoom, Tap/Click to pick 3D organ!)
  const raycaster = new THREE.Raycaster();
  const pointerDown = { x: 0, y: 0, active: false, moved: false, shift: false };
  const activeTouches = new Map();
  let lastPinchDist = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    renderer.domElement.setPointerCapture(e.pointerId);
    activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activeTouches.size === 1) {
      pointerDown.active = true;
      pointerDown.moved = false;
      pointerDown.x = e.clientX;
      pointerDown.y = e.clientY;
      pointerDown.shift = e.shiftKey || e.button === 2;
      camState.autoSpin = false;
    } else if (activeTouches.size === 2) {
      const pts = [...activeTouches.values()];
      lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!activeTouches.has(e.pointerId)) return;
    const prev = activeTouches.get(e.pointerId);
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activeTouches.size === 2) {
      const pts = [...activeTouches.values()];
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastPinchDist > 0) {
        camState.targetDist = Math.max(0.28, Math.min(3.8, camState.targetDist * (lastPinchDist / Math.max(10, d))));
      }
      lastPinchDist = d;
      pointerDown.moved = true;
      return;
    }

    if (!pointerDown.active) return;
    if (Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > 4) pointerDown.moved = true;

    if (pointerDown.shift) {
      // Pan focus vertically/horizontally
      const panScale = camState.dist * 0.0014;
      camState.targetFocus.y = Math.max(0.15, Math.min(1.75, camState.targetFocus.y + dy * panScale));
      camState.targetFocus.x = Math.max(-0.45, Math.min(0.45, camState.targetFocus.x - dx * panScale * Math.cos(camState.yaw)));
    } else {
      camState.targetYaw -= dx * 0.0085;
      camState.targetPitch = Math.max(-1.05, Math.min(1.05, camState.targetPitch + dy * 0.0075));
    }
  });

  function onPointerUp(e) {
    const wasTap = pointerDown.active && !pointerDown.moved && activeTouches.size === 1;
    activeTouches.delete(e.pointerId);
    if (activeTouches.size < 2) lastPinchDist = 0;
    if (activeTouches.size === 0) pointerDown.active = false;

    if (wasTap) {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const visiblePicks = pickables.filter(m => {
        let obj = m;
        while (obj) { if (!obj.visible) return false; obj = obj.parent; }
        return true;
      });
      const hits = raycaster.intersectObjects(visiblePicks, false);
      if (hits.length > 0) {
        const hit = hits[0].object;
        const { pickKind, pickId } = hit.userData;
        if (pickKind === 'organ' && onSelectOrgan) onSelectOrgan(pickId);
        else if (pickKind === 'brain' && onSelectBrain) onSelectBrain(pickId);
        else if (pickKind === 'cell' && onSelectCell) onSelectCell(pickId);
        // Smooth gentle focus toward tapped 3D organ
        const wp = new THREE.Vector3();
        hit.getWorldPosition(wp);
        if (pickKind !== 'cell') {
          camState.targetFocus.lerp(wp, 0.55);
          if (camState.targetDist > 1.2) camState.targetDist = 0.85;
        }
      }
    }
  }
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointercancel', onPointerUp);
  renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

  renderer.domElement.addEventListener('wheel', (e) => {
    e.preventDefault();
    camState.autoSpin = false;
    const factor = e.deltaY > 0 ? 1.11 : 0.90;
    camState.targetDist = Math.max(0.28, Math.min(3.8, camState.targetDist * factor));
  }, { passive: false });

  // ===========================================================================
  // 9. LIVE PHYSIOLOGICAL STATE SYNC (Reads Sarah's Real Evolved State!)
  // ===========================================================================
  const phys = {
    bpm: 56,
    ekgMode: 'calm',
    myelinMs: 38,
    pnnOpen: 0.35,
    ironCore: true,
    isStall: false,
    activeWound: 'palm',
    palmHealPct: 45,
    arcaneKappa: 0.0,
    plane: 'syrania',
    organelles: new Set(),
    evolved: new Set(),
    mindEyePure: true
  };

  const PLANE_HEX = { syrania: 0x74f0ff, fernia: 0xff9a3c, irian: 0x4cc4ab, dolurrh: 0x8d82ff };

  function updateState(next) {
    Object.assign(phys, next);
    const k = phys.arcaneKappa || 0;
    const isBurnout = k >= 0.81;
    const pCol = isBurnout ? 0xe05a52 : (PLANE_HEX[phys.plane] || 0x74f0ff);
    const gc = phys.genomeCascade || null;
    const stallNow = Boolean(phys.isStall || (gc && gc.ampkLocked));

    // Skin rim hue reflects real physiological state + Genetic Cascade + Bio-Arcane coupling!
    if (isBurnout) {
      skinUniforms.uRimColor.value.setHex(0xe05a52); // Dielectric tissue burnout crimson!
    } else if (stallNow) {
      skinUniforms.uRimColor.value.setHex(0x74b3f0); // Cold AMPK ice-blue stasis
    } else if (gc && gc.bakeBrickWarn) {
      skinUniforms.uRimColor.value.setHex(0xfb923c); // "Bake-Brick" elevated thermal output!
    } else if (k >= 0.14) {
      skinUniforms.uRimColor.value.setHex(pCol);     // Active Planar Bio-Arcane Resonance
    } else if (phys.evolved.has('scarless_c3') || (gc && gc.skinScore >= 70)) {
      skinUniforms.uRimColor.value.setHex(0x34d399); // Evolved scarless bio-teal dermal lattice
    } else {
      skinUniforms.uRimColor.value.setHex(0xe2b15b); // Warm amber vitality
    }

    // v10.0 3D Piezo-Shard Fascia Lattice, Cryptochrome Vision Halo & Planar Motes
    const hasPiezo = k >= 0.04 || (gc && gc.piezoCrystals > 0) || (phys.organelles && (phys.organelles.has('piezo_lattice') || phys.organelles.has('fernia_sink') || phys.organelles.has('irian_vmem')));
    const hasCrypto = k >= 0.02 || (gc && gc.piezoCrystals > 0) || (phys.organelles && phys.organelles.has('crypto_vision'));
    piezoNodeMat.color.setHex(pCol);
    piezoNodeMat.emissive.setHex(pCol);
    piezoNodeMat.opacity = hasPiezo ? Math.min(0.95, 0.42 + k * 0.7) : 0.0;
    piezoLineMat.color.setHex(pCol);
    piezoLineMat.opacity = hasPiezo ? Math.min(0.75, 0.24 + k * 0.65) : 0.0;
    cryptoHaloMat.color.setHex(isBurnout ? 0xe05a52 : 0xc4a8ff);
    cryptoHaloMat.opacity = hasCrypto ? Math.min(0.88, 0.48 + k * 0.45) : 0.0;
    planeMat.color.setHex(pCol);
    planeMat.opacity = (k >= 0.04 || (gc && gc.piezoCrystals > 0) || (phys.organelles && phys.organelles.size > 0)) ? Math.min(0.92, 0.30 + k * 0.7) : 0.0;

    // v12.0 3D Coupled Bio-Energetic Field (always internally alive at 1–2% cap; scales with C_E & R_E!)
    const bf = phys.bioField;
    const bfCol = isBurnout ? 0xe05a52 : ((bf && BIO_MODE_HEX[bf.bioMode]) || 0x22d3ee);
    const bfCoh = bf ? Math.max(0.20, (bf.coherence || 22) / 100) : 0.24;
    const bfRes = bf ? Math.max(0.16, (bf.resolution || 16) / 100) : 0.18;
    bioNexusMat.color.setHex(bfCol);
    bioNexusMat.emissive.setHex(bfCol);
    bioNexusMat.opacity = Math.min(0.92, 0.34 + bfCoh * 0.55);
    bioMeridianMat.color.setHex(bfCol);
    bioMeridianMat.opacity = Math.min(0.68, 0.14 + bfRes * 0.48);
    pilotBeamMat.color.setHex(bfCol);
    pilotBeamMat.opacity = Math.min(0.85, 0.28 + bfCoh * 0.52);
    bioWaveRings.forEach(w => w.mat.color.setHex(bfCol));

    // v13.0 Genesis Open-Ended Evolution De Novo Organ Nodes & Epoch 4–5 Geodesic Harmonic Shell!
    const gen = phys.genesis;
    const activeAnchors = new Set((gen && gen.anchors) || []);
    Object.entries(genesisNodes).forEach(([key, obj]) => {
      obj.active = activeAnchors.has(key);
      obj.mat.opacity = obj.active ? 0.92 : 0.0;
    });
    const epNum = (gen && gen.epochNum) || 1;
    epochShellMat.opacity = epNum >= 5 ? 0.16 : (epNum >= 4 ? 0.09 : 0.0);
    epochShellMat.color.setHex(epNum >= 5 ? 0xe879f9 : 0x22d3ee);

    // v15.0 Live 12x 3D DNA Double-Helix Base-Pair Synchronization & Multi-TP53 Purge/Drift Flash!
    const dh = phys.dnaHelix;
    if (dh && Array.isArray(dh.colors)) {
      for (let i = 0; i < dnaRungMats.length && i < dh.colors.length; i++) {
        dnaRungMats[i].color.setHex(dh.colors[i]);
      }
      tp53ScannerMat.color.setHex((dh.purgedFlash || (gc && gc.tp53DriftRisk)) ? 0xf87171 : 0x5ce1c6);
    } else if (gc && gc.tp53DriftRisk) {
      tp53ScannerMat.color.setHex(0xf87171);
    }

    // Bone reinforcement & v16.0 Parametric 3D Subject Morphing (Height, Mass, Frame + Lean Athletic Tone!)
    const strongBone = phys.evolved.has('trabecular') || Boolean(gc && gc.marrowScore >= 72);
    boneMat.opacity = strongBone ? 0.88 : 0.54;
    boneMat.emissive.setHex(strongBone ? 0x6b5628 : 0x201c16);
    const sm = phys.subjectMorph || { heightScale: 1.0, widthScale: 1.0, depthScale: 1.0 };
    const wS = sm.widthScale || 1.0;
    const hS = sm.heightScale || 1.0;
    const dS = sm.depthScale || 1.0;
    const leanFactor = (phys.evolved.has('myofibril_t2') ? 0.025 : 0) + (phys.evolved.has('tendon_col') ? 0.015 : 0);
    gSkin.scale.set(wS * (1 + leanFactor), hS * (1 + leanFactor * 0.12), dS * (1 + leanFactor * 0.7));
    [gSkeletal, gOrgans, gVascular, gNervous, gThermal, gEvoFX].forEach(grp => grp.scale.set(wS, hS, dS));

    // Evolved + Live Genetically Remodeled 3D Organ Visuals!
    heartRingMat.opacity = (phys.evolved.has('cardiac_sv') || (gc && gc.heartScore >= 68)) ? 0.78 : 0.0;
    cypAuraMat.opacity = (phys.evolved.has('cyp450_detox') || (gc && gc.liverScore >= 68)) ? 0.52 : 0.0;
    marrowShieldMat.opacity = (phys.evolved.has('tp53_vault') || (gc && gc.marrowScore >= 68)) ? 0.60 : 0.0;
    pin01RingMat.opacity = (phys.evolved.has('pin01_tap') || phys.evolved.has('sixth_finger') || (gc && gc.piezoCrystals > 0)) ? 0.88 : 0.0;
    brownFatMat.emissiveIntensity = (phys.evolved.has('ucp1_bat') || (gc && (gc.ucpHeatActive || gc.batScore >= 68))) ? 1.45 : 0.25;

    // Brain PNN & Constitutional Iron Core
    pnnCageMat.opacity = Math.max(0.06, (1.0 - phys.pnnOpen) * 0.42);
    ironCoreMat.color.setHex(phys.ironCore ? 0xe2b15b : 0x74b3f0);

    // Thermal wound halo position & state
    const wp = WOUND_POS[phys.activeWound] || WOUND_POS.palm;
    thermalHalo.position.copy(wp);
    thermalHaloMat.color.setHex(stallNow ? 0x74b3f0 : 0xe2b15b);

    // Microscopic 3D Cell AMPK Gate & UCP1 state (driven live by PRKAA2 + UCP1!)
    ampkMat.color.setHex(stallNow ? 0x74b3f0 : 0x4cc4ab);
    ampkMat.emissive.setHex(stallNow ? 0x264e7a : 0x22826c);
    cellMemMat.color.setHex(stallNow ? 0x74b3f0 : 0x4cc4ab);
    microMitoMat.color.setHex((phys.evolved.has('ucp1_bat') || (gc && gc.ucpHeatActive)) ? 0xfbbf24 : 0xe05a52);
  }

  function setLayerVisible(name, vis) {
    const map = { skin: gSkin, skeletal: gSkeletal, organs: gOrgans, vascular: gVascular, nervous: gNervous, thermal: gThermal };
    if (map[name]) map[name].visible = vis;
  }

  function resize() {
    const w = Math.max(260, container.clientWidth);
    const h = Math.max(360, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // ===========================================================================
  // 10. 60-FPS LIVING PHYSIOLOGY ANIMATION LOOP
  // ===========================================================================
  const clock = new THREE.Clock();
  let beatPhase = 0;
  let lastReportedZoom = 1;
  const tmpV = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    if (!container.offsetParent) return; // Pause GPU work when hidden
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    // Gentle orbital inertia + optional auto-spin
    if (camState.autoSpin) camState.targetYaw += dt * 0.18;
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

    // Continuous Zoom Scale (1x -> 12x) & Seamless Microscopic 3D Cell Transition!
    const showMicro = camState.dist < 0.42 && Math.abs(camState.focus.y - 1.24) < 0.18;
    const zoomX = +(1 + 11 * Math.max(0, Math.min(1, Math.log(2.85 / camState.dist) / Math.log(2.85 / 0.32)))).toFixed(1);
    if (Math.abs(zoomX - lastReportedZoom) >= 0.2 || showMicro !== gMicro.visible) {
      lastReportedZoom = zoomX;
      if (onZoomChange) onZoomChange(zoomX, showMicro);
    }

    gMicro.visible = showMicro;
    if (showMicro) {
      gMicro.rotation.y = t * 0.22;
      dnaGroup.rotation.y = -t * 0.95;
      tp53Scanners[0].position.y = Math.sin(t * 1.15) * 0.22;
      tp53Scanners[1].position.y = Math.sin(t * 1.15 + Math.PI) * 0.22;
      tp53Torus.rotation.z = t * 0.7;
      tp53Torus.rotation.x = Math.sin(t * 0.5) * 0.45;
      pilotOrb.rotation.y = -t * 1.1;
      pilotOrb.rotation.x = t * 0.8;
      if (!phys.isStall) {
        ampkGate.rotation.z = t * 1.4;
        riboGroup.rotation.z = Math.sin(t * 1.6) * 0.12;
      }
    }

    // 1. Live Two-Phase Lub-Dub 3D Heartbeat synced to real BPM
    beatPhase = (beatPhase + dt * (phys.bpm / 60)) % 1.0;
    const lub = Math.exp(-Math.pow((beatPhase - 0.14) / 0.055, 2));
    const dub = 0.55 * Math.exp(-Math.pow((beatPhase - 0.30) / 0.065, 2));
    const beat = lub + dub;
    heartMesh.scale.setScalar(1.0 + beat * 0.115);
    heartMat.emissiveIntensity = 0.55 + beat * 0.65;
    skinUniforms.uPulse.value = beat;
    if (heartRingMat.opacity > 0.01) heartRing.scale.setScalar(1.0 + beat * 0.18);

    // 2. Live 3D Breathing Lungs + Thoracic Diaphragm Dome (12/min calm -> 26/min panic)
    const respHz = phys.bpm > 120 ? 0.42 : 0.21;
    const breath = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * respHz);
    lungsGroup.scale.set(1 + breath * 0.055, 1 + breath * 0.03, 1 + breath * 0.065);
    diaphMesh.position.y = 1.158 - breath * 0.015; // Diaphragm flattens downward on inhalation
    diaphMesh.scale.set(1.06 + breath * 0.04, 0.42 - breath * 0.09, 0.72 + breath * 0.04);

    // 3. Live Traveling Blood Pulse Packets along 3D Arteries
    if (gVascular.visible && bloodCurves.length) {
      const bSpeed = (phys.bpm / 60) * 0.55;
      for (let i = 0; i < BLOOD_COUNT; i++) {
        const c = bloodCurves[i % bloodCurves.length];
        const u = (t * bSpeed + (i / BLOOD_COUNT) * 3.7) % 1.0;
        c.getPointAt(u, tmpV);
        bloodPos[i * 3] = tmpV.x;
        bloodPos[i * 3 + 1] = tmpV.y;
        bloodPos[i * 3 + 2] = tmpV.z;
      }
      bloodGeo.attributes.position.needsUpdate = true;
    }

    // 4. Live Traveling Action-Potential Photons (Speed scales directly with Myelination 38 -> 105 m/s!)
    if (gNervous.visible && nerveCurves.length) {
      const nSpeed = 0.22 + ((phys.myelinMs - 38) / 67) * 0.62;
      for (let i = 0; i < SPARK_COUNT; i++) {
        const c = nerveCurves[i % nerveCurves.length];
        const dir = i % 3 === 0 ? -1 : 1; // Bidirectional sensory + motor traffic!
        const raw = (t * nSpeed + (i / SPARK_COUNT) * 5.3) % 1.0;
        const u = dir > 0 ? raw : 1.0 - raw;
        c.getPointAt(u, tmpV);
        sparkPos[i * 3] = tmpV.x;
        sparkPos[i * 3 + 1] = tmpV.y;
        sparkPos[i * 3 + 2] = tmpV.z;
      }
      sparkGeo.attributes.position.needsUpdate = true;
    }

    // 4B. Live Brain -> Vagus / Spinal Reflex Pulse Waves
    for (let i = reflexPulses.length - 1; i >= 0; i--) {
      const rp = reflexPulses[i];
      rp.t += dt * rp.speed;
      if (rp.t < 0) { rp.mesh.visible = false; continue; }
      rp.mesh.visible = true;
      if (rp.t >= 1) { gReflexPulses.remove(rp.mesh); reflexPulses.splice(i, 1); continue; }
      rp.curve.getPointAt(rp.t, rp.mesh.position);
      rp.mesh.scale.setScalar(0.85 + 0.45 * Math.sin(rp.t * Math.PI));
    }

    // 5. Thermal halo, Visible 3D Palm Scarless Collagen III->I Weaving, Pin 01, UCP1, CYP450 & Marrow pulses
    thermalHalo.scale.setScalar(0.92 + 0.22 * Math.sin(t * 3.1));
    const hFrac = Math.max(0, Math.min(1, (phys.palmHealPct || 0) / 100));
    woundCleft.scale.set(Math.max(0.08, 1.05 - hFrac * 0.96), Math.max(0.15, 1.0 - hFrac * 0.82), 0.35);
    hyperemiaMat.opacity = phys.isStall ? 0.14 : (0.48 * (1 - hFrac * 0.72) * (0.85 + 0.15 * Math.sin(t * 3.4)));
    hyperemiaMat.color.setHex(phys.isStall ? 0x74b3f0 : (hFrac > 0.75 ? 0x5ce1c6 : 0xe05a52));
    collagenFibers.forEach((fib, idx) => {
      const threshold = idx / collagenFibers.length;
      const knit = Math.max(0.05, Math.min(1, (hFrac - threshold * 0.55) / 0.45));
      fib.scale.set(1, knit, 1);
      fib.visible = hFrac > 0.05;
    });
    collagenMat.emissiveIntensity = phys.isStall ? 0.15 : (0.55 + 0.35 * Math.sin(t * 4.2));
    capMat.color.setHex(phys.isStall ? 0x74b3f0 : (hFrac > 0.78 ? 0x5ce1c6 : 0xff6e63));
    const capSpeed = phys.isStall ? 0.35 : (1.2 + (phys.bpm / 60) * 0.9);
    for (let i = 0; i < CAP_COUNT; i++) {
      const a = t * capSpeed + (i / CAP_COUNT) * Math.PI * 2;
      const rad = 0.011 + 0.013 * (0.5 + 0.5 * Math.sin(i * 2.1 + t));
      capPos[i * 3]     = Math.cos(a) * rad;
      capPos[i * 3 + 1] = Math.sin(a) * rad * 1.65;
      capPos[i * 3 + 2] = 0.003 + 0.002 * Math.cos(a * 2);
    }
    capGeo.attributes.position.needsUpdate = true;

    if (pin01RingMat.opacity > 0.01) pin01Ring.scale.setScalar(0.88 + 0.25 * Math.sin(t * 4.0));
    if (cypAuraMat.opacity > 0.01) cypAura.rotation.y = t * 0.45;
    if (marrowShieldMat.opacity > 0.01) marrowShield.rotation.z = t * 0.35;
    ironCoreRing.rotation.z = t * 0.3;

    // 6. v10.0 Live 3D Piezo-Shard Fascia Lattice, Cryptochrome Vision Halo & Planar Motes!
    if (piezoNodeMat.opacity > 0.01) {
      const pFreq = (phys.arcaneKappa || 0) >= 0.81 ? 14.0 : 3.2; // Rapid arcing flicker at Dielectric Burnout!
      piezoNodes.forEach((n, idx) => {
        n.rotation.y = t * 1.4 + idx * 0.5;
        n.scale.setScalar(0.85 + 0.26 * Math.sin(t * pFreq + idx));
      });
    }
    if (cryptoHaloMat.opacity > 0.01) {
      cryptoHalo.rotation.z = t * 0.9;
      cryptoHalo.scale.setScalar(0.96 + 0.08 * Math.sin(t * 2.8));
    }
    if (planeMat.opacity > 0.01) {
      const p = phys.plane || 'syrania';
      const dirY = p === 'dolurrh' ? -0.06 : (p === 'fernia' ? 0.32 : (p === 'syrania' ? 0.22 : 0.12));
      const spin = p === 'irian' ? 0.95 : (p === 'dolurrh' ? 0.14 : 0.45);
      for (let i = 0; i < PLANE_COUNT; i++) {
        const sd = planeSeed[i];
        const a = sd.ang + t * spin * sd.spd;
        let y = (sd.y0 + t * dirY * sd.spd) % 1.75;
        if (y < 0.06) y += 1.70;
        const r = p === 'irian' ? (sd.rad * (0.72 + 0.22 * Math.sin(t * 1.6 + i))) : sd.rad;
        planePos[i * 3]     = Math.cos(a) * r;
        planePos[i * 3 + 1] = y;
        planePos[i * 3 + 2] = Math.sin(a) * r;
      }
      planeGeo.attributes.position.needsUpdate = true;
    }

    // 7. v12.0 Live 3D Coupled Bio-Energetic Field Standing-Wave & Cellular Proofreading Pulse
    const bf = phys.bioField;
    const bfCoh = bf ? Math.max(0.20, (bf.coherence || 22) / 100) : 0.24;
    const waveSpd = (bf && bf.bioMode === 'adapt') ? 0.55 : ((bf && bf.bioMode === 'restore') ? 0.34 : 0.42);
    bioNexus.rotation.y = t * 1.1;
    bioNexus.rotation.x = t * 0.65;
    bioNexus.scale.setScalar(0.90 + 0.16 * Math.sin(t * 3.1));
    bioWaveRings.forEach(w => {
      const prog = (t * waveSpd + w.phase) % 1.0;
      const yPos = 0.22 + prog * 1.48;
      w.mesh.position.y = yPos;
      // Gently hug Sarah's female torso/head/limb envelope radius!
      const envR = yPos > 1.52 ? 0.115 : (yPos > 1.05 ? 0.195 : (yPos > 0.72 ? 0.175 : 0.145));
      w.mesh.scale.setScalar(envR / 0.185);
      const fade = Math.sin(prog * Math.PI);
      w.mat.opacity = fade * (0.10 + bfCoh * 0.28);
    });
    if (gMicro.visible) {
      pilotBeamMat.opacity = (0.28 + bfCoh * 0.46) * (0.78 + 0.22 * Math.sin(t * 5.2));
    }
    // 8. v13.0 Animate Active De Novo Organ Nodes & Epoch 4–5 Geodesic Shell
    let gIdx = 0;
    for (const key in genesisNodes) {
      const gn = genesisNodes[key];
      if (gn.active) {
        gn.mesh.rotation.y = t * 1.6 + gIdx;
        gn.mesh.rotation.x = t * 0.9 + gIdx * 0.5;
        gn.mesh.scale.setScalar(0.88 + 0.22 * Math.sin(t * 3.4 + gIdx));
      }
      gIdx++;
    }
    if (epochShellMat.opacity > 0.005) {
      epochShell.rotation.y = t * 0.24;
      const ePulse = 1.0 + 0.025 * Math.sin(t * 1.8);
      epochShell.scale.set(0.95 * ePulse, 2.35 * ePulse, 0.72 * ePulse);
    }

    renderer.render(scene, camera);
  }
  animate();

  return {
    flyTo,
    setZoomFactor,
    setLayerVisible,
    updateState,
    triggerReflexPulse,
    resize,
    setAutoSpin: (v) => { camState.autoSpin = Boolean(v); }
  };
}
