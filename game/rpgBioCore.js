// =============================================================================
// ENGINE OF CHANGE: SHARN CHRONICLES — rpgBioCore.js
// The Sarah Evolution Engine running SILENTLY IN THE BACKGROUND as the RPG's
// hidden biophysical ruleset (Conservation of Mass, 1.55 W Pilot Cap,
// 0.000 INERT Stealth Radius, Myelin Reflex Timing, Autonomous Evolution).
// =============================================================================

import {
  CANON_SARAH_PROFILE,
  PRESET_SUBJECTS,
  computeSubjectPhysiology,
  saveCustomSubject,
  loadCustomSubject
} from '../sarah-evolution-engine/sarahSubjects.js';

export { CANON_SARAH_PROFILE, PRESET_SUBJECTS, computeSubjectPhysiology, saveCustomSubject, loadCustomSubject };

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const BIO_ADAPTATIONS = [
  {
    id: 'col3a1',
    name: 'Zero-Scar Dermis (COL3A1)',
    icon: '🩹',
    maxLvl: 3,
    xpCost: 35,
    mThCost: 0.25,
    desc: 'Passive HP regen while exploring & after battles using real calories (no permanent scar debuffs).'
  },
  {
    id: 'myelin',
    name: 'Hyper-Myelin Reflex (MBP)',
    icon: '⚡',
    maxLvl: 3,
    xpCost: 40,
    mThCost: 0.35,
    desc: 'Boosts walk/dash speed and visibly widens golden Crit & Parry windows in RPG combat!'
  },
  {
    id: 'tp53',
    name: 'Multi-TP53 Purge Guard',
    icon: '🧬',
    maxLvl: 3,
    xpCost: 35,
    mThCost: 0.0,
    desc: '+18 Max HP per rank & halves poison/caustic lye/blight damage.'
  },
  {
    id: 'cloak',
    name: '0.000 INERT Phase-Cloak',
    icon: '🕶️',
    maxLvl: 3,
    xpCost: 45,
    mThCost: -1.6,
    desc: 'Compresses external arcane signature — dramatically shrinks Guard & Jorasco vision cones!'
  },
  {
    id: 'furnace',
    name: 'UCP1 Inner Furnace',
    icon: '🔥',
    maxLvl: 3,
    xpCost: 38,
    mThCost: 0.55,
    desc: '+22% Attack Power & resists Cogsgate cold and Ashblack volcanic heat.'
  },
  {
    id: 'planar',
    name: 'Magnetite Planar Lattice',
    icon: '📡',
    maxLvl: 3,
    xpCost: 50,
    mThCost: 1.2,
    desc: 'Unlocks & supercharges Planar Arc Surge combat skill (+mTh stealth risk if uncloaked!).'
  }
];

// Computes real RPG stats silently from the underlying Sarah Evolution physics
export function computeRPGStats(save) {
  const subject = save.subject || CANON_SARAH_PROFILE;
  const phys = computeSubjectPhysiology(subject);
  const ad = save.adaptations || {};

  const level = Math.max(1, save.level || 1);
  const maxHp = 90 + (level - 1) * 14 + (ad.tp53 || 0) * 18;
  const maxEnergy = 100; // Real Food/Calories stamina tank

  // Myelin speed (m/s) -> directly drives move speed + combat Crit/Parry sweet-spot width!
  const myelinMs = clamp(
    phys.arch.myelinStart + (ad.myelin || 0) * 20 + (level - 1) * 2,
    38,
    110
  );
  const moveSpeed = 148 + (myelinMs - 38) * 1.15;
  const critWindowBonus = (myelinMs - 38) / 72; // 0..1

  // Attack & Defense
  const atk = Math.round(14 + (level - 1) * 3 + (ad.furnace || 0) * 4 + (save.weaponAtk || 0));
  const def = Math.round(4 + (level - 1) * 1.5 + (ad.col3a1 || 0) * 2 + (ad.tp53 || 0) * 2);

  // External Arcane Signature (mTh) — governs guard pink-crystal detection radius!
  let rawMTh = 0.20 + (save.cloakBuffSteps > 0 ? -1.4 : 0);
  for (const spec of BIO_ADAPTATIONS) {
    rawMTh += (ad[spec.id] || 0) * spec.mThCost;
  }
  const stealthMTh = +clamp(rawMTh, 0.0, 9.0).toFixed(2);
  // Vision cone multiplier for patrols: 0.55x when ultra-cloaked, up to 1.65x when glowing > 5 mTh
  const detectionScale = clamp(0.72 + (stealthMTh / 5.0) * 0.58 - (ad.cloak || 0) * 0.08, 0.48, 1.75);

  // Live heart rate & AMPK famine gate
  const ampkStall = (save.calories || 0) <= 12;
  const bpm = Math.round(
    clamp(
      phys.baseBpm + ((maxHp - (save.hp || maxHp)) / maxHp) * 36 + (save.inCombat ? 24 : 0),
      46,
      138
    )
  );

  return {
    phys,
    level,
    maxHp,
    maxEnergy,
    myelinMs,
    moveSpeed,
    critWindowBonus,
    atk,
    def,
    stealthMTh,
    detectionScale,
    ampkStall,
    bpm
  };
}

// Background passive tick called every second during exploration:
// Conservation of Mass — if injured and fed, Sarah silently burns calories to knit wounds scarlessly!
export function tickBackgroundBiology(save, dtSec, onNotice) {
  const st = computeRPGStats(save);
  // Subtle calorie burn while moving/exploring
  if (save.isMoving) {
    save.calories = clamp(save.calories - 0.32 * dtSec, 0, 100);
  }
  if (save.cloakBuffSteps > 0 && save.isMoving) {
    save.cloakBuffSteps = Math.max(0, save.cloakBuffSteps - dtSec);
  }

  // Zero-Scar passive healing when calories > 22%
  if (save.hp < st.maxHp && save.calories > 22 && !save.inCombat) {
    const healRate = (0.9 + (save.adaptations.col3a1 || 0) * 1.1) * dtSec;
    const prevHp = Math.floor(save.hp);
    save.hp = Math.min(st.maxHp, save.hp + healRate);
    save.calories = Math.max(0, save.calories - healRate * 0.55);
    if (Math.floor(save.hp) > prevHp && Math.floor(save.hp) === st.maxHp && onNotice) {
      onNotice('🩹 Zero-Scar dermis closed remaining wounds cleanly.');
    }
  }

  // Autonomous background adaptation nudges (when player gains enough exposure XP)
  const xpForNext = save.level * 70;
  if (save.xp >= xpForNext) {
    save.xp -= xpForNext;
    save.level += 1;
    save.evoPoints = (save.evoPoints || 0) + 1;
    const nextStats = computeRPGStats(save);
    save.hp = nextStats.maxHp;
    if (onNotice) {
      onNotice(`✨ LEVEL UP (Lv ${save.level})! +1 Adaptation Point — press [C] to evolve or check stats!`);
    }
  }
}
