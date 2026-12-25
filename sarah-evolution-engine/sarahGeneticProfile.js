// =============================================================================
// SARAH EVOLUTION ENGINE v23.0 — SARAH DNA PROFILE, BIOENERGY & MAGIC DEEP-TIME
// EVOLUTION ENGINE (Day 0 -> Year 1,000+ · Full Canon Framework Integration)
//
// Integrates:
//   • Complete 46,XX Nuclear + 16,569 bp Circular mtDNA Genome (21 real loci)
//   • Dual-Source Bioenergy Incorporation:
//       - 98.0–99.0% Classical Carbon-Water Food ATP (100% of structural mass!)
//       - 1.0–2.0% Embedded Timeless-Astral Cellular Doping (1.05–2.10 W;
//         0.96–1.92 ng/d adiabatic E=mc² cellular waste -> 0.5 eV proton-motive
//         work, 120.3× Landauer DNA proofreading headroom, 0.000 g free mass)
//   • Eberron Magic Integration (SEED_STATE_2 + Mathematical Architecture §5):
//       - Regime I   (κ = 0.000): 0.000 INERT Annealed-Glass Stealth
//       - Regime II  (0 < κ ≤ 0.41): Catastrophic Exposure Gate -> Wild Magic
//         Protocol Errors -> Morgrave/Copper/Byeshk Compiler Calibration ->
//         P_harvest(κ) - Q_backlash(κ) & S_crystal(κ) = (κ/0.14)²
//       - Regime III (Tier 5): Planar-Impedance Evolution (Syrania, Fernia,
//         Irian, Dolurrh, Mournland Dead-Magic stress test)
//   • 4-Stage Deep-Time Genomic Change (Days -> Months -> Years -> Millennium):
//       1. Epigenetic Remodeling (H3K27ac / CpG, zero DNA edits, reversible)
//       2. Somatic CNV & Splice Amplification (TP53 2×→5×, COL3A1 2.4×, mtDNA)
//       3. 2 mm Forearm Germinal Sandbox (AID/ADAR directed codon evolution)
//       4. De Novo Organogenesis across 3 Selectable Evolutionary Roads!
// =============================================================================

export const GENOMIC_ENERGY_CHANNELS = {
  chromatin_proofread: {
    id: 'chromatin_proofread',
    name: 'Chromatin Hydration & Hopfield Proofreading',
    shortName: 'Chromatin & Proofread',
    icon: '🛡',
    color: '#60a5fa',
    mechanism: 'Routes intracellular pilot mW into chromatin hydration shells & 20 k_B T kinetic proofreading (TP53/TERT/PNN), delivering up to 120.3× Landauer DNA error-correction headroom.',
    stealthFactor: 0.0
  },
  mtdna_proton: {
    id: 'mtdna_proton',
    name: 'mtDNA 0.5 eV Proton-Motive Floor',
    shortName: 'mtDNA Proton Floor',
    icon: '⚡',
    color: '#fb923c',
    mechanism: 'Couples adiabatic E=mc² cellular waste conversion (0.96–1.92 ng/d) directly into Complex IV (MT-CO1) & ATP Synthase (MT-ATP6) at 88% efficiency vs 40% OxPhos.',
    stealthFactor: 0.0
  },
  vmem_morpho: {
    id: 'vmem_morpho',
    name: 'Levin V_mem Bioelectric Blueprint',
    shortName: 'V_mem Morphogenesis',
    icon: '🧬',
    color: '#34d399',
    mechanism: 'Stabilizes Connexin-43 (GJA1) membrane voltage templates (-68 mV) for scarless COL3A1 regeneration, vagal homeostasis, and reopened child-grade cortical rim plasticity.',
    stealthFactor: 0.02
  },
  quantum_arcane: {
    id: 'quantum_arcane',
    name: 'Aromatic π-Cloud & Bio-Arcane Lattice',
    shortName: 'π-Cloud & Arcane',
    icon: '✨',
    color: '#c084fc',
    mechanism: 'Biases Trp-triad radical-pair spin coherence (CRY1), biogenic magnetite (FTH1-Fe₃O₄), piezo-silica (SPP1), and electrocyte arrays (SCN4A) for passive sensing or planar transduction.',
    stealthFactor: 1.0
  }
};

// 3 Canonical Long-Horizon Evolutionary Roads (from Scientific Architecture §5 & §7)
export const EVOLUTIONARY_ROADS = {
  null_organism: {
    id: 'null_organism',
    name: 'Road A · Null-Organism (Hard Sci-Fi)',
    shortName: 'Null-Organism (0.000)',
    icon: '🧪',
    color: '#34d399',
    targetAlloc: { chromatin_proofread: 36, mtdna_proton: 32, vmem_morpho: 26, quantum_arcane: 6 },
    maxKappa: 0.0,
    desc: 'Stays 0.000 INERT to Detect Magic forever: evolves biogenic Fe₃O₄ magnetoreception (beating Traveler’s Curse), near-UV cones, Pacinian bone-conduction hearing & 5× Multi-TP53 longevity.'
  },
  bio_arcane: {
    id: 'bio_arcane',
    name: 'Road B · Sovereign Bio-Arcane Resonator',
    shortName: 'Bio-Arcane Resonator',
    icon: '✨',
    color: '#c084fc',
    targetAlloc: { chromatin_proofread: 26, mtdna_proton: 22, vmem_morpho: 24, quantum_arcane: 28 },
    maxKappa: 0.41,
    desc: 'Crosses SEED_STATE_2 Exposure Gate → compiles Morgrave Copper/Byeshk Bridge → unlocks Regime II Piezo-Shard Fascia Nodes & Regime III Tier-5 Planar-Impedance Tuning under Phase-Cloak.'
  },
  astral_symbiont: {
    id: 'astral_symbiont',
    name: 'Road C · Astral-Thermodynamic Symbiont',
    shortName: 'Astral Symbiont',
    icon: '⚡',
    color: '#fb923c',
    targetAlloc: { chromatin_proofread: 32, mtdna_proton: 40, vmem_morpho: 22, quantum_arcane: 6 },
    maxKappa: 0.13,
    desc: 'Maximizes intracellular mtDNA 0.5 eV capture (88% eff), reversible cellular toxin-stasis pockets, micro-endothermic heat sinks & Holobiont salvage while hovering at the sub-threshold stealth edge (κ ≤ 0.13).'
  }
};

// Tier 5 Planar-Impedance Evolution Specifications (Mathematical Architecture §5.3)
export const PLANAR_IMPEDANCE_SPECS = {
  syrania: {
    id: 'syrania',
    name: 'Syrania (Sharn Sky-Zone)',
    shortName: 'Syrania Sky',
    icon: '☁️',
    color: '#38bdf8',
    flux: 1.00,
    safeCapW: 14.5,
    organelle: 'Piezo-trabecular bone lattice + vestibular inertial gyro',
    effect: '18–24% effective weight damping; silent rooftop landings & feather-momentum bleed.',
    failureMode: 'Vestibular vertigo & bone Ca²⁺ efflux if held >20 min continuous.'
  },
  fernia: {
    id: 'fernia',
    name: 'Fernia (Sea of Fire)',
    shortName: 'Fernia Fire',
    icon: '🔥',
    color: '#fb923c',
    flux: 1.35,
    safeCapW: 22.0,
    organelle: 'UCP1 brown-fat thermoelectric coupling + HSP chaperone shield',
    effect: 'Scavenges forge/fire thermal gradients into bounded ATP & hydration buffer.',
    failureMode: 'Core hyperthermia >39.5°C past evaporative sweat ceiling.'
  },
  irian: {
    id: 'irian',
    name: 'Irian (Eternal Day)',
    shortName: 'Irian Dawn',
    icon: '☀️',
    color: '#fde047',
    flux: 0.95,
    safeCapW: 11.0,
    organelle: 'Gap-junction V_mem amplifier + Multi-TP53 synchronizer',
    effect: '2.2× faster scarless tissue patterning (still strictly requires 100% food amino acids!).',
    failureMode: 'Acute AMPK metabolic stall & hypoglycemia if larder is empty.'
  },
  dolurrh: {
    id: 'dolurrh',
    name: 'Dolurrh (Realm of Dead)',
    shortName: 'Dolurrh Stasis',
    icon: '🌑',
    color: '#94a3b8',
    flux: 0.65,
    safeCapW: 6.5,
    organelle: 'PNN Iron Core shield + AMPK deep-torpor clamp',
    effect: 'Cuts basal metabolic burn 65% in starvation/hypoxia while guarding autobiographical memory.',
    failureMode: 'Deep bradycardia (<28 BPM) until rewarmed and refed.'
  },
  mournland: {
    id: 'mournland',
    name: 'Mournland (Dead-Magic Mist)',
    shortName: 'Mournland (Φ=0)',
    icon: '🌫',
    color: '#fb7185',
    flux: 0.00,
    safeCapW: 0.0,
    organelle: 'Pure intracellular 1–2% Astral pilot + Phase-Transparent tissue lattice',
    effect: 'Ambient Φ_arc = 0 W: proves Sarah’s biology & intracellular repair survive dead-magic zones!',
    failureMode: 'Zero external arcane harvest; 100% of active work paid from larder food.'
  }
};

// All 23 Human Chromosome Pairs (relative p/q lengths in Mbp for authentic karyogram rendering)
export const HUMAN_KARYOTYPE = [
  { chr: '1',  mb: 249, pFrac: 0.48 }, { chr: '2',  mb: 242, pFrac: 0.39 },
  { chr: '3',  mb: 198, pFrac: 0.46 }, { chr: '4',  mb: 190, pFrac: 0.26 },
  { chr: '5',  mb: 182, pFrac: 0.27 }, { chr: '6',  mb: 171, pFrac: 0.36 },
  { chr: '7',  mb: 159, pFrac: 0.38 }, { chr: '8',  mb: 145, pFrac: 0.31 },
  { chr: '9',  mb: 138, pFrac: 0.34 }, { chr: '10', mb: 134, pFrac: 0.30 },
  { chr: '11', mb: 135, pFrac: 0.40 }, { chr: '12', mb: 133, pFrac: 0.27 },
  { chr: '13', mb: 114, pFrac: 0.16 }, { chr: '14', mb: 107, pFrac: 0.16 },
  { chr: '15', mb: 102, pFrac: 0.18 }, { chr: '16', mb: 90,  pFrac: 0.40 },
  { chr: '17', mb: 83,  pFrac: 0.30 }, { chr: '18', mb: 80,  pFrac: 0.24 },
  { chr: '19', mb: 59,  pFrac: 0.45 }, { chr: '20', mb: 64,  pFrac: 0.43 },
  { chr: '21', mb: 47,  pFrac: 0.26 }, { chr: '22', mb: 51,  pFrac: 0.28 },
  { chr: 'X',  mb: 156, pFrac: 0.38 }
];

// 21 Authentic Human Loci incorporating Sarah's Bio-Energetic & Bio-Arcane Architecture
export const SARAH_GENETIC_LOCI = [
  {
    id: 'PRKAA2', symbol: 'PRKAA2', chr: '1', band: '1p32.2', armPos: 0.22,
    channel: 'mtdna_proton', dnaGeneId: null, evoLocusId: 'PRKAA2',
    name: 'AMPK α2 Catalytic Subunit',
    category: 'Metabolic Gate',
    chromatin: 'Dynamic H3K4me3 Switch',
    variant: 'c.142G>A (Fast-Gate Torpor)',
    baseCnv: 2, maxCnv: 3, foodKcal: 6, substrate: 'AMP/ATP Ratio',
    energyRole: 'Triggers reversible cold-torpor (-65% BMR) when larder drops <350 kcal while 1.0 W Astral floor blocks necrosis.',
    piCoupling: 0.72, stealthMTh: 0.000, unlockYear: 0.02
  },
  {
    id: 'PINK1', symbol: 'PINK1', chr: '1', band: '1p36.12', armPos: 0.10,
    channel: 'mtdna_proton', dnaGeneId: null, evoLocusId: null,
    name: 'Mitochondrial Quality Kinase',
    category: 'Autophagy & E=mc² Feed',
    chromatin: 'Constitutive Open H3K27ac',
    variant: 'p.Val317Ile (High-Flux Mitophagy)',
    baseCnv: 2, maxCnv: 3, foodKcal: 18, substrate: 'Amino Acids + Lipofuscin',
    energyRole: 'Tags depolarized cristae & misfolded lipofuscin debris feeding the 1.44 ng/d adiabatic E=mc² pilot conversion.',
    piCoupling: 0.88, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'COL3A1', symbol: 'COL3A1', chr: '2', band: '2q32.2', armPos: 0.78,
    channel: 'vmem_morpho', dnaGeneId: 'COL3A1', evoLocusId: 'COL3A1',
    name: 'Type-III Procollagen Triple Helix',
    category: 'Scarless Tissue Matrix',
    chromatin: 'V_mem-Gated Open Enhancer',
    variant: 'c.42G>A + Gly-X-Y Lock (CNV 2.4×)',
    baseCnv: 2, maxCnv: 3, foodKcal: 42, substrate: 'Glycine, Proline, Vit-C',
    energyRole: 'Reads Connexin-43 V_mem polarity blueprint to deposit elastic fetal-grade collagen III→I with zero fibrotic scar-noise.',
    piCoupling: 0.78, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'SCN4A', symbol: 'SCN4A', chr: '2', band: '2q24.3', armPos: 0.68,
    channel: 'quantum_arcane', dnaGeneId: null, evoLocusId: 'MYH2_LOX',
    name: 'Voltage-Gated Na⁺ Electrocyte Array',
    category: 'Bio-Arcane Capacitor',
    chromatin: 'Latent Bivalent (Tier 4+)',
    variant: 'p.Arg672His (Rapid Repolarization)',
    baseCnv: 2, maxCnv: 3, foodKcal: 26, substrate: 'Na⁺/K⁺ Pump ATP + Glycogen',
    energyRole: 'Modifies skeletal myocyte-myelin stacks into a discharge capacitor buffering high-wattage bio-arcane transduction.',
    piCoupling: 0.66, stealthMTh: 1.850, unlockYear: 3.0
  },
  {
    id: 'SOX2', symbol: 'SOX2', chr: '3', band: '3q26.33', armPos: 0.86,
    channel: 'vmem_morpho', dnaGeneId: null, evoLocusId: 'BDNF_SOX2',
    name: 'Adult Neural Stem-Cell Master TF',
    category: 'Fluid Cortical Rim',
    chromatin: 'Reopened Juvenile H3K27ac',
    variant: 'Enhancer SRR2 Demethylated',
    baseCnv: 2, maxCnv: 2, foodKcal: 24, substrate: 'Omega-3 DHA + Choline',
    energyRole: 'Maintains γ → 1 Dentate Gyrus neurogenesis & fluid outer cortical rim without eroding her PNN Iron Core.',
    piCoupling: 0.81, stealthMTh: 0.000, unlockYear: 0.05
  },
  {
    id: 'UCP1', symbol: 'UCP1', chr: '4', band: '4q31.1', armPos: 0.74,
    channel: 'mtdna_proton', dnaGeneId: 'UCP1', evoLocusId: 'UCP1',
    name: 'Brown-Fat Thermogenin H⁺ Channel',
    category: 'Demand-Driven Thermogenesis',
    chromatin: 'Cold-Primed PRDM16 Open',
    variant: 'p.Asp10 Conserved · High-GRAVY',
    baseCnv: 2, maxCnv: 3, foodKcal: 36, substrate: 'Dietary Fatty Acids',
    energyRole: 'Idles cool in scarcity; couples mitochondrial proton gradient for rapid on-demand warmth & Fernia heat scavenging.',
    piCoupling: 0.74, stealthMTh: 0.000, unlockYear: 0.1
  },
  {
    id: 'SPP1', symbol: 'SPP1', chr: '4', band: '4q22.1', armPos: 0.56,
    channel: 'quantum_arcane', dnaGeneId: 'SPP1', evoLocusId: 'RUNX2_SPP1',
    name: 'Osteopontin Piezo-Mineral Nucleator',
    category: 'Piezo-Shard Scaffold',
    chromatin: 'Mineral-Inducible Chromatin',
    variant: 'Acidic Asp/Glu Cluster (q ≤ -8)',
    baseCnv: 2, maxCnv: 3, foodKcal: 20, substrate: 'Ca²⁺, Phosphate, Bio-Silica',
    energyRole: 'Chelates trace bio-silica & hydroxyapatite into sub-millimeter piezoelectric bone/fascia harmonic nodes.',
    piCoupling: 0.79, stealthMTh: 1.400, unlockYear: 2.5
  },
  {
    id: 'TERT', symbol: 'TERT', chr: '5', band: '5p15.33', armPos: 0.08,
    channel: 'chromatin_proofread', dnaGeneId: null, evoLocusId: null,
    name: 'Pulsed Telomerase Reverse Transcriptase',
    category: 'Millennium Longevity',
    chromatin: 'Proofread-Gated Pulsatile',
    variant: 'Promoter-Gated to TP53 Checksum',
    baseCnv: 2, maxCnv: 3, foodKcal: 28, substrate: 'dNTPs + Folate + Zn²⁺',
    energyRole: 'Rebuilds telomeres past 10.5 kb ONLY when Hopfield/Multi-TP53 confirms zero oncogenic mutations (γ → 1 agelessness).',
    piCoupling: 0.91, stealthMTh: 0.000, unlockYear: 0.5
  },
  {
    id: 'GJA1', symbol: 'GJA1', chr: '6', band: '6q22.31', armPos: 0.70,
    channel: 'vmem_morpho', dnaGeneId: null, evoLocusId: 'COL3A1',
    name: 'Connexin-43 Gap-Junction Channel',
    category: 'Holographic V_mem Bus',
    chromatin: 'Constitutive Open H3K27ac',
    variant: 'p.Ser368 Stabilized Conductance',
    baseCnv: 2, maxCnv: 3, foodKcal: 19, substrate: 'Membrane Phospholipids',
    energyRole: 'Carries Levin bioelectric voltage gradients (-68 mV) across 37T cells; anchored by the 1.5 W Astral coherence bus.',
    piCoupling: 0.94, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'RUNX2', symbol: 'RUNX2', chr: '6', band: '6p21.1', armPos: 0.25,
    channel: 'quantum_arcane', dnaGeneId: null, evoLocusId: 'RUNX2_SPP1',
    name: 'Trabecular Bone Master Regulator',
    category: 'Structural Remodeling',
    chromatin: 'Mechano-Responsive (Piezo1)',
    variant: 'Wolff-Law High-Density Strut',
    baseCnv: 2, maxCnv: 3, foodKcal: 22, substrate: 'Calcium, Vit-D, Collagen I',
    energyRole: 'Guides dense trabecular bone struts and acoustic bone-conduction micro-tuning for dragonshard & Syrania sensing.',
    piCoupling: 0.68, stealthMTh: 0.650, unlockYear: 1.5
  },
  {
    id: 'CYP3A4', symbol: 'CYP3A4', chr: '7', band: '7q22.1', armPos: 0.64,
    channel: 'chromatin_proofread', dnaGeneId: null, evoLocusId: 'CYP3A4',
    name: 'Hepatic P450 / Nrf2 Detox Suite',
    category: 'Chemical & Toxin Defense',
    chromatin: 'AhR/Nrf2 Rapid-Access Loop',
    variant: 'CYP3A4 + MT1A Metallothionein',
    baseCnv: 2, maxCnv: 4, foodKcal: 24, substrate: 'Cysteine, Heme Iron, NADPH',
    energyRole: 'Clears caustic lye byproducts, heavy metals, and Eberron alchemical venoms without hepatotoxic necrosis.',
    piCoupling: 0.70, stealthMTh: 0.000, unlockYear: 0.08
  },
  {
    id: 'BDNF', symbol: 'BDNF', chr: '11', band: '11p14.1', armPos: 0.26,
    channel: 'vmem_morpho', dnaGeneId: null, evoLocusId: 'BDNF_SOX2',
    name: 'Brain-Derived Neurotrophic Factor',
    category: '1.4 Hz SWR Consolidation',
    chromatin: 'Sleep-Compiled CREB Enhancer',
    variant: 'Val66Val High-Secretion Haplotype',
    baseCnv: 2, maxCnv: 3, foodKcal: 34, substrate: 'Omega-3 DHA + Glucose + Sleep',
    energyRole: 'Drives 3-factor STDP synaptic rewiring & sharp-wave ripple memory indexing across all 4 Cortical-Biological Gears.',
    piCoupling: 0.86, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'CRY1', symbol: 'CRY1', chr: '12', band: '12q23.3', armPos: 0.76,
    channel: 'quantum_arcane', dnaGeneId: 'CRY1', evoLocusId: 'CRY1_CRY2',
    name: 'Cryptochrome-1/4 Radical-Pair Sensor',
    category: '0.000 INERT Field Vision',
    chromatin: 'Retinal & Optic Tectum Open',
    variant: 'Trp-Triad (W1/W6/W12) + FAD π-Stack',
    baseCnv: 2, maxCnv: 3, foodKcal: 14, substrate: 'Riboflavin (Vit-B2) + Tryptophan',
    energyRole: 'Quantum spin-correlated FAD–Trp radical pair detects planar manifest gradients passively at 0.000 emitted magic!',
    piCoupling: 0.97, stealthMTh: 0.000, unlockYear: 1.5
  },
  {
    id: 'CHRNA7', symbol: 'CHRNA7', chr: '15', band: '15q13.3', armPos: 0.30,
    channel: 'vmem_morpho', dnaGeneId: null, evoLocusId: 'CNX_LC',
    name: 'Vagal α7-nAChR Autonomic Clamp',
    category: 'Autonomic LQR & 4 Gears',
    chromatin: 'Vagus-Insula Calibrated Open',
    variant: 'Splenic Anti-TNF + LC Dampener',
    baseCnv: 2, maxCnv: 2, foodKcal: 12, substrate: 'Acetylcholine + Electrolytes',
    energyRole: 'Locks flat 44–56 BPM river-mud pulse, clamps panic paralysis without numbing human emotion, and throttles cytokine storms.',
    piCoupling: 0.84, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'ACAN', symbol: 'ACAN', chr: '15', band: '15q26.1', armPos: 0.84,
    channel: 'chromatin_proofread', dnaGeneId: null, evoLocusId: 'CSPG_PNN',
    name: 'Aggrecan / PNN Constitutional Core',
    category: 'Immutable Identity Lock',
    chromatin: 'READ-ONLY PHASE-5 IRON LOCK',
    variant: 'Insular-Limbic PNN Checksum (CNV 3×)',
    baseCnv: 3, maxCnv: 3, foodKcal: 11, substrate: 'Chondroitin Sulfate + Glucosamine',
    energyRole: 'Shields Sarah’s 21-year-old voice, empathy, grief & pack-loyalty from Efficiency Drift across centuries.',
    piCoupling: 0.96, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'TP53', symbol: 'TP53', chr: '17', band: '17p13.1', armPos: 0.14,
    channel: 'chromatin_proofread', dnaGeneId: 'TP53', evoLocusId: 'TP53',
    name: 'Multi-Copy Tumor Suppressor Guard',
    category: 'Genomic-Integrity Triad',
    chromatin: 'Hyper-Surveillance Open (CNV 2→5×)',
    variant: 'R1/R8 Conserved + Retrogene Copies',
    baseCnv: 2, maxCnv: 5, foodKcal: 20, substrate: 'Zn²⁺ + ATP Proofreading Pool',
    energyRole: 'Primary consumer of Hopfield 20 k_B T Astral proofreading ops/cell/s — purges nonsense codons & oncogenic drift instantly.',
    piCoupling: 0.98, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'MBP', symbol: 'MBP', chr: '18', band: '18q23', armPos: 0.88,
    channel: 'vmem_morpho', dnaGeneId: 'MBP', evoLocusId: 'MBP_MYRF',
    name: 'Myelin Basic Protein (Hyper-Sheath)',
    category: '105 m/s Saltatory Tracts',
    chromatin: 'Activity-Guided MYRF Open',
    variant: 'Exon-2 Basic Arg/Lys (+q ≥ +8)',
    baseCnv: 2, maxCnv: 3, foodKcal: 38, substrate: '20–30g/wk Herring DHA + Sphingolipids',
    energyRole: 'Compacts oligodendrocyte lipid lamellae for sub-120 ms reflexes & phase-cancel dielectric shielding of neural firing.',
    piCoupling: 0.82, stealthMTh: 0.000, unlockYear: 0.25
  },
  {
    id: 'FTH1', symbol: 'FTH1', chr: '19', band: '19q13.42', armPos: 0.84,
    channel: 'quantum_arcane', dnaGeneId: null, evoLocusId: 'RUNX2_SPP1',
    name: 'Ferritin-Magnetite (Fe₃O₄) Core',
    category: 'Biogenic Magnetoreceptor',
    chromatin: 'Iron-Gated Biomineralizer',
    variant: 'FTH1-COL3A1 Nanocrystal Chain',
    baseCnv: 2, maxCnv: 4, foodKcal: 16, substrate: 'Dietary Heme Iron + Collagen',
    energyRole: 'Assembles biogenic Fe₃O₄ magnetite chains beating Xen’drik’s Traveler’s Curse (Road A) or matching planar THz impedance η → 84% (Road B).',
    piCoupling: 0.93, stealthMTh: 2.100, unlockYear: 2.0
  },
  {
    id: 'G6PD', symbol: 'G6PD', chr: 'X', band: 'Xq28', armPos: 0.92,
    channel: 'chromatin_proofread', dnaGeneId: null, evoLocusId: 'CYP3A4',
    name: 'X-Linked NADPH / Glutathione Shield',
    category: 'Redox & Thermal Buffer',
    chromatin: 'Biallelic Escape-Tuned Open',
    variant: 'High-Vmax GSH Regeneration',
    baseCnv: 2, maxCnv: 3, foodKcal: 15, substrate: 'Glucose-6-P + Selenium + Cysteine',
    energyRole: 'Maintains reduced glutathione (GSH) to quench ROS spikes from rapid mitosis, potash burns, or Bio-Arcane thermal backlash.',
    piCoupling: 0.85, stealthMTh: 0.000, unlockYear: 0.05
  },
  {
    id: 'MT_CO1', symbol: 'MT-CO1', chr: 'mtDNA', band: 'mt:5904–7445', armPos: 0.25,
    channel: 'mtdna_proton', dnaGeneId: null, evoLocusId: null,
    name: 'Cytochrome c Oxidase Subunit I',
    category: 'Astral π-Cloud Anchor',
    chromatin: 'Circular mtDNA (Zero Histones · TFAM)',
    variant: 'H1-Earth · Heme-a₃ π-Resonator',
    baseCnv: 1400, maxCnv: 2800, foodKcal: 48, substrate: 'O₂ + Cu²⁺ + Food NADH (98.5%)',
    energyRole: 'PRIMARY PHYSICAL ANCHOR OF DAY-1 ASTRAL DOPING: aromatic Trp/heme π-clouds bridge adiabatic 0.5 eV proton pumping.',
    piCoupling: 0.99, stealthMTh: 0.000, unlockYear: 0.01
  },
  {
    id: 'MT_ATP6', symbol: 'MT-ATP6', chr: 'mtDNA', band: 'mt:8527–9207', armPos: 0.68,
    channel: 'mtdna_proton', dnaGeneId: null, evoLocusId: null,
    name: 'F₀F₁ ATP Synthase Subunit A',
    category: '0.5 eV Adiabatic Rotor',
    chromatin: 'Circular mtDNA (1,400→2,800/cell)',
    variant: 'H1-Earth · 88% Negentropic Coupling',
    baseCnv: 1400, maxCnv: 2800, foodKcal: 54, substrate: 'ADP + Pᵢ + Food Substrates',
    energyRole: 'Converts the 1–2% Astral proton-motive trickle (~1.5 W, 0.20 W waste heat) seamlessly into native cellular ATP without radiation.',
    piCoupling: 0.99, stealthMTh: 0.000, unlockYear: 0.01
  }
];

export const GENETIC_PROFILE_PRESETS = {
  earth_baseline: {
    id: 'earth_baseline',
    name: 'Pre-Transit Earth Human',
    badge: 'Day 0 · 0.00 W · κ 0.000',
    desc: '21F Earth bioinformatics student prior to Shaft 14B. Purely biological 46,XX + mtDNA genome: normal scarring, aging clocks active (γ = 0.38), zero Astral doping.',
    elapsedYears: 0.0,
    roadId: 'null_organism',
    planeId: 'syrania',
    pilotW: 0.00,
    alloc: { chromatin_proofread: 25, mtdna_proton: 45, vmem_morpho: 25, quantum_arcane: 5 },
    coherence: 0,
    resolution: 0,
    cloakOn: true,
    exposureGate: false,
    morgraveCompiler: false,
    kappa: 0.00
  },
  dura_awakening: {
    id: 'dura_awakening',
    name: 'Ch 2–14 · Lower Dura Awakening',
    badge: 'Day 14 · 1.50 W · 0.000 INERT',
    desc: 'Post-Astral dirty re-instantiation in Sharn Lower Dura: strictly confined 1.50 W doped cellular lattice (Regime I · κ = 0.000). Epigenetic H3K27ac opens scarless repair while AMPK cold-stall & 0.000 pink crystal hold.',
    elapsedYears: 0.04,
    roadId: 'null_organism',
    planeId: 'syrania',
    pilotW: 1.50,
    alloc: { chromatin_proofread: 34, mtdna_proton: 36, vmem_morpho: 28, quantum_arcane: 2 },
    coherence: 38,
    resolution: 26,
    cloakOn: true,
    exposureGate: false,
    morgraveCompiler: false,
    kappa: 0.00
  },
  morgrave_bench: {
    id: 'morgrave_bench',
    name: 'Ch 41–46 · Morgrave & 400× Lab',
    badge: 'Mo 6 · 1.55 W · 0.000 INERT',
    desc: 'Latest canon profile (Ch 46 Senate Roll): 400× clean blood smear (zero lipofuscin), dead-flat brass-rod grip (Regime I · κ = 0.000), 4 Cortical Gears calibrated, 100% PNN Iron Core.',
    elapsedYears: 0.5,
    roadId: 'bio_arcane',
    planeId: 'syrania',
    pilotW: 1.55,
    alloc: { chromatin_proofread: 36, mtdna_proton: 30, vmem_morpho: 30, quantum_arcane: 4 },
    coherence: 64,
    resolution: 58,
    cloakOn: true,
    exposureGate: false,
    morgraveCompiler: false,
    kappa: 0.00
  },
  directed_tier3: {
    id: 'directed_tier3',
    name: 'Yr 3 · Tier 3–4 Exposure & Compiler',
    badge: 'Yr 3.0 · 1.85 W · Regime II (κ 0.13)',
    desc: 'Post-Exposure Gate with Morgrave Copper/Byeshk Compiler compiled & 2 mm Forearm Germinal Sandbox active: passive CRY1/4 vision + sub-threshold Piezo-Shard harvest (κ = 0.13, +4.1 W net, S_crystal < 1.0 stealth!).',
    elapsedYears: 3.0,
    roadId: 'bio_arcane',
    planeId: 'syrania',
    pilotW: 1.85,
    alloc: { chromatin_proofread: 30, mtdna_proton: 26, vmem_morpho: 26, quantum_arcane: 18 },
    coherence: 84,
    resolution: 82,
    cloakOn: true,
    exposureGate: true,
    morgraveCompiler: true,
    kappa: 0.13
  },
  apex_millennium: {
    id: 'apex_millennium',
    name: 'Yr 1,000 · Sovereign Living Engine',
    badge: 'Yr 1,000 · 2.00% Cap · Regime III',
    desc: 'Full Millennium Bio-Energetic & Planar-Impedance Evolution: 5× Multi-TP53 + Pulsed TERT holds Bio Age ~22 yr, Morgrave Compiler + Phase-Cloak sustain κ = 0.41 peak Bio-Arcane transduction under Jorasco stealth (<5 mTh)!',
    elapsedYears: 1000.0,
    roadId: 'bio_arcane',
    planeId: 'fernia',
    pilotW: 2.10,
    alloc: { chromatin_proofread: 28, mtdna_proton: 24, vmem_morpho: 24, quantum_arcane: 24 },
    coherence: 96,
    resolution: 95,
    cloakOn: true,
    exposureGate: true,
    morgraveCompiler: true,
    kappa: 0.41
  }
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function formatYearStamp(yr) {
  if (yr <= 0) return 'Day 0';
  if (yr < 0.15) return `Day ${Math.max(1, Math.round(yr * 365))}`;
  if (yr < 2.0) return `Mo ${(yr * 12).toFixed(1)}`;
  if (yr < 100) return `Yr ${yr.toFixed(1)}`;
  return `Yr ${Math.round(yr).toLocaleString()}`;
}

export function createGeneticProfileEngine() {
  let activePresetId = 'morgrave_bench';
  let selectedChr = '17';
  let selectedLocusId = 'TP53';
  let filterChannel = 'all';
  let geneOverrides = {}; // locusId -> deltaPct (-50 Knockdown, 0 Native, +35 Boost, +75 CNV Amplify)
  let activeScenarioId = 'native';

  const GENETIC_SCENARIOS = {
    native:          { id: 'native',          label: 'Native Era',      overrides: {} },
    scarless_surge:  { id: 'scarless_surge',  label: 'Scarless Dermal', overrides: { COL3A1: 75, GJA1: 75, TP53: 45, SPP1: 45, RUNX2: 35 } },
    mito_overdrive:  { id: 'mito_overdrive',  label: 'Mito & UCP1',     overrides: { MT_CO1: 75, MT_ATP6: 75, UCP1: 75, PINK1: 55 } },
    neuro_myelin:    { id: 'neuro_myelin',    label: 'Neuro-Myelin',    overrides: { MBP: 75, BDNF: 75, SOX2: 60, ACAN: 55, CHRNA7: 45 } },
    toxic_shield:    { id: 'toxic_shield',    label: 'Detox & TP53',    overrides: { CYP3A4: 75, G6PD: 75, TP53: 75, TERT: 60 } },
    ampk_lockdown:   { id: 'ampk_lockdown',   label: 'AMPK Lockdown',   overrides: { PRKAA2: 75, COL3A1: -50, UCP1: -45, MT_ATP6: -35, GJA1: -40 } },
    quantum_lattice: { id: 'quantum_lattice', label: 'Quantum Lattice', overrides: { CRY1: 75, FTH1: 75, GJA1: 60, CHRNA7: 45 } }
  };

  let state = {
    elapsedYears: GENETIC_PROFILE_PRESETS.morgrave_bench.elapsedYears,
    roadId: GENETIC_PROFILE_PRESETS.morgrave_bench.roadId,
    planeId: GENETIC_PROFILE_PRESETS.morgrave_bench.planeId,
    pilotW: GENETIC_PROFILE_PRESETS.morgrave_bench.pilotW,
    alloc: { ...GENETIC_PROFILE_PRESETS.morgrave_bench.alloc },
    coherence: GENETIC_PROFILE_PRESETS.morgrave_bench.coherence,
    resolution: GENETIC_PROFILE_PRESETS.morgrave_bench.resolution,
    cloakOn: GENETIC_PROFILE_PRESETS.morgrave_bench.cloakOn,
    exposureGate: GENETIC_PROFILE_PRESETS.morgrave_bench.exposureGate,
    morgraveCompiler: GENETIC_PROFILE_PRESETS.morgrave_bench.morgraveCompiler,
    kappa: GENETIC_PROFILE_PRESETS.morgrave_bench.kappa
  };

  let history = [];
  let chronicle = [];

  function setLocusPerturbation(locusId, deltaPct) {
    if (!locusId) return;
    const d = Math.round(clamp(Number(deltaPct) || 0, -60, 80));
    if (d === 0) delete geneOverrides[locusId];
    else geneOverrides[locusId] = d;
    activeScenarioId = Object.keys(geneOverrides).length ? 'custom' : 'native';
  }

  function resetPerturbations() {
    geneOverrides = {};
    activeScenarioId = 'native';
  }

  function applyGeneticScenario(scenarioId) {
    const sc = GENETIC_SCENARIOS[scenarioId] || GENETIC_SCENARIOS.native;
    geneOverrides = { ...sc.overrides };
    activeScenarioId = sc.id;
    if (sc.id === 'quantum_lattice') {
      state.exposureGate = true;
      state.morgraveCompiler = true;
      state.kappa = Math.max(state.kappa, 0.22);
      state.pilotW = Math.max(state.pilotW, 1.75);
    } else if (sc.id === 'mito_overdrive' || sc.id === 'scarless_surge' || sc.id === 'neuro_myelin' || sc.id === 'toxic_shield') {
      if (state.pilotW <= 0) state.pilotW = 1.50;
    }
    rebuildTrajectoryAndChronicle();
  }

  // =========================================================================
  // THE ONE PIVOT: SPECIES PROPAGATION (0%) -> SELF-THROUGH-TIME (100%)
  // One flipped evolutionary objective logically forces every change downstream
  // =========================================================================
  function setPersistencePivot(pct) {
    const p = clamp(Number(pct) || 0, 0, 100) / 100;
    geneOverrides = {};
    if (p <= 0.02) {
      // Pure Biological Human (Disposable Soma: propagate species, discard aging vessel)
      activePresetId = 'earth_baseline';
      activeScenarioId = 'native';
      state.pilotW = 0.00;
      state.coherence = 0;
      state.resolution = 0;
      state.elapsedYears = 0.0;
      state.exposureGate = false;
      state.morgraveCompiler = false;
      state.kappa = 0.00;
    } else {
      // Progressive Pivot toward Sovereign Self-Through-Time Persistence
      activePresetId = p >= 0.85 ? 'morgrave_bench' : 'dura_awakening';
      activeScenarioId = p >= 0.90 ? 'scarless_surge' : 'native';
      state.pilotW = +(1.55 * p).toFixed(2);
      state.coherence = Math.round(16 + 56 * p);
      state.resolution = Math.round(14 + 52 * p);
      if (state.elapsedYears <= 0) state.elapsedYears = +(0.04 + 0.46 * p).toFixed(2);
      if (p >= 0.75) {
        // The single pivot logically forces error pruning, scarless rebuild & guarded brain plasticity!
        const boost = Math.round((p - 0.5) * 90);
        geneOverrides = {
          TP53: boost,
          TERT: Math.round(boost * 0.8),
          COL3A1: boost,
          GJA1: boost,
          BDNF: Math.round(boost * 0.85),
          ACAN: Math.round(boost * 0.85)
        };
      }
    }
    rebuildTrajectoryAndChronicle();
  }

  function computeStageFromYears(yr, pilotW) {
    if (pilotW <= 0.05 || yr <= 0) {
      return {
        idx: 0,
        code: 'STAGE 0',
        name: 'Pure Biological Earth Baseline',
        desc: 'Unmodified 46,XX + mtDNA human genome (γ = 0.38 · normal scarring & aging).'
      };
    }
    if (yr < 0.5) {
      return {
        idx: 1,
        code: 'STAGE 1 (Days 1–180)',
        name: 'Epigenetic Chromatin Remodeling',
        desc: 'Zero DNA sequence edits — Astral hydration lock opens H3K27ac/CpG switches reversibly (COL3A1, PRKAA2, CHRNA7, BDNF).'
      };
    }
    if (yr < 3.0) {
      return {
        idx: 2,
        code: 'STAGE 2 (Mo 6–36)',
        name: 'Somatic CNV & Splice Amplification',
        desc: 'Multi-copy TP53 (2×→3×), COL3A1 (2.4×), MBP Exon-2 myelin compaction (→105 m/s) & circular mtDNA expansion.'
      };
    }
    if (yr < 25.0) {
      return {
        idx: 3,
        code: 'STAGE 3 (Yr 3–25)',
        name: '2 mm Forearm Germinal Sandbox & Codon Evolution',
        desc: 'Repurposed B-cell Germinal Center runs AID somatic hypermutation + ADAR RNA editing + Multi-TP53 purge, exporting optimized alleles via exosomes.'
      };
    }
    return {
      idx: 4,
      code: 'STAGE 4 (Yr 25–1,000+)',
      name: 'Millennium De Novo Organogenesis & Divergence',
      desc: 'Long-horizon sovereign speciation (γ → 0.999): 5× Multi-TP53 + Pulsed TERT agelessness, 2,800 mtDNA/cell & chosen Road apex.'
    };
  }

  function rebuildTrajectoryAndChronicle() {
    const targetYr = Math.max(0, state.elapsedYears);
    const road = EVOLUTIONARY_ROADS[state.roadId] || EVOLUTIONARY_ROADS.bio_arcane;
    const plane = PLANAR_IMPEDANCE_SPECS[state.planeId] || PLANAR_IMPEDANCE_SPECS.syrania;
    history = [];
    chronicle = [];

    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      // Smooth non-linear sampling so early months AND deep centuries are both visible
      const y = targetYr <= 0 ? 0 : +(targetYr * Math.pow(f, 1.55)).toFixed(3);
      const tNorm = y <= 0 ? 0 : Math.min(1, Math.log10(1 + y * 24) / Math.log10(1 + 1000 * 24));
      const ce = state.pilotW <= 0 ? 0 : Math.round(clamp(22 + (state.coherence - 22) * Math.pow(tNorm, 0.72), 18, 99));
      const genomAdapt = state.pilotW <= 0 ? 5 : Math.round(clamp(12 + 88 * tNorm, 12, 100));
      const kAtT = (state.exposureGate && road.maxKappa > 0 && y >= 1.5)
        ? Math.min(state.kappa, road.maxKappa * Math.min(1, (y - 1.2) / 8.0))
        : (state.exposureGate ? state.kappa * f : 0);
      const magicPct = plane.flux <= 0 ? 0 : Math.round(clamp((kAtT / 0.41) * 100 * (state.morgraveCompiler ? 1.0 : 0.45), 0, 100));
      const youthPct = state.pilotW <= 0
        ? Math.round(clamp(100 - y * 1.15, 10, 100))
        : Math.round(clamp(100 - Math.min(4, y * 0.004) - (ce < 40 ? 4 : 0), 86, 100));
      history.push({ yr: y, ce, genomAdapt, magicPct, youthPct });
    }

    // Build authentic milestone chronicle up to current elapsedYears
    if (state.pilotW <= 0) {
      chronicle.push({ yr: 'Day 0', icon: '🌍', color: '#94a3b8', text: 'Baseline Earth 46,XX + mtDNA genome (0.00 W Astral · γ = 0.38 · Disposable Soma active).' });
      return;
    }
    chronicle.push({ yr: 'Day 1', icon: '⚡', color: '#67e8f9', text: 'Shaft 14B dirty re-instantiation traps 1–2% Astral doping in MT-CO1/ATP6 π-clouds & chromatin hydration shells (0.000 INERT).' });
    if (targetYr >= 0.02) {
      chronicle.push({ yr: 'Day 7', icon: '🧬', color: '#34d399', text: 'Stage 1 Epigenetic Opening: H3K27ac activates COL3A1 scarless repair & PRKAA2 AMPK cold-stall (zero DNA edits).' });
    }
    if (targetYr >= 0.15) {
      chronicle.push({ yr: 'Mo 2', icon: '🛡', color: '#60a5fa', text: '400× Lab & Brass-Rod Flatline: PINK1 mitophagy clears lipofuscin debris; ACAN/PNN Phase-5 Iron Core locks identity.' });
    }
    if (targetYr >= 0.5) {
      chronicle.push({ yr: 'Mo 6', icon: '📈', color: '#fde047', text: 'Stage 2 Somatic CNV: TP53 retrogene rises 2×→3×; MBP Exon-2 splice compaction pushes myelin past 80 m/s.' });
    }
    if (targetYr >= 1.5 && state.exposureGate) {
      chronicle.push({
        yr: 'Yr 1.5',
        icon: '💥',
        color: '#fb7185',
        text: 'SEED_STATE_2 Magic Activation Gate: Catastrophic Evocation + Vital Thread exposure couples doped lattice into live external antenna (Wild Magic risk until compiled!).'
      });
    }
    if (targetYr >= 2.0 && state.morgraveCompiler && state.exposureGate) {
      chronicle.push({
        yr: 'Yr 2.0',
        icon: '📚',
        color: '#c084fc',
        text: 'Morgrave Spellcraft + Copper/Byeshk/Shard Compiler Bridge compiled: Wild Magic protocol errors drop <4%; CRY1/4 & SPP1 Piezo-Nodes enter Regime II.'
      });
    }
    if (targetYr >= 3.0) {
      chronicle.push({
        yr: 'Yr 3.0',
        icon: '🔬',
        color: '#38bdf8',
        text: 'Stage 3 Germinal Sandbox (2 mm Forearm Capsule): AID somatic hypermutation + Multi-TP53 purge optimize COL3A1/CRY1/FTH1 codons via exosomes.'
      });
    }
    if (targetYr >= 10.0) {
      chronicle.push({
        yr: 'Yr 10+',
        icon: road.icon,
        color: road.color,
        text: `${road.name} Divergence locked: ${road.id === 'null_organism' ? 'Biogenic Fe₃O₄ magnetoreception beats Traveler’s Curse at 0.000 INERT.' : (road.id === 'bio_arcane' ? `Tier-5 Planar-Impedance tuned to ${plane.name} (${plane.organelle}).` : 'mtDNA adiabatic efficiency reaches 88% with reversible toxin-stasis pockets.')}`
      });
    }
    if (targetYr >= 100.0) {
      chronicle.push({
        yr: formatYearStamp(Math.min(targetYr, 1000)),
        icon: '⏳',
        color: '#fde047',
        text: `Stage 4 Millennium Horizon (γ → 0.999): 5× Multi-TP53 + Pulsed TERT hold Bio Age ~22 yr with 2,800 mtDNA/cell & >98% PNN Iron Core.`
      });
    }
  }

  function applyPreset(presetId) {
    const p = GENETIC_PROFILE_PRESETS[presetId];
    if (!p) return null;
    activePresetId = presetId;
    state = {
      elapsedYears: p.elapsedYears,
      roadId: p.roadId,
      planeId: p.planeId,
      pilotW: p.pilotW,
      alloc: { ...p.alloc },
      coherence: p.coherence,
      resolution: p.resolution,
      cloakOn: p.cloakOn,
      exposureGate: p.exposureGate,
      morgraveCompiler: p.morgraveCompiler,
      kappa: p.kappa
    };
    rebuildTrajectoryAndChronicle();
    return p;
  }

  function syncToStoryMilestone(milestoneKey) {
    if (milestoneKey === 'ch2' || milestoneKey === 'ch3' || milestoneKey === 'ch4') {
      applyPreset('dura_awakening');
      state.elapsedYears = milestoneKey === 'ch2' ? 0.005 : (milestoneKey === 'ch3' ? 0.01 : 0.02);
    } else if (milestoneKey === 'ch14' || milestoneKey === 'ch26') {
      applyPreset('dura_awakening');
      state.elapsedYears = milestoneKey === 'ch14' ? 0.08 : 0.14;
      state.coherence = milestoneKey === 'ch14' ? 46 : 54;
      state.resolution = milestoneKey === 'ch14' ? 36 : 46;
    } else if (milestoneKey === 'ch37' || milestoneKey === 'ch45') {
      applyPreset('morgrave_bench');
      state.elapsedYears = milestoneKey === 'ch37' ? 0.35 : 0.52;
    }
    rebuildTrajectoryAndChronicle();
  }

  function setRoad(roadId) {
    const road = EVOLUTIONARY_ROADS[roadId];
    if (!road) return;
    state.roadId = roadId;
    state.alloc = { ...road.targetAlloc };
    if (roadId === 'null_organism') {
      state.exposureGate = false;
      state.kappa = 0.0;
    } else if (roadId === 'bio_arcane') {
      if (state.elapsedYears >= 1.5) state.exposureGate = true;
      state.kappa = clamp(state.kappa || 0.13, 0, road.maxKappa);
    } else if (roadId === 'astral_symbiont') {
      state.kappa = Math.min(state.kappa, 0.13);
    }
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setPlane(planeId) {
    if (!PLANAR_IMPEDANCE_SPECS[planeId]) return;
    state.planeId = planeId;
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setExposureGate(on) {
    state.exposureGate = Boolean(on);
    if (!state.exposureGate) {
      state.kappa = 0.0;
    } else {
      if (state.pilotW <= 0) state.pilotW = 1.55;
      if (state.kappa < 0.08) state.kappa = state.morgraveCompiler ? 0.13 : 0.22;
      if (state.alloc.quantum_arcane < 14) setChannelWeight('quantum_arcane', 20);
    }
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setMorgraveCompiler(on) {
    state.morgraveCompiler = Boolean(on);
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setKappa(k) {
    const val = clamp(Number(k) || 0, 0, 0.85);
    state.kappa = +val.toFixed(3);
    if (state.kappa > 0.005 && !state.exposureGate) {
      state.exposureGate = true;
    }
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function advanceTime(deltaYears) {
    const dy = Number(deltaYears) || 0;
    if (dy <= 0) return;
    const road = EVOLUTIONARY_ROADS[state.roadId] || EVOLUTIONARY_ROADS.bio_arcane;
    if (state.pilotW <= 0) state.pilotW = 1.50; // Astral imbuement begins on Day 1!

    state.elapsedYears = +clamp(state.elapsedYears + dy, 0, 1000).toFixed(3);

    // Organic co-evolution of Bioenergy Coherence, Chromatin Resolution & Road-driven Magic Integration
    const tNorm = Math.min(1, Math.log10(1 + state.elapsedYears * 24) / Math.log10(1 + 1000 * 24));
    state.coherence = Math.round(clamp(28 + 70 * tNorm, state.coherence, 98));
    state.resolution = Math.round(clamp(20 + 77 * tNorm, state.resolution, 97));
    state.pilotW = +clamp(1.50 + 0.55 * tNorm, state.pilotW, 2.05).toFixed(2);

    // Smoothly steer energy channel allocation toward chosen Evolutionary Road
    Object.keys(state.alloc).forEach(k => {
      state.alloc[k] = Math.round(state.alloc[k] + (road.targetAlloc[k] - state.alloc[k]) * 0.35);
    });
    // Guarantee exact 100% conservation
    const sum = Object.values(state.alloc).reduce((a, b) => a + b, 0);
    state.alloc.chromatin_proofread += (100 - sum);

    // Auto-unlock canonical time-gated Magic milestones for Road B & C
    if (state.roadId === 'bio_arcane') {
      if (state.elapsedYears >= 1.5) state.exposureGate = true;
      if (state.elapsedYears >= 2.0) state.morgraveCompiler = true;
      if (state.elapsedYears >= 3.0) {
        state.kappa = +Math.min(0.41, 0.13 + 0.28 * Math.min(1, (state.elapsedYears - 2.0) / 35)).toFixed(3);
      }
    } else if (state.roadId === 'null_organism') {
      state.exposureGate = false;
      state.kappa = 0.0;
    } else if (state.roadId === 'astral_symbiont') {
      if (state.elapsedYears >= 3.0) {
        state.exposureGate = true;
        state.morgraveCompiler = true;
        state.kappa = +Math.min(0.13, 0.04 + 0.09 * Math.min(1, (state.elapsedYears - 2.0) / 25)).toFixed(3);
      }
    }

    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setTimelineYears(targetYears) {
    const yr = clamp(Number(targetYears) || 0, 0, 1000);
    if (yr <= 0.001) {
      applyPreset('earth_baseline');
      return;
    }
    state.elapsedYears = 0;
    if (state.pilotW <= 0) state.pilotW = 1.50;
    state.coherence = 28;
    state.resolution = 20;
    advanceTime(yr);
  }

  function setPilotW(w) {
    const val = Number(w);
    if (!Number.isFinite(val)) return;
    state.pilotW = val <= 0.1 ? 0.0 : +clamp(val, 1.0, 2.1).toFixed(2);
    if (state.pilotW === 0) {
      state.coherence = 0;
      state.resolution = 0;
      state.exposureGate = false;
      state.kappa = 0.0;
    } else if (state.coherence < 20) {
      state.coherence = 48;
      state.resolution = 36;
    }
    activePresetId = 'custom';
    rebuildTrajectoryAndChronicle();
  }

  function setChannelWeight(channelId, rawVal) {
    if (!(channelId in state.alloc)) return;
    const target = clamp(Math.round(Number(rawVal) || 0), 0, 75);
    const others = Object.keys(state.alloc).filter(k => k !== channelId);
    const rem = 100 - target;
    const otherSum = others.reduce((acc, k) => acc + state.alloc[k], 0);
    state.alloc[channelId] = target;
    if (otherSum <= 0) {
      const share = Math.floor(rem / others.length);
      others.forEach((k, idx) => { state.alloc[k] = idx === 0 ? rem - share * (others.length - 1) : share; });
    } else {
      let assigned = 0;
      others.forEach((k, idx) => {
        if (idx === others.length - 1) {
          state.alloc[k] = Math.max(0, rem - assigned);
        } else {
          const v = Math.round((state.alloc[k] / otherSum) * rem);
          state.alloc[k] = v;
          assigned += v;
        }
      });
    }
    activePresetId = 'custom';
  }

  function setCloak(on) {
    state.cloakOn = Boolean(on);
    rebuildTrajectoryAndChronicle();
  }

  // Backward-compatible alias for v22.0 toggle
  function setArcaneActive(on) {
    setExposureGate(on);
  }

  function selectChromosome(chr) {
    selectedChr = String(chr);
    const matches = SARAH_GENETIC_LOCI.filter(l => l.chr === selectedChr);
    if (matches.length && !matches.some(m => m.id === selectedLocusId)) {
      selectedLocusId = matches[0].id;
    }
  }

  function selectLocus(locusId) {
    const found = SARAH_GENETIC_LOCI.find(l => l.id === locusId);
    if (!found) return;
    selectedLocusId = found.id;
    selectedChr = found.chr;
  }

  function setFilterChannel(ch) {
    filterChannel = ch || 'all';
  }

  function restoreFromShareState(gpObj) {
    if (!gpObj) return;
    if (gpObj.rd && EVOLUTIONARY_ROADS[gpObj.rd]) state.roadId = gpObj.rd;
    if (gpObj.pl && PLANAR_IMPEDANCE_SPECS[gpObj.pl]) state.planeId = gpObj.pl;
    if (typeof gpObj.yr === 'number') setTimelineYears(gpObj.yr);
    if (typeof gpObj.eg === 'boolean') state.exposureGate = gpObj.eg;
    if (typeof gpObj.mc === 'boolean') state.morgraveCompiler = gpObj.mc;
    if (typeof gpObj.k === 'number') state.kappa = clamp(gpObj.k, 0, 0.85);
    rebuildTrajectoryAndChronicle();
  }

  /**
   * Master Biophysical Evaluation: DNA + Bioenergy + Eberron Magic + Deep Time
   */
  function evaluateProfile(live = {}) {
    const activeW = live.activeW || 105.0;
    const bmrKcal = live.bmrKcal || 1405;
    const subjectName = live.subjectName || 'Sarah Brennan';
    const frameShort = live.frameShort || 'F';
    const sexChroms = frameShort === 'M' ? '46,XY' : '46,XX';

    const road = EVOLUTIONARY_ROADS[state.roadId] || EVOLUTIONARY_ROADS.bio_arcane;
    const plane = PLANAR_IMPEDANCE_SPECS[state.planeId] || PLANAR_IMPEDANCE_SPECS.syrania;

    const maxPilotW = +(activeW * 0.02).toFixed(2); // Hard 2.00% TDEE ceiling
    const pilotW = state.pilotW === 0 ? 0.0 : +Math.min(state.pilotW, maxPilotW).toFixed(2);
    const pilotPct = +((pilotW / Math.max(1, activeW)) * 100).toFixed(2);
    const foodPct = +(100 - pilotPct).toFixed(2);
    const foodW = +(activeW - pilotW).toFixed(1);
    const pilotKcalDay = +(pilotW * 86400 / 4184).toFixed(1);

    // Exact Landauer & adiabatic E = m c^2 conversion of cellular autophagic waste
    const cLight = 2.99792458e8;
    const kB = 1.380649e-23;
    const T = 310.15;
    const wasteNgDay = +((pilotW * 86400 / (cLight * cLight)) * 1e12).toFixed(3);
    const wasteHeatW = +(pilotW * 0.12 / 0.88).toFixed(2);
    const oxPhosHeatSavedW = +(pilotW * (1 / 0.40 - 1 / 0.88)).toFixed(2);
    const landauerHeadroomX = +(pilotW / 1.50 * 120.3).toFixed(1);

    const stage = computeStageFromYears(state.elapsedYears, pilotW);
    const tNorm = state.elapsedYears <= 0 ? 0 : Math.min(1, Math.log10(1 + state.elapsedYears * 24) / Math.log10(1 + 1000 * 24));

    const coherence = pilotW === 0 ? 0 : Math.round(clamp(Math.max(state.coherence, live.evoCoherence || 0), 10, 99));
    const resolution = pilotW === 0 ? 0 : Math.round(clamp(Math.max(state.resolution, live.evoResolution || 0), 10, 99));
    const etaCat = pilotW === 0 ? 1.0 : +(1.0 + 3.4 * (coherence / 100) * (0.5 + 0.5 * resolution / 100)).toFixed(2);

    const channelMw = {};
    Object.keys(GENOMIC_ENERGY_CHANNELS).forEach(k => {
      channelMw[k] = Math.round(pilotW * 1000 * (state.alloc[k] / 100));
    });

    const proofW = channelMw.chromatin_proofread / 1000;
    const hopfieldOpsCellSec = pilotW === 0
      ? 0
      : Math.round((proofW / (20.0 * kB * T)) * 0.015 / 3.7e13 * (etaCat / 1.25));

    const proofFactor = clamp(channelMw.chromatin_proofread / 500, 0, 1.35);
    const mtFactor = clamp(channelMw.mtdna_proton / 450, 0, 1.35);
    const vmemFactor = clamp(channelMw.vmem_morpho / 440, 0, 1.35);

    const somaticErrorRate = pilotW === 0
      ? '1.2 × 10⁻⁷ / bp (Baseline Aging)'
      : `${(Math.max(0.04, 1.8 * Math.exp(-2.8 * proofFactor * (coherence / 100)))).toFixed(2)} × 10⁻¹⁰ / bp`;

    const genomicStabilityPct = pilotW === 0
      ? 68
      : Math.round(clamp(74 + 25.8 * Math.min(1, proofFactor * 0.62 + (coherence / 100) * 0.38), 68, 99.8));

    const mitoEfficiencyPct = pilotW === 0
      ? 40.0
      : +(40.0 + 48.0 * clamp(mtFactor * 0.62 + (coherence / 100) * 0.38, 0, 1)).toFixed(1);

    const vmemCoherencePct = pilotW === 0
      ? 42
      : Math.round(clamp(48 + 51 * Math.min(1, vmemFactor * 0.6 + (resolution / 100) * 0.4), 42, 99));

    // =========================================================================
    // EBERRON MAGIC INTEGRATION PHYSICS (SEED_STATE_2 + Math Arch §5.1–§5.3)
    // =========================================================================
    const effKappa = state.exposureGate ? state.kappa : 0.0;
    const impMatch = state.morgraveCompiler
      ? clamp(0.68 + 0.26 * (coherence / 100), 0.68, 0.94)
      : 0.34; // Uncalibrated Wild Magic impedance loss
    const grossHarvestW = +(effKappa * impMatch * plane.flux * 26.5).toFixed(2);
    const backlashHeatW = +(Math.pow(effKappa, 2.4) * (state.morgraveCompiler ? 12.0 : 28.0) * Math.max(0.4, plane.flux)).toFixed(2);
    const rawNetW = grossHarvestW - backlashHeatW;
    const netMagicW = +(plane.safeCapW > 0 ? Math.min(plane.safeCapW, rawNetW) : 0).toFixed(2);
    const fasciaDeltaT = +(backlashHeatW * 0.24).toFixed(2);
    const burnoutDanger = effKappa >= 0.80 || fasciaDeltaT >= 3.2;

    // Pink Crystal / Cannith Sensor Signature S_crystal(κ) = (κ/0.14)² with Phase-Cloak attenuation
    const rawCrystalS = +(Math.pow(effKappa / 0.14, 2)).toFixed(3);
    const cloakAtten = state.cloakOn ? (state.morgraveCompiler ? 0.18 : 0.55) : 1.0;
    const crystalSignature = +(rawCrystalS * cloakAtten).toFixed(3);

    // Jorasco Brass-Rod mTh reading (5.0 mTh = Jorasco audit alarm!)
    const externalRodMTh = effKappa <= 0.001
      ? 0.000
      : +(crystalSignature * 2.15 + (state.morgraveCompiler ? 0.0 : 4.2 * effKappa)).toFixed(3);

    const wildMagicRiskPct = !state.exposureGate
      ? 0
      : (state.morgraveCompiler
        ? Math.round(clamp(effKappa * 9, 1, 14))
        : Math.round(clamp(28 + effKappa * 95, 28, 92)));

    let magicRegime = {
      id: 'regime1',
      label: 'Regime I · Zero-Signature Stealth (κ = 0.000)',
      short: 'Regime I (INERT)',
      color: '#34d399'
    };
    if (effKappa > 0.001 && !burnoutDanger) {
      if (state.elapsedYears >= 3.5 && state.morgraveCompiler && plane.flux > 0 && effKappa >= 0.24) {
        magicRegime = {
          id: 'regime3',
          label: `Regime III · Tier-5 Planar-Impedance (${plane.shortName})`,
          short: `Regime III (${plane.shortName})`,
          color: '#c084fc'
        };
      } else {
        magicRegime = {
          id: 'regime2',
          label: state.morgraveCompiler
            ? 'Regime II · Calibrated Bio-Synthetic Transduction'
            : 'Regime II (UNCOMPILED) · Wild Magic Protocol Errors!',
          short: state.morgraveCompiler ? 'Regime II (Compiled)' : 'Wild Magic Risk!',
          color: state.morgraveCompiler ? '#38bdf8' : '#fb7185'
        };
      }
    } else if (burnoutDanger) {
      magicRegime = {
        id: 'burnout',
        label: 'DIELECTRIC BURNOUT CLIFF (κ ≥ 0.81 · Tissue Lysis!)',
        short: 'BURNOUT CLIFF!',
        color: '#ef4444'
      };
    }

    const stealthStatus = externalRodMTh < 0.005
      ? '0.000 INERT (Annealed Glass)'
      : (externalRodMTh < 5.0 ? `STEALTH PASS (${externalRodMTh.toFixed(2)} mTh < 5.0)` : `DETECTED (${externalRodMTh.toFixed(2)} mTh)`);

    // Quantitative 6-Tier Road Biomarkers (interpolated across elapsedYears!)
    const bioAge = pilotW === 0
      ? +(21.0 + state.elapsedYears).toFixed(1)
      : +(21.0 + Math.min(2.8, state.elapsedYears * 0.0024) + (genomicStabilityPct < 90 ? 1.6 : 0)).toFixed(1);
    const myelinMs = +(38.0 + (pilotW > 0 ? 67.0 * Math.pow(tNorm, 0.78) : 0)).toFixed(1);
    const reflexMs = Math.round(278.7 - (pilotW > 0 ? 140.0 * Math.pow(tNorm, 0.75) : 0));
    const codonGainPct = pilotW === 0 ? 0 : +(stage.idx >= 3 ? 12 + 26 * tNorm : 4 * tNorm).toFixed(1);

    // Evaluate all 21 loci with time-evolving CNV, epigenetic chromatin, Food ATP & Astral mW
    const dnaMap = live.dnaGains || {};
    const evoMap = live.evoLociMap || {};
    const arcaneOrg = live.arcaneOrganelles || {};

    const channelCounts = {};
    SARAH_GENETIC_LOCI.forEach(l => {
      channelCounts[l.channel] = (channelCounts[l.channel] || 0) + l.piCoupling;
    });

    const loci = SARAH_GENETIC_LOCI.map(loc => {
      const chMw = channelMw[loc.channel] || 0;
      const shareFrac = loc.piCoupling / (channelCounts[loc.channel] || 1);
      const astralMw = Math.round(chMw * shareFrac);

      const evoLive = loc.evoLocusId ? evoMap[loc.evoLocusId] : null;
      const dnaGain = loc.dnaGeneId ? Math.max(dnaMap[loc.dnaGeneId] || 0, codonGainPct * 0.65) : 0;

      const unlockedByTime = state.elapsedYears >= loc.unlockYear;
      const energyDrive = pilotW === 0
        ? 18
        : clamp((unlockedByTime ? 38 : 20) + (astralMw / 92) * 40 + (coherence / 100) * 22, 18, 100);
      const liveEvoBoost = evoLive ? (evoLive.epig * 0.45 + evoLive.fixation * 0.55) : 0;
      let activityPct = Math.round(clamp(Math.max(energyDrive, liveEvoBoost, 20 + dnaGain * 1.3), 15, 100));

      if (loc.channel === 'quantum_arcane' && loc.id !== 'CRY1' && !state.exposureGate && !arcaneOrg.magnetite) {
        activityPct = Math.min(activityPct, pilotW === 0 ? 12 : (loc.id === 'FTH1' && state.roadId === 'null_organism' && state.elapsedYears >= 2 ? 78 : 28));
      }

      const overrideDelta = geneOverrides[loc.id] || 0;
      if (overrideDelta !== 0) {
        activityPct = Math.round(clamp(activityPct + overrideDelta, 8, 100));
      }

      // Dynamic somatic CNV evolution over time + Gain-of-Function amplification!
      let cnv = loc.baseCnv;
      if (pilotW > 0 || overrideDelta > 0) {
        if (loc.chr === 'mtDNA') {
          cnv = Math.round(loc.baseCnv + (loc.maxCnv - loc.baseCnv) * Math.pow(tNorm, 0.85));
          if (overrideDelta > 0) cnv = Math.round(Math.min(loc.maxCnv * 1.15, cnv + (loc.maxCnv - loc.baseCnv) * (overrideDelta / 90)));
          else if (overrideDelta < 0) cnv = Math.round(Math.max(400, cnv * (1 + overrideDelta / 100)));
        } else {
          if (stage.idx >= 2) {
            const cnvSpan = loc.maxCnv - loc.baseCnv;
            const evolvedCnv = loc.baseCnv + cnvSpan * clamp((tNorm - 0.25) / 0.75, 0, 1);
            cnv = loc.id === 'TP53' ? Math.round(evolvedCnv) : +evolvedCnv.toFixed(1);
          }
          if (overrideDelta >= 60) {
            const ampCnv = loc.baseCnv + (loc.maxCnv - loc.baseCnv) * 0.85;
            cnv = loc.id === 'TP53' ? Math.max(cnv, Math.round(ampCnv)) : Math.max(cnv, +ampCnv.toFixed(1));
          } else if (overrideDelta >= 25) {
            const ampCnv = loc.baseCnv + (loc.maxCnv - loc.baseCnv) * 0.42;
            cnv = loc.id === 'TP53' ? Math.max(cnv, Math.round(ampCnv)) : Math.max(cnv, +ampCnv.toFixed(1));
          }
        }
        if (evoLive && evoLive.cnv > cnv) cnv = +evoLive.cnv.toFixed(1);
      }

      const locusMTh = (loc.stealthMTh > 0 && state.exposureGate)
        ? +(loc.stealthMTh * (effKappa / 0.25) * cloakAtten).toFixed(3)
        : 0.000;

      let chromatinState = 'Standard Adult Chromatin';
      if (overrideDelta <= -30) {
        chromatinState = `CRISPR/Epigenetic Knockdown (${overrideDelta}% · Silenced)`;
      } else if (overrideDelta >= 60) {
        chromatinState = `Gain-of-Function CNV Amplify (${cnv}× · +${overrideDelta}%)`;
      } else if (overrideDelta > 0) {
        chromatinState = `H3K27ac Epigenetic Boost (+${overrideDelta}% · ${loc.chromatin})`;
      } else if (pilotW > 0) {
        if (loc.chr === 'mtDNA') {
          chromatinState = `${cnv.toLocaleString()} copies/cell · 0.5 eV π-Coupled`;
        } else if (stage.idx === 1) {
          chromatinState = `Stage 1 Epigenetic · ${loc.chromatin}`;
        } else if (stage.idx === 2) {
          chromatinState = `Stage 2 CNV ${cnv}× · ${loc.chromatin}`;
        } else if (stage.idx === 3) {
          chromatinState = `Stage 3 Germinal Codon-Tuned (${cnv}×)`;
        } else {
          chromatinState = `Stage 4 Sovereign Millennium (${cnv}×)`;
        }
      }

      return {
        ...loc,
        astralMw,
        activityPct,
        perturbation: overrideDelta,
        cnv,
        dnaGainPct: +dnaGain.toFixed(1),
        locusMTh,
        chromatinState,
        channelSpec: GENOMIC_ENERGY_CHANNELS[loc.channel]
      };
    });

    // =========================================================================
    // LIVE GENE -> CELL FUNCTION -> LIVING ORGAN PHENOTYPE CASCADE MODEL
    // =========================================================================
    const L = {};
    loci.forEach(l => { L[l.id] = l; });
    const gAct = (id) => (L[id] ? L[id].activityPct : 30);
    const gPert = (id) => (L[id] ? L[id].perturbation : 0);

    // 6 Core Cellular Functions driven directly by Sarah's 21 Loci
    const tp53Score = Math.round(clamp(0.50 * gAct('TP53') + 0.30 * gAct('TERT') + 0.20 * gAct('PINK1'), 10, 100));
    const tp53Rings = Math.max(1, Math.min(5, Math.round(1 + (tp53Score / 100) * 4)));

    const mitoScore = Math.round(clamp(0.36 * gAct('MT_CO1') + 0.36 * gAct('MT_ATP6') + 0.16 * gAct('PINK1') + 0.12 * gAct('UCP1'), 10, 100));
    const mitoCount = Math.max(2, Math.min(6, Math.round(2 + (mitoScore / 100) * 4)));
    const ucpHeatActive = gAct('UCP1') >= 68 || gPert('UCP1') >= 35;

    const ampkLockBias = (gAct('PRKAA2') >= 84 && gPert('PRKAA2') >= 40) || (live.kcalBank !== undefined && live.kcalBank < 400);
    const ampkGateScore = ampkLockBias
      ? Math.round(clamp(18 + (100 - gAct('PRKAA2')) * 0.4, 8, 34))
      : Math.round(clamp(0.45 * gAct('MT_ATP6') + 0.35 * gAct('COL3A1') + 0.20 * (100 - Math.max(0, gAct('PRKAA2') - 55)), 20, 100));

    const collagenScore = ampkLockBias
      ? Math.round(clamp(0.35 * gAct('COL3A1'), 10, 38))
      : Math.round(clamp(0.55 * gAct('COL3A1') + 0.25 * gAct('SPP1') + 0.20 * gAct('RUNX2'), 10, 100));

    const vmemScore = Math.round(clamp(0.50 * gAct('GJA1') + 0.28 * gAct('SCN4A') + 0.22 * gAct('CHRNA7'), 10, 100));
    const vmemMv = ampkLockBias ? -72 : Math.round(-70 + (vmemScore / 100) * 32); // -72 mV quiescent -> -38 mV regenerative
    const vmemChannels = Math.max(4, Math.min(10, Math.round(4 + (vmemScore / 100) * 6)));

    const quantumScore = Math.round(clamp(
      0.42 * gAct('CRY1') + 0.42 * gAct('FTH1') + (state.exposureGate ? 18 : 0) + (pilotW > 0 ? 8 : 0),
      8, 100
    ));
    const piezoCrystals = quantumScore >= 62 ? Math.min(6, Math.round((quantumScore - 50) / 8)) : 0;

    const cellFunctions = {
      proofreading: {
        id: 'proofreading', cellPart: 'nucleus', label: 'DNA Guard & TP53', short: 'DNA Guard',
        score: tp53Score, rings: tp53Rings, cnv: L.TP53 ? L.TP53.cnv : 2,
        genes: ['TP53', 'TERT', 'PINK1'], color: '#c4a8ff',
        metric: `${tp53Rings}× TP53 Rings · ${L.TP53 ? L.TP53.cnv : 2}n`,
        status: tp53Score >= 78 ? 'HYPER-PROOFREAD' : (tp53Score <= 30 ? 'DRIFT RISK' : 'GUARDED')
      },
      atp_mito: {
        id: 'atp_mito', cellPart: 'mito', label: 'Mito ATP & UCP1', short: 'Mito ATP',
        score: mitoScore, mitoCount, ucpHeatActive,
        genes: ['MT_CO1', 'MT_ATP6', 'UCP1', 'PINK1'], color: ucpHeatActive ? '#fbbf24' : '#f87171',
        metric: `${mitoCount}× Mito · ${ucpHeatActive ? 'UCP1 HEAT' : `OxPhos ${mitoEfficiencyPct}%`}`,
        status: ucpHeatActive ? 'UCP1 FURNACE' : (mitoScore >= 75 ? 'SURGE ATP' : 'BASELINE')
      },
      ampk_gate: {
        id: 'ampk_gate', cellPart: 'ampk', label: 'AMPK ↔ mTOR Gate', short: 'AMPK Gate',
        score: ampkGateScore, locked: ampkLockBias,
        genes: ['PRKAA2', 'MT_ATP6'], color: ampkLockBias ? '#60a5fa' : '#34d399',
        metric: ampkLockBias ? 'LOCKED · 0% Mitosis' : `OPEN · ${ampkGateScore}% Anabolic`,
        status: ampkLockBias ? 'STASIS LOCK' : 'ANABOLIC OPEN'
      },
      collagen_er: {
        id: 'collagen_er', cellPart: 'ribosome', label: 'ER Collagen III→I', short: 'ER Collagen',
        score: collagenScore,
        genes: ['COL3A1', 'SPP1', 'RUNX2'], color: '#e2b15b',
        metric: `${(0.6 + collagenScore * 0.022).toFixed(1)}× Fiber Rate`,
        status: ampkLockBias ? 'PAUSED (STALL)' : (collagenScore >= 75 ? 'SCARLESS SURGE' : 'REBUILDING')
      },
      vmem_gap: {
        id: 'vmem_gap', cellPart: 'vmem', label: 'Vmem & Gap Jct', short: 'Vmem Ions',
        score: vmemScore, vmemMv, channels: vmemChannels,
        genes: ['GJA1', 'SCN4A', 'CHRNA7'], color: '#4cc4ab',
        metric: `${vmemMv} mV · ${vmemChannels} Cx43 Ports`,
        status: ampkLockBias ? 'HYPERPOLARIZED' : (vmemScore >= 75 ? 'MORPHOGEN LOCK' : 'POLARIZED')
      },
      quantum_piezo: {
        id: 'quantum_piezo', cellPart: 'pilot', label: 'Piezo / Quantum', short: 'Quantum',
        score: quantumScore, crystals: piezoCrystals,
        genes: ['CRY1', 'FTH1'], color: '#38bdf8',
        metric: piezoCrystals > 0 ? `${piezoCrystals} Magnetite Nodes` : `${pilotW.toFixed(2)}W Pilot`,
        status: piezoCrystals > 0 ? 'PIEZO ACTIVE' : (pilotW > 0 ? 'STEALTH PILOT' : '0W INERT')
      }
    };

    // 7 Living Organ Phenotypes emerging directly from Cell Functions + Loci
    const brainScore = Math.round(clamp(0.32 * gAct('MBP') + 0.28 * gAct('BDNF') + 0.20 * gAct('SOX2') + 0.20 * gAct('ACAN'), 12, 100));
    const heartScore = Math.round(clamp(0.32 * gAct('SCN4A') + 0.26 * gAct('CHRNA7') + 0.24 * gAct('MT_ATP6') + 0.18 * gAct('GJA1'), 12, 100));
    const batScore   = Math.round(clamp(0.55 * gAct('UCP1') + 0.30 * gAct('MT_CO1') + 0.15 * gAct('PRKAA2'), 10, 100));
    const liverScore = Math.round(clamp(0.44 * gAct('CYP3A4') + 0.36 * gAct('G6PD') + 0.20 * gAct('PRKAA2'), 12, 100));
    const skinScore  = Math.round(clamp(0.42 * collagenScore + 0.30 * vmemScore + 0.16 * gAct('TP53') + 0.12 * gAct('FTH1'), 10, 100));
    const marrowScore = Math.round(clamp(0.35 * gAct('RUNX2') + 0.25 * gAct('SPP1') + 0.25 * gAct('TP53') + 0.15 * gAct('TERT'), 12, 100));
    const spleenScore = Math.round(clamp(0.45 * gAct('CHRNA7') + 0.30 * gAct('CRY1') + 0.25 * gAct('G6PD'), 12, 100));

    const organs = {
      brain: {
        id: 'brain', organKey: 'brain', label: 'Brain & Myelin', short: 'Brain',
        score: brainScore, color: '#c4a8ff',
        cellDrivers: ['vmem_gap', 'proofreading'], genes: ['MBP', 'BDNF', 'SOX2', 'ACAN'],
        metric: `${Math.round(38 + brainScore * 0.68)} m/s Myelin`,
        effect: brainScore >= 78 ? 'Hyper-myelinated axons + accelerated SWR & PNN Iron Core' : 'Standard cortical myelination & baseline consolidation'
      },
      heart: {
        id: 'heart', organKey: 'heart', label: 'Heart & Arterial', short: 'Heart',
        score: heartScore, color: '#fb7185',
        cellDrivers: ['atp_mito', 'vmem_gap'], genes: ['SCN4A', 'CHRNA7', 'MT_ATP6', 'GJA1'],
        metric: `${Math.max(40, Math.round(72 - heartScore * 0.28))} BPM · SV +${Math.round(heartScore * 0.32)}%`,
        effect: heartScore >= 75 ? 'Eccentric athletic chamber + zero-tremor vagal clamp' : 'Normal cardiac stroke volume & autonomic rate'
      },
      brownfat: {
        id: 'brownfat', organKey: 'brownfat', label: 'Brown Fat (BAT)', short: 'Brown Fat',
        score: batScore, color: '#fbbf24',
        cellDrivers: ['atp_mito', 'ampk_gate'], genes: ['UCP1', 'MT_CO1', 'PRKAA2'],
        metric: `+${(batScore * 0.48).toFixed(0)} W Heat`,
        effect: ucpHeatActive ? 'Active UCP1 mitochondrial proton uncoupling (non-shivering warmth)' : 'Quiescent supraclavicular thermogenic depots'
      },
      liver: {
        id: 'liver', organKey: 'liver', label: 'Liver & Detox', short: 'Liver',
        score: liverScore, color: '#2dd4bf',
        cellDrivers: ['ampk_gate', 'atp_mito'], genes: ['CYP3A4', 'G6PD', 'PRKAA2'],
        metric: `${Math.round(180 + liverScore * 5.2)} mg/d Clear`,
        effect: liverScore >= 75 ? 'Expanded CYP450 & G6PD redox shield clears toxins & hematomas 2.8× faster' : 'Baseline glycogen vault & hepatic bilirubin clearance'
      },
      skin: {
        id: 'skin', organKey: 'palm', label: 'Skin & Fascia', short: 'Skin/Palm',
        score: skinScore, color: '#34d399',
        cellDrivers: ['collagen_er', 'vmem_gap', 'quantum_piezo'], genes: ['COL3A1', 'GJA1', 'FTH1', 'TP53'],
        metric: ampkLockBias ? 'STALLED (0%)' : `${Math.max(8, Math.round(48 - skinScore * 0.34))}h Seal`,
        effect: ampkLockBias ? 'AMPK cold/fast lock halts keratinocyte mitosis cleanly' : (skinScore >= 75 ? 'Scarless Collagen III→I blastema seal + piezo-collagen fascia lattice' : 'Standard dermal repair & fingerprint ridge regeneration')
      },
      marrow: {
        id: 'marrow', organKey: 'marrow', label: 'Bone & Marrow', short: 'Marrow',
        score: marrowScore, color: '#e2b15b',
        cellDrivers: ['proofreading', 'collagen_er'], genes: ['RUNX2', 'SPP1', 'TP53', 'TERT'],
        metric: `+${Math.round(marrowScore * 0.38)}% BMD · ${tp53Rings}× Guard`,
        effect: marrowScore >= 75 ? 'Reinforced trabecular bone + Multi-TP53 cancer-immune stem vault' : 'Normal hematopoiesis & baseline skeletal remodeling'
      },
      spleen: {
        id: 'spleen', organKey: 'spleen', label: 'Spleen & Vagus α7', short: 'Spleen/α7',
        score: spleenScore, color: '#38bdf8',
        cellDrivers: ['vmem_gap', 'quantum_piezo'], genes: ['CHRNA7', 'CRY1', 'G6PD'],
        metric: `-${Math.round(spleenScore * 0.65)}% Cytokine`,
        effect: spleenScore >= 75 ? 'Cholinergic α7-nAChR anti-inflammatory brake + CRY1 geomagnetic sense' : 'Standard splenic immune surveillance & vagal tone'
      }
    };

    // Real Biophysical Trade-Offs (0.000g free mass · 98-99% food ATP · Multi-TP53 drift guard)
    const extraFoodKcalDay = ampkLockBias
      ? -440
      : Math.round(
          Math.max(0, mitoScore - 45) * 6.5 +
          (ucpHeatActive ? 340 : 0) +
          Math.max(0, collagenScore - 50) * 5.2 +
          Math.max(0, brainScore - 55) * 4.0 +
          Math.max(0, liverScore - 55) * 2.8
        );
    const skinHeatW = ampkLockBias
      ? 54
      : Math.round(82 + (ucpHeatActive ? 36 : 0) + Math.max(0, mitoScore - 50) * 0.55 + Math.max(0, collagenScore - 55) * 0.45 + backlashHeatW);
    const bakeBrickWarn = skinHeatW >= 128;
    const tp53DriftRisk = gAct('TP53') < 42 && !ampkLockBias && (collagenScore >= 48 || mitoScore >= 52);
    const stealthAlert = externalRodMTh >= 5.0;

    const cascade = {
      cellFunctions,
      organs,
      biophysics: {
        extraFoodKcalDay,
        totalDailyKcal: Math.max(950, bmrKcal + extraFoodKcalDay),
        skinHeatW,
        bakeBrickWarn,
        tp53DriftRisk,
        stealthAlert
      },
      activeOverridesCount: Object.keys(geneOverrides).length,
      activeScenarioId,
      ampkLocked: ampkLockBias
    };

    const totalLocusFoodKcal = loci.reduce((s, l) => s + l.foodKcal, 0);
    const activeLocus = loci.find(l => l.id === selectedLocusId) || loci[0];
    const chrLoci = loci.filter(l => l.chr === selectedChr);
    const gamma = pilotW === 0 ? 0.38 : +clamp(0.86 + 0.139 * (genomicStabilityPct / 100) * (coherence / 100), 0.86, 0.999).toFixed(3);

    // One-Pivot Evolutionary Objective Analysis (Species Propagation vs. Self-Through-Time)
    const pivotPct = pilotW <= 0.02
      ? 0
      : Math.round(clamp((pilotW / 1.50) * 65 + (coherence / 100) * 35, 5, 100));
    const pivotAnalysis = {
      pivotPct,
      isNormalHuman: pivotPct <= 5,
      modeLabel: pivotPct <= 5
        ? 'Normal Human · Propagate Species'
        : (pivotPct < 65 ? 'Transitional Bio-Energy Pivot' : 'Sarah · Propagate Self Through Time'),
      objectiveHuman: 'Propagate the Species (reproduce & conserve energy; body is disposable after breeding)',
      objectiveSarah: 'Propagate THIS Self Through Time (keep one exact body & adult mind intact across centuries)',
      forcedConsequences: [
        {
          id: 'errors', icon: '🧹', title: 'Cell Errors & Aging',
          human: 'Tolerates errors & aging after reproduction (cheaper than eternal repair)',
          sarah: 'Ruthless Error Pruning: detects & destroys every broken/mutating cell immediately',
          activePct: cellFunctions.proofreading.score,
          isSarahActive: pivotPct > 15 && !cascade.biophysics.tp53DriftRisk
        },
        {
          id: 'scars', icon: '🩹', title: 'Wounds & Scars',
          human: 'Cheap fast Scar Patch (stops bleeding today, leaves permanent organ debt)',
          sarah: 'Complete Zero-Scar Rebuild (pays real food to restore exact original blueprint)',
          activePct: organs.skin.score,
          isSarahActive: pivotPct > 15 && !ampkLockBias && organs.skin.score >= 45
        },
        {
          id: 'brain', icon: '🧠', title: 'Brain & Core Identity',
          human: 'Plastic in childhood, then locks rigid in adulthood to save energy',
          sarah: 'Controlled Adaptation + Adult Identity Shield (adapts forever without being swayed or overwritten)',
          activePct: organs.brain.score,
          isSarahActive: pivotPct > 15 && organs.brain.score >= 55
        },
        {
          id: 'energy', icon: '⚡', title: 'Energy & Food Law',
          human: 'Minimum adult upkeep; saves calories for raising offspring',
          sarah: '98–99% Real Food pays for rebuilding + 1–2% Bio-Energy steers the blueprint & error pruning',
          activePct: Math.round(clamp((pilotW / 1.55) * 100, 0, 100)),
          isSarahActive: pilotW > 0.05
        }
      ]
    };

    // Unified Genome & Bioenergy Domain Score (0–100) exported to Tab 12 Grand Synthesis!
    const safeMagicBonus = burnoutDanger ? -28 : (wildMagicRiskPct > 25 ? -14 : (netMagicW > 2 ? +12 : 0));
    const genomeDomainScore = Math.round(clamp(
      0.40 * genomicStabilityPct +
      0.25 * (mitoEfficiencyPct / 88 * 100) +
      0.20 * vmemCoherencePct +
      0.15 * coherence +
      safeMagicBonus,
      15, 100
    ));

    if (!history.length) rebuildTrajectoryAndChronicle();

    return {
      subjectName,
      sexChroms,
      activePresetId,
      selectedChr,
      selectedLocusId,
      filterChannel,
      elapsedYears: state.elapsedYears,
      yearStamp: formatYearStamp(state.elapsedYears),
      stage,
      road,
      plane,
      pivotAnalysis,
      activeW,
      bmrKcal,
      maxPilotW,
      pilotW,
      pilotPct,
      foodW,
      foodPct,
      pilotKcalDay,
      wasteNgDay,
      wasteHeatW,
      oxPhosHeatSavedW,
      landauerHeadroomX,
      coherence,
      resolution,
      etaCat,
      alloc: { ...state.alloc },
      channelMw,
      hopfieldOpsCellSec,
      somaticErrorRate,
      genomicStabilityPct,
      mitoEfficiencyPct,
      vmemCoherencePct,
      exposureGate: state.exposureGate,
      morgraveCompiler: state.morgraveCompiler,
      kappa: effKappa,
      grossHarvestW,
      backlashHeatW,
      netMagicW,
      fasciaDeltaT,
      burnoutDanger,
      crystalSignature,
      wildMagicRiskPct,
      magicRegime,
      externalRodMTh,
      stealthStatus,
      cloakOn: state.cloakOn,
      arcaneActive: state.exposureGate,
      gamma,
      bioAge,
      myelinMs,
      reflexMs,
      codonGainPct,
      genomeDomainScore,
      totalLocusFoodKcal,
      loci,
      activeLocus,
      chrLoci,
      geneOverrides: { ...geneOverrides },
      activeScenarioId,
      cascade,
      history,
      chronicle
    };
  }

  // Interactive Canvas Renderer: 23-Pair Human Karyogram + Circular mtDNA + Live Energy Streams
  let hitRegions = [];

  function renderKaryogramCanvas(canvas, evalRes) {
    if (!canvas || !evalRes) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    hitRegions = [];

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#070b15');
    bg.addColorStop(1, '#0c1424');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const mtCx = W - 102;
    const mtCy = H / 2 + 4;
    const auraR = evalRes.pilotW > 0 ? 86 : 44;
    const aura = ctx.createRadialGradient(mtCx, mtCy, 8, mtCx, mtCy, auraR);
    aura.addColorStop(0, evalRes.exposureGate ? 'rgba(192, 132, 252, 0.30)' : (evalRes.pilotW > 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(100, 116, 139, 0.12)'));
    aura.addColorStop(0.55, evalRes.pilotW > 0 ? 'rgba(56, 189, 248, 0.12)' : 'rgba(100, 116, 139, 0.03)');
    aura.addColorStop(1, 'rgba(7, 11, 21, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`NUCLEAR KARYOTYPE (${evalRes.sexChroms} · ${evalRes.yearStamp} · ${evalRes.stage.code}) — CLICK CHROMOSOME`, 12, 16);

    const byChr = {};
    evalRes.loci.forEach(l => {
      if (!byChr[l.chr]) byChr[l.chr] = [];
      byChr[l.chr].push(l);
    });

    const rows = [
      HUMAN_KARYOTYPE.slice(0, 12),
      HUMAN_KARYOTYPE.slice(12, 23)
    ];
    const leftAreaW = W - 212;
    const colGap = leftAreaW / 12;

    rows.forEach((row, rIdx) => {
      const baseY = rIdx === 0 ? 28 : 136;
      const maxH = 74;
      row.forEach((c, cIdx) => {
        const x = 16 + cIdx * colGap + colGap * 0.5;
        const h = Math.max(24, Math.round((c.mb / 249) * maxH));
        const topY = baseY + (maxH - h);
        const chrLoci = byChr[c.chr] || [];
        const hasEnergy = chrLoci.length > 0;
        const isSelected = evalRes.selectedChr === c.chr;

        if (hasEnergy && evalRes.pilotW > 0) {
          const primaryCol = chrLoci[0].channelSpec.color;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(mtCx - 42, mtCy);
          ctx.quadraticCurveTo((x + mtCx) * 0.52, rIdx === 0 ? topY - 12 : topY + h + 14, x, topY + h * 0.5);
          ctx.strokeStyle = isSelected ? primaryCol : `${primaryCol}42`;
          ctx.lineWidth = isSelected ? 2.0 : 1.0;
          ctx.setLineDash(isSelected ? [] : [3, 4]);
          ctx.stroke();
          ctx.restore();
        }

        if (isSelected) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(x - 13, baseY - 2, 26, maxH + 18, 6);
          ctx.fill();
          ctx.stroke();
        }

        const centY = topY + Math.round(h * c.pFrac);
        [-4.2, 4.2].forEach(dx => {
          const cx = x + dx;
          ctx.lineCap = 'round';
          ctx.lineWidth = 5.2;
          ctx.strokeStyle = hasEnergy ? '#334155' : '#1e293b';
          ctx.beginPath();
          ctx.moveTo(cx, topY + 2);
          ctx.lineTo(cx, Math.max(topY + 4, centY - 2.5));
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx, Math.min(topY + h - 4, centY + 2.5));
          ctx.lineTo(cx, topY + h - 2);
          ctx.stroke();

          ctx.strokeStyle = hasEnergy ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.22)';
          ctx.lineWidth = 1.2;
          for (let by = topY + 7; by < topY + h - 5; by += 8) {
            if (Math.abs(by - centY) < 4) continue;
            ctx.beginPath();
            ctx.moveTo(cx - 2.2, by);
            ctx.lineTo(cx + 2.2, by);
            ctx.stroke();
          }
        });

        chrLoci.forEach(loc => {
          const ly = topY + clamp(loc.armPos, 0.08, 0.92) * h;
          const col = loc.channelSpec.color;
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = evalRes.pilotW > 0 ? 7 : 0;
          ctx.beginPath();
          ctx.arc(x, ly, loc.id === evalRes.selectedLocusId ? 4.4 : 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        ctx.fillStyle = isSelected ? '#38bdf8' : (hasEnergy ? '#e2e8f0' : '#64748b');
        ctx.font = `${hasEnergy ? '800' : '600'} 9.5px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(c.chr === 'X' ? (evalRes.sexChroms === '46,XY' ? 'XY' : 'XX') : c.chr, x, baseY + maxH + 12);

        hitRegions.push({ chr: c.chr, x: x - 14, y: baseY - 2, w: 28, h: maxH + 18 });
      });
    });

    // Right Zone: Circular mtDNA + Astral Core + Active Magic Coupling Ring
    const isMtSelected = evalRes.selectedChr === 'mtDNA';
    ctx.save();
    ctx.strokeStyle = isMtSelected ? '#fb923c' : (evalRes.exposureGate ? 'rgba(192,132,252,0.55)' : 'rgba(251, 146, 60, 0.45)');
    ctx.lineWidth = isMtSelected ? 2.2 : 1.2;
    ctx.beginPath();
    ctx.roundRect(W - 192, 24, 180, H - 34, 10);
    ctx.fillStyle = 'rgba(10, 16, 28, 0.85)';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fb923c';
    ctx.font = '800 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('mtDNA + ASTRAL + MAGIC RING', mtCx, 40);

    // Outer 4-Channel Energy Ring
    const rOuter = 58;
    let startA = -Math.PI / 2;
    Object.values(GENOMIC_ENERGY_CHANNELS).forEach(ch => {
      const frac = (evalRes.alloc[ch.id] || 0) / 100;
      const endA = startA + frac * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(mtCx, mtCy, rOuter, startA + 0.03, Math.max(startA + 0.04, endA - 0.03));
      ctx.strokeStyle = evalRes.pilotW > 0 ? ch.color : '#334155';
      ctx.lineWidth = 6.5;
      ctx.stroke();
      startA = endA;
    });

    // Optional Dashed Planar Magic Halo if Exposure Gate is active
    if (evalRes.exposureGate && evalRes.kappa > 0) {
      ctx.beginPath();
      ctx.arc(mtCx, mtCy, 69, 0, Math.PI * 2);
      ctx.strokeStyle = evalRes.burnoutDanger ? '#ef4444' : evalRes.plane.color;
      ctx.lineWidth = 2.0;
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Inner Circular mtDNA Ring
    const rInner = 40;
    ctx.beginPath();
    ctx.arc(mtCx, mtCy, rInner, 0, Math.PI * 2);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(mtCx, mtCy, rInner, -0.4, 0.9);
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(mtCx, mtCy, rInner, 2.0, 3.2);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = evalRes.pilotW > 0 ? '#67e8f9' : '#94a3b8';
    ctx.font = '800 12.5px ui-monospace, monospace';
    ctx.fillText(`${evalRes.pilotW.toFixed(2)} W`, mtCx, mtCy - 6);
    ctx.fillStyle = '#c084fc';
    ctx.font = '700 9px ui-monospace, monospace';
    ctx.fillText(evalRes.exposureGate ? `κ ${evalRes.kappa.toFixed(2)} · +${evalRes.netMagicW}W` : `κ 0.000 INERT`, mtCx, mtCy + 8);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 8.5px ui-monospace, monospace';
    ctx.fillText(`${evalRes.wasteNgDay.toFixed(2)} ng/d`, mtCx, mtCy + 21);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 8.5px ui-monospace, monospace';
    ctx.fillText(`Food: ${evalRes.foodPct.toFixed(2)}% · 0g Free Mass`, mtCx, H - 20);
    ctx.restore();

    hitRegions.push({ chr: 'mtDNA', x: W - 192, y: 24, w: 180, h: H - 34 });
  }

  // Deep-Time Multi-Channel Trajectory Canvas (DNA, Bioenergy, Magic & Youth over Time)
  function renderEvolutionTimelineCanvas(canvas, evalRes) {
    if (!canvas || !evalRes || !evalRes.history.length) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.fillStyle = '#070b15';
    ctx.fillRect(0, 0, W, H);

    const padL = 36, padR = 14, padT = 22, padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    // Horizontal grid lines
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 1;
    ctx.font = '700 8.5px ui-monospace, monospace';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'right';
    [0, 25, 50, 75, 100].forEach(pct => {
      const y = padT + plotH * (1 - pct / 100);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(`${pct}%`, padL - 5, y + 3);
    });

    // Header
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(`DEEP-TIME TRAJECTORY (DAY 0 → ${evalRes.yearStamp.toUpperCase()} · ${evalRes.road.shortName.toUpperCase()})`, padL, 13);

    const series = [
      { key: 'ce', color: '#38bdf8', width: 2.2 },
      { key: 'genomAdapt', color: '#34d399', width: 2.2 },
      { key: 'magicPct', color: '#c084fc', width: 2.0 },
      { key: 'youthPct', color: '#fde047', width: 1.8 }
    ];

    const pts = evalRes.history;
    series.forEach(s => {
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const x = padL + (idx / Math.max(1, pts.length - 1)) * plotW;
        const y = padT + plotH * (1 - clamp(p[s.key], 0, 100) / 100);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.stroke();
    });

    // X-axis tick labels
    ctx.fillStyle = '#94a3b8';
    [0, 0.25, 0.5, 0.75, 1.0].forEach(f => {
      const idx = Math.round(f * (pts.length - 1));
      const x = padL + f * plotW;
      ctx.textAlign = f === 0 ? 'left' : (f === 1 ? 'right' : 'center');
      ctx.fillText(formatYearStamp(pts[idx].yr), x, H - 7);
    });
  }

  function hitTestKaryogram(canvas, clientX, clientY) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = (clientX - rect.left) * (canvas.width / rect.width);
    const sy = (clientY - rect.top) * (canvas.height / rect.height);
    for (const r of hitRegions) {
      if (sx >= r.x && sx <= r.x + r.w && sy >= r.y && sy <= r.y + r.h) {
        return r.chr;
      }
    }
    return null;
  }

  // Export crisp 1200x720 Bio-Energetic + Magic Genetic Profile Card PNG
  function exportGeneticProfilePNG(evalRes) {
    if (!evalRes) return null;
    const W = 1200, H = 720;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#060a12');
    bg.addColorStop(0.5, '#0d1526');
    bg.addColorStop(1, '#111827');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(20, 20, W - 40, H - 40, 16);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`ENGINE OF CHANGE [EBERRON] · SARAH EVOLUTION ENGINE v23.0 · DNA, BIOENERGY & MAGIC (${evalRes.yearStamp.toUpperCase()})`, 46, 56);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 30px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText(`${evalRes.subjectName.toUpperCase()} — ${evalRes.sexChroms} + mtDNA GENOME`, 46, 94);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 13.5px system-ui, sans-serif';
    ctx.fillText(`Road: ${evalRes.road.shortName} · ${evalRes.foodPct.toFixed(2)}% Food (${evalRes.foodW} W) + ${evalRes.pilotPct.toFixed(2)}% Astral (${evalRes.pilotW.toFixed(2)} W) · Magic: ${evalRes.magicRegime.short} (+${evalRes.netMagicW} W net)`, 46, 120);

    // Stealth Stamp
    ctx.fillStyle = evalRes.externalRodMTh < 5.0 ? 'rgba(52, 211, 153, 0.14)' : 'rgba(251, 113, 133, 0.14)';
    ctx.strokeStyle = evalRes.externalRodMTh < 5.0 ? '#34d399' : '#fb7185';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(W - 332, 42, 286, 62, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 11px ui-monospace, monospace';
    ctx.fillText('EBERRON ARCANE SIGNATURE', W - 314, 65);
    ctx.fillStyle = evalRes.externalRodMTh < 5.0 ? '#34d399' : '#fb7185';
    ctx.font = '800 14.5px ui-monospace, monospace';
    ctx.fillText(evalRes.stealthStatus, W - 314, 89);

    // 4 Channel Energy Strip
    Object.values(GENOMIC_ENERGY_CHANNELS).forEach((ch, idx) => {
      const x = 46 + idx * 280;
      const y = 142;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = `${ch.color}66`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(x, y, 266, 76, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ch.color;
      ctx.font = '800 11.5px ui-monospace, monospace';
      ctx.fillText(`${ch.icon} ${ch.shortName.toUpperCase()}`, x + 14, y + 24);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 22px system-ui, sans-serif';
      ctx.fillText(`${evalRes.channelMw[ch.id]} mW`, x + 14, y + 52);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 11px ui-monospace, monospace';
      ctx.fillText(`${evalRes.alloc[ch.id]}% of Astral Core`, x + 128, y + 50);
      ctx.fillText(`C_E ${evalRes.coherence}% · R_E ${evalRes.resolution}% · ${evalRes.stage.code}`, x + 14, y + 68);
    });

    const kCan = document.createElement('canvas');
    kCan.width = 620;
    kCan.height = 248;
    renderKaryogramCanvas(kCan, evalRes);
    ctx.drawImage(kCan, 46, 236, 560, 224);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
    ctx.beginPath();
    ctx.roundRect(46, 474, 560, 174, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '800 12px ui-monospace, monospace';
    ctx.fillText('DEEP-TIME DNA, BIOENERGY & MAGIC TELEMETRY', 64, 498);

    const stats = [
      `• Horizon & Age: γ = ${evalRes.gamma.toFixed(3)} · Chronological ${evalRes.yearStamp} → Bio Age ${evalRes.bioAge} yr`,
      `• Proofreading: ${evalRes.hopfieldOpsCellSec.toLocaleString()} ops/c/s (${evalRes.landauerHeadroomX}× Landauer) · ${evalRes.somaticErrorRate}`,
      `• Magic Integration: κ = ${evalRes.kappa.toFixed(3)} · P_net +${evalRes.netMagicW} W · Backlash ΔT +${evalRes.fasciaDeltaT}°C · S_crystal ${evalRes.crystalSignature}`,
      `• Active Plane: ${evalRes.plane.name} · Compiler: ${evalRes.morgraveCompiler ? 'COMPILED' : 'NONE'} · Wild Magic Risk: ${evalRes.wildMagicRiskPct}%`,
      `• Conservation of Mass: 0.000 g Free Mass · Myelin ${evalRes.myelinMs} m/s · Reflex ${evalRes.reflexMs} ms`
    ];
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 12.5px system-ui, sans-serif';
    stats.forEach((line, i) => ctx.fillText(line, 64, 526 + i * 24));

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
    ctx.beginPath();
    ctx.roundRect(624, 236, 530, 412, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#67e8f9';
    ctx.font = '800 12px ui-monospace, monospace';
    ctx.fillText('EVOLVING ENERGY-COUPLED HUMAN LOCI (NUCLEAR + mtDNA)', 642, 262);

    const topLoci = [...evalRes.loci].sort((a, b) => b.astralMw - a.astralMw).slice(0, 13);
    topLoci.forEach((loc, i) => {
      const y = 290 + i * 27;
      ctx.fillStyle = loc.channelSpec.color;
      ctx.font = '800 12px ui-monospace, monospace';
      ctx.fillText(`${loc.symbol.padEnd(7)}`, 642, y);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 11px ui-monospace, monospace';
      ctx.fillText(`${loc.band.padEnd(13)}`, 714, y);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 11.5px system-ui, sans-serif';
      ctx.fillText(`CNV ${loc.cnv}× · ${loc.category}`.slice(0, 22), 812, y);
      ctx.fillStyle = '#fde047';
      ctx.font = '700 11.5px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${loc.astralMw}mW · ${loc.foodKcal}kcal`, 1136, y);
      ctx.textAlign = 'left';
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11.5px ui-monospace, monospace';
    ctx.fillText(`${evalRes.stage.code} · ${evalRes.road.name} · 21 Mapped Loci`, 46, 682);
    ctx.textAlign = 'right';
    ctx.fillText('yuriv-net.github.io/engine-of-change-webtoon/sarah-evolution-engine/', W - 46, 682);

    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${evalRes.subjectName.toLowerCase().replace(/\s+/g, '-')}-dna-bioenergy-magic-${evalRes.yearStamp.toLowerCase().replace(/\s+/g, '')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return dataUrl;
  }

  function exportGeneticProfileJSON(evalRes) {
    if (!evalRes) return null;
    const payload = {
      schema: 'sarah-evolution-engine/bio-energetic-magic-genetic-profile/v23.0',
      generatedAt: new Date().toISOString(),
      subject: {
        name: evalRes.subjectName,
        karyotype: evalRes.sexChroms,
        mtDNA: '16,569 bp Circular (Haplotype H1-Earth)',
        elapsedYears: evalRes.elapsedYears,
        biologicalAgeYears: evalRes.bioAge,
        evolutionaryStage: evalRes.stage.name,
        evolutionaryRoad: evalRes.road.id,
        evolutionaryHorizonGamma: evalRes.gamma
      },
      bioenergyArchitecture: {
        externalFoodWatts: evalRes.foodW,
        externalFoodPct: evalRes.foodPct,
        embeddedAstralWatts: evalRes.pilotW,
        embeddedAstralPct: evalRes.pilotPct,
        freeStructuralMassGrams: 0.0,
        adiabaticWasteConvertedNgPerDay: evalRes.wasteNgDay,
        landauerProofreadingHeadroomX: evalRes.landauerHeadroomX,
        captureEfficiencyPct: evalRes.mitoEfficiencyPct,
        hopfieldProofreadingOpsPerCellSec: evalRes.hopfieldOpsCellSec,
        fieldCoherencePct: evalRes.coherence,
        chromatinResolutionPct: evalRes.resolution,
        channelAllocationPct: evalRes.alloc,
        channelMilliwatts: evalRes.channelMw
      },
      magicIntegration: {
        regime: evalRes.magicRegime.label,
        exposureGateTriggered: evalRes.exposureGate,
        morgraveCompilerReady: evalRes.morgraveCompiler,
        couplingKappa: evalRes.kappa,
        activePlane: evalRes.plane.id,
        grossHarvestWatts: evalRes.grossHarvestW,
        backlashHeatWatts: evalRes.backlashHeatW,
        netMagicWatts: evalRes.netMagicW,
        localFasciaDeltaTC: evalRes.fasciaDeltaT,
        pinkCrystalSignatureS: evalRes.crystalSignature,
        jorascoBrassRodMTh: evalRes.externalRodMTh,
        wildMagicProtocolErrorRiskPct: evalRes.wildMagicRiskPct,
        stealthVerdict: evalRes.stealthStatus
      },
      loci: evalRes.loci.map(l => ({
        symbol: l.symbol,
        chromosome: l.chr,
        cytogeneticBand: l.band,
        energyChannel: l.channel,
        astralCouplingMilliwatts: l.astralMw,
        foodAtpCostKcalPerDay: l.foodKcal,
        structuralSubstrate: l.substrate,
        copyNumber: l.cnv,
        variant: l.variant,
        chromatinState: l.chromatinState,
        activityPct: l.activityPct,
        piCloudCoupling: l.piCoupling,
        emittedSignatureMTh: l.locusMTh
      })),
      chronicle: evalRes.chronicle
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${evalRes.subjectName.toLowerCase().replace(/\s+/g, '-')}-dna-bioenergy-magic-v23.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return payload;
  }

  // =========================================================================
  // v24.0 LIVE BIO-ENERGETIC GENOME KERNEL (CLOSED-LOOP SIMULATOR INTEGRATION)
  // =========================================================================
  let liveAdaptationCount = 0;
  let lastGenomePulseNote = 'Genome Kernel online — 46,XX + mtDNA coupled to live simulation.';

  function getSimulationModifiers(live = {}) {
    const res = evaluateProfile(live);
    const byId = {};
    res.loci.forEach(l => { byId[l.id] = l; });

    const col = (byId.COL3A1?.activityPct || 30) / 100;
    const gja = (byId.GJA1?.activityPct || 30) / 100;
    const mtA = (byId.MT_ATP6?.activityPct || 30) / 100;
    const prk = (byId.PRKAA2?.activityPct || 30) / 100;
    const mbp = (byId.MBP?.activityPct || 30) / 100;
    const bdn = (byId.BDNF?.activityPct || 30) / 100;
    const sox = (byId.SOX2?.activityPct || 30) / 100;
    const aca = (byId.ACAN?.activityPct || 50) / 100;
    const cyp = (byId.CYP3A4?.activityPct || 30) / 100;
    const g6p = (byId.G6PD?.activityPct || 30) / 100;
    const chr = (byId.CHRNA7?.activityPct || 30) / 100;
    const cry = (byId.CRY1?.activityPct || 25) / 100;
    const tp53 = (byId.TP53?.activityPct || 40) / 100;

    const irianBoost = (res.exposureGate && res.plane.id === 'irian' && res.netMagicW > 1.0 && !res.burnoutDanger)
      ? Math.min(0.32, res.netMagicW * 0.03)
      : 0;
    const repairSpeedMult = res.pilotW <= 0
      ? 0.86
      : +clamp(0.95 + 0.36 * col + 0.28 * gja + 0.12 * mtA + irianBoost - (res.burnoutDanger ? 0.25 : 0), 0.80, 1.72).toFixed(2);

    const thermalHeatReliefW = res.pilotW <= 0
      ? 0.0
      : +(res.oxPhosHeatSavedW + (g6p * 6.5 + mtA * 4.5)).toFixed(1);

    const ampkStasisProtect = res.pilotW <= 0
      ? 0.0
      : +clamp(0.25 + 0.40 * prk + 0.25 * mtA, 0.20, 0.88).toFixed(2);

    const myelinBoostMs = res.pilotW <= 0
      ? 0.0
      : +(Math.max(0, mbp - 0.25) * 18.0 + (byId.MBP?.cnv > 2 ? 2.5 : 0)).toFixed(1);

    const swrConsolidationMult = res.pilotW <= 0
      ? 1.0
      : +clamp(1.0 + 0.22 * bdn + 0.16 * sox, 1.0, 1.38).toFixed(2);

    const pnnDriftShield = +clamp(1.0 - 0.72 * aca, 0.25, 1.0).toFixed(2);
    const detoxMitigation = +clamp(0.28 * cyp + 0.24 * g6p, 0.05, 0.50).toFixed(2);
    const combatDodgeBoost = +clamp(0.10 * mbp + 0.08 * chr + 0.07 * cry, 0.02, 0.24).toFixed(2);
    const evoRateMult = res.pilotW <= 0
      ? 0.88
      : +clamp(0.94 + 0.32 * tp53 + 0.24 * (res.resolution / 100), 0.88, 1.48).toFixed(2);

    return {
      evalRes: res,
      repairSpeedMult,
      thermalHeatReliefW,
      ampkStasisProtect,
      myelinBoostMs,
      swrConsolidationMult,
      pnnDriftShield,
      detoxMitigation,
      combatDodgeBoost,
      evoRateMult,
      stealthMTh: res.externalRodMTh,
      stealthPass: res.externalRodMTh < 5.0,
      netMagicW: res.netMagicW,
      burnoutDanger: res.burnoutDanger,
      liveAdaptationCount,
      lastGenomePulseNote
    };
  }

  function nudgeChannelToward(channelId, deltaPct = 2) {
    if (!(channelId in state.alloc) || state.alloc[channelId] >= 65) return;
    setChannelWeight(channelId, state.alloc[channelId] + deltaPct);
  }

  function absorbLiveEvent(eventKind, payload = {}) {
    const days = Math.max(0, Number(payload.days) || 1);
    const autoAdapt = payload.autoAdapt !== false;
    if (days > 0) {
      state.elapsedYears = +clamp(state.elapsedYears + days / 365, 0, 1000).toFixed(4);
    }

    if (state.pilotW <= 0 && eventKind !== 'earth_stay') {
      // Pure biological baseline still tracks time without Astral doping
      rebuildTrajectoryAndChronicle();
      return { note: 'Baseline biological DNA (0.00 W Astral — no Bio-Energetic modulation).' };
    }

    let note = '';
    if (eventKind === 'trauma' || eventKind === 'burn') {
      if (autoAdapt) nudgeChannelToward('vmem_morpho', 3);
      state.coherence = Math.min(99, +(state.coherence + 0.35).toFixed(2));
      note = 'COL3A1 + GJA1 V_mem blueprint surged (+mW to scarless repair & TP53 checkpoint).';
    } else if (eventKind === 'famine' || eventKind === 'cold') {
      if (autoAdapt) nudgeChannelToward('mtdna_proton', 3);
      state.coherence = Math.min(99, +(state.coherence + 0.25).toFixed(2));
      note = 'PRKAA2 AMPK gate + MT-ATP6 0.5 eV floor clamped BMR & prevented necrotic drift (0g free mass).';
    } else if (eventKind === 'combat' || eventKind === 'toxin') {
      if (autoAdapt) nudgeChannelToward('chromatin_proofread', 2);
      state.resolution = Math.min(99, +(state.resolution + 0.4).toFixed(2));
      note = 'CYP3A4/G6PD redox shield & MBP/CHRNA7 autonomic tracts sharpened under live stress.';
    } else if (eventKind === 'audit') {
      if (autoAdapt) {
        state.cloakOn = true;
        if (state.exposureGate && state.kappa > 0.12) state.kappa = 0.12;
      }
      note = state.cloakOn
        ? 'Genome Phase-Cloak clamped external crystal/brass-rod signature below 5.0 mTh!'
        : 'Uncloaked genome lattice scanned by Jorasco brass rod!';
    } else if (eventKind === 'planar') {
      if (autoAdapt && state.roadId !== 'null_organism') nudgeChannelToward('quantum_arcane', 2);
      state.coherence = Math.min(99, +(state.coherence + 0.45).toFixed(2));
      note = 'CRY1 Trp-triad & FTH1 magnetite chains logged planar harmonic flux gradient.';
    } else if (eventKind === 'day_tick') {
      const focus = payload.focus || 'auto';
      const fedOk = payload.fedOk !== false;
      if (fedOk) {
        const gain = Math.min(2.0, days * 0.06);
        state.coherence = Math.min(99, +(state.coherence + gain).toFixed(2));
        state.resolution = Math.min(99, +(state.resolution + gain * 0.9).toFixed(2));
        if (autoAdapt && days >= 5) {
          if (focus === 'soma') nudgeChannelToward('vmem_morpho', 1);
          else if (focus === 'neural') nudgeChannelToward('chromatin_proofread', 1);
          else if (focus === 'intero') nudgeChannelToward('mtdna_proton', 1);
        }
        note = `Fed remodeling (+${days}d): 46,XX chromatin R_E ${Math.round(state.resolution)}% · C_E ${Math.round(state.coherence)}%.`;
      } else {
        note = `Scarcity tick (+${days}d): PRKAA2 AMPK stall holds mass conservation; MT-ATP6 pilot prevents necrosis.`;
      }
    } else {
      state.coherence = Math.min(99, +(state.coherence + 0.15).toFixed(2));
      state.resolution = Math.min(99, +(state.resolution + 0.15).toFixed(2));
      note = `Calm surplus maintenance: TP53 proofreading & MT-CO1/ATP6 housekeeping running at 0.000g free mass.`;
    }

    liveAdaptationCount += 1;
    lastGenomePulseNote = note;
    rebuildTrajectoryAndChronicle();
    return { note, liveAdaptationCount };
  }

  function get3DGenomePayload(live = {}) {
    const res = evaluateProfile(live);
    const mtLocus = res.loci.find(l => l.id === 'MT_CO1');
    const c = res.cascade;
    return {
      pilotW: res.pilotW,
      coherence: res.coherence,
      resolution: res.resolution,
      kappa: res.kappa,
      planeId: res.plane.id,
      exposureGate: res.exposureGate,
      burnoutDanger: res.burnoutDanger,
      stageIdx: res.stage.idx,
      mtCopyFrac: mtLocus ? clamp((mtLocus.cnv - 1400) / 1400, 0, 1) : 0,
      stealthMTh: res.externalRodMTh,
      activeLocusSymbol: res.activeLocus ? res.activeLocus.symbol : 'TP53',
      activeChannelColor: res.activeLocus ? res.activeLocus.channelSpec.color : '#60a5fa',
      cascade: c ? {
        brainScore: c.organs.brain.score,
        heartScore: c.organs.heart.score,
        batScore: c.organs.brownfat.score,
        liverScore: c.organs.liver.score,
        skinScore: c.organs.skin.score,
        marrowScore: c.organs.marrow.score,
        spleenScore: c.organs.spleen.score,
        ucpHeatActive: c.cellFunctions.atp_mito.ucpHeatActive,
        ampkLocked: c.ampkLocked,
        piezoCrystals: c.cellFunctions.quantum_piezo.crystals,
        tp53DriftRisk: c.biophysics.tp53DriftRisk,
        bakeBrickWarn: c.biophysics.bakeBrickWarn,
        activeOverridesCount: c.activeOverridesCount
      } : null
    };
  }

  function runOrganStressTest(challengeId, live = {}) {
    const res = evaluateProfile(live);
    const c = res.cascade;
    const org = c.organs;
    const cf = c.cellFunctions;
    const bio = c.biophysics;

    if (challengeId === 'laceration') {
      if (c.ampkLocked) {
        return {
          id: 'laceration', icon: '🩸', title: 'Slag Palm Laceration (8 cm²)',
          verdict: 'AMPK STASIS HOLD', color: '#60a5fa', focusOrgan: 'palm', focusCell: 'ampk',
          summary: `PRKAA2 AMPK lockdown holds mitosis at 0% (Vmem -72 mV) to prevent tissue catabolism. Zero scarless seal until AMPK opens and +360 kcal food enters the larder.`
        };
      }
      const hrs = Math.max(10, Math.round(48 - org.skin.score * 0.34));
      const scarless = org.skin.score >= 66 && cf.vmem_gap.score >= 58;
      const driftWarn = bio.tp53DriftRisk ? ' ⚠️ WARNING: TP53 silenced — rapid blastema division raises somatic mutation drift!' : '';
      return {
        id: 'laceration', icon: '🩸', title: 'Slag Palm Laceration (8 cm²)',
        verdict: bio.tp53DriftRisk ? 'FAST SEAL · DRIFT RISK' : (scarless ? `SCARLESS SEAL (${hrs}h)` : `SLOW FIBROTIC (${hrs}h)`),
        color: bio.tp53DriftRisk ? '#fb7185' : (scarless ? '#34d399' : '#fbbf24'),
        focusOrgan: 'palm', focusCell: 'ribosome',
        summary: `COL3A1 ER Collagen (${cf.collagen_er.score}%) + GJA1 Vmem (${cf.vmem_gap.vmemMv} mV) close the 8 cm² wound in ${hrs}h (~360 kcal food mass). ${scarless ? 'Smooth fingerprint ridges restored.' : 'Insufficient COL3A1/GJA1 leaves fibrotic scar plug.'}${driftWarn}`
      };
    }

    if (challengeId === 'cold_rain') {
      const heatW = Math.round(org.brownfat.score * 0.48);
      const safe = cf.atp_mito.ucpHeatActive || org.brownfat.score >= 65;
      const coreTemp = safe ? '36.9°C STABLE' : (c.ampkLocked ? '35.4°C TORPOR' : '35.8°C SHIVERING');
      return {
        id: 'cold_rain', icon: '🥶', title: '4°C Lower Dura Freezing Rain',
        verdict: safe ? `UCP1 WARM (${coreTemp})` : (c.ampkLocked ? `TORPOR SURVIVAL (${coreTemp})` : `COLD STRAIN (${coreTemp})`),
        color: safe ? '#fbbf24' : (c.ampkLocked ? '#60a5fa' : '#fb7185'),
        focusOrgan: 'brownfat', focusCell: 'mito',
        summary: `Supraclavicular BAT (${org.brownfat.score}%) generates +${heatW} W across ${cf.atp_mito.mitoCount}× cell mitochondria. ${safe ? 'UCP1 proton uncoupling blocks hypothermia without shivering (+340 kcal/d dietary fat cost).' : 'Boost UCP1 / MT-CO1 (🔥 Mito/UCP1) for non-shivering thermogenesis.'}`
      };
    }

    if (challengeId === 'potash_toxin') {
      const clr = Math.round(180 + org.liver.score * 5.2);
      const hrs = Math.max(6, Math.round(38 - org.liver.score * 0.28));
      const pass = org.liver.score >= 65 && org.spleen.score >= 52;
      return {
        id: 'potash_toxin', icon: '☠️', title: 'Potash Alkali & Heavy-Metal Load',
        verdict: pass ? `CLEARED IN ${hrs}h (${clr} mg/d)` : `TOXIN OVERLOAD (${hrs}h)`,
        color: pass ? '#2dd4bf' : '#fb7185',
        focusOrgan: 'liver', focusCell: 'nucleus',
        summary: `Hepatic CYP3A4 + G6PD redox shield (${org.liver.score}%) + Splenic α7 cytokine clamp (${org.spleen.score}%) neutralize toxins in ${hrs}h. ${pass ? 'Zero hepatocyte necrosis; Multi-TP53 purges adducted cells.' : 'Amplify CYP3A4/G6PD/TP53 (🛡️ Detox/TP53) to prevent oxidative damage.'}`
      };
    }

    if (challengeId === 'ambush_combat') {
      const myelin = Math.round(38 + org.brain.score * 0.68);
      const bpm = Math.max(40, Math.round(72 - org.heart.score * 0.28));
      const latency = Math.max(118, Math.round(285 - org.brain.score * 1.45));
      const elite = org.brain.score >= 70 && org.heart.score >= 65;
      return {
        id: 'ambush_combat', icon: '⚡', title: 'Sharn Alley Ambush & Adrenaline',
        verdict: elite ? `CLAMPED (${latency} ms · ${bpm} BPM)` : `BASELINE (${latency} ms · ${bpm} BPM)`,
        color: elite ? '#c4a8ff' : '#fbbf24',
        focusOrgan: 'brain', focusCell: 'vmem',
        summary: `MBP/BDNF cortical myelin runs at ${myelin} m/s (${latency} ms reflex) while Heart/Vagus (${org.heart.score}%) clamps pulse tremor at ${bpm} BPM. ${cf.quantum_piezo.crystals > 0 ? 'CRY1/FTH1 magnetite nodes add spatial threat awareness!' : 'Boost 🧠 Myelin or ✨ Quantum for peak ambush reflex.'}`
      };
    }

    // Default: 'famine_48h' — showcases the REAL thermodynamic trade-off!
    const burn = bio.totalDailyKcal;
    const survived = c.ampkLocked || burn <= 1850;
    return {
      id: 'famine_48h', icon: '🍽️', title: '48-Hour Zero-Food Famine Stress',
      verdict: c.ampkLocked ? `AMPK SURVIVED (${burn} kcal/d)` : (survived ? `TIGHT RESERVE (${burn} kcal/d)` : `HYPOGLYCEMIC CRASH (${burn} kcal/d)`),
      color: c.ampkLocked ? '#34d399' : (survived ? '#fbbf24' : '#ef4444'),
      focusOrgan: 'liver', focusCell: 'ampk',
      summary: c.ampkLocked
        ? `PRKAA2 AMPK Lockdown cuts daily burn to ${burn} kcal/d and holds 1.50 W Astral floor so zero tissue necroses across 48h without food.`
        : (survived
            ? `Moderate ${burn} kcal/d metabolic burn stretches liver glycogen through 48h, though mitosis pauses after hour 30.`
            : `High genetic overdrive demands ${burn} kcal/d (+${bio.extraFoodKcalDay} kcal extra)! With 0 food intake, glycogen crashes at hour 19 — toggle ❄️ AMPK Lock to survive famine!`)
    };
  }

  // =========================================================================
  // LIVE VISUAL GENETIC CODE & 3D-PROJECTED DNA DOUBLE HELIX VFX RENDERER
  // =========================================================================
  const LOCUS_DNA_MOTIFS = {
    PRKAA2:  { seq: 'ATGGCTGAGAAGCAGAAGCACGACGGGCGGGTGAAGATCGGACACTAC', aa: 'Met-Ala-Glu-Lys-Gln-Lys-His-Asp' },
    PINK1:   { seq: 'ATGGCGGTGCGACAGGCGCTGGGCCGCGGCCTGCAGCTGGGCCGCGCG', aa: 'Met-Ala-Val-Arg-Gln-Ala-Leu-Gly' },
    COL3A1:  { seq: 'ATGATGAGCTTTGTGCAAAAGGGGAGCTGGCTACTTCTCGCTCTGCTT', aa: 'Met-Met-Ser-Phe-Val-Gln-Lys-Gly' },
    SCN4A:   { seq: 'ATGGCCAGACCATCTCTGTGCACCCTGGTGCCCCTGGGCCCTGAGATC', aa: 'Met-Ala-Arg-Pro-Ser-Leu-Cys-Thr' },
    SOX2:    { seq: 'ATGTACAACATGATGGAGACGGAGCTGAAGCCGCCGGGCCCGCAGCAA', aa: 'Met-Tyr-Asn-Met-Met-Glu-Thr-Glu' },
    UCP1:    { seq: 'ATGGGGGGCCTGACAGCCTCGGACGTACACCCGACCCTGGGGGTCCAG', aa: 'Met-Gly-Gly-Leu-Thr-Ala-Ser-Asp' },
    SPP1:    { seq: 'ATGAGAATTGCAGTGATTTGCTTTTGCCTCCTAGGCATCACCTGTGCC', aa: 'Met-Arg-Ile-Ala-Val-Ile-Cys-Phe' },
    TERT:    { seq: 'ATGCCGCGCGCTCCCCGCTGCCGAGCCGTGCGCTCCCTGCTGCGCAGC', aa: 'Met-Pro-Arg-Ala-Pro-Arg-Cys-Arg' },
    GJA1:    { seq: 'ATGGGTGACTGGAGCGCCTTAGGCAAACTCCTTGACAAGGTTCAAGCG', aa: 'Met-Gly-Asp-Trp-Ser-Ala-Leu-Gly' },
    RUNX2:   { seq: 'ATGGCATCAAACAGCCTCTTCAGCGCAGTGACACCGTGTCAGCAAAGC', aa: 'Met-Ala-Ser-Asn-Ser-Leu-Phe-Ser' },
    CYP3A4:  { seq: 'ATGGCTCTCATCCCAGACTTGGCCATGGAAACCTGGCTTCTCCTGGCT', aa: 'Met-Ala-Leu-Ile-Pro-Asp-Leu-Ala' },
    BDNF:    { seq: 'ATGACCATCCTTTTCCTTACTATGGTTATTTCATACTTTGGTTGCATG', aa: 'Met-Thr-Ile-Leu-Phe-Leu-Thr-Met' },
    CRY1:    { seq: 'ATGGGGGTGAACGCCGTGCACTGGTTCCGAAAGGGGCTCCGGCTCCAC', aa: 'Met-Gly-Val-Asn-Ala-Val-His-Trp' },
    CHRNA7:  { seq: 'ATGCGCTGCTCGCCGGGAGGCGTCTGGCTGGCGCTGGCCGCGTCGCTC', aa: 'Met-Arg-Cys-Ser-Pro-Gly-Gly-Val' },
    ACAN:    { seq: 'ATGACTACTTTACTCTGGGTGTTCGTGACTCTGAGGGTCATCACTGCG', aa: 'Met-Thr-Thr-Leu-Leu-Trp-Val-Phe' },
    TP53:    { seq: 'ATGGAGGAGCCGCAGTCAGATCCTAGCGTCGAGCCCCCTCTGAGTCAG', aa: 'Met-Glu-Glu-Pro-Gln-Ser-Asp-Pro' },
    MBP:     { seq: 'ATGGCGTCACAGAAGAGACCCTCCCAGAGGCACGGATCCAAGTACCTG', aa: 'Met-Ala-Ser-Gln-Lys-Arg-Pro-Ser' },
    FTH1:    { seq: 'ATGACGACCGCGTCCACCTCGCAGGTGCGCCAGAACTACCACCAGGAC', aa: 'Met-Thr-Thr-Ala-Ser-Thr-Ser-Gln' },
    G6PD:    { seq: 'ATGGCAGAGCAGGTGGCCCTGAGCCGGACCCAGGTGTGCGGGATCCTG', aa: 'Met-Ala-Glu-Gln-Val-Ala-Leu-Ser' },
    MT_CO1:  { seq: 'ATGTTCGCCGACCGTTGACTATTCTCTACAAACCACAAAGACATTGGA', aa: 'Met-Phe-Ala-Asp-Arg-Trp-Leu-Phe' },
    MT_ATP6: { seq: 'ATGAACGAAAATCTGTTCGCTTCATTCATTGCCCCCACAATCCTAGGC', aa: 'Met-Asn-Glu-Asn-Leu-Phe-Ala-Ser' }
  };

  const COMPLEMENT_BASE = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const BASE_COLORS = {
    A: { fill: '#34d399', glow: 'rgba(52,211,153,0.55)', text: '#022c22' },
    T: { fill: '#fbbf24', glow: 'rgba(251,191,36,0.55)', text: '#422006' },
    G: { fill: '#38bdf8', glow: 'rgba(56,189,248,0.58)', text: '#082f49' },
    C: { fill: '#c4a8ff', glow: 'rgba(196,168,255,0.55)', text: '#2e1065' }
  };

  function getLocusGeneticMotif(locusId) {
    return LOCUS_DNA_MOTIFS[locusId] || LOCUS_DNA_MOTIFS.TP53;
  }

  function renderLiveHelixVFX(canvas, res, vfxState, tSec) {
    if (!canvas || !res) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cy = H * 0.50;
    const leftX = 34;
    const rightX = W - 34;
    const spanX = rightX - leftX;
    const locus = res.activeLocus || res.loci[0];
    const motif = getLocusGeneticMotif(locus ? locus.id : 'TP53');
    const seq = motif.seq;
    const pilotW = res.pilotW || 0;
    const pilotFrac = clamp(pilotW / 2.2, 0, 1.15);
    const roadColor = (res.road && res.road.color) || '#38bdf8';
    const regimeId = (res.magicRegime && res.magicRegime.id) || 'regime1';
    const isWild = res.exposureGate && !res.morgraveCompiler && !res.burnoutDanger;
    const isCompiled = res.exposureGate && res.morgraveCompiler && !res.burnoutDanger;
    const isBurnout = Boolean(res.burnoutDanger);
    const actNorm = locus ? clamp(locus.activityPct / 100, 0.15, 1.0) : 0.6;

    // Advance sweep wave if active
    const sweep = vfxState && typeof vfxState.sweep === 'number' ? vfxState.sweep : -1;
    const sweepX = sweep >= 0 && sweep <= 1.25 ? leftX + sweep * spanX : -999;

    // 1. Deep Bio-Optical Background
    ctx.clearRect(0, 0, W, H);
    const bgGrad = ctx.createRadialGradient(W * 0.5, cy, 18, W * 0.5, cy, W * 0.62);
    if (isBurnout) {
      bgGrad.addColorStop(0, 'rgba(153, 27, 27, 0.42)');
      bgGrad.addColorStop(0.55, 'rgba(38, 12, 20, 0.86)');
    } else if (isWild) {
      bgGrad.addColorStop(0, 'rgba(159, 18, 57, 0.30)');
      bgGrad.addColorStop(0.55, 'rgba(18, 13, 34, 0.90)');
    } else if (isCompiled) {
      bgGrad.addColorStop(0, 'rgba(14, 116, 144, 0.34)');
      bgGrad.addColorStop(0.52, 'rgba(20, 22, 48, 0.90)');
    } else if (pilotW > 0) {
      bgGrad.addColorStop(0, 'rgba(12, 74, 110, 0.32)');
      bgGrad.addColorStop(0.55, 'rgba(7, 13, 25, 0.94)');
    } else {
      bgGrad.addColorStop(0, 'rgba(30, 41, 59, 0.28)');
      bgGrad.addColorStop(0.55, 'rgba(6, 10, 18, 0.96)');
    }
    bgGrad.addColorStop(1, '#04070d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle molecular coordinate grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
    ctx.lineWidth = 1;
    for (let gx = 40; gx < W; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (let gy = 36; gy < H; gy += 38) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // 2. Compiled Magic / Planar Standing-Wave Resonance Rings (Regime II Compiled / Regime III)
    if (isCompiled) {
      const planeCol = (res.plane && res.plane.color) || '#34d399';
      ctx.save();
      for (let r = 0; r < 4; r++) {
        const rx = leftX + ((tSec * 62 + r * (spanX / 4)) % spanX);
        const pulse = 0.5 + 0.5 * Math.sin(tSec * 3.5 + r * 1.4);
        ctx.strokeStyle = planeCol;
        ctx.globalAlpha = 0.16 + 0.18 * pulse;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(rx, cy, 18 + pulse * 6, 62 + pulse * 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. 1–2% Astral Core Pilot-Light Coherence Field Wave (center major groove)
    if (pilotW > 0) {
      ctx.save();
      const waveAmp = 14 + pilotFrac * 22 + (res.kappa || 0) * 18;
      ctx.beginPath();
      for (let x = leftX; x <= rightX; x += 6) {
        const u = (x - leftX) / spanX;
        const y = cy + Math.sin(u * Math.PI * 6 - tSec * 3.1) * waveAmp * 0.45
          + Math.cos(u * Math.PI * 11 + tSec * 4.4) * (3 + pilotFrac * 5);
        if (x === leftX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isWild ? 'rgba(251, 113, 133, 0.36)' : 'rgba(34, 211, 238, 0.30)';
      ctx.lineWidth = 2.5 + pilotFrac * 2.5;
      ctx.shadowColor = isWild ? '#fb7185' : '#22d3ee';
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Compute 3D-Projected Helix Nodes (26 base pairs)
    const numBP = 26;
    const ampY = 56 + (actNorm * 8);
    const spinSpeed = 1.15 + pilotFrac * 0.65 + (isWild ? 0.9 : 0);
    const baseOffset = Math.floor(tSec * (pilotW > 0 ? 1.4 : 0.6)) % seq.length;
    const phase = tSec * spinSpeed;

    // TP53 / Pol δ·ε Proofreading Scanner X position
    const scanNorm = 0.5 + 0.48 * Math.sin(tSec * (pilotW > 0 ? 1.15 : 0.45));
    const scanX = leftX + scanNorm * spanX;

    // Compute strand points
    const ptsA = [];
    const ptsB = [];
    const rungs = [];
    for (let i = 0; i < numBP; i++) {
      const frac = i / (numBP - 1);
      const x = leftX + frac * spanX;
      const theta = i * 0.45 - phase;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta); // depth: +1 front, -1 back

      const nearSweep = Math.abs(x - sweepX) < 58 ? Math.cos(((x - sweepX) / 58) * (Math.PI / 2)) : 0;
      const localAmp = ampY + nearSweep * 14;
      const jitterY = isWild && Math.sin(tSec * 27 + i * 3.1) > 0.78 ? (Math.sin(i * 19 + tSec * 45) * 4.5) : 0;

      const yA = cy + sinT * localAmp + jitterY;
      const yB = cy - sinT * localAmp - jitterY;

      const bA = seq[(i + baseOffset) % seq.length] || 'A';
      const bB = COMPLEMENT_BASE[bA] || 'T';

      ptsA.push({ x, y: yA, z: cosT, nearSweep });
      ptsB.push({ x, y: yB, z: -cosT, nearSweep });
      rungs.push({ i, x, yA, yB, zA: cosT, zB: -cosT, bA, bB, nearSweep, depth: Math.abs(cosT) });
    }

    // Draw back-half sugar-phosphate ribbons first
    function drawBackbone(pts, colPrimary, colGlow, strandDir) {
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const zAvg = (p1.z + p2.z) * 0.5;
        const alpha = 0.28 + 0.66 * ((zAvg + 1) * 0.5);
        const lw = 2.2 + 2.8 * ((zAvg + 1) * 0.5) + p1.nearSweep * 2.2;
        ctx.strokeStyle = colPrimary;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lw;
        if (zAvg > 0.1 || p1.nearSweep > 0.2) {
          ctx.shadowColor = colGlow;
          ctx.shadowBlur = 8 + p1.nearSweep * 10;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      // 98-99% Food ATP golden pulses streaming along sugar-phosphate backbone
      const numPulses = 5;
      const atpSpeed = res.foodW > 50 ? 0.32 : 0.12;
      for (let p = 0; p < numPulses; p++) {
        const rawU = (tSec * atpSpeed + p / numPulses) % 1;
        const u = strandDir > 0 ? rawU : (1 - rawU);
        const idxF = u * (pts.length - 1);
        const i0 = Math.floor(idxF);
        const i1 = Math.min(pts.length - 1, i0 + 1);
        const f = idxF - i0;
        const px = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
        const py = pts[i0].y + (pts[i1].y - pts[i0].y) * f;
        const pz = pts[i0].z + (pts[i1].z - pts[i0].z) * f;
        ctx.globalAlpha = 0.5 + 0.5 * ((pz + 1) * 0.5);
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, 3.0 + ((pz + 1) * 0.5) * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Draw Base-Pair Rungs & Nucleotide Letters sorted back-to-front
    const sortedRungs = [...rungs].sort((a, b) => a.depth - b.depth);
    drawBackbone(ptsB, pilotW > 0 ? '#818cf8' : '#64748b', '#a855f7', -1);

    sortedRungs.forEach(r => {
      const midY = (r.yA + r.yB) * 0.5;
      const cA = BASE_COLORS[r.bA] || BASE_COLORS.A;
      const cB = BASE_COLORS[r.bB] || BASE_COLORS.T;
      const frontScore = Math.max(0.22, 0.35 + 0.65 * Math.abs(Math.sin(r.i * 0.45 - phase)));
      const nearScan = Math.abs(r.x - scanX) < 26;
      const boost = r.nearSweep > 0.1 || nearScan;

      // Half-rung A -> center
      ctx.save();
      ctx.lineWidth = boost ? 3.2 : 2.1;
      ctx.globalAlpha = boost ? 0.96 : (0.35 + 0.52 * frontScore);
      if (boost) {
        ctx.shadowColor = nearScan ? '#34d399' : '#38bdf8';
        ctx.shadowBlur = 10;
      }
      ctx.strokeStyle = cA.fill;
      ctx.beginPath(); ctx.moveTo(r.x, r.yA); ctx.lineTo(r.x, midY); ctx.stroke();

      ctx.strokeStyle = cB.fill;
      ctx.beginPath(); ctx.moveTo(r.x, midY); ctx.lineTo(r.x, r.yB); ctx.stroke();

      // Hydrogen bond dots at center (2 for A=T, 3 for G≡C)
      const hBonds = (r.bA === 'G' || r.bA === 'C') ? 3 : 2;
      ctx.fillStyle = boost ? '#ffffff' : 'rgba(226, 232, 240, 0.72)';
      for (let h = 0; h < hBonds; h++) {
        const hy = midY + (h - (hBonds - 1) / 2) * 4.5;
        ctx.beginPath(); ctx.arc(r.x, hy, boost ? 1.7 : 1.15, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Nucleotide Base Letter Badges (A / T / G / C) on both strands
      const drawBaseNode = (nx, ny, nz, base, col) => {
        const scale = 0.68 + 0.42 * ((nz + 1) * 0.5) + r.nearSweep * 0.22;
        const rad = 7.4 * scale;
        ctx.save();
        ctx.globalAlpha = 0.40 + 0.60 * ((nz + 1) * 0.5);
        ctx.fillStyle = col.fill;
        if (nz > 0.05 || boost) {
          ctx.shadowColor = col.glow;
          ctx.shadowBlur = boost ? 12 : 7;
        }
        ctx.beginPath();
        ctx.arc(nx, ny, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (rad >= 6.4) {
          ctx.fillStyle = col.text;
          ctx.font = `800 ${Math.round(rad * 1.28)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(base, nx, ny + 0.5);
        }
        ctx.restore();
      };

      if (r.zA < r.zB) {
        drawBaseNode(r.x, r.yA, r.zA, r.bA, cA);
        drawBaseNode(r.x, r.yB, r.zB, r.bB, cB);
      } else {
        drawBaseNode(r.x, r.yB, r.zB, r.bB, cB);
        drawBaseNode(r.x, r.yA, r.zA, r.bA, cA);
      }
    });

    // Draw front-facing primary backbone
    drawBackbone(ptsA, pilotW > 0 ? '#38bdf8' : '#94a3b8', '#22d3ee', 1);

    // 6. Multi-TP53 / Pol δ·ε Proofreading Optical Scanner Beam
    ctx.save();
    const scanGrad = ctx.createLinearGradient(scanX - 24, 0, scanX + 24, 0);
    scanGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
    scanGrad.addColorStop(0.5, pilotW > 0 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(148, 163, 184, 0.10)');
    scanGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = scanGrad;
    ctx.fillRect(scanX - 24, 28, 48, H - 56);

    ctx.strokeStyle = pilotW > 0 ? 'rgba(52, 211, 153, 0.72)' : 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(scanX, 30);
    ctx.lineTo(scanX, H - 28);
    ctx.stroke();
    ctx.setLineDash([]);

    // Active Codon Readout Bubble riding on the Proofreading Scanner!
    const scanBP = clamp(Math.round(scanNorm * (numBP - 3)), 0, numBP - 3);
    const codonIdx = (scanBP + baseOffset) % seq.length;
    const codon = (seq + seq).slice(codonIdx, codonIdx + 3);
    const rnaCodon = codon.replace(/T/g, 'U');
    ctx.fillStyle = 'rgba(6, 12, 22, 0.88)';
    ctx.strokeStyle = pilotW > 0 ? '#34d399' : '#64748b';
    ctx.lineWidth = 1;
    const bx = clamp(scanX - 38, 12, W - 88);
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(bx, H - 46, 76, 18, 5) : ctx.rect(bx, H - 46, 76, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pilotW > 0 ? '#6ee7b7' : '#cbd5e1';
    ctx.font = '800 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`TP53 · ${rnaCodon}`, bx + 38, H - 37);
    ctx.restore();

    // 7. Floating mRNA Transcription Codon Particles (scales up on CNV Amplify, silenced on -50% Knockdown!)
    const pert = locus ? (locus.perturbation || 0) : 0;
    const isSilenced = pert <= -30;
    const isAmplified = pert >= 60;
    const tp53Drift = Boolean(res.cascade && res.cascade.biophysics && res.cascade.biophysics.tp53DriftRisk);

    if (actNorm > 0.25 && !isSilenced) {
      ctx.save();
      const numTags = isAmplified ? 9 : (pilotW > 0 ? 5 : 2);
      for (let m = 0; m < numTags; m++) {
        const life = (tSec * (isAmplified ? 0.42 : 0.28) + m / numTags) % 1;
        const mx = leftX + 45 + ((m * 119 + Math.floor(tSec * 0.28 + m / numTags) * 37) % (spanX - 90));
        const my = cy - 42 - life * 58;
        const alpha = Math.sin(life * Math.PI) * (0.45 + 0.45 * actNorm);
        const cStart = (m * 6 + baseOffset) % seq.length;
        const tag = (seq + seq).slice(cStart, cStart + 3).replace(/T/g, 'U');
        ctx.globalAlpha = alpha;
        ctx.fillStyle = isAmplified ? '#fbbf24' : roadColor;
        ctx.font = `${isAmplified ? 800 : 700} 9px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`mRNA:${tag}`, mx, my);
      }
      ctx.restore();
    }

    // 7b. Epigenetic Silencing Clamps (m5C Lock), CNV Super-Enhancer Halo & TP53 8-oxoG Mismatch Lesions!
    if (isSilenced) {
      ctx.save();
      for (let c = 0; c < 4; c++) {
        const cx = leftX + (c + 0.5) * (spanX / 4);
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.72)';
        ctx.fillStyle = 'rgba(30, 58, 138, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(cx - 20, cy - 66, 40, 132, 8) : ctx.rect(cx - 20, cy - 66, 40, 132);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#bfdbfe';
        ctx.font = '800 8px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('m5C LOCK', cx, cy - 70);
      }
      ctx.restore();
    } else if (isAmplified) {
      ctx.save();
      const pulse = 0.5 + 0.5 * Math.sin(tSec * 5.2);
      const ampGrad = ctx.createRadialGradient(W * 0.5, cy, 10, W * 0.5, cy, spanX * 0.48);
      ampGrad.addColorStop(0, `rgba(251, 191, 36, ${(0.14 + pulse * 0.10).toFixed(3)})`);
      ampGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = ampGrad;
      ctx.fillRect(leftX, cy - 82, spanX, 164);
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 8.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`✦ CNV AMPLIFIED (+${pert}%) · SUPER-ENHANCER TRANSCRIPTION ✦`, W * 0.5, 36);
      ctx.restore();
    }

    if (tp53Drift) {
      ctx.save();
      const blink = 0.45 + 0.55 * Math.abs(Math.sin(tSec * 9.5));
      for (let l = 0; l < 3; l++) {
        const rIdx = (l * 8 + 4) % rungs.length;
        const rg = rungs[rIdx];
        ctx.strokeStyle = '#ef4444';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
        ctx.globalAlpha = blink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rg.x, (rg.yA + rg.yB) * 0.5, 13 + blink * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fecaca';
        ctx.font = '800 8px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('8-oxoG', rg.x, (rg.yA + rg.yB) * 0.5 - 16);
      }
      ctx.restore();
    }

    // 8. Wild Magic Lightning Arcs (Regime II Uncompiled) or Burnout Thermal Pulses
    if (isWild || isBurnout) {
      ctx.save();
      const arcs = isBurnout ? 5 : 3;
      for (let a = 0; a < arcs; a++) {
        const seed = Math.floor(tSec * 12) + a * 17;
        const ax = leftX + ((seed * 97) % Math.round(spanX));
        ctx.strokeStyle = isBurnout ? '#ef4444' : '#fb7185';
        ctx.lineWidth = isBurnout ? 2.1 : 1.5;
        ctx.shadowColor = isBurnout ? '#ef4444' : '#f43f5e';
        ctx.shadowBlur = 12;
        ctx.globalAlpha = 0.65 + 0.3 * Math.sin(tSec * 18 + a);
        ctx.beginPath();
        let lx = ax, ly = cy;
        ctx.moveTo(lx, ly);
        const dir = (a % 2 === 0 ? -1 : 1);
        for (let s = 1; s <= 4; s++) {
          lx += Math.sin(seed * 3.1 + s * 7.7) * 18;
          ly += dir * (14 + ((seed + s * 13) % 12));
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 9. Chromatin Evolution Sweep Wavefront VFX (triggered on click / +1 Yr / Tab 1 step)
    if (sweep >= 0 && sweep <= 1.25) {
      ctx.save();
      const wg = ctx.createRadialGradient(sweepX, cy, 4, sweepX, cy, 78);
      wg.addColorStop(0, 'rgba(125, 211, 252, 0.55)');
      wg.addColorStop(0.45, 'rgba(251, 191, 36, 0.24)');
      wg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = wg;
      ctx.fillRect(sweepX - 80, 0, 160, H);

      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(sweepX, 24);
      ctx.lineTo(sweepX, H - 24);
      ctx.stroke();
      ctx.restore();
    }

    // 10. Crisp Visual Legend Strip at Bottom
    ctx.save();
    ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    const legY = H - 8;
    const legendItems = [
      { txt: 'A', col: '#34d399' },
      { txt: 'T', col: '#fbbf24' },
      { txt: 'G', col: '#38bdf8' },
      { txt: 'C', col: '#c4a8ff' },
      { txt: '· ● Food ATP', col: '#fbbf24' },
      { txt: pilotW > 0 ? `· ✦ ${pilotW.toFixed(2)}W Pilot` : '· 0W Baseline', col: pilotW > 0 ? '#22d3ee' : '#94a3b8' },
      { txt: isBurnout ? '· ⚠ BURNOUT' : (isWild ? '· ⚡ WILD MAGIC' : (isCompiled ? '· ⬡ COMPILED' : '· 0.000 INERT')), col: res.magicRegime ? res.magicRegime.color : '#34d399' }
    ];
    let lx = 12;
    legendItems.forEach(item => {
      ctx.fillStyle = item.col;
      ctx.fillText(item.txt, lx, legY);
      lx += ctx.measureText(item.txt).width + 8;
    });
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    const cnvStr = !locus ? '2×' : (locus.chr === 'mtDNA' ? `${locus.cnv.toLocaleString()} copies` : `${locus.cnv}×`);
    const pertTag = locus && locus.perturbation ? (locus.perturbation > 0 ? ` · +${locus.perturbation}%` : ` · ${locus.perturbation}%`) : '';
    ctx.fillText(`CNV ${cnvStr} · Expr ${locus ? locus.activityPct : 50}%${pertTag}`, W - 12, legY);
    ctx.restore();
  }

  // =========================================================================
  // LIVE ANIMATED GENE -> CELL FUNCTION -> LIVING ORGAN CASCADE VISUALIZER
  // =========================================================================
  let cascadeHitRegions = [];

  function renderGeneCellOrganCascadeCanvas(canvas, res, tSec) {
    if (!canvas || !res || !res.cascade) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    cascadeHitRegions = [];

    // Background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#060a13');
    bg.addColorStop(0.5, '#091121');
    bg.addColorStop(1, '#060a13');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Column headers
    ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('1. GENETIC LOCI (CLICK)', 10, 7);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('2. CELL FUNCTIONS (→ CELL)', W * 0.50, 7);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#34d399';
    ctx.fillText('3. ORGANS (→ ATLAS)', W - 10, 7);

    const byId = {};
    res.loci.forEach(l => { byId[l.id] = l; });

    // 7 representative high-impact loci (always includes currently selected locus if not in base 7!)
    const baseGeneIds = ['TP53', 'MT_ATP6', 'PRKAA2', 'COL3A1', 'GJA1', 'MBP', 'CYP3A4'];
    const selId = res.activeLocus ? res.activeLocus.id : 'TP53';
    if (selId && !baseGeneIds.includes(selId)) baseGeneIds[6] = selId;
    const geneNodes = baseGeneIds.map((gid, i) => {
      const loc = byId[gid] || res.loci[0];
      return {
        kind: 'gene', id: loc.id, label: loc.symbol, band: loc.band,
        score: loc.activityPct, pert: loc.perturbation || 0,
        color: loc.channelSpec.color,
        x: 10, y: 24 + i * 27, w: 144, h: 22
      };
    });

    const cellKeys = ['proofreading', 'atp_mito', 'ampk_gate', 'collagen_er', 'vmem_gap', 'quantum_piezo'];
    const cellNodes = cellKeys.map((ck, i) => {
      const cf = res.cascade.cellFunctions[ck];
      return {
        kind: 'cell', id: cf.id, cellPart: cf.cellPart, label: cf.short, metric: cf.metric,
        score: cf.score, genes: cf.genes, color: cf.color, locked: Boolean(cf.locked),
        x: 224, y: 26 + i * 31, w: 170, h: 25
      };
    });

    const organKeys = ['brain', 'heart', 'brownfat', 'liver', 'skin', 'marrow', 'spleen'];
    const organNodes = organKeys.map((ok, i) => {
      const org = res.cascade.organs[ok];
      return {
        kind: 'organ', id: org.id, organKey: org.organKey, label: org.short, metric: org.metric,
        score: org.score, cellDrivers: org.cellDrivers, genes: org.genes, color: org.color,
        x: W - 166, y: 24 + i * 27, w: 156, h: 22
      };
    });

    const drawFlowLink = (x1, y1, x2, y2, col, strength, activeGlow, idx) => {
      const cx1 = x1 + (x2 - x1) * 0.45;
      const cx2 = x2 - (x2 - x1) * 0.45;
      ctx.save();
      ctx.strokeStyle = col;
      ctx.globalAlpha = activeGlow ? (0.45 + 0.45 * strength) : (0.14 + 0.30 * strength);
      ctx.lineWidth = activeGlow ? (1.6 + strength * 1.6) : (0.9 + strength * 0.9);
      if (activeGlow) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 7;
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(cx1, y1, cx2, y2, x2, y2);
      ctx.stroke();

      // Animated traveling signal photon along the cubic Bezier
      if (strength > 0.25) {
        const u = (tSec * (0.35 + strength * 0.55) + idx * 0.19) % 1;
        const inv = 1 - u;
        const px = inv * inv * inv * x1 + 3 * inv * inv * u * cx1 + 3 * inv * u * u * cx2 + u * u * u * x2;
        const py = inv * inv * inv * y1 + 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u * y2;
        ctx.globalAlpha = activeGlow ? 0.96 : 0.65;
        ctx.fillStyle = activeGlow ? '#ffffff' : col;
        ctx.beginPath();
        ctx.arc(px, py, activeGlow ? 2.5 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    // Draw Gene -> Cell Function causal links
    let linkIdx = 0;
    geneNodes.forEach(gn => {
      const isSelGene = gn.id === selId || Math.abs(gn.pert) > 0;
      cellNodes.forEach(cn => {
        if (cn.genes.includes(gn.id) || (gn.id === 'MBP' && cn.id === 'vmem_gap') || (gn.id === 'CYP3A4' && cn.id === 'ampk_gate')) {
          const str = clamp(gn.score / 100, 0.12, 1);
          const col = gn.pert < 0 ? '#60a5fa' : (gn.pert > 0 ? '#fbbf24' : gn.color);
          drawFlowLink(gn.x + gn.w, gn.y + gn.h * 0.5, cn.x, cn.y + cn.h * 0.5, col, str, isSelGene, linkIdx++);
        }
      });
    });

    // Draw Cell Function -> Organ causal links
    cellNodes.forEach(cn => {
      organNodes.forEach(on => {
        if (on.cellDrivers.includes(cn.id)) {
          const isBoosted = on.genes.some(gid => (res.geneOverrides && res.geneOverrides[gid])) || on.genes.includes(selId);
          const str = clamp((cn.score + on.score) / 200, 0.15, 1);
          drawFlowLink(cn.x + cn.w, cn.y + cn.h * 0.5, on.x, on.y + on.h * 0.5, on.color, str, isBoosted, linkIdx++);
        }
      });
    });

    // Helper to draw sleek glassmorphic node cards with live fill meter
    const drawNodeCard = (n, rightText, highlight) => {
      ctx.save();
      ctx.fillStyle = highlight ? 'rgba(18, 30, 52, 0.96)' : 'rgba(10, 16, 28, 0.92)';
      ctx.strokeStyle = highlight ? n.color : 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = highlight ? 1.6 : 1;
      if (highlight) {
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(n.x, n.y, n.w, n.h, 5) : ctx.rect(n.x, n.y, n.w, n.h);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Internal live score progress bar at bottom of card
      const barW = Math.max(3, (n.w - 6) * clamp(n.score / 100, 0.05, 1));
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(n.x + 3, n.y + n.h - 4, n.w - 6, 2.5);
      ctx.fillStyle = n.color;
      ctx.fillRect(n.x + 3, n.y + n.h - 4, barW, 2.5);

      // Title + Right Live Stat
      ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f1f5f9';
      ctx.fillText(n.label, n.x + 6, n.y + n.h * 0.44);

      ctx.textAlign = 'right';
      ctx.font = '700 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = n.color;
      ctx.fillText(rightText, n.x + n.w - 5, n.y + n.h * 0.44);
      ctx.restore();

      cascadeHitRegions.push(n);
    };

    geneNodes.forEach(gn => {
      const pertTag = gn.pert > 0 ? `+${gn.pert}%` : (gn.pert < 0 ? `${gn.pert}%` : `${gn.score}%`);
      const isHi = gn.id === selId || gn.pert !== 0;
      drawNodeCard(gn, pertTag, isHi);
    });

    cellNodes.forEach(cn => {
      const isHi = cn.genes.includes(selId) || cn.genes.some(gid => res.geneOverrides && res.geneOverrides[gid]);
      drawNodeCard(cn, `${cn.score}% · ${cn.locked ? 'LOCK' : 'ON'}`, isHi);
    });

    organNodes.forEach(on => {
      const isHi = on.genes.includes(selId) || on.genes.some(gid => res.geneOverrides && res.geneOverrides[gid]);
      drawNodeCard(on, `${on.score}% · ${on.metric.split(' ')[0]}`, isHi);
    });
  }

  function hitTestCascadeCanvas(canvas, clientX, clientY) {
    if (!canvas || !cascadeHitRegions.length) return null;
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    for (let i = cascadeHitRegions.length - 1; i >= 0; i--) {
      const r = cascadeHitRegions[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
    }
    return null;
  }

  rebuildTrajectoryAndChronicle();

  return {
    applyPreset,
    syncToStoryMilestone,
    setRoad,
    setPlane,
    setExposureGate,
    setMorgraveCompiler,
    setKappa,
    advanceTime,
    setTimelineYears,
    setPilotW,
    setChannelWeight,
    setCloak,
    setArcaneActive,
    selectChromosome,
    selectLocus,
    setFilterChannel,
    setLocusPerturbation,
    applyGeneticScenario,
    resetPerturbations,
    setPersistencePivot,
    restoreFromShareState,
    evaluateProfile,
    getSimulationModifiers,
    absorbLiveEvent,
    get3DGenomePayload,
    runOrganStressTest,
    getLocusGeneticMotif,
    renderLiveHelixVFX,
    renderGeneCellOrganCascadeCanvas,
    hitTestCascadeCanvas,
    renderKaryogramCanvas,
    renderEvolutionTimelineCanvas,
    hitTestKaryogram,
    exportGeneticProfilePNG,
    exportGeneticProfileJSON,
    getState: () => ({ ...state, activePresetId, selectedChr, selectedLocusId, filterChannel, activeScenarioId, geneOverrides: { ...geneOverrides } })
  };
}
