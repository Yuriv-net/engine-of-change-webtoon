// =============================================================================
// SARAH EVOLUTION ENGINE v11.0 — REAL BOTTOM-UP SOMATIC EVOLUTION ENGINE
// Models HOW an organism actually evolves in response to Environment + Choices:
//   1. 8-Axis Environmental & Behavioral Selection Vector S(t)
//   2. Epigenetic Chromatin Remodeling (TFs: PGC-1a, YAP/TAZ, Nrf2, MYRF, CREB, CRY1/2)
//   3. Guided Somatic Variation (Enhancer Edits, CNV Amplifications, Splice/Codon Variants)
//   4. Intra-Tissue Replicator-Mutator Selection + Real Food/DHA Cost + Multi-TP53 Purge
//   5. Emergent Phenotypes & Bio-Arcane Organelles arising organically from 12 Gene Loci!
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
    desc: 'Sub-zero rain, empty larder, strict OpSec. Expensive muscle/UCP1 variants starve out while AMPK Cold-Torpor, Vagal Bradycardia & Iron Core preservation dominate!',
    env: { tempC: 2, toxin: 25, combat: 28, trauma: 52, manifestFlux: 8, plane: 'dolurrh' },
    choices: { foodLevel: 26, sleepHours: 6.5, opsecStrict: 95, focus: 'survival' }
  },
  alchemist_fighter: {
    label: 'Life B: Fed Alchemist & Fighter',
    desc: 'Rich protein + coastal herring DHA, potash wet-lab toxins, rooftop combat, strict stealth. Evolves Scarless Acid-Proof Skin, CYP450 Detox & Sub-145ms Reflexes (0.000 INERT)!',
    env: { tempC: 19, toxin: 88, combat: 92, trauma: 76, manifestFlux: 12, plane: 'irian' },
    choices: { foodLevel: 95, sleepHours: 8.0, opsecStrict: 90, focus: 'reflex' }
  },
  syrania_pioneer: {
    label: 'Life C: Syrania Manifest Pioneer',
    desc: 'Rich food + silica/Ca²⁺ minerals, strong Sharn Syrania manifest zone, relaxed OpSec. Organically evolves Cryptochrome Arcane-Vision & 12-Node Piezo-Shard Fascia Lattice!',
    env: { tempC: 17, toxin: 32, combat: 68, trauma: 45, manifestFlux: 96, plane: 'syrania' },
    choices: { foodLevel: 92, sleepHours: 8.5, opsecStrict: 15, focus: 'arcane' }
  }
};

export function createRealEvolutionEngine() {
  const env = { tempC: 16, toxin: 35, combat: 40, trauma: 50, manifestFlux: 10, plane: 'syrania' };
  const choices = { foodLevel: 72, sleepHours: 7.5, opsecStrict: 88, focus: 'auto' };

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
    loci = GENE_LOCI_SPEC.map(s => ({
      ...s,
      epig: s.baseE,
      fixation: s.baseP,
      cnv: s.id === 'CSPG_PNN' ? 2.8 : 1.0,
      lastDelta: 0
    }));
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

    // Conscious Visual Mind-Eye Interoceptive Focus adds real targeted transcription bias (+0.22)!
    if (choices.focus === 'repair')   { S.trauma = Math.min(1, S.trauma + 0.25); }
    if (choices.focus === 'reflex')   { S.combat = Math.min(1, S.combat + 0.25); S.learning = Math.min(1, S.learning + 0.18); }
    if (choices.focus === 'detox')    { S.toxin  = Math.min(1, S.toxin + 0.28); }
    if (choices.focus === 'survival') { S.scarcity = Math.min(1, S.scarcity + 0.22); S.cold = Math.min(1, S.cold + 0.18); S.opsec = Math.min(1, S.opsec + 0.15); }
    if (choices.focus === 'arcane')   { S.arcane = Math.min(1, S.arcane + 0.30); }
    return S;
  }

  function getEmergentPhenotypes() {
    const f = Object.fromEntries(loci.map(l => [l.id, l.fixation]));
    const list = [];
    if (f.PRKAA2 >= 62 && f.CNX_LC >= 60) {
      list.push({ id: 'ampk_torpor', name: 'Deep AMPK Cold-Torpor & Bradycardic Conservation', kind: 'pure', desc: 'Starvation-selected PRKAA2 + CN X clamp cuts BMR 65% without losing Iron Core.' });
    }
    if (f.UCP1 >= 60 && f.PRKAA2 < 75) {
      list.push({ id: 'ucp1_furnace', name: 'Supraclavicular UCP1 Thermogenic Furnace', kind: 'pure', desc: 'Fed cold-exposure selected PGC-1α/UCP1 brown-fat uncoupling.' });
    }
    if (f.COL3A1 >= 65 && f.TP53 >= 55) {
      list.push({ id: 'scarless_matrix', name: 'Cancer-Proof Scarless Collagen III→I Matrix', kind: 'pure', desc: 'COL3A1 fetal enhancer + Multi-TP53 retrogene enables 3.5× scarless seal.' });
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
    const S = computeSelectionVector();
    const food = choices.foodLevel / 100;
    const dha  = Math.min(1, (choices.foodLevel / 100) * (choices.sleepHours / 8.0));
    const opsec = choices.opsecStrict / 100;
    const sleepMul = Math.max(0.45, Math.min(1.15, choices.sleepHours / 7.5));

    let cycleScreened = 0;
    let cyclePurged = 0;
    let cycleStarved = 0;
    const sweeps = [];
    const starvedNames = [];

    // Integrate in 1-week substeps for smooth Replicator-Mutator accuracy
    for (let step = 0; step < weeks; step++) {
      totalWeeks += 1;
      loci.forEach(l => {
        const sVal = S[l.skey] ?? 0.2;
        // 1. Epigenetic Chromatin Openness (fast TF response)
        let targetE = Math.min(100, Math.max(l.baseE, 12 + 88 * sVal));
        if (l.arcSig > 0.5 && opsec > 0.55) targetE *= (1 - 0.75 * opsec);
        if (l.id === 'CSPG_PNN') targetE = Math.max(88, targetE); // Iron Core protected
        l.epig = +(l.epig + 0.28 * (targetE - l.epig)).toFixed(1);

        // 2. Guided Somatic Hyper-Variation & Multi-TP53 Proofreading Screen
        const candidates = Math.round(12 + (l.epig / 100) * 48 * (0.4 + sVal));
        const tp53Fidelity = 0.32 + (loci[1].fixation / 100) * 0.08; // ~35-40% deleterious purged cleanly!
        const purged = Math.round(candidates * tp53Fidelity);
        cycleScreened += candidates;
        cyclePurged += purged;

        // 3. Replicator-Mutator Clonal Selection (Fitness = Benefit - MetabolicCost - OpSecPenalty)
        const metabPenalty = (l.kCost * Math.max(0, 0.85 - food) * 0.85) + (l.dCost * Math.max(0, 0.80 - dha) * 0.72);
        const opsecPenalty = (l.arcSig > 0.5) ? (l.arcSig * 0.42 * opsec) : 0;
        const netFit = (sVal * (l.epig / 100) * 1.22 * sleepMul) - metabPenalty - opsecPenalty - 0.20;

        const p = l.fixation / 100;
        const muIn = 0.006 * (l.epig / 100) * Math.max(0, sVal - 0.22);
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
    const summary = {
      week: totalWeeks,
      cycleScreened,
      cyclePurged,
      cycleStarved,
      sweeps: sweeps.slice(0, 4),
      starvedNames: starvedNames.slice(0, 3),
      emergentCount: emergent.length
    };
    historyLog.unshift(summary);
    if (historyLog.length > 8) historyLog.pop();

    // Derived live biophysical outputs that reshape 3D Sarah & 3D Brain!
    const derived = {
      myelinMs: Math.round(38 + (f.MBP_MYRF / 100) * 67),
      restBpm: Math.max(42, Math.round(62 - (f.CNX_LC / 100) * 14 - (f.PRKAA2 > 70 ? 6 : 0))),
      arcaneKappa: f.RUNX2_SPP1 >= 45 ? +((f.RUNX2_SPP1 - 35) / 170).toFixed(2) : 0.0,
      plane: env.plane,
      cryptoVision: f.CRY1_CRY2 >= 58,
      piezoActive: f.RUNX2_SPP1 >= 58,
      scarlessActive: f.COL3A1 >= 60,
      trabecularActive: f.RUNX2_SPP1 >= 45 || f.MYH2_LOX >= 60,
      detoxActive: f.CYP3A4 >= 60,
      ucp1Active: f.UCP1 >= 55,
      tp53Active: f.TP53 >= 55,
      torporActive: f.PRKAA2 >= 65 && choices.foodLevel < 45
    };

    return { summary, loci, emergent, derived, totals: { totalWeeks, totalScreened, totalPurgedTP53, totalStarvedOut } };
  }

  function applyPreset(key) {
    const p = ENV_PRESETS[key];
    if (!p) return null;
    Object.assign(env, p.env);
    Object.assign(choices, p.choices);
    return p;
  }

  function getVariantLabel(l) {
    const idx = l.fixation >= 80 ? 3 : (l.fixation >= 50 ? 2 : (l.epig >= 45 ? 1 : 0));
    return l.variants[idx];
  }

  return {
    env,
    choices,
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
