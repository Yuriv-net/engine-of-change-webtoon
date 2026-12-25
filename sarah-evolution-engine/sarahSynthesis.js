// =============================================================================
// SARAH EVOLUTION ENGINE v21.0 — GRAND UNIFIED 4-PILLAR SYNTHESIS ENGINE
// Couples ALL 11 Subsystems (Body, DNA, Mind/PNN, 4 Cortical Gears, Energy/Food,
// Holobiont, Red Queen, Wrightian Landscape, Bio-Arcane Magic & Deep Time 1000y)
// + Latest Canon Integration through Chapters 41–45 & DOSSIER_Sarah!
// =============================================================================

export const CORTICAL_GEARS = {
  kinetic: {
    id: 'kinetic',
    name: '1. Kinetic Survival',
    icon: '⚔️',
    color: '#fb7185',
    bpmDelta: -6,
    bleedRisk: 'Threat-scanning allies in a safe kitchen; jaw locked until warm food & sleep.',
    desc: 'Acute threat & Korth-pit evasion: flat pulse, wide peripheral gating, rapid 3D vertical footing, surgical detachment claiming full bandwidth.'
  },
  social: {
    id: 'social',
    name: '2. Social Warfare',
    icon: '🎭',
    color: '#c084fc',
    bpmDelta: +2,
    bleedRisk: 'Auditing a friend’s tone like an informant; heavy silent throttling strain.',
    desc: 'Morgrave exams, Kundarak counting-parlors & Tain Gala theater: manually pacing reading speed & recall behind ordinary border-Common posture.'
  },
  humanity: {
    id: 'humanity',
    name: '3. Humanity (Pack Core)',
    icon: '🔥',
    color: '#34d399',
    bpmDelta: -2,
    bleedRisk: 'Zero efficiency drift! Anchors unbought mutual defense with Maren, Brakk & crew.',
    desc: 'Inner circle & hearth behind bolted oak: genuine humor, empathy, grief & loyalty functioning as a real evolutionary pack-survival engine.'
  },
  research: {
    id: 'research',
    name: '4. Deep Research',
    icon: '🔬',
    color: '#38bdf8',
    bpmDelta: 0,
    bleedRisk: 'Bench tunnel-vision missing street politics; forgetting tea until cold.',
    desc: '400× compound microscope, copper Faraday cage, Daniell-cell 5V rig & dragonshard thermodynamics dissected down to first principles.'
  }
};

export const CRUCIBLE_TRIALS = [
  {
    id: 't1_dura',
    roman: 'I',
    title: 'Lower Dura Winter & Lye Burn (Ch 2–14)',
    subtitle: '9°C cold stone · starvation larder · 0.000 INERT pink crystal',
    threshold: 75,
    eval: (d, raw) => {
      const stealth = (raw.rodMTh < 0.05 || raw.cloak) ? 100 : 40;
      return Math.round(0.45 * d.body + 0.35 * d.energy + 0.20 * stealth);
    }
  },
  {
    id: 't2_korth',
    roman: 'II',
    title: 'Korth Cistern Pit & Jorasco Audit (Ch 41–45)',
    subtitle: '<5.0 mTh brass-rod stealth · chill-curse/toxin Red Queen · 400× wet-lab',
    threshold: 75,
    eval: (d, raw) => {
      const stealthOk = raw.rodMTh < 5.0 ? 100 : Math.max(15, 100 - (raw.rodMTh - 5.0) * 2.5);
      return Math.round(0.45 * stealthOk + 0.35 * d.ecology + 0.20 * d.mind);
    }
  },
  {
    id: 't3_mournland',
    roman: 'III',
    title: 'Mournland Dead-Magic Crossing (Φ = 0 W)',
    subtitle: 'Zero ambient magic · Necro-Spore antigenic shifts · Holobiont N-salvage',
    threshold: 75,
    eval: (d) => Math.round(0.45 * d.ecology + 0.35 * d.energy + 0.20 * d.body)
  },
  {
    id: 't4_fernia',
    roman: 'IV',
    title: 'Fernia Volcanic Foundry (85°C · 4.05 THz)',
    subtitle: 'Magnetite-Collagen + Electrocytes · Lorentzian η > 80% · Pennes < 39.5°C',
    threshold: 75,
    eval: (d, raw) => Math.round(0.45 * d.arcane + 0.30 * d.body + 0.25 * raw.landscapeFit)
  },
  {
    id: 't5_millennium',
    roman: 'V',
    title: 'The 1,000-Year Sovereign Horizon (Millennium)',
    subtitle: 'Bio Age < 28 yr · Cancer < 1% · PNN Iron Core > 98% · Zero Efficiency Drift',
    threshold: 75,
    eval: (d) => Math.round(0.55 * d.chronos + 0.25 * d.mind + 0.20 * d.energy)
  }
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function createSynthesisEngine() {
  let activeGear = 'research';
  let switchingLatencyMin = 0;   // Real wet biological decompression minutes required
  let efficiencyDriftRisk = 8;   // % (rises if stuck in Kinetic/Social without Humanity!)
  let humanityAnchor = 94;       // % (Pack-survival emotional anchor)

  function setGear(gearId) {
    if (!CORTICAL_GEARS[gearId]) return null;
    const prev = activeGear;
    activeGear = gearId;
    if (prev !== gearId) {
      // Wet biological switching latency: dropping out of Kinetic/Social into Humanity/Research takes real decompression!
      if ((prev === 'kinetic' || prev === 'social') && (gearId === 'humanity' || gearId === 'research')) {
        switchingLatencyMin = prev === 'kinetic' ? 38 : 22;
      } else {
        switchingLatencyMin = 6;
      }
      if (gearId === 'humanity') {
        efficiencyDriftRisk = clamp(efficiencyDriftRisk - 18, 2, 85);
        humanityAnchor = clamp(humanityAnchor + 8, 40, 100);
      } else if (gearId === 'kinetic' || gearId === 'social') {
        efficiencyDriftRisk = clamp(efficiencyDriftRisk + 11, 2, 85);
        humanityAnchor = clamp(humanityAnchor - 4, 40, 100);
      }
    }
    return CORTICAL_GEARS[gearId];
  }

  function decompressGear() {
    // Warm food, salt, quiet stillness & slow breathing bleed off wet autonomic lag!
    switchingLatencyMin = 0;
    efficiencyDriftRisk = clamp(efficiencyDriftRisk - 14, 2, 85);
    humanityAnchor = clamp(humanityAnchor + 6, 40, 100);
  }

  /**
   * Reads live telemetry snapshots from ALL active simulator modules and computes
   * unified 6-domain scores, weakest-link viability, emergent synergies, bottlenecks,
   * and 5 Crucible Trial pass/fail outcomes.
   */
  function evaluateUnifiedState(snap) {
    // Extract normalized metrics cleanly with safe defaults
    const evolvedFrac = clamp((snap.evolvedCount || 3) / 16, 0, 1);
    const dnaGain = clamp((snap.dnaGainPct || 0) / 35, 0, 1);
    const bodyScore = Math.round(clamp(32 + 44 * evolvedFrac + 24 * dnaGain, 15, 100));

    const ironId = clamp((snap.ironIdPct ?? 100) / 100, 0.2, 1);
    const synSat = clamp((snap.synSatPct ?? 24) / 100, 0.1, 1);
    const mindPen = Math.max(0, (synSat - 0.78) * 3.0);
    const driftPen = Math.max(0, (efficiencyDriftRisk - 35) * 0.008);
    const mindScore = Math.round(clamp(42 * (1 - mindPen) + 58 * ironId * (1 - driftPen), 18, 100));

    const holoYield = clamp((snap.holoYieldPct ?? 88) / 100, 0.78, 0.96);
    const landFit = clamp((snap.landscapeFitPct ?? 22) / 100, 0.05, 1.0);
    const upkeepKcal = (snap.chronosKcal || 0) + (snap.arcaneKcal || 0) + (snap.immuneKcal || 46);
    const holoBonusKcal = Math.max(0, (holoYield - 0.803) * 1450);
    const netCalMargin = holoBonusKcal - upkeepKcal * 0.42;
    const energyScore = Math.round(clamp(42 + 0.24 * netCalMargin + 26 * landFit, 18, 100));

    const etaArc = clamp((snap.arcaneEtaPct ?? 34) / 100, 0.12, 0.84);
    const tempOk = Math.max(0, 1.0 - Math.max(0, (snap.arcaneTempC ?? 36.8) - 38.4) / 2.4);
    const orgBonus = ((snap.arcaneOrgCount || 2) / 4) * 28;
    const arcaneScore = Math.round(clamp((16 + 68 * etaArc + orgBonus) * tempOk, 10, 100));

    const rqMatch = clamp((snap.rqMatchPct ?? 78) / 100, 0.1, 1);
    const selfTol = clamp((snap.selfTolPct ?? 100) / 100, 0.2, 1);
    const ecologyScore = Math.round(clamp(100 * rqMatch * selfTol * (holoYield / 0.958), 12, 100));

    const bioAge = snap.bioAge ?? 21.0;
    const cancFrac = clamp((snap.cancPct ?? 0.01) / 100, 0, 1);
    const chronosScore = Math.round(
      clamp(100 * Math.max(0, 1.0 - Math.max(0, bioAge - 21) / 85) * (1 - cancFrac) * ironId, 8, 100)
    );

    const genomeScore = Math.round(clamp(snap.genomeDomainScore ?? 78, 15, 100));

    const domains = {
      body: bodyScore,
      mind: mindScore,
      energy: energyScore,
      arcane: arcaneScore,
      ecology: ecologyScore,
      chronos: chronosScore,
      genome: genomeScore
    };

    const vals = Object.values(domains);
    const meanDom = vals.reduce((a, b) => a + b, 0) / vals.length;
    const minDom = Math.min(...vals);
    const viability = Math.round(0.65 * meanDom + 0.35 * minDom);

    const raw = {
      rodMTh: snap.rodMTh ?? 0,
      cloak: Boolean(snap.cloakOn),
      landscapeFit: Math.round(landFit * 100)
    };

    const trials = CRUCIBLE_TRIALS.map(t => {
      const score = clamp(t.eval(domains, raw), 0, 100);
      return { ...t, score, passed: score >= t.threshold };
    });
    const passedCount = trials.filter(t => t.passed).length;

    // Detect Emergent Cross-Pillar Synergies & #1 Biological Bottleneck
    const synergies = [];
    if (genomeScore >= 88 && (snap.genomeGamma ?? 0.9) >= 0.94) {
      synergies.push(`🧬⚡ 46,XX + mtDNA Bio-Energetic Profile (γ=${(snap.genomeGamma ?? 0.95).toFixed(3)} · ${snap.genomeStage || 'Sovereign'}) locks chromatin & magic stability!`);
    }
    if (holoYield >= 0.94 && (snap.chronosKcal || 0) > 0) {
      synergies.push(`🌱 Holobiont (+${Math.round(holoBonusKcal)} kcal/d real yield) offsets ${Math.min(100, Math.round((holoBonusKcal / Math.max(1, upkeepKcal)) * 100))}% of longevity + magic + immune upkeep!`);
    }
    if (etaArc >= 0.80 && (snap.arcaneTempC ?? 36.8) < 38.0) {
      synergies.push(`✨ Magnetite-Collagen + Electrocyte coupling unlocks safe ${snap.arcanePowW || 0} W transduction at ${(snap.arcaneTempC ?? 36.8).toFixed(1)}°C!`);
    }
    if (raw.cloak && raw.rodMTh < 5.0 && (snap.arcanePowW || 0) > 40) {
      synergies.push(`👁 Phase-Cloak OpSec holds House Jorasco rods under 5.0 mTh (${raw.rodMTh} mTh) while actively channeling!`);
    }
    if (ironId >= 0.98 && humanityAnchor >= 85) {
      synergies.push(`🔥 Pack-Core Humanity (${humanityAnchor}%) + PNN Iron Core (${(ironId * 100).toFixed(1)}%) immunizes against Efficiency Drift!`);
    }

    // Weakest-link bottleneck diagnostic
    const entries = [
      ['Body & DNA (Tab 1 / Tab 8)', bodyScore],
      ['Mind & PNN Core (Tab 3 / Tab 10)', mindScore],
      ['Energy & Wrightian Fitness (Tab 7 / Tab 9)', energyScore],
      ['Bio-Arcane Transducers (Tab 11)', arcaneScore],
      ['Red Queen Ecology & Holobiont (Tab 9)', ecologyScore],
      ['Deep-Time 1000y Longevity (Tab 10)', chronosScore],
      ['Bio-Energetic DNA & Magic Profile (Tab 13)', genomeScore]
    ].sort((a, b) => a[1] - b[1]);
    const bottleneck = entries[0];

    return {
      domains,
      viability,
      trials,
      passedCount,
      synergies,
      bottleneck,
      gear: CORTICAL_GEARS[activeGear],
      switchingLatencyMin,
      efficiencyDriftRisk,
      humanityAnchor,
      netFoodCostKcal: Math.round(upkeepKcal - holoBonusKcal)
    };
  }

  function renderSynthesisRadar(canvas, evalRes) {
    if (!canvas || !evalRes) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = '#070c18';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2 + 2;
    const maxR = Math.min(W, H) * 0.285;
    const axes = [
      { key: 'body', label: 'Body/DNA', col: '#34d399' },
      { key: 'genome', label: '46,XX+E', col: '#7dd3fc' },
      { key: 'mind', label: 'Mind/PNN', col: '#fde047' },
      { key: 'energy', label: 'Energy', col: '#fbbf24' },
      { key: 'arcane', label: 'Bio-Arcane', col: '#38bdf8' },
      { key: 'ecology', label: 'Ecology', col: '#fb7185' },
      { key: 'chronos', label: '1000y', col: '#c084fc' }
    ];

    // Concentric web rings
    ctx.strokeStyle = 'rgba(100,116,139,0.22)';
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1.0].forEach(f => {
      ctx.beginPath();
      axes.forEach((_, i) => {
        const ang = -Math.PI / 2 + (i * Math.PI * 2) / axes.length;
        const x = cx + Math.cos(ang) * maxR * f;
        const y = cy + Math.sin(ang) * maxR * f;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    });

    // Spokes & 2-Line Clamped Labels (zero edge clipping!)
    ctx.font = '700 8.5px ui-monospace, monospace';
    axes.forEach((ax, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / axes.length;
      const x = cx + Math.cos(ang) * maxR;
      const y = cy + Math.sin(ang) * maxR;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(100,116,139,0.25)';
      ctx.stroke();

      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const lx = cx + cosA * (maxR + 12);
      const ly = cy + sinA * (maxR + 14);
      ctx.fillStyle = ax.col;
      if (Math.abs(cosA) < 0.2) {
        ctx.textAlign = 'center';
        ctx.fillText(`${ax.label} ${evalRes.domains[ax.key]}%`, lx, sinA < 0 ? ly - 4 : ly + 8);
      } else {
        ctx.textAlign = cosA > 0 ? 'left' : 'right';
        ctx.fillText(ax.label, lx, ly - 1);
        ctx.fillText(`${evalRes.domains[ax.key]}%`, lx, ly + 10);
      }
    });

    // Polygon fill
    ctx.beginPath();
    axes.forEach((ax, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / axes.length;
      const f = clamp(evalRes.domains[ax.key] / 100, 0.08, 1);
      const x = cx + Math.cos(ang) * maxR * f;
      const y = cy + Math.sin(ang) * maxR * f;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = evalRes.viability >= 80 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(56, 189, 248, 0.20)';
    ctx.fill();
    ctx.strokeStyle = evalRes.viability >= 80 ? '#34d399' : '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Center Viability badge
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 13px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${evalRes.viability}%`, cx, cy + 4);
  }

  return {
    setGear,
    decompressGear,
    evaluateUnifiedState,
    renderSynthesisRadar
  };
}
