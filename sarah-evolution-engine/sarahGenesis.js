// =============================================================================
// SARAH EVOLUTION ENGINE v13.0 — GENESIS ENGINE (OPEN-ENDED EVOLUTION · OEE)
// True Open-Ended Bio-Energetic Evolutionary System:
//   • 24-Lineage Competing Somatic Population + Novelty Search + Multi-TP53 Purge
//   • Ohno Gene Duplication & Exon Shuffling -> De Novo Organogenesis (8 Core + 264+ Fusions!)
//   • 5 Extreme Eberron & Planar Crucibles + Custom Crucible Vector
//   • Interactive Living Phylogenetic Tree with Branching & Time-Forking!
//   • Hard Thermodynamic Invariants: Energy Core strictly <= 2.0% W · 0.000 g Free Mass!
// =============================================================================

export const GENESIS_CRUCIBLES = {
  sharn_dura: {
    id: 'sharn_dura',
    name: 'Sharn Lower Dura (Canon)',
    icon: '🌧',
    plane: 'syrania',
    color: '#34d399',
    env: [0.55, 0.15, 0.70, 0.65, 0.10, 0.45, 0.12, 0.92], // [cold, heat, toxin, trauma, hypoxia, scarcity, arcane, opsec]
    desc: 'Cold rain, potash lye, Daask street combat, and strict House Jorasco OpSec. Selects stealth pure-biology + zero-signature reflexes.'
  },
  mournland_mist: {
    id: 'mournland_mist',
    name: 'Mournland Gray Mist',
    icon: '🌫',
    plane: 'dolurrh',
    color: '#94a3b8',
    env: [0.45, 0.20, 0.95, 0.78, 0.40, 0.85, 0.35, 0.70],
    desc: 'Mutagenic dead-magic fog, anti-healing ambient blight, and zero crops. Forces Cryptobiotic Stasis, extreme Nrf2 detox & Vm blueprint override.'
  },
  fernia_foundry: {
    id: 'fernia_foundry',
    name: 'Fernia Volcanic Crucible',
    icon: '🌋',
    plane: 'fernia',
    color: '#fb923c',
    env: [0.00, 0.98, 0.88, 0.72, 0.45, 0.35, 0.92, 0.25],
    desc: '85°C volcanic foundry, caustic sulfur fumes, and intense Fernia thermal flux. Synthesizes Thermochemical Toxin-Furnace & ceramic collagen shield.'
  },
  khyber_abyss: {
    id: 'khyber_abyss',
    name: 'Khyber Deep Abyss',
    icon: '🕳',
    plane: 'dolurrh',
    color: '#60a5fa',
    env: [0.65, 0.25, 0.92, 0.96, 0.72, 0.78, 0.55, 0.60],
    desc: 'Zero light, crushing tectonic pressure, neurotoxic venoms & mineral-only diet. Drives Apatite Compression Matrix & EM/Planar Threat-Radar.'
  },
  astral_void: {
    id: 'astral_void',
    name: 'Astral Sea Void Horizon',
    icon: '🌌',
    plane: 'syrania',
    color: '#c084fc',
    env: [0.85, 0.10, 0.30, 0.82, 0.98, 0.92, 0.96, 0.20],
    desc: 'Zero oxygen, microgravity, extreme cold & pure Astral resonance. Pushes Sarah into Epoch 5: Cryptobiotic Vacuum-Seal & Phase-Tunable Bio-Lattice!'
  }
};

export const DE_NOVO_ORGANS = [
  {
    id: 'PZD1',
    name: 'Piezo-Dermal Flex-Weave',
    parents: 'COL3A1 ⊕ RUNX2_SPP1',
    axes: [3, 6],
    reReq: 38,
    kcalCost: 120,
    opsecRisk: 14,
    anchor: 'torso',
    color: '#22d3ee',
    desc: 'Non-Newtonian collagen-silica dermal micro-scales that remain soft at rest and stiffen instantaneously under blade or ballistic shear.'
  },
  {
    id: 'TCF1',
    name: 'Thermochemical Toxin-Furnace',
    parents: 'UCP1 ⊕ CYP3A4',
    axes: [1, 2],
    reReq: 42,
    kcalCost: 90,
    opsecRisk: 0,
    anchor: 'liver',
    color: '#fb923c',
    desc: 'Hepatic-brown-fat hybrid organelle that oxidizes caustic lye, venoms, and necrotic waste directly into usable NADH & thermal regulation.'
  },
  {
    id: 'SRC1',
    name: 'Spinal Reflex Co-Processor',
    parents: 'MBP_MYRF ⊕ BDNF_SOX2',
    axes: [3, 7],
    reReq: 36,
    kcalCost: 110,
    opsecRisk: 0,
    anchor: 'spine',
    color: '#34d399',
    desc: 'Hyper-myelinated thoracic neural ganglion cluster executing 42 ms defensive parries & balance corrections before conscious cortex fires.'
  },
  {
    id: 'EPR1',
    name: 'Passive EM / Planar Threat-Radar',
    parents: 'CRY1_CRY2 ⊕ CHRNA7_LC',
    axes: [6, 7],
    reReq: 40,
    kcalCost: 65,
    opsecRisk: 0,
    anchor: 'head',
    color: '#a78bfa',
    desc: '0.000 INERT retinal-vagal radical-pair array projecting nearby spell gradients, metal weapons & hidden heartbeats directly into visual cortex.'
  },
  {
    id: 'CSV1',
    name: 'Cryptobiotic Stasis Vault',
    parents: 'PRKAA2 ⊕ TP53',
    axes: [4, 5],
    reReq: 44,
    kcalCost: 30,
    opsecRisk: 0,
    anchor: 'sternum',
    color: '#60a5fa',
    desc: 'Tardigrade-grade trehalose/AMPK metabolic clamp (-92% BMR) letting Sarah survive fatal blood loss, drowning, or vacuum while her 1.5 W core preserves her brain.'
  },
  {
    id: 'HTC1',
    name: 'Hydraulic Tendon-Capacitor',
    parents: 'MYH2_LOX ⊕ RUNX2_SPP1',
    axes: [0, 3],
    reReq: 40,
    kcalCost: 150,
    opsecRisk: 4,
    anchor: 'limbs',
    color: '#fbbf24',
    desc: 'Cross-linked elastin-apatite recoil struts storing kinetic energy across tendons for 4.2× sprint/leap burst without ligament rupture.'
  },
  {
    id: 'ACM1',
    name: 'Apatite Compression Matrix',
    parents: 'RUNX2_SPP1 ⊕ COL3A1',
    axes: [3, 4],
    reReq: 50,
    kcalCost: 130,
    opsecRisk: 6,
    anchor: 'ribs',
    color: '#e2e8f0',
    desc: 'Self-healing helical trabecular micro-architecture built for crushing Khyber pressure and high-impact falls while maintaining lean weight.'
  },
  {
    id: 'PTL1',
    name: 'Phase-Tunable Bio-Lattice',
    parents: 'CRY1_CRY2 ⊕ RUNX2_SPP1 ⊕ Astral Core',
    axes: [4, 6],
    reReq: 58,
    kcalCost: 80,
    opsecRisk: 18,
    anchor: 'nexus',
    color: '#e879f9',
    desc: 'Conscious dielectric impedance switch: dial boundary confinement Q_conf from 100% 0.000 INERT ghost to live planar harmonic resonator on demand!'
  }
];

export const FUSION_LOCI = [
  { id: 'COL3A1',    short: 'Collagen-III', trait: 'Scarless Dermal Matrix' },
  { id: 'TP53',      short: 'Multi-TP53',   trait: 'Genomic Error-Vault' },
  { id: 'UCP1',      short: 'UCP1-BAT',     trait: 'Thermogenic Uncoupler' },
  { id: 'PRKAA2',    short: 'AMPK-Torpor',  trait: 'Cryptobiotic Stasis' },
  { id: 'MBP_MYRF',  short: 'Hyper-Myelin', trait: '105 m/s Saltatory Nerve' },
  { id: 'CYP3A4',    short: 'Nrf2-P450',    trait: 'Toxin/Acid Catabolism' },
  { id: 'MYH2_LOX',  short: 'Elastin-Myo',  trait: 'Elastic Power Fiber' },
  { id: 'RUNX2_SPP1',short: 'Bio-Apatite',  trait: 'Piezo-Mineral Strut' },
  { id: 'CNX_LC',    short: 'Vagal-LQR',    trait: 'Autonomic Calm Clamp' },
  { id: 'CRY1_CRY2', short: 'Cryptochrome', trait: 'Quantum Field Sensor' },
  { id: 'BDNF_SOX2', short: 'DG-Neurogen',  trait: 'Cortical Self-Rewiring' },
  { id: 'CSPG_PNN',  short: 'Iron-PNN',     trait: 'Immutable Identity Lock' }
];

export const ENERGY_MOTIFS = {
  vm_blueprint:     { id: 'vm_blueprint',     label: 'Vm Morphogenetic Blueprint', prefix: 'Holo-Vm',     anchor: 'torso',   color: '#34d399', opsec: 0,  bonus: 'Zero-scar structural lock & instant trauma impedance map' },
  piezo_transducer: { id: 'piezo_transducer', label: 'Piezo-Field Transducer',     prefix: 'Piezo',       anchor: 'limbs',   color: '#22d3ee', opsec: 12, bonus: 'Converts kinetic/planar stress into targeted ATP-sparing gating' },
  hopfield_gate:    { id: 'hopfield_gate',    label: 'Hopfield Proofreading Gate', prefix: 'Proof-Core',  anchor: 'spine',   color: '#60a5fa', opsec: 0,  bonus: 'Eliminates mutation drift & triples synaptic/mitotic SNR' },
  phase_lattice:    { id: 'phase_lattice',    label: 'Astral Phase-Lattice',       prefix: 'Phase-Arc',   anchor: 'nexus',   color: '#c084fc', opsec: 16, bonus: 'Harmonic whole-body bio-energetic resonance inside ≤2% cap' }
};

export function getEpochInfo(organCount, ce, re) {
  if (organCount >= 6 && ce >= 82 && re >= 76) {
    return { num: 5, name: 'Epoch 5 · Living Engine of Change', color: '#e879f9', desc: 'Post-human bio-energetic symbiosis with self-sculpting De Novo Organs inside strict ≤2% conservation.' };
  }
  if (organCount >= 4 && ce >= 68) {
    return { num: 4, name: 'Epoch 4 · Bio-Energetic Symbiosis', color: '#c084fc', desc: 'Embedded Astral standing wave & novel exon-shuffled organs operate as one unified predictive organism.' };
  }
  if (organCount >= 2 && re >= 45) {
    return { num: 3, name: 'Epoch 3 · De Novo Organogenesis', color: '#22d3ee', desc: 'Ohno Gene Duplication & Exon Shuffling have birthed brand-new functional organs beyond human baseline.' };
  }
  if (organCount >= 1 || ce >= 40) {
    return { num: 2, name: 'Epoch 2 · Peak Somatic Optimization', color: '#34d399', desc: 'High-coherence scarless repair, hyper-myelination & Multi-TP53 cancer-proofing dominate.' };
  }
  return { num: 1, name: 'Epoch 1 · Baseline Human + Astral Spark', color: '#fbbf24', desc: 'Day-1 Sarah Brennan (59 kg, 1.5 W Astral Pilot Light, 0% free mass, 0.000 INERT).' };
}

export function createGenesisEngine() {
  let nodeSeq = 0;
  let activeCrucibleId = 'sharn_dura';
  let customEnv = [...GENESIS_CRUCIBLES.sharn_dura.env];
  let nodes = [];
  let activeNodeId = null;

  function makeRoot() {
    nodeSeq = 1;
    const root = {
      id: 'n1',
      parentId: null,
      depth: 0,
      gen: 0,
      crucibleId: 'sharn_dura',
      label: 'Day-1 Root (Sarah)',
      color: '#fbbf24',
      traits: [0.14, 0.12, 0.16, 0.18, 0.14, 0.18, 0.06, 0.90],
      ce: 22.0,
      re: 16.0,
      etaCat: 1.25,
      qConf: 99.5,
      energyPct: 1.43,
      survPct: 58.0,
      organs: [],
      customFusions: [],
      newOrgans: [],
      purgedCount: 0,
      prunedDeadEnds: 0,
      epoch: getEpochInfo(0, 22.0, 16.0)
    };
    nodes = [root];
    activeNodeId = root.id;
    return root;
  }

  makeRoot();

  function getActiveNode() {
    return nodes.find(n => n.id === activeNodeId) || nodes[0];
  }

  function setCrucible(id) {
    const c = GENESIS_CRUCIBLES[id];
    if (!c) return null;
    activeCrucibleId = id;
    customEnv = [...c.env];
    return c;
  }

  function setCustomAxis(idx, val01) {
    if (idx >= 0 && idx < 8) {
      customEnv[idx] = Math.max(0, Math.min(1, +val01));
    }
  }

  function selectNode(nodeId) {
    const found = nodes.find(n => n.id === nodeId);
    if (!found) return null;
    activeNodeId = found.id;
    return found;
  }

  // Run a genuine 24-lineage population genetics & Ohno Exon-Shuffling evolutionary burst!
  function evolveEpoch(generations = 15, goalLabel = '') {
    const parent = getActiveNode();
    const cruc = GENESIS_CRUCIBLES[activeCrucibleId] || GENESIS_CRUCIBLES.sharn_dura;
    const envVec = [...customEnv];
    const POP = 24;

    // Seed 24 competing somatic clonal lineages from the parent phylogenetic node
    let popTraits = Array.from({ length: POP }, (_, i) =>
      parent.traits.map(v => Math.max(0.04, Math.min(0.99, v + (i === 0 ? 0 : (Math.random() - 0.5) * 0.05))))
    );
    let popCE = Array.from({ length: POP }, () => parent.ce / 100);
    let popRE = Array.from({ length: POP }, () => parent.re / 100);

    const unlocked = new Set(parent.organs);
    const newlyBorn = [];
    let purgedTotal = 0;
    let deadEnds = 0;
    const foodAvail = 1.0 - 0.68 * envVec[5];
    const opsecReq = envVec[7];
    let bestIdx = 0;
    let bestSurv = parent.survPct;
    let maxEnergyPct = parent.energyPct;

    for (let g = 0; g < generations; g++) {
      // Evaluate fitness + Novelty Search across 24 competing clonal lineages
      const centroid = [0, 1, 2, 3, 4, 5, 6, 7].map(ax =>
        popTraits.reduce((s, row) => s + row[ax], 0) / POP
      );

      const scores = popTraits.map((tr, i) => {
        let deficit = 0;
        for (let ax = 0; ax < 6; ax++) deficit += Math.max(0, envVec[ax] - tr[ax]);
        const match = 1.0 - deficit / 6.0;
        const arcBonus = tr[6] * envVec[6] * (1.0 - 0.72 * opsecReq);
        const metabCost = ((tr[1] + tr[2] + tr[3]) / 3.0) * Math.max(0, 0.75 - foodAvail) * 0.52;
        const bioBoost = 0.24 * popCE[i] * popRE[i];
        const orgBonus = Math.min(0.34, (unlocked.size + parent.customFusions.length) * 0.055);
        const fit = Math.max(0.01, Math.min(1.50, match + arcBonus + bioBoost + orgBonus - metabCost));

        let nov = 0;
        for (let ax = 0; ax < 8; ax++) nov += (tr[ax] - centroid[ax]) ** 2;
        return { i, fit, score: fit + 0.12 * Math.sqrt(nov) };
      });

      scores.sort((a, b) => b.score - a.score);
      const elites = scores.slice(0, 6).map(s => s.i);
      bestIdx = elites[0];
      const bestT = popTraits[bestIdx];
      const bestCE = popCE[bestIdx];
      const bestRE = popRE[bestIdx];

      // Strict Thermodynamic Cap: Astral Core share ALWAYS stays inside 1.05%–1.98% (0.000 g free mass!)
      maxEnergyPct = Math.max(1.05, Math.min(1.98, +(1.43 + 0.35 * bestCE * (1.0 - 0.30 * opsecReq)).toFixed(2)));
      bestSurv = Math.max(8.0, Math.min(99.6, +((scores[0].fit / 1.14) * 100).toFixed(1)));

      // Check Ohno Gene Duplication & Exon-Shuffling De Novo Organogenesis!
      for (const org of DE_NOVO_ORGANS) {
        if (unlocked.has(org.id)) continue;
        const [a, b] = org.axes;
        const energyReady = (bestRE * 100) >= org.reReq;
        const parentsReady = bestT[a] >= 0.46 && bestT[b] >= 0.44;
        const opsecOk = opsecReq < 0.78 || org.opsecRisk <= 6;
        const calOk = (foodAvail + 0.28) >= (org.kcalCost / 400) || org.id === 'CSV1' || org.id === 'EPR1';
        if (energyReady && parentsReady && opsecOk && calOk) {
          unlocked.add(org.id);
          newlyBorn.push(org.id);
        }
      }

      // Next generation: Elitism + Exon-Shuffling Crossover + Guided Mutation + Multi-TP53 Apoptosis Purge!
      const nextTraits = [];
      const nextCE = [];
      const nextRE = [];
      for (const ei of elites) {
        nextTraits.push([...popTraits[ei]]);
        nextCE.push(popCE[ei]);
        nextRE.push(popRE[ei]);
      }
      for (let k = 6; k < POP; k++) {
        const p1 = elites[Math.floor(Math.random() * elites.length)];
        const p2 = elites[Math.floor(Math.random() * elites.length)];
        const child = popTraits[p1].map((v, ax) => (Math.random() < 0.5 ? v : popTraits[p2][ax]));
        let noiseSum = 0;
        const cand = child.map((v, ax) => {
          const grad = (envVec[ax] - v) * (0.055 + 0.065 * popRE[p1]);
          const nz = (Math.random() - 0.5) * 0.075;
          noiseSum += nz;
          return v + grad + nz;
        });
        // Multi-TP53 + Hopfield Proofreading purges deleterious/oncogenic somatic candidates!
        if (noiseSum < -0.025) {
          purgedTotal += 1;
          if (Math.random() < 0.25) deadEnds += 1;
          for (let ax = 0; ax < 8; ax++) {
            const grad = Math.max(0, (envVec[ax] - child[ax]) * (0.055 + 0.065 * popRE[p1]));
            cand[ax] = child[ax] + grad + Math.random() * 0.022;
          }
        }
        if (opsecReq > 0.72) cand[6] = Math.min(cand[6], 0.34);
        nextTraits.push(cand.map(v => Math.max(0.04, Math.min(0.99, v))));

        const ceN = Math.min(0.985, popCE[p1] + 0.024 * (0.985 - popCE[p1]) + (Math.random() - 0.5) * 0.008);
        const reN = Math.min(0.980, popRE[p1] + 0.022 * popCE[p1] * (0.980 - popRE[p1]) + (Math.random() - 0.5) * 0.008);
        nextCE.push(Math.max(0.14, ceN));
        nextRE.push(Math.max(0.12, reN));
      }
      popTraits = nextTraits;
      popCE = nextCE;
      popRE = nextRE;
    }

    const finalCE = +(popCE[bestIdx] * 100).toFixed(1);
    const finalRE = +(popRE[bestIdx] * 100).toFixed(1);
    const finalEta = +(1.0 + 3.8 * Math.pow(finalCE / 100, 1.1) * Math.pow(finalRE / 100, 0.9)).toFixed(2);
    const targetQ = opsecReq > 0.65 ? 99.8 : Math.max(38.0, 100.0 - 62.0 * envVec[6] * (1.0 - opsecReq));
    const finalQ = +(parent.qConf + 0.55 * (targetQ - parent.qConf)).toFixed(1);
    const allOrgans = Array.from(unlocked);
    const epoch = getEpochInfo(allOrgans.length + parent.customFusions.length, finalCE, finalRE);

    nodeSeq += 1;
    const newNode = {
      id: `n${nodeSeq}`,
      parentId: parent.id,
      depth: parent.depth + 1,
      gen: parent.gen + generations,
      crucibleId: activeCrucibleId,
      label: goalLabel || `${cruc.name.split(' ')[0]} G${parent.gen + generations}`,
      color: cruc.color,
      traits: popTraits[bestIdx].map(v => +v.toFixed(3)),
      ce: finalCE,
      re: finalRE,
      etaCat: finalEta,
      qConf: finalQ,
      energyPct: maxEnergyPct,
      survPct: bestSurv,
      organs: allOrgans,
      customFusions: [...parent.customFusions],
      newOrgans: newlyBorn,
      purgedCount: parent.purgedCount + purgedTotal,
      cyclePurged: purgedTotal,
      prunedDeadEnds: deadEnds,
      epoch
    };

    nodes.push(newNode);
    activeNodeId = newNode.id;
    return { node: newNode, crucible: cruc, newlyBorn };
  }

  // Directed Ohno Gene Duplication & Exon Shuffling: Combine ANY 2 Loci + Bio-Energetic Motif!
  function synthesizeFusion(locusAId, locusBId, motifId) {
    const parent = getActiveNode();
    if (locusAId === locusBId) {
      return { ok: false, reason: 'Select two distinct parent loci for Ohno Exon Shuffling!' };
    }
    const la = FUSION_LOCI.find(l => l.id === locusAId);
    const lb = FUSION_LOCI.find(l => l.id === locusBId);
    const mt = ENERGY_MOTIFS[motifId] || ENERGY_MOTIFS.vm_blueprint;
    if (!la || !lb) return { ok: false, reason: 'Invalid parent loci.' };

    const fid = `FUS_${la.id.slice(0, 3)}_${lb.id.slice(0, 3)}_${mt.id.slice(0, 2).toUpperCase()}`;
    if (parent.customFusions.some(f => f.id === fid)) {
      return { ok: false, reason: `${mt.prefix} ${la.short}⊕${lb.short} is already integrated in this lineage!` };
    }

    const fusion = {
      id: fid,
      name: `${mt.prefix} ${la.short}⊕${lb.short}`,
      parents: `${la.id} ⊕ ${lb.id} · ${mt.label}`,
      anchor: mt.anchor,
      color: mt.color,
      opsecRisk: mt.opsec,
      kcalCost: 75 + (mt.opsec > 0 ? 45 : 20),
      desc: `Synthesized via Ohno Exon Shuffling: fuses ${la.trait} with ${lb.trait} under ${mt.label} (${mt.bonus}). Strictly funded by real dietary substrate + ≤2% coherent core!`
    };

    parent.customFusions.push(fusion);
    parent.re = Math.min(98.5, +(parent.re + 3.2).toFixed(1));
    parent.ce = Math.min(98.8, +(parent.ce + 2.4).toFixed(1));
    parent.etaCat = +(1.0 + 3.8 * Math.pow(parent.ce / 100, 1.1) * Math.pow(parent.re / 100, 0.9)).toFixed(2);
    parent.survPct = Math.min(99.8, +(parent.survPct + 3.5).toFixed(1));
    parent.epoch = getEpochInfo(parent.organs.length + parent.customFusions.length, parent.ce, parent.re);
    return { ok: true, fusion, node: parent };
  }

  function get3DMorphPayload(node = getActiveNode()) {
    const cruc = GENESIS_CRUCIBLES[node.crucibleId] || GENESIS_CRUCIBLES.sharn_dura;
    const anchors = new Set();
    node.organs.forEach(oid => {
      const spec = DE_NOVO_ORGANS.find(o => o.id === oid);
      if (spec) anchors.add(spec.anchor);
    });
    node.customFusions.forEach(f => anchors.add(f.anchor));
    const qKappa = node.qConf < 92 ? +((100 - node.qConf) / 85).toFixed(2) : 0.0;
    return {
      epochNum: node.epoch.num,
      epochColor: node.epoch.color,
      organCount: node.organs.length + node.customFusions.length,
      anchors: Array.from(anchors),
      coherence: node.ce,
      resolution: node.re,
      plane: cruc.plane,
      arcaneKappa: qKappa
    };
  }

  return {
    reset: makeRoot,
    getNodes: () => nodes,
    getActiveNode,
    getCrucibleId: () => activeCrucibleId,
    getCustomEnv: () => customEnv,
    setCrucible,
    setCustomAxis,
    selectNode,
    evolveEpoch,
    synthesizeFusion,
    get3DMorphPayload
  };
}
