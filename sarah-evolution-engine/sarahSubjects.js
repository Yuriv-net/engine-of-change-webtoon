// =============================================================================
// SARAH EVOLUTION ENGINE v16.0 — SUBJECT FORGE (GENERIC HUMAN PROFILE ENGINE)
// Allows any reader to run the full Evolution Engine as Sarah Brennan (Canon)
// OR create & evolve their own personalized human profile with real:
//   • Mifflin-St Jeor Basal Metabolic Rate (BMR) & Basal Wattage
//   • Allometric Protein/DHA targets, VO2max, Resting BPM & Reflex baseline
//   • Strict 1–2% Bio-Energetic Core calibration (0% free structural mass)
//   • Parametric 3D Body Morphing (Female / Male / Androgynous, Height & Mass)
//   • Custom Constitutional Iron Core (PNN-Locked Identity Pledge)
// =============================================================================

export const SUBJECT_ARCHETYPES = {
  canon_sarah: {
    id: 'canon_sarah',
    label: 'Alchemist / Systems Thinker (Canon)',
    desc: 'Sharp analytical recall, disciplined hands, steady autonomic calm (56 BPM), balanced Sharn endurance.',
    bpmDelta: -4, vo2Delta: +2, reflexDelta: -8, myelinStart: 38, kcalStart: 920,
    focus: 'auto', startTemp: 16, startFood: 72
  },
  scholar: {
    id: 'scholar',
    label: 'Scholar / Engineer',
    desc: 'High starting working memory & rapid synaptic consolidation; moderate cardiovascular baseline.',
    bpmDelta: +2, vo2Delta: -2, reflexDelta: -4, myelinStart: 41, kcalStart: 880,
    focus: 'reflex', startTemp: 20, startFood: 80
  },
  athlete: {
    id: 'athlete',
    label: 'Athlete / Climber',
    desc: 'Low resting pulse, high VO2max & denser trabecular bone struts; higher daily caloric burn.',
    bpmDelta: -10, vo2Delta: +12, reflexDelta: -22, myelinStart: 43, kcalStart: 1080,
    focus: 'reflex', startTemp: 18, startFood: 88
  },
  craftsman: {
    id: 'craftsman',
    label: 'Craftsman / Medic',
    desc: 'Fine motor steadiness, resilient dermal barrier, and practical toxin/wound tolerance.',
    bpmDelta: -3, vo2Delta: +3, reflexDelta: -10, myelinStart: 40, kcalStart: 940,
    focus: 'repair', startTemp: 18, startFood: 82
  },
  creative: {
    id: 'creative',
    label: 'Visionary / Night-Owl',
    desc: 'Elevated REM associative synthesis & high neuroplasticity ceiling; higher sleep-debt sensitivity.',
    bpmDelta: +1, vo2Delta: 0, reflexDelta: -5, myelinStart: 42, kcalStart: 860,
    focus: 'arcane', startTemp: 21, startFood: 76
  },
  survivor: {
    id: 'survivor',
    label: 'Frontier Survivor',
    desc: 'Fast AMPK energy-conservation switch & cold/scarcity grit; begins with a lean larder reserve.',
    bpmDelta: -6, vo2Delta: +6, reflexDelta: -14, myelinStart: 39, kcalStart: 640,
    focus: 'survival', startTemp: 6, startFood: 48
  }
};

export const ORIGIN_ENVIRONMENTS = {
  sharn_dura:   { id: 'sharn_dura',   label: 'Sharn Lower Dura (Eberron)', tempC: 16, food: 72, combat: 40, toxin: 45, flux: 10, opsec: 88, plane: 'syrania' },
  upper_sharn:  { id: 'upper_sharn',  label: 'Upper Sharn Spire (Syrania)', tempC: 17, food: 90, combat: 30, toxin: 20, flux: 82, opsec: 35, plane: 'syrania' },
  earth_modern: { id: 'earth_modern', label: 'Modern Earth (Urban Baseline)', tempC: 21, food: 92, combat: 15, toxin: 18, flux: 0,  opsec: 95, plane: 'irian' },
  arctic_edge:  { id: 'arctic_edge',  label: 'Arctic Frontier (-2°C)',        tempC: -2, food: 58, combat: 35, toxin: 20, flux: 12, opsec: 85, plane: 'dolurrh' },
  foundry_heat: { id: 'foundry_heat', label: 'Volcanic Foundry (36°C)',       tempC: 36, food: 82, combat: 55, toxin: 72, flux: 68, opsec: 40, plane: 'fernia' }
};

export const CANON_SARAH_PROFILE = {
  id: 'sarah_canon',
  isCanon: true,
  name: 'Sarah Brennan',
  frame: 'female',      // 'female' | 'male' | 'androgynous'
  age: 21,
  heightCm: 173,
  massKg: 59.0,
  archetype: 'canon_sarah',
  origin: 'sharn_dura',
  pilotPct: 1.43,       // Strictly inside 1.0–2.0% cap (0% free structural mass)
  ironCorePledge: 'Protect the vulnerable · Never trade empathy for power · Stay Sarah Brennan'
};

export const PRESET_SUBJECTS = [
  CANON_SARAH_PROFILE,
  {
    id: 'preset_david',
    isCanon: false,
    name: 'David',
    frame: 'male',
    age: 32,
    heightCm: 182,
    massKg: 81.0,
    archetype: 'scholar',
    origin: 'earth_modern',
    pilotPct: 1.50,
    ironCorePledge: 'Keep learning · Protect loved ones · Build tools that outlast fear'
  },
  {
    id: 'preset_maya',
    isCanon: false,
    name: 'Maya',
    frame: 'female',
    age: 26,
    heightCm: 166,
    massKg: 57.0,
    archetype: 'athlete',
    origin: 'upper_sharn',
    pilotPct: 1.65,
    ironCorePledge: 'Master motion and breath · Never abandon a companion on the ridge'
  },
  {
    id: 'preset_kai',
    isCanon: false,
    name: 'Kai',
    frame: 'androgynous',
    age: 28,
    heightCm: 176,
    massKg: 67.5,
    archetype: 'creative',
    origin: 'foundry_heat',
    pilotPct: 1.80,
    ironCorePledge: 'Turn pressure into invention · Guard curiosity against dogma'
  }
];

// Compute real human biophysical baseline using Mifflin-St Jeor & allometric scaling
export function computeSubjectPhysiology(profile) {
  const p = { ...CANON_SARAH_PROFILE, ...profile };
  const age = Math.max(16, Math.min(80, Number(p.age) || 25));
  const heightCm = Math.max(145, Math.min(210, Number(p.heightCm) || 173));
  const massKg = Math.max(42, Math.min(135, Number(p.massKg) || 65));
  const pilotPct = Math.max(1.0, Math.min(2.0, Number(p.pilotPct) || 1.43));
  const arch = SUBJECT_ARCHETYPES[p.archetype] || SUBJECT_ARCHETYPES.scholar;
  const orig = ORIGIN_ENVIRONMENTS[p.origin] || ORIGIN_ENVIRONMENTS.sharn_dura;

  // Mifflin-St Jeor BMR (kcal/day)
  const frameOffset = p.frame === 'male' ? 5 : (p.frame === 'female' ? -161 : -78);
  const bmrKcal = Math.round(10 * massKg + 6.25 * heightCm - 5 * age + frameOffset);
  const basalW = +(bmrKcal * 4184 / 86400).toFixed(1);
  // Active daily average wattage (~1.42x BMR)
  const activeW = +(basalW * 1.42).toFixed(1);
  const pilotW = +((activeW * (pilotPct / 100))).toFixed(2);
  const cLight = 2.99792458e8;
  const wasteNgDay = +((pilotW * 86400 / (cLight * cLight)) * 1e12).toFixed(3);

  const bmi = +(massKg / Math.pow(heightCm / 100, 2)).toFixed(1);
  const proteinTargetG = Math.round(massKg * 1.65);
  const baseVo2 = Math.max(26, Math.min(68, Math.round((p.frame === 'male' ? 45 : 39) - (age - 22) * 0.25 + arch.vo2Delta)));
  const baseBpm = Math.max(44, Math.min(78, Math.round(60 + arch.bpmDelta + (age > 45 ? 2 : 0))));
  const baseReflexMs = Math.max(195, Math.min(320, Math.round(272 + (age - 21) * 0.8 + arch.reflexDelta)));

  // Parametric 3D body morphing ratios relative to Sarah's 173 cm / 59 kg baseline
  const heightScale = +(heightCm / 173.0).toFixed(3);
  const bmiNorm = Math.max(0.84, Math.min(1.24, Math.sqrt(massKg / (59.0 * heightScale))));
  const widthScale = +(bmiNorm * (p.frame === 'male' ? 1.09 : (p.frame === 'androgynous' ? 1.03 : 1.0))).toFixed(3);
  const depthScale = +(bmiNorm * (p.frame === 'male' ? 1.06 : 1.0)).toFixed(3);
  const shoulderScale = p.frame === 'male' ? 1.12 : (p.frame === 'androgynous' ? 1.05 : 1.0);

  const frameShort = p.frame === 'male' ? 'M' : (p.frame === 'female' ? 'F' : 'X');
  const headerSubtitle = `SUBJECT: ${p.name.toUpperCase()} (${age}${frameShort} · ${massKg.toFixed(1)} KG · ${heightCm} CM)`;

  return {
    profile: { ...p, age, heightCm, massKg, pilotPct },
    arch,
    orig,
    bmrKcal,
    basalW,
    activeW,
    pilotW,
    pilotPct,
    foodPct: +(100 - pilotPct).toFixed(2),
    wasteNgDay,
    bmi,
    proteinTargetG,
    baseVo2,
    baseBpm,
    baseReflexMs,
    frameShort,
    headerSubtitle,
    morph3D: { frame: p.frame, heightScale, widthScale, depthScale, shoulderScale }
  };
}

export function saveCustomSubject(profile) {
  try {
    localStorage.setItem('sarah_evo_custom_subject_v16', JSON.stringify(profile));
  } catch (_) {}
}

export function loadCustomSubject() {
  try {
    const raw = localStorage.getItem('sarah_evo_custom_subject_v16');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.name) return { ...CANON_SARAH_PROFILE, ...parsed, isCanon: false };
  } catch (_) {}
  return null;
}
