// =============================================================================
// SARAH EVOLUTION ENGINE v20.0 — UNIFIED BIO-ARCANE TRANSDUCTION ENGINE
// Couples Real Body Evolution + Real Energy + Real Magic + Real Biology!
//
// 1. 6 Eberron Manifest Zones (Syrania, Lamannia, Irian, Fernia, Mournland
//    Dead-Magic, Astral Horizon) with distinct carrier frequencies (THz) & flux.
// 2. 4 Evolvable Biological Transducer Organelles built strictly from real food
//    amino acids & trace metals (0% free mass!):
//      - CRY4 Quantum Magnetoreceptor (passive sensing, 0.000 emitted signature)
//      - Fe3O4-COL3A1 Magnetite-Collagen Antenna (impedance matcher eta -> 84%)
//      - Electrocyte Myocyte-Myelin Capacitor (high-power burst buffer)
//      - Active Phase-Cancel Cloaking Sheath (extends Jorasco stealth to kappa 0.58)
// 3. Real Pennes Bioheat Local Thermal Backlash + Glutathione (GSH) Redox Model
//    + 4 Executable Bio-Arcane Manifestations + Instant 0.000 INERT Stealth Snap!
// =============================================================================

export const PLANAR_ZONES = {
  syrania_sharn: {
    id: 'syrania_sharn',
    name: 'Syrania (Sharn Sky)',
    icon: '🏙️',
    freqTHz: 1.65,
    fluxW: 165,
    color: '#38bdf8',
    desc: 'Sharn’s Syrania Manifest Zone: buoyant aero-gravitational carrier at 1.65 THz. Ideal for Kinetic-Piezo impact dispersion and low-signature stealth.'
  },
  lamannia_wild: {
    id: 'lamannia_wild',
    name: 'Lamannia (Wild Life)',
    icon: '🌿',
    freqTHz: 2.40,
    fluxW: 210,
    color: '#34d399',
    desc: 'Primal biological vitality flux at 2.40 THz. Resonates strongly with ATP synthase and collagen remodeling (still requires 100% food amino acids for mass!).'
  },
  irian_radiant: {
    id: 'irian_radiant',
    name: 'Irian (Eternal Day)',
    icon: '☀️',
    freqTHz: 3.15,
    fluxW: 225,
    color: '#fde047',
    desc: 'High-coherence photonic carrier at 3.15 THz. Drives ultra-clean Radiant Bio-Catalysis and rapid glutathione redox regeneration.'
  },
  fernia_fire: {
    id: 'fernia_fire',
    name: 'Fernia (Volcanic)',
    icon: '🌋',
    freqTHz: 4.05,
    fluxW: 260,
    color: '#fb923c',
    desc: 'Intense thermal planar flux at 4.05 THz (260 W peak). Highest raw power output, but punishes frequency detuning with rapid fascial hyperthermia!'
  },
  mournland_dead: {
    id: 'mournland_dead',
    name: 'Mournland (Dead-Magic)',
    icon: '🌫️',
    freqTHz: 0.00,
    fluxW: 0,
    color: '#94a3b8',
    desc: 'Zero external planar flux (Φ = 0 W). All arcane spellcasters stall here — Sarah survives cleanly on 98–99% food biology + her 1–2% internal Astral core!'
  },
  astral_horizon: {
    id: 'astral_horizon',
    name: 'Astral Sea Horizon',
    icon: '🌌',
    freqTHz: 4.90,
    fluxW: 240,
    color: '#c084fc',
    desc: 'Ultra-high coherence 4.90 THz timeless-astral carrier matching Sarah’s Day-1 seed resonance. Unlocks peak synaptic & bio-energetic phase coherence.'
  }
};

export const BIO_ARCANE_ORGANELLES = [
  {
    id: 'cry4',
    name: 'CRY4 Quantum Magnetoreceptor',
    short: 'CRY4 Field Sense',
    color: '#38bdf8',
    ironMg: 2.5,
    kcal: 22,
    desc: 'Retinal & trigeminal tryptophan-FAD radical-pair sensor. Detects planar carrier frequency ω₀ passively with 0.000 emitted signature.'
  },
  {
    id: 'fe3o4',
    name: 'Fe₃O₄-COL3A1 Fascia Antenna',
    short: 'Magnetite-Collagen',
    color: '#fb923c',
    ironMg: 8.0,
    kcal: 38,
    desc: 'Dietary-iron magnetite nanocrystals woven into Collagen III fascia. Raises resonant impedance matching efficiency η from 28% → 84%.'
  },
  {
    id: 'electro',
    name: 'Electrocyte Myelin Capacitor',
    short: 'Electrocyte Stack',
    color: '#fde047',
    ironMg: 3.0,
    kcal: 44,
    desc: 'Modified Na⁺/K⁺ bio-capacitor + Nrf2 glutathione booster. Safely buffers 200+ W bursts and prevents oxidative ROS collapse.'
  },
  {
    id: 'cloak',
    name: 'Active Phase-Cancel Sheath',
    short: 'Phase-Cloak OpSec',
    color: '#34d399',
    ironMg: 2.0,
    kcal: 26,
    desc: 'Destructive phase-cancellation boundary. Cuts House Jorasco brass-rod signature by 85% and snaps κ → 0.000 INERT in <0.35 s.'
  }
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function createBioArcaneEngine() {
  let zoneId = 'syrania_sharn';
  let omegaBio = 1.65; // User-tunable bio-energetic core carrier frequency (THz)
  let kappa = 0.0;     // Coupling aperture 0.000 (Canon INERT stealth!) -> 1.00 (Full Resonance)

  // Starts Canon Stealth (CRY4 sensing ready, active emission organs off until evolved!)
  let organelles = {
    cry4: true,
    fe3o4: false,
    electro: false,
    cloak: true
  };

  let coreTempC = 36.8;
  let gshPct = 98.0;
  let phaseClock = 0;
  let lastManifest = 'Zero-Signature Stealth (0.000 INERT)';

  function computePhysics() {
    const z = PLANAR_ZONES[zoneId];
    const qFactor = organelles.fe3o4 ? 4.5 : 2.1;
    const etaMax = (organelles.fe3o4 ? 0.76 : 0.34) + (organelles.electro ? 0.08 : 0.0);

    let eta = 0.12;
    if (z.fluxW > 0) {
      const detune = (omegaBio - z.freqTHz) / Math.max(0.25, z.freqTHz);
      eta = 0.12 + (etaMax - 0.12) / (1.0 + Math.pow(2.0 * qFactor * detune, 2));
    }

    const pFlux = z.fluxW * Math.pow(kappa, 1.15);
    const pUseful = pFlux * eta;
    const pWaste = pFlux * (1.0 - eta);

    // Pennes local neurovascular steady-state estimate for current kappa & tuning
    const coolPerK = 24.5 + (organelles.fe3o4 ? 14.0 : 0) + (organelles.electro ? 17.5 : 0);
    const steadyTemp = clamp(36.8 + pWaste / coolPerK, 36.8, 42.4);
    const rosStress = pWaste * (organelles.electro ? 0.16 : 0.85);
    const steadyGsh = clamp(99.0 - rosStress, 3.0, 99.5);

    // House Jorasco Brass Rod / Arcane Crystal reading (milli-Thaums; detect >= 5.0 mTh)
    const rodMTh = z.fluxW === 0 || kappa <= 0.001
      ? 0.0
      : +(organelles.cloak ? 18.0 * Math.pow(kappa, 2.4) : 120.0 * Math.pow(kappa, 1.85)).toFixed(2);

    const isInert = rodMTh < 0.05;
    const isStealth = rodMTh < 5.0;
    const isOverheat = steadyTemp >= 40.2;

    // Real dietary trace-iron & food upkeep for active bio-arcane organelles (0% free mass!)
    let ironMgDay = 0;
    let upkeepKcal = 0;
    for (const o of BIO_ARCANE_ORGANELLES) {
      if (organelles[o.id]) {
        ironMgDay += o.ironMg;
        upkeepKcal += o.kcal;
      }
    }

    coreTempC = +steadyTemp.toFixed(2);
    gshPct = +steadyGsh.toFixed(1);

    return {
      zone: z,
      omegaBio: +omegaBio.toFixed(2),
      kappa: +kappa.toFixed(3),
      organelles: { ...organelles },
      etaPct: +(eta * 100).toFixed(1),
      pFlux: +pFlux.toFixed(1),
      pUseful: +pUseful.toFixed(1),
      pWaste: +pWaste.toFixed(1),
      coreTempC,
      gshPct,
      rodMTh,
      isInert,
      isStealth,
      isOverheat,
      ironMgDay: +ironMgDay.toFixed(1),
      upkeepKcal,
      lastManifest
    };
  }

  function setZone(id) {
    if (!PLANAR_ZONES[id]) return null;
    zoneId = id;
    return computePhysics();
  }

  function setFrequency(val) {
    omegaBio = clamp(Number(val) || 0, 0.5, 5.5);
    return computePhysics();
  }

  function autoTuneFrequency() {
    const z = PLANAR_ZONES[zoneId];
    if (z.freqTHz > 0) omegaBio = z.freqTHz;
    return computePhysics();
  }

  function setKappa(val) {
    kappa = clamp(Number(val) || 0, 0.0, 1.0);
    return computePhysics();
  }

  function toggleOrganelle(id) {
    if (id in organelles) organelles[id] = !organelles[id];
    return computePhysics();
  }

  function evolveAllOrganelles() {
    organelles = { cry4: true, fe3o4: true, electro: true, cloak: true };
    return computePhysics();
  }

  function snapZeroStealth() {
    kappa = 0.0;
    organelles.cloak = true;
    lastManifest = 'Zero-Signature Phase Cloak (0.000 INERT — Jorasco Rod Dead Blank)';
    return computePhysics();
  }

  function triggerManifestation(kind) {
    const z = PLANAR_ZONES[zoneId];
    if (kind === 'cloak') return snapZeroStealth();

    if (z.fluxW === 0) {
      lastManifest = 'Mournland Dead-Magic: Ambient Φ = 0 W — Operating on 98–99% Food + 1.43% Core Only!';
      return computePhysics();
    }

    if (kind === 'ward') {
      omegaBio = z.freqTHz;
      kappa = Math.max(kappa, 0.55);
      lastManifest = `Kinetic-Piezo Fascia Ward (+340% Impact Dispersion · ${z.name})`;
    } else if (kind === 'catalysis') {
      omegaBio = z.freqTHz;
      kappa = Math.max(kappa, 0.68);
      lastManifest = `Radiant Bio-Catalysis (2.4× ATP/Blastema Rate · 100% Structural Mass Still From Food!)`;
    } else if (kind === 'thermal') {
      omegaBio = z.freqTHz;
      kappa = Math.max(kappa, 0.78);
      lastManifest = `Endothermic Thermal Phase-Sink (85°C Foundry Shield · Active Vascular Radiator)`;
    }
    return computePhysics();
  }

  function renderWaveCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const st = computePhysics();
    phaseClock += 0.14;

    ctx.fillStyle = '#070c18';
    ctx.fillRect(0, 0, W, H);

    // Center baseline
    ctx.strokeStyle = 'rgba(100,116,139,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();

    const midY = H * 0.54;
    const ampPlane = st.zone.fluxW > 0 ? 44 : 3;
    const ampBio = 14 + st.kappa * 34;

    // 1. Ambient Eberron Planar Wave (dashed gold/zone color)
    ctx.beginPath();
    ctx.setLineDash([4, 3]);
    for (let x = 0; x < W; x += 2) {
      const t = (x / W) * Math.PI * 2;
      const freq = Math.max(0.4, st.zone.freqTHz) * 1.4;
      const y = midY - Math.sin(t * freq + phaseClock) * ampPlane;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = st.zone.color;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Subject Bio-Energetic Core Harmonic (cyan)
    ctx.beginPath();
    for (let x = 0; x < W; x += 2) {
      const t = (x / W) * Math.PI * 2;
      const freq = st.omegaBio * 1.4;
      const y = midY - Math.sin(t * freq + phaseClock + (st.isInert ? Math.PI : 0)) * ampBio;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // 3. Coupled Transduced Output Wave (bright emerald or crimson overheat!)
    if (st.kappa > 0.01 && st.zone.fluxW > 0) {
      ctx.beginPath();
      const resAmp = clamp((st.pUseful / 220) * 58, 4, 62);
      for (let x = 0; x < W; x += 2) {
        const t = (x / W) * Math.PI * 2;
        const fAvg = ((st.omegaBio + st.zone.freqTHz) * 0.5) * 1.4;
        const beat = Math.cos(t * Math.abs(st.omegaBio - st.zone.freqTHz) * 0.9);
        const y = midY - Math.sin(t * fAvg + phaseClock) * resAmp * (0.45 + 0.55 * beat);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = st.isOverheat ? '#f43f5e' : '#34d399';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }

    // Crisp non-overlapping top labels
    ctx.font = '700 8.5px ui-monospace, monospace';
    ctx.fillStyle = st.zone.color;
    ctx.textAlign = 'left';
    ctx.fillText(`Plane ω₀=${st.zone.freqTHz.toFixed(2)} THz`, 8, 13);
    ctx.fillStyle = st.isInert ? '#34d399' : (st.isOverheat ? '#f43f5e' : '#67e8f9');
    ctx.textAlign = 'right';
    ctx.fillText(st.isInert ? 'PHASE-CLOAKED (0.000 INERT)' : `η ${st.etaPct}% · ${st.pUseful} W Out`, W - 8, 13);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'left';
    ctx.fillText(`Bio Core ω=${st.omegaBio.toFixed(2)} THz · κ=${Math.round(st.kappa * 100)}%`, 8, H - 6);
  }

  function renderGaugeCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const st = computePhysics();

    ctx.fillStyle = '#070c18';
    ctx.fillRect(0, 0, W, H);

    const bars = [
      {
        label: 'Neurovascular Temp',
        valTxt: `${st.coreTempC.toFixed(1)}°C`,
        frac: clamp((st.coreTempC - 36.5) / 5.5, 0.04, 1),
        color: st.coreTempC >= 40.2 ? '#f43f5e' : (st.coreTempC >= 38.6 ? '#fb923c' : '#34d399'),
        limitFrac: (40.5 - 36.5) / 5.5
      },
      {
        label: 'Glutathione (GSH)',
        valTxt: `${st.gshPct.toFixed(0)}%`,
        frac: clamp(st.gshPct / 100, 0.03, 1),
        color: st.gshPct < 35 ? '#f43f5e' : '#67e8f9',
        limitFrac: 0.35
      },
      {
        label: 'Jorasco Rod Reading',
        valTxt: st.isInert ? '0.000 INERT' : `${st.rodMTh} mTh`,
        frac: clamp(st.rodMTh / 60, 0.01, 1),
        color: st.isInert ? '#34d399' : (st.isStealth ? '#fde047' : '#f43f5e'),
        limitFrac: 5.0 / 60
      },
      {
        label: 'Waste Heat Dumped',
        valTxt: `${st.pWaste} W`,
        frac: clamp(st.pWaste / 150, 0.02, 1),
        color: st.pWaste > 80 ? '#f43f5e' : '#c084fc',
        limitFrac: 80 / 150
      }
    ];

    bars.forEach((b, i) => {
      const y = 26 + i * 42;
      ctx.font = '700 9px ui-monospace, monospace';
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left';
      ctx.fillText(b.label, 10, y - 5);
      ctx.fillStyle = b.color;
      ctx.textAlign = 'right';
      ctx.fillText(b.valTxt, W - 10, y - 5);

      const bx = 10, bw = W - 20, bh = 12;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
      ctx.fillRect(bx, y, bw, bh);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, y, bw * b.frac, bh);

      // Threshold tick
      const tx = bx + bw * b.limitFrac;
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(tx, y - 2); ctx.lineTo(tx, y + bh + 2); ctx.stroke();
    });
  }

  return {
    getState: computePhysics,
    setZone,
    setFrequency,
    autoTuneFrequency,
    setKappa,
    toggleOrganelle,
    evolveAllOrganelles,
    snapZeroStealth,
    triggerManifestation,
    renderWaveCanvas,
    renderGaugeCanvas
  };
}
