// =============================================================================
// SARAH EVOLUTION ENGINE v14.0 — AUTONOMOUS LIVING ORGANISM & CLADE GAUNTLET
// 1. Continuous-Time Autonomous Eberron Life-Loop + Closed-Loop Bio-Energetic
//    Homeostasis Controller (auto-switching Restore / Adapt / Evolve / AMPK Stasis
//    while strictly obeying <= 2.0% Energy Core & 0.000 g free mass!).
// 2. Quantitative 5-Trial Head-to-Head Phylogenetic Clade Gauntlet Evaluator
//    comparing any two branches from Sarah's Living Phylogenetic Tree!
// =============================================================================

const SHARN_EVENTS = [
  { id: 'normal_work',   weight: 42, title: 'Lower Dura Bench & Coastal Herring', temp: 16, foodDelta: +24, dmg: 0,  stress: 14, kind: 'calm',   desc: 'Steady wet-lab craft, hot rye & herring DHA replenish real glycogen + lipids.' },
  { id: 'cold_rain',     weight: 16, title: 'Freezing Skybridge Rainstorm (3°C)', temp: 3,  foodDelta: +12, dmg: 0,  stress: 38, kind: 'cold',   desc: 'Sleet across Lower Dura ramps thermogenic demand and peripheral vasoconstriction.' },
  { id: 'famine_spell',  weight: 11, title: 'Supply Blockade · Empty Larder',     temp: 7,  foodDelta: -22, dmg: 0,  stress: 56, kind: 'famine', desc: 'Rations dry up; liver glycogen drops toward the AMPK metabolic stall gate!' },
  { id: 'potash_burn',   weight: 9,  title: 'Caustic Potash Splash (Forearm)',    temp: 22, foodDelta: +8,  dmg: 22, stress: 68, kind: 'trauma', desc: 'Alkaline lye tears dermal epithelium — immediate Vm impedance anomaly detected!' },
  { id: 'daask_ambush',  weight: 8,  title: 'Lower Dura Daask Alley Ambush',      temp: 14, foodDelta: +6,  dmg: 26, stress: 82, kind: 'combat', desc: 'Sudden blade lunge in lantern-fog tests myelinated reflexes & vagal panic clamp!' },
  { id: 'jorasco_audit', weight: 8,  title: 'House Jorasco Pink-Crystal Audit',   temp: 18, foodDelta: +14, dmg: 0,  stress: 62, kind: 'audit',  desc: 'Healer sweeps a calibrated detection crystal & brass rod across Sarah’s wrist!' },
  { id: 'syrania_flux',  weight: 6,  title: 'Upper Sharn Syrania Updraft Surge',  temp: 15, foodDelta: +18, dmg: 0,  stress: 34, kind: 'planar', desc: 'High-altitude manifest zone resonance washes over Sarah’s bio-energetic lattice.' }
];

function pickEvent() {
  const total = SHARN_EVENTS.reduce((s, e) => s + e.weight, 0);
  let r = Math.random() * total;
  for (const e of SHARN_EVENTS) {
    r -= e.weight;
    if (r <= 0) return e;
  }
  return SHARN_EVENTS[0];
}

export function createAutonomousLifeLoop() {
  let running = false;
  let speed = 1;           // 1x, 4x, 16x
  let autoHomeostasis = true;
  let simDay = 2;
  let integrity = 96.0;    // Tissue Integrity %
  let glycogen = 82.0;     // Strictly food-derived glycogen %
  let stress = 18.0;       // Instantaneous environmental stress %
  let auditsPassed = 0;
  let auditsTotal = 0;
  let stasisDays = 0;
  let lastMode = 'balanced';
  let lastEvent = SHARN_EVENTS[0];
  let feed = [];
  // Rolling 64-step history for real-time oscilloscope canvas
  const trace = [];
  for (let i = 0; i < 48; i++) {
    trace.push({ int: 96, gly: 82, ce: 22, stress: 18 });
  }

  function reset() {
    running = false;
    simDay = 2;
    integrity = 96.0;
    glycogen = 82.0;
    stress = 18.0;
    auditsPassed = 0;
    auditsTotal = 0;
    stasisDays = 0;
    lastMode = 'balanced';
    lastEvent = SHARN_EVENTS[0];
    feed = [];
    trace.length = 0;
    for (let i = 0; i < 48; i++) trace.push({ int: 96, gly: 82, ce: 22, stress: 18 });
  }

  // Advance 1 autonomous living day using Sarah's REAL coupled Bio-Energetic + Genetic engines!
  function stepDay({ realEvo, genesis, geneticProfile = null }) {
    simDay += 1;
    const ev = pickEvent();
    lastEvent = ev;

    const bf = realEvo.getBioField();
    const gNode = genesis.getActiveNode();
    const organCount = gNode.organs.length + gNode.customFusions.length;
    const gMods = geneticProfile ? geneticProfile.getSimulationModifiers({
      evoCoherence: bf.coherence,
      evoResolution: bf.resolution
    }) : null;

    // 1. Apply stochastic Eberron hazard mitigated by Sarah's REAL evolved genome & defenses!
    let actualDmg = ev.dmg;
    if (ev.kind === 'trauma') {
      const detoxShield = gMods ? gMods.detoxMitigation * 0.55 : 0;
      actualDmg *= Math.max(0.28, 1.0 - 0.38 * (bf.resolution / 100) - detoxShield);
    } else if (ev.kind === 'combat') {
      const genomeDodge = gMods ? gMods.combatDodgeBoost : 0;
      const dodge = Math.min(0.82, 0.35 * (bf.resolution / 100) + organCount * 0.06 + genomeDodge);
      actualDmg *= (1.0 - dodge);
    }
    integrity = Math.max(12.0, integrity - actualDmg);
    stress = ev.stress;

    // 2. Autonomous Closed-Loop Bio-Energetic Homeostasis Policy
    let chosenMode = bf.bioMode;
    let actionNote = '';
    let isStasis = false;
    let pulseType = 'heal_dispatch';
    let triggeredGenesis = false;

    if (autoHomeostasis) {
      if (ev.kind === 'audit') {
        auditsTotal += 1;
        // Instant internal dielectric phase-lock: Q_conf -> 99.9% (0.000 INERT!)
        chosenMode = 'adapt';
        realEvo.setBioMode('adapt');
        realEvo.choices.opsecStrict = 96;
        realEvo.energyCore.confinement = 99.9;
        if (geneticProfile) geneticProfile.absorbLiveEvent('audit', { days: 1, autoAdapt: true });
        const stealthOk = gMods ? gMods.stealthPass : true;
        if (stealthOk) auditsPassed += 1;
        pulseType = 'vagal_damp';
        actionNote = stealthOk
          ? `Auto-OpSec snapped Q_conf → 99.9% & Genome Phase-Cloak (<5.0 mTh · Audit #${auditsPassed}/${auditsTotal} PASSED)`
          : `Jorasco rod tripped (${gMods.stealthMTh} mTh > 5.0 mTh)! Lower κ or engage Phase-Cloak!`;
      } else if (glycogen + ev.foodDelta - 16 < 24) {
        // Strict Conservation of Mass: enter zero-free-mass AMPK Stasis Lock!
        isStasis = true;
        stasisDays += 1;
        chosenMode = 'restore';
        realEvo.setBioMode('restore');
        realEvo.choices.foodLevel = 28;
        pulseType = 'vagal_damp';
        actionNote = `PRKAA2 AMPK Stasis Lock engaged (-62% BMR · 0% free mass · MT-ATP6 pilot protects Vm & Iron Core)`;
      } else if (integrity < 86) {
        chosenMode = 'restore';
        realEvo.setBioMode('restore');
        realEvo.choices.foodLevel = Math.max(70, realEvo.choices.foodLevel);
        pulseType = 'heal_dispatch';
        actionNote = `COL3A1/GJA1 Self-Restore (${gMods ? gMods.repairSpeedMult : 1.0}× genome speed · drawn strictly from food glycogen)`;
      } else if (ev.kind === 'combat' || ev.kind === 'cold') {
        chosenMode = 'adapt';
        realEvo.setBioMode('adapt');
        pulseType = 'motor_reflex';
        actionNote = `Auto Self-Adapt routed MBP/CHRNA7 autonomic telemetry & UCP1 cold-defense`;
      } else {
        chosenMode = 'evolve';
        realEvo.setBioMode('evolve');
        realEvo.choices.foodLevel = 88;
        pulseType = 'heal_dispatch';
        actionNote = `Safe & fed → Auto Self-Evolve deepening 46,XX chromatin R_E & TP53 clonal sweeps`;
      }
    } else {
      if (ev.kind === 'audit') {
        auditsTotal += 1;
        const stealthOk = bf.confinement >= 95.0 && (!gMods || gMods.stealthPass);
        if (stealthOk) auditsPassed += 1;
      }
      isStasis = glycogen < 24;
      actionNote = `Manual mode (${chosenMode}) active during ${ev.title}`;
    }

    lastMode = isStasis ? 'stasis' : chosenMode;

    // 3. Strict Food-Derived Glycogen & Tissue Repair Thermodynamics (Zero Free Mass!)
    const coldBurn = Math.max(0, (14 - ev.temp) * 0.45);
    const stasisRelief = gMods ? (1.0 - gMods.ampkStasisProtect * 0.25) : 1.0;
    const bmrDrain = isStasis ? (6.5 * stasisRelief) : (17.5 + coldBurn);
    glycogen = Math.max(8.0, Math.min(100.0, glycogen + ev.foodDelta - bmrDrain));

    if (!isStasis && integrity < 100.0 && glycogen > 18.0) {
      const baseHeal = chosenMode === 'restore' ? (11.0 + 6.5 * (bf.coherence / 100)) : 5.5;
      const healSpeed = baseHeal * (gMods ? gMods.repairSpeedMult : 1.0);
      const actualHeal = Math.min(100.0 - integrity, healSpeed);
      integrity += actualHeal;
      glycogen = Math.max(8.0, glycogen - actualHeal * 0.40);
    }

    // 4. Advance real coupled genetic/bio-energetic evolution & feed event back into Bio-Energetic Genome!
    realEvo.env.tempC = ev.temp;
    if (ev.kind === 'trauma') realEvo.env.trauma = 82;
    else if (ev.kind === 'combat') realEvo.env.combat = 85;
    else if (ev.kind === 'planar') realEvo.env.manifestFlux = 68;
    else realEvo.env.manifestFlux = 12;

    const evoRes = (simDay % 3 === 0) ? realEvo.stepCycle(1) : null;
    const genomePulse = (geneticProfile && ev.kind !== 'audit')
      ? geneticProfile.absorbLiveEvent(ev.kind, { days: 1, autoAdapt: autoHomeostasis })
      : null;

    // Every 14 autonomous days in Evolve mode with sufficient food, sprout a live Genesis OEE milestone!
    let genesisRes = null;
    if (simDay % 14 === 0 && !isStasis && glycogen >= 40) {
      genesisRes = genesis.evolveEpoch(10, `Live D${simDay}`);
      triggeredGenesis = true;
    }

    const bfNow = realEvo.getBioField();
    trace.push({
      int: +integrity.toFixed(1),
      gly: +glycogen.toFixed(1),
      ce: +bfNow.coherence.toFixed(1),
      stress: +stress.toFixed(1)
    });
    if (trace.length > 64) trace.shift();

    const entry = {
      day: simDay,
      title: ev.title,
      mode: lastMode,
      note: actionNote,
      genomeNote: genomePulse ? genomePulse.note : '',
      integrity: +integrity.toFixed(1),
      glycogen: +glycogen.toFixed(1),
      coherence: bfNow.coherence,
      genesisBorn: genesisRes ? genesisRes.newlyBorn : []
    };
    feed.unshift(entry);
    if (feed.length > 6) feed.pop();

    return { entry, evoRes, genesisRes, triggeredGenesis, pulseType, isStasis };
  }

  return {
    getState: () => ({
      running, speed, autoHomeostasis, simDay,
      integrity: +integrity.toFixed(1),
      glycogen: +glycogen.toFixed(1),
      stress: +stress.toFixed(1),
      auditsPassed, auditsTotal, stasisDays,
      lastMode, lastEvent, feed, trace
    }),
    setRunning: (v) => { running = Boolean(v); },
    setSpeed: (s) => { speed = [1, 4, 16].includes(s) ? s : 1; },
    setAutoHomeostasis: (v) => { autoHomeostasis = Boolean(v); },
    stepDay,
    reset
  };
}

// =============================================================================
// 2. QUANTITATIVE 5-TRIAL HEAD-TO-HEAD PHYLOGENETIC CLADE GAUNTLET
// Scores any two evolutionary lineages from Sarah's Phylogenetic Tree across
// 5 rigorous Eberron stress trials -> Dual-Clade Radar SVG + Winner Verdict!
// =============================================================================
export const GAUNTLET_AXES = [
  { key: 'stealth', label: 'Jorasco Stealth',   short: 'Stealth' },
  { key: 'combat',  label: 'Daask Reflexes',    short: 'Combat'  },
  { key: 'toxin',   label: 'Potash & Venom',    short: 'Detox'   },
  { key: 'thermal', label: '85°C Heat & Fall',  short: 'Thermal' },
  { key: 'vacuum',  label: 'Hypoxia & Vacuum',  short: 'Vacuum'  }
];

export function evaluateCladeGauntlet(nodeA, nodeB) {
  function scoreNode(n) {
    const t = n.traits || [0.14, 0.12, 0.16, 0.18, 0.14, 0.18, 0.06, 0.90];
    const orgs = new Set(n.organs || []);
    const fusCount = (n.customFusions || []).length;
    const ce = (n.ce || 22) / 100;
    const re = (n.re || 16) / 100;
    const q = (n.qConf || 99) / 100;

    // 1. Jorasco Stealth Audit (favors high Q_conf, EPR1 passive vision, PTL1 phase-switch, high OpSec trait)
    const stealth = Math.min(100, Math.max(8, Math.round(
      q * 62 + t[7] * 26 + (orgs.has('EPR1') ? 10 : 0) + (orgs.has('PTL1') ? 14 : 0) - (orgs.has('PZD1') && !orgs.has('PTL1') ? 8 : 0)
    )));
    // 2. Daask Reflex & Kinetic Ambush (favors trauma/combat trait, SRC1 spinal co-processor, HTC1 tendon, PZD1 armor, R_E)
    const combat = Math.min(100, Math.max(10, Math.round(
      20 + t[3] * 34 + re * 18 + (orgs.has('SRC1') ? 16 : 0) + (orgs.has('HTC1') ? 11 : 0) + (orgs.has('PZD1') ? 10 : 0) + fusCount * 3
    )));
    // 3. Potash & Neurotoxin Crucible (favors toxin trait, TCF1 furnace, C_E proofreading)
    const toxin = Math.min(100, Math.max(10, Math.round(
      18 + t[2] * 42 + ce * 16 + (orgs.has('TCF1') ? 22 : 0) + (orgs.has('CSV1') ? 8 : 0) + fusCount * 3
    )));
    // 4. 85°C Fernia Foundry & 40-ft Fall Shock (favors heat + trauma traits, TCF1, ACM1 apatite skeleton, PZD1)
    const thermal = Math.min(100, Math.max(10, Math.round(
      14 + t[1] * 34 + t[3] * 18 + (orgs.has('TCF1') ? 16 : 0) + (orgs.has('ACM1') ? 16 : 0) + (orgs.has('PZD1') ? 8 : 0) + fusCount * 2
    )));
    // 5. Hypoxia, Famine & Astral Vacuum Endurance (favors hypoxia + AMPK traits, CSV1 stasis vault, PTL1, C_E)
    const vacuum = Math.min(100, Math.max(8, Math.round(
      10 + t[4] * 36 + t[5] * 16 + ce * 14 + (orgs.has('CSV1') ? 22 : 0) + (orgs.has('PTL1') ? 10 : 0) + fusCount * 2
    )));

    const scores = { stealth, combat, toxin, thermal, vacuum };
    const total = Math.round((stealth + combat + toxin + thermal + vacuum) / 5);
    return { node: n, scores, total };
  }

  const resA = scoreNode(nodeA);
  const resB = scoreNode(nodeB);
  const winsA = GAUNTLET_AXES.filter(ax => resA.scores[ax.key] > resB.scores[ax.key]).map(ax => ax.short);
  const winsB = GAUNTLET_AXES.filter(ax => resB.scores[ax.key] > resA.scores[ax.key]).map(ax => ax.short);
  const winner = resA.total === resB.total ? 'TIE' : (resA.total > resB.total ? 'A' : 'B');
  return { resA, resB, winsA, winsB, winner };
}
