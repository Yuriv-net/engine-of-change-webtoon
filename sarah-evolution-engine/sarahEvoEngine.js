// =============================================================================
// SARAH EVOLUTION ENGINE v12.0 — COUPLED BIO-ENERGETIC CO-EVOLUTION ENGINE
// Models Sarah Brennan as a unified hybrid Bio-Energetic Organism:
//   • 98–99% Biological Matter Half (Real food ATP + 100% structural mass + 12 Gene Loci)
//   • 1–2% Embedded Astral Energy Half (~1.5 W, ~1.44 ng/d autophagic waste E=mc², 0% mass)
// Both halves co-evolve together to drive three closed-loop living capabilities:
//   1. SELF-RESTORE: Holographic Vm morphogenetic blueprint + Hopfield/TP53 proofreading
//   2. SELF-ADAPT:   Phase-locked neural↔organ↔chromatin Active Inference telemetry bus
//   3. SELF-EVOLVE:  Co-evolution of Field Coherence (C_E), Chromatin Resolution (R_E),
//                    Catalytic Gain (η_cat per mW), Boundary Confinement (Q_conf),
//                    and 12-Locus Replicator-Mutator somatic clonal sweeps!
// =============================================================================

export const GENE_LOCI_SPEC = [
  {
    id: 'COL3A1', name: 'COL3A1', role: 'Scarless Collagen III→I', tf: 'TGF-β3 / Smad3',
    skey: 'trauma', kCost: 1.2, dCost: 0.2, arcSig: 0.0, baseE: 25, baseP: 8,
    variants: ['Wild-Type Dermal Matrix', 'Promoter H3K27ac Open (1.8×)', 'c.42G>A Enhancer Boost (2.6×)', 'Fetal Scarless COL3A1 CNV 2.4×']
  },
  {
    id: 'TP53', name: 'TP53', role: 'Multi-Copy Genomic Guard', tf: 'ATM / CHK2',
    skey: 'trauma', kCost: 0.3, dCost: 0.1, arcSig: 0.0, baseE: 48, baseP: 22,
    variants: ['1× Diploid TP53', 'p53-MDM2 High-Sensitivity Gate', 'Retrogene TP53 CNV +1 (2×)', 'Elephant-Grade Multi-TP53 Triad (3×)']
  },
  {
    id: 'UCP1', name: 'UCP1', role: 'Brown-Fat Thermogenesis', tf: 'PGC-1α / PRDM16',
    skey: 'cold', kCost: 1.6, dCost: 0.3, arcSig: 0.0, baseE: 15, baseP: 5,
    variants: ['Quiescent Adult Adipocytes', 'Supraclavicular Demethylation', 'Brite Adipocyte Recruitment', 'Thermoelectric UCP1 Uncoupling Array']
  },
  {
    id: 'PRKAA2', name: 'PRKAA2', role: 'AMPK Cold-Torpor Stasis', tf: 'AMP / LKB1',
    skey: 'scarcity', kCost: 0.1, dCost: 0.0, arcSig: 0.0, baseE: 20, baseP: 6,
    variants: ['Baseline Metabolic Gate', 'Fast AMPK Energy Sensor', 'Reversible Hypometabolic Switch', 'Deep Cold-Torpor Conservation (-65% BMR)']
  },
  {
    id: 'MBP_MYRF', name: 'MBP/MYRF', role: 'Oligodendrocyte Hyper-Myelin', tf: 'MYRF / SOX10',
    skey: 'combat', kCost: 1.1, dCost: 1.8, arcSig: 0.0, baseE: 22, baseP: 7,
    variants: ['38 m/s Baseline Axons', 'Activity-Dependent Sheath Wrap', 'Exon-2 MBP Splice Amplification', '105 m/s Saltatory Super-Tracts']
  },
  {
    id: 'CYP3A4', name: 'CYP3A4/Nrf2', role: 'Hepatic & Dermal Detox', tf: 'Nrf2 / AhR',
    skey: 'toxin', kCost: 0.9, dCost: 0.2, arcSig: 0.0, baseE: 18, baseP: 5,
    variants: ['Standard P450 Clearance', 'KEAP1 Release · Nrf2 Constitutive', 'CYP3A4 + MT1A Metallothionein CNV', 'Broad-Spectrum Caustic/Venom Immunity']
  },
  {
    id: 'MYH2_LOX', name: 'MYH2/LOX', role: 'Hybrid Muscle & Elastin Tendon', tf: 'YAP / TAZ',
    skey: 'combat', kCost: 1.9, dCost: 0.4, arcSig: 0.0, baseE: 16, baseP: 5,
    variants: ['Baseline Type I/IIa Fibers', 'LOX Lysyl-Oxidase Cross-Link', 'ACTN3/MYH2 Fatigue-Proof Hybrid', 'High-Power Elastic Fascia & Myofibrils']
  },
  {
    id: 'RUNX2_SPP1', name: 'RUNX2/SPP1', role: 'Trabecular Bone & Piezo Nodes', tf: 'Piezo1 / BMP2',
    skey: 'arcane', kCost: 1.5, dCost: 0.5, arcSig: 2.4, baseE: 12, baseP: 4,
    variants: ['Standard Trabecular Matrix', 'Wolff-Law High-Density Struts', 'Bio-Silica Osteopontin Template', '12-Node Biomineralized Piezo-Shard Lattice']
  },
  {
    id: 'CNX_LC', name: 'CHRNA7/LC', role: 'Vagal Panic & Anti-Inflam Clamp', tf: 'Vagus CN X / α7',
    skey: 'opsec', kCost: 0.4, dCost: 0.3, arcSig: 0.0, baseE: 35, baseP: 18,
    variants: ['Baseline Autonomic Tone', 'Damped Locus Coeruleus Gain', 'Splenic α7-nAChR Cytokine Brake', 'Conscious LQR Vagal Mastery (44–56 BPM)']
  },
  {
    id: 'CRY1_CRY2', name: 'CRY1/CRY2', role: 'Cryptochrome Arcane Vision', tf: 'CLOCK / BMAL1',
    skey: 'arcane', kCost: 0.5, dCost: 0.8, arcSig: 0.0, baseE: 8, baseP: 3,
    variants: ['Circadian Flavin Only', 'Retinal Radical-Pair Upregulation', 'V1/V2 Field-Gradient Projection', 'Passive 0.000 INERT Arcane-Vision Halo']
  },
  {
    id: 'BDNF_SOX2', name: 'BDNF/SOX2', role: 'DG Adult Neurogenesis & SWR', tf: 'CREB / 1.4Hz SWR',
    skey: 'learning', kCost: 1.0, dCost: 1.5, arcSig: 0.0, baseE: 20, baseP: 8,
    variants: ['Adult Baseline Plasticity', '1.4 Hz SWR Ripple Amplification', 'Microglial C1q Garbage Clearance', 'Continuous Dentate Gyrus Cell Renewal']
  },
  {
    id: 'CSPG_PNN', name: 'CSPG/PNN', role: 'Constitutional Iron Core Lock', tf: 'OTX2 / Aggrecan',
    skey: 'opsec', kCost: 0.2, dCost: 0.1, arcSig: 0.0, baseE: 88, baseP: 92,
    variants: ['Unshielded Plasticity', 'Insular PNN Scaffold', 'Selective Gate + Core Lock', 'Immutable Phase-5 Iron Core (0% Drift)']
  }
];

export const ENV_PRESETS = {
  starving_alley: {
    label: 'Life A: Freezing Starving Alley',
    desc: 'Sub-zero rain, empty larder, strict OpSec. Expensive muscle/UCP1 variants starve out while AMPK Cold-Torpor, Vagal Bradycardia & the 1.5 W Bio-Energetic Stasis Field preserve her Iron Core (0% free mass)!',
    env: { tempC: 2, toxin: 25, combat: 28, trauma: 52, manifestFlux: 8, plane: 'dolurrh' },
    choices: { foodLevel: 26, sleepHours: 6.5, opsecStrict: 95, focus: 'survival', bioMode: 'restore' }
  },
  alchemist_fighter: {
    label: 'Life B: Fed Alchemist & Fighter',
    desc: 'Rich protein + coastal herring DHA, potash wet-lab toxins, rooftop combat, strict stealth. Evolves Scarless Acid-Proof Skin, CYP450 Detox, Sub-145ms Reflexes & 100% Confined Bio-Energetic Telemetry (0.000 INERT)!',
    env: { tempC: 19, toxin: 88, combat: 92, trauma: 76, manifestFlux: 12, plane: 'irian' },
    choices: { foodLevel: 95, sleepHours: 8.0, opsecStrict: 90, focus: 'reflex', bioMode: 'adapt' }
  },
  syrania_pioneer: {
    label: 'Life C: Syrania Manifest Pioneer',
    desc: 'Rich food + silica/Ca²⁺ minerals, strong Sharn Syrania manifest zone, relaxed OpSec. Co-evolves open Bio-Energetic Boundary Coupling, Cryptochrome Arcane-Vision & 12-Node Piezo-Shard Fascia Lattice!',
    env: { tempC: 17, toxin: 32, combat: 68, trauma: 45, manifestFlux: 96, plane: 'syrania' },
    choices: { foodLevel: 92, sleepHours: 8.5, opsecStrict: 15, focus: 'arcane', bioMode: 'evolve' }
  }
};

export const BIO_MODE_SPECS = {
  balanced: {
    label: 'Balanced Triad',
    alloc: { restore: 34, adapt: 33, evolve: 33 },
    color: '#22d3ee',
    desc: 'Equal 3-way split of the 1.5 W bio-energetic backplane across Vm Restoration, Interoceptive Adaptation & Coupled Co-Evolution.'
  },
  restore: {
    label: 'Self-Restore (Vm Blueprint)',
    alloc: { restore: 62, adapt: 20, evolve: 18 },
    color: '#34d399',
    desc: 'Locks holographic Vm membrane templates, speeds scarless Collagen III→I alignment, and holds zero-necrosis stasis during starvation.'
  },
  adapt: {
    label: 'Self-Adapt (Telemetry Bus)',
    alloc: { restore: 20, adapt: 62, evolve: 18 },
    color: '#60a5fa',
    desc: 'Maximizes Insula↔Organ↔Vagal Active Inference bandwidth, 1.4 Hz SWR neural weight-training, and rapid epigenetic TF routing.'
  },
  evolve: {
    label: 'Self-Evolve (Co-Evolution)',
    alloc: { restore: 18, adapt: 20, evolve: 62 },
    color: '#c084fc',
    desc: 'Deepens Astral Field Coherence (C_E), sharpens Chromatin Resolution (R_E), raises Catalytic Gain (η_cat/mW), and accelerates clonal sweeps.'
  }
};

export function createRealEvolutionEngine() {
  const env = { tempC: 16, toxin: 35, combat: 40, trauma: 50, manifestFlux: 10, plane: 'syrania' };
  const choices = { foodLevel: 72, sleepHours: 7.5, opsecStrict: 88, focus: 'auto', bioMode: 'balanced' };

  // Embedded 1–2% Astral Bio-Energetic Half (strictly <= 2.0% power, 0% structural mass)
  const energyCore = {
    powerW: 1.50,        // Strictly clamped 1.0–2.1 W (1.0%–2.0% of 105 W basal)
    coherence: 22.0,     // C_E (%): phase-lock with cellular Vm & mitochondrial delta-psi
    resolution: 16.0,    // R_E (%): Organ -> Tissue -> Cellular -> Chromatin locus addressing
    etaCat: 1.25,        // Catalytic negentropy gain (1.0 -> 4.8x per mW inside 1-2% cap!)
    confinement: 99.2,   // Q_conf (%): 100% = 0.000 INERT dielectric internal confinement
    mutErrorPct: 3.80,   // Residual somatic error load suppressed by Hopfield/TP53 proofreading
    vmLockPct: 48.0,     // Holographic Vm morphogenetic blueprint integrity
    bioMode: 'balanced'
  };

  let totalWeeks = 0;
  let totalScreened = 0;
  let totalPurgedTP53 = 0;
  let totalStarvedOut = 0;
  let historyLog = [];

  let loci = GENE_LOCI_SPEC.map(s => ({
    ...s,
    epig: s.baseE,
    fixation: s.baseP,
    cnv: s.id === 'CSPG_PNN' ? 2.8 : 1.0,
    lastDelta: 0
  }));

  function reset() {
    totalWeeks = 0;
    totalScreened = 0;
    totalPurgedTP53 = 0;
    totalStarvedOut = 0;
    historyLog = [];
    energyCore.powerW = 1.50;
    energyCore.coherence = 22.0;
    energyCore.resolution = 16.0;
    energyCore.etaCat = 1.25;
    energyCore.confinement = 99.2;
    energyCore.mutErrorPct = 3.80;
    energyCore.vmLockPct = 48.0;
    energyCore.bioMode = choices.bioMode || 'balanced';
    loci = GENE_LOCI_SPEC.map(s => ({
      ...s,
      epig: s.baseE,
      fixation: s.baseP,
      cnv: s.id === 'CSPG_PNN' ? 2.8 : 1.0,
      lastDelta: 0
    }));
  }

  function setBioMode(mode) {
    if (!BIO_MODE_SPECS[mode]) return;
    choices.bioMode = mode;
    energyCore.bioMode = mode;
  }

  function setPilotPower(watts) {
    // Hard biophysical invariant: strictly 1.0–2.0% of 105 W basal (1.05–2.10 W), 0% free mass
    energyCore.powerW = Math.max(1.05, Math.min(2.10, +watts || 1.50));
  }

  function computeEnergyMetrics() {
    const cLight = 2.99792458e8;
    const kB = 1.380649e-23;
    const T = 310.15;
    const basalW = 105.0;
    const pctCap = +((energyCore.powerW / basalW) * 100).toFixed(2);
    const wasteNgDay = +((energyCore.powerW * 86400 / (cLight * cLight)) * 1e12).toFixed(3);
    // Hopfield 20 k_B T kinetic proofreading ops/cell/s at 1% baseline coupling scaled by etaCat
    const baseOpsCell = (energyCore.powerW / (20.0 * kB * T)) * 0.01 / 3.7e13;
    const opsPerCellSec = Math.round(baseOpsCell * (energyCore.etaCat / 1.25));
    const resTier = energyCore.resolution >= 80 ? 'Chromatin Enhancer' :
                    energyCore.resolution >= 55 ? 'Single-Cell Niche' :
                    energyCore.resolution >= 32 ? 'Tissue Vascular' : 'Coarse Organ';
    const alloc = (BIO_MODE_SPECS[energyCore.bioMode] || BIO_MODE_SPECS.balanced).alloc;
    const stasisActive = choices.foodLevel < 40;
    return {
      ...energyCore,
      pctCap,
      foodPct: +(100 - pctCap).toFixed(2),
      wasteNgDay,
      opsPerCellSec,
      resTier,
      alloc,
      stasisActive,
      vmRepairBoost: +(1.0 + 0.65 * (energyCore.coherence / 100) * (energyCore.etaCat / 2.2) * (alloc.restore / 34)).toFixed(2)
    };
  }

  function computeSelectionVector() {
    const cold = Math.max(0, Math.min(1, (18 - env.tempC) / 22));
    const heat = Math.max(0, Math.min(1, (env.tempC - 26) / 18));
    const scarcity = Math.max(0, Math.min(1, (85 - choices.foodLevel) / 70));
    const trauma = Math.min(1, (env.trauma / 100) + heat * 0.35);
    const combat = Math.min(1, env.combat / 100);
    const toxin = Math.min(1, env.toxin / 100);
    const arcane = Math.min(1, env.manifestFlux / 100);
    const opsec = Math.min(1, choices.opsecStrict / 100);
    const learning = Math.min(1, 0.35 + (choices.sleepHours - 4) / 8 + combat * 0.25 + arcane * 0.2);

    const S = { cold, heat, scarcity, trauma, combat, toxin, arcane, opsec, learning };

    // Conscious Visual Mind-Eye Interoceptive Focus amplified by Bio-Energetic Resolution R_E!
    const focusGain = 1.0 + 0.35 * (energyCore.resolution / 100);
    if (choices.focus === 'repair')   { S.trauma = Math.min(1, S.trauma + 0.24 * focusGain); }
    if (choices.focus === 'reflex')   { S.combat = Math.min(1, S.combat + 0.24 * focusGain); S.learning = Math.min(1, S.learning + 0.18 * focusGain); }
    if (choices.focus === 'detox')    { S.toxin  = Math.min(1, S.toxin + 0.26 * focusGain); }
    if (choices.focus === 'survival') { S.scarcity = Math.min(1, S.scarcity + 0.22 * focusGain); S.cold = Math.min(1, S.cold + 0.18 * focusGain); S.opsec = Math.min(1, S.opsec + 0.15); }
    if (choices.focus === 'arcane')   { S.arcane = Math.min(1, S.arcane + 0.28 * focusGain); }
    return S;
  }

  function getEmergentPhenotypes() {
    const f = Object.fromEntries(loci.map(l => [l.id, l.fixation]));
    const list = [];
    if (energyCore.coherence >= 58 && (f.COL3A1 >= 45 || choices.foodLevel < 40)) {
      list.push({
        id: 'bio_blueprint',
        name: 'Holographic Vm Bio-Energetic Blueprint (0.000 INERT)',
        kind: 'bioenergetic',
        desc: `1.5 W coherent field (${energyCore.coherence.toFixed(0)}% C_E) locks scarless Vm repair when fed and prevents necrotic decay during starvation.`
      });
    }
    if (energyCore.resolution >= 58 && energyCore.etaCat >= 2.2) {
      list.push({
        id: 'bio_telemetry',
        name: `Chromatin-Scale Bio-Energetic Bus (${energyCore.etaCat.toFixed(2)}×/mW)`,
        kind: 'bioenergetic',
        desc: 'Phase-locked Insula↔Chromatin telemetry delivers >8,000 Hopfield-guided proofreading ops/cell/s inside the strict 1–2% energy cap.'
      });
    }
    if (f.PRKAA2 >= 62 && f.CNX_LC >= 60) {
      list.push({ id: 'ampk_torpor', name: 'Deep AMPK Cold-Torpor & Bradycardic Conservation', kind: 'pure', desc: 'Starvation-selected PRKAA2 + CN X clamp cuts BMR 65% while 1.5 W field protects Iron Core.' });
    }
    if (f.UCP1 >= 60 && f.PRKAA2 < 75) {
      list.push({ id: 'ucp1_furnace', name: 'Supraclavicular UCP1 Thermogenic Furnace', kind: 'pure', desc: 'Fed cold-exposure selected PGC-1α/UCP1 brown-fat uncoupling.' });
    }
    if (f.COL3A1 >= 65 && f.TP53 >= 55) {
      list.push({ id: 'scarless_matrix', name: 'Cancer-Proof Scarless Collagen III→I Matrix', kind: 'pure', desc: 'COL3A1 fetal enhancer + Multi-TP53 retrogene guided by Vm blueprint enables 3.5× scarless seal.' });
    }
    if (f.CYP3A4 >= 65) {
      list.push({ id: 'detox_liver', name: 'Broad-Spectrum CYP3A4 / Nrf2 Toxin Immunity', kind: 'pure', desc: 'Constitutive Nrf2 + hepatic P450 amplification clears lye & Daask venoms.' });
    }
    if (f.MBP_MYRF >= 65 && f.MYH2_LOX >= 55) {
      list.push({ id: 'hyper_reflex', name: 'Sub-145 ms Hyper-Myelinated Combat Reflex Arc', kind: 'pure', desc: 'MYRF hyper-myelin + MYH2/LOX elastic tendons beat baseline humans by >130 ms.' });
    }
    if (f.BDNF_SOX2 >= 65 && f.CNX_LC >= 60) {
      list.push({ id: 'high_snr_brain', name: 'Self-Tuning High-SNR Cortex & DG Neurogenesis', kind: 'pure', desc: '1.4 Hz SWR + C1q microglia pruning + newborn Dentate Gyrus stem cells.' });
    }
    if (f.CRY1_CRY2 >= 62) {
      list.push({ id: 'crypto_vision', name: 'Cryptochrome Radical-Pair Arcane Vision (0.000 INERT)', kind: 'stealth_arc', desc: 'Evolved retinal flavoprotein sensor projects ∇Φ_arc visually in V1/V2.' });
    }
    if (f.RUNX2_SPP1 >= 62) {
      list.push({ id: 'piezo_lattice', name: `Biomineralized ${env.plane.toUpperCase()} Piezo-Shard Lattice (OpSec Flare!)`, kind: 'active_arc', desc: 'Osteoblast SPP1 + Piezo1 biomineralized 12 fascia nodes harvesting manifest flux!' });
    }
    return list;
  }

  function stepCycle(weeks = 4) {
    energyCore.bioMode = choices.bioMode || energyCore.bioMode || 'balanced';
    const modeSpec = BIO_MODE_SPECS[energyCore.bioMode] || BIO_MODE_SPECS.balanced;
    const S = computeSelectionVector();
    const food = choices.foodLevel / 100;
    const dha  = Math.min(1, (choices.foodLevel / 100) * (choices.sleepHours / 8.0));
    const opsec = choices.opsecStrict / 100;
    const sleepMul = Math.max(0.45, Math.min(1.15, choices.sleepHours / 7.5));
    const envStress = Math.min(1, (S.cold + S.trauma + S.combat + S.toxin + S.arcane + S.scarcity) / 3.0);

    let cycleScreened = 0;
    let cyclePurged = 0;
    let cycleStarved = 0;
    const sweeps = [];
    const starvedNames = [];

    // Integrate in 1-week substeps: Coupled Bio-Energetic Field + 12-Locus Somatic Genome!
    for (let step = 0; step < weeks; step++) {
      totalWeeks += 1;

      // --- A. CO-EVOLVE THE 1–2% BIO-ENERGETIC HALF (Quality & Coherence grow; Power Cap NEVER breaks!) ---
      const meanBioFix = loci.reduce((acc, l) => acc + l.fixation, 0) / (loci.length * 100);
      const restoreBias = modeSpec.alloc.restore / 33;
      const adaptBias   = modeSpec.alloc.adapt / 33;
      const evolveBias  = modeSpec.alloc.evolve / 33;

      const C = energyCore.coherence / 100;
      const R = energyCore.resolution / 100;
      const sleepFrac = Math.min(1, choices.sleepHours / 8.2);

      const dC = (0.085 * sleepFrac * (0.45 + 0.55 * meanBioFix) * (0.85 + 0.25 * evolveBias) * (0.98 - C)
                - 0.010 * (1 - sleepFrac) * C) * 100;
      energyCore.coherence = Math.max(15, Math.min(98.5, +(energyCore.coherence + dC).toFixed(1)));

      const dR = (0.072 * (energyCore.coherence / 100) * (0.35 + 0.65 * envStress) * (0.85 + 0.30 * Math.max(adaptBias, evolveBias)) * (0.97 - R)) * 100;
      energyCore.resolution = Math.max(12, Math.min(97.5, +(energyCore.resolution + dR).toFixed(1)));

      const targetEta = 1.0 + 3.8 * Math.pow(energyCore.coherence / 100, 1.1) * Math.pow(energyCore.resolution / 100, 0.9);
      energyCore.etaCat = Math.max(1.05, Math.min(4.80, +(energyCore.etaCat + 0.11 * (targetEta - energyCore.etaCat)).toFixed(2)));

      const targetQ = opsec > 0.62 ? 100.0 : Math.max(36.0, 100.0 - 65.0 * S.arcane * (1.0 - opsec));
      energyCore.confinement = Math.max(35.0, Math.min(100.0, +(energyCore.confinement + 0.16 * (targetQ - energyCore.confinement)).toFixed(1)));

      const targetVm = Math.min(99.5, 44.0 + 55.5 * (energyCore.coherence / 100) * (0.9 + 0.15 * restoreBias));
      energyCore.vmLockPct = +(energyCore.vmLockPct + 0.22 * (targetVm - energyCore.vmLockPct)).toFixed(1);

      // Hopfield proofreading suppresses residual somatic mutation error load cleanly
      const targetErr = Math.max(0.02, 3.8 * (1.0 - 0.94 * (energyCore.coherence / 100) * (energyCore.resolution / 100)) / (0.6 + energyCore.etaCat / 2.2));
      energyCore.mutErrorPct = +(energyCore.mutErrorPct + 0.25 * (targetErr - energyCore.mutErrorPct)).toFixed(2);

      // --- B. EVOLVE THE 98–99% BIOLOGICAL HALF (Guided by Bio-Energetic R_E & η_cat, Gated Strictly by Real Food!) ---
      const bioGuideBoost = 1.0 + 0.26 * (energyCore.resolution / 100) * (energyCore.etaCat / 2.6) * (0.85 + 0.18 * evolveBias);
      const tfSpeed = 0.28 * (0.9 + 0.22 * adaptBias);

      loci.forEach(l => {
        const sVal = S[l.skey] ?? 0.2;
        // 1. Epigenetic Chromatin Openness (faster & sharper with high Bio-Energetic Resolution!)
        let targetE = Math.min(100, Math.max(l.baseE, 12 + 88 * sVal));
        if (l.arcSig > 0.5 && opsec > 0.55) targetE *= (1 - 0.78 * opsec);
        if (l.id === 'CSPG_PNN') targetE = Math.max(88, targetE); // Iron Core protected
        l.epig = +(l.epig + tfSpeed * (targetE - l.epig)).toFixed(1);

        // 2. Guided Somatic Hyper-Variation & Hopfield + Multi-TP53 Proofreading Screen
        const candidates = Math.round(12 + (l.epig / 100) * 48 * (0.4 + sVal));
        const tp53Fidelity = 0.31 + (loci[1].fixation / 100) * 0.06 + (energyCore.coherence / 100) * 0.05;
        const purged = Math.round(candidates * Math.min(0.42, tp53Fidelity));
        cycleScreened += candidates;
        cyclePurged += purged;

        // 3. Replicator-Mutator Clonal Selection (Fitness = Bio-Guided Benefit - Real Food Cost - OpSec Penalty)
        const metabPenalty = (l.kCost * Math.max(0, 0.85 - food) * 0.88) + (l.dCost * Math.max(0, 0.80 - dha) * 0.74);
        const opsecPenalty = (l.arcSig > 0.5) ? (l.arcSig * 0.44 * opsec) : 0;
        const modeLocusBoost = (l.id === 'COL3A1' || l.id === 'TP53') ? (0.92 + 0.14 * restoreBias)
                             : (l.id === 'CNX_LC' || l.id === 'BDNF_SOX2' || l.id === 'MBP_MYRF') ? (0.92 + 0.14 * adaptBias)
                             : 1.0;
        const netFit = (sVal * (l.epig / 100) * 1.18 * sleepMul * bioGuideBoost * modeLocusBoost) - metabPenalty - opsecPenalty - 0.20;

        const p = l.fixation / 100;
        const muIn = 0.006 * (l.epig / 100) * Math.max(0, sVal - 0.20) * (1 + 0.45 * (energyCore.resolution / 100));
        const dp = (p * (1 - p) * (netFit * 0.42) + muIn * (1 - p)) * 100;

        if (step === weeks - 1) l.lastDelta = +dp.toFixed(1);
        l.fixation = Math.max(2, Math.min(100, +(l.fixation + dp).toFixed(1)));
        if (l.id === 'CSPG_PNN') l.fixation = Math.max(92, l.fixation);
        l.cnv = +(1.0 + (l.fixation / 100) * 2.2).toFixed(2);

        if (step === weeks - 1) {
          if (dp >= 2.2) sweeps.push(`${l.name} (+${dp.toFixed(1)}%)`);
          else if (metabPenalty > 0.48 && sVal > 0.35) {
            cycleStarved++;
            starvedNames.push(l.name);
          }
        }
      });
    }

    totalScreened += cycleScreened;
    totalPurgedTP53 += cyclePurged;
    totalStarvedOut += cycleStarved;

    const emergent = getEmergentPhenotypes();
    const f = Object.fromEntries(loci.map(l => [l.id, l.fixation]));
    const bioField = computeEnergyMetrics();
    const summary = {
      week: totalWeeks,
      cycleScreened,
      cyclePurged,
      cycleStarved,
      sweeps: sweeps.slice(0, 4),
      starvedNames: starvedNames.slice(0, 3),
      emergentCount: emergent.length,
      coherence: bioField.coherence,
      resolution: bioField.resolution,
      etaCat: bioField.etaCat,
      bioMode: bioField.bioMode
    };
    historyLog.unshift(summary);
    if (historyLog.length > 8) historyLog.pop();

    // Derived live biophysical outputs that reshape 3D Sarah Body, 3D Bio-Energetic Field & 3D Brain!
    const qKappa = energyCore.confinement < 95 ? ((100 - energyCore.confinement) / 85) : 0.0;
    const locusKappa = f.RUNX2_SPP1 >= 45 ? ((f.RUNX2_SPP1 - 35) / 170) : 0.0;
    const derived = {
      myelinMs: Math.round(38 + (f.MBP_MYRF / 100) * 67),
      restBpm: Math.max(42, Math.round(62 - (f.CNX_LC / 100) * 14 - (f.PRKAA2 > 70 ? 6 : 0))),
      arcaneKappa: +(Math.max(locusKappa, qKappa * (f.RUNX2_SPP1 >= 45 ? 1 : 0.35))).toFixed(2),
      plane: env.plane,
      cryptoVision: f.CRY1_CRY2 >= 58,
      piezoActive: f.RUNX2_SPP1 >= 58,
      scarlessActive: f.COL3A1 >= 60,
      trabecularActive: f.RUNX2_SPP1 >= 45 || f.MYH2_LOX >= 60,
      detoxActive: f.CYP3A4 >= 60,
      ucp1Active: f.UCP1 >= 55,
      tp53Active: f.TP53 >= 55,
      torporActive: f.PRKAA2 >= 65 && choices.foodLevel < 45,
      bioField
    };

    return { summary, loci, emergent, derived, bioField, totals: { totalWeeks, totalScreened, totalPurgedTP53, totalStarvedOut } };
  }

  function applyPreset(key) {
    const p = ENV_PRESETS[key];
    if (!p) return null;
    Object.assign(env, p.env);
    Object.assign(choices, p.choices);
    if (p.choices.bioMode) energyCore.bioMode = p.choices.bioMode;
    return p;
  }

  function getVariantLabel(l) {
    const idx = l.fixation >= 80 ? 3 : (l.fixation >= 50 ? 2 : (l.epig >= 45 ? 1 : 0));
    return l.variants[idx];
  }

  return {
    env,
    choices,
    energyCore,
    setBioMode,
    setPilotPower,
    getBioField: computeEnergyMetrics,
    getLoci: () => loci,
    getEmergentPhenotypes,
    getVariantLabel,
    getTotals: () => ({ totalWeeks, totalScreened, totalPurgedTP53, totalStarvedOut }),
    getHistory: () => historyLog,
    applyPreset,
    stepCycle,
    reset
  };
}
