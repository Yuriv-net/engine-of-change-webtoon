// =============================================================================
// SARAH EVOLUTION ENGINE v15.0 — REAL MOLECULAR DNA, CODON & PROTEIN ENGINE
// Authentic nucleotide-level molecular evolution running in real time:
//   • 6 Real Human Gene Exon Windows (60 nt = 20 codons each: COL3A1, TP53, UCP1, MBP, CRY1, SPP1)
//   • Full Standard 64-Codon Genetic Code Translation (DNA -> mRNA -> Amino Acids + STOP)
//   • Real Kyte-Doolittle Hydropathy (GRAVY), Net Isoelectric Charge (+q / -q),
//     Aromaticity, Folding Free Energy Estimate (ΔΔG), & Structural Motif Guards
//   • Live Multi-TP53 + Hopfield Proofreading Gate (1.5 W Core purges STOP & Fold-Breakers!)
//   • Directed Nucleotide Evolution Solver (run 100/250 real point mutants live)
//   • Real Exon Chimerization (splice two real human DNA coding windows into 1 fusion protein!)
// =============================================================================

export const CODON_TABLE = {
  TTT:'F', TTC:'F', TTA:'L', TTG:'L', CTT:'L', CTC:'L', CTA:'L', CTG:'L',
  ATT:'I', ATC:'I', ATA:'I', ATG:'M', GTT:'V', GTC:'V', GTA:'V', GTG:'V',
  TCT:'S', TCC:'S', TCA:'S', TCG:'S', CCT:'P', CCC:'P', CCA:'P', CCG:'P',
  ACT:'T', ACC:'T', ACA:'T', ACG:'T', GCT:'A', GCC:'A', GCA:'A', GCG:'A',
  TAT:'Y', TAC:'Y', TAA:'*', TAG:'*', CAT:'H', CAC:'H', CAA:'Q', CAG:'Q',
  AAT:'N', AAC:'N', AAA:'K', AAG:'K', GAT:'D', GAC:'D', GAA:'E', GAG:'E',
  TGT:'C', TGC:'C', TGA:'*', TGG:'W', CGT:'R', CGC:'R', CGA:'R', CGG:'R',
  AGT:'S', AGC:'S', AGA:'R', AGG:'R', GGT:'G', GGC:'G', GGA:'G', GGG:'G'
};

export const KYTE_DOOLITTLE = {
  I: 4.5, V: 4.2, L: 3.8, F: 2.8, C: 2.5, M: 1.9, A: 1.8, G: -0.4, T: -0.7,
  S: -0.8, W: -0.9, Y: -1.3, P: -1.6, H: -3.2, E: -3.5, Q: -3.5, D: -3.5,
  N: -3.5, K: -3.9, R: -4.5, '*': 0.0
};

export const AA_CHARGE = { K: +1, R: +1, H: +0.25, D: -1, E: -1 };
export const COMPLEMENT = { A: 'T', T: 'A', G: 'C', C: 'G' };
export const BASES = ['A', 'T', 'G', 'C'];

export const DNA_GENES = {
  COL3A1: {
    id: 'COL3A1',
    locusId: 'COL3A1',
    name: 'COL3A1 · Type-III Procollagen',
    role: 'Scarless Gly-X-Y Triple Helix',
    color: '#34d399',
    wtSeq: 'GGTCCACCTGGTCCAGCAGGTCCACCAGGTGCTCCTGGTCCACCTGGTAAGCCTGGTCCA',
    guardDesc: 'Every 3rd residue (Gly0,3,6,9,12,15,18) MUST stay Glycine (G) or the collagen triple-helix kinks & triggers UPR/TP53 apoptosis!',
    targetDesc: 'Enrich Proline (P), Lysine (K) & Arginine (R) cross-links without breaking Gly-X-Y.'
  },
  TP53: {
    id: 'TP53',
    locusId: 'TP53',
    name: 'TP53 · Tumor Suppressor Core',
    role: 'DNA-Binding & Multi-Copy Guard',
    color: '#60a5fa',
    wtSeq: 'CGCATGCCAGAGGCTGCTCCCCGCGTGGCCCCTGCACCAGCAGCTCCTACACCGGCGGCC',
    guardDesc: 'DNA-contact Arginines (R0, R7) MUST stay conserved to keep high-fidelity checkpoint surveillance.',
    targetDesc: 'Reduce disordered proline instability & boost positively charged DNA-binding affinity (R/K/H).'
  },
  UCP1: {
    id: 'UCP1',
    locusId: 'UCP1',
    name: 'UCP1 · Brown-Fat Thermogenin',
    role: 'Mitochondrial H⁺ Transmembrane Helix',
    color: '#fb923c',
    wtSeq: 'GTCATCGGCCTGGTCCTGGCCATCTTCGACACCGTGAAGGTCCGCCTGCAGGTCCAGGGC',
    guardDesc: 'Proton-gate Aspartate (D9) MUST stay conserved & transmembrane GRAVY must stay > +0.25 to anchor in the mitochondrial membrane.',
    targetDesc: 'Increase transmembrane hydrophobicity (I/V/L) + proton-shuttle capacity.'
  },
  MBP: {
    id: 'MBP',
    locusId: 'MBP_MYRF',
    name: 'MBP · Myelin Basic Protein',
    role: '105 m/s Axonal Sheath Compaction',
    color: '#22d3ee',
    wtSeq: 'AAGCGCAAGGGCCGCCGCGGCCTGTCCTTCTTCAAGGGCCGCAAGGGCAAGCGCGGCCTG',
    guardDesc: 'Net electrostatic charge MUST stay strongly positive (≥ +5) to clamp negatively charged oligodendrocyte lipid bilayers.',
    targetDesc: 'Maximize basic Arg/Lys (+q) density & aromatic Phe/Tyr membrane anchors.'
  },
  CRY1: {
    id: 'CRY1',
    locusId: 'CRY1_CRY2',
    name: 'CRY1 · Cryptochrome-1 Radical Pair',
    role: '0.000 INERT Quantum Field Sensor',
    color: '#c084fc',
    wtSeq: 'TGGGTCTTCGCCGCCTGGCTGCTGCACCGCTACTGGCTGCAGTTCGGCTACGTCTGGCTG',
    guardDesc: 'The 3-Tryptophan electron-transfer triad (W0, W5, W11) MUST stay intact for quantum radical-pair spin coherence!',
    targetDesc: 'Enrich aromatic π-stacking (W/Y/F) around the FAD pocket to sharpen field sensitivity.'
  },
  SPP1: {
    id: 'SPP1',
    locusId: 'RUNX2_SPP1',
    name: 'SPP1 · Osteopontin Mineral Matrix',
    role: 'Ca²⁺ / Bio-Silica Piezo-Shard Nucleator',
    color: '#fbbf24',
    wtSeq: 'GACAGCGAAGATTCCGTGGACAGTGATGAGGACAGCGGAACCGACGAAGTCGACGATTCT',
    guardDesc: 'Net electrostatic charge MUST stay strongly acidic (≤ -5) to nucleate bio-silica & hydroxyapatite crystals.',
    targetDesc: 'Enrich acidic Asp/Glu (D/E) & phospho-Ser (S) mineral chelation density.'
  }
};

export function translateDNA(seq) {
  let prot = '';
  for (let i = 0; i + 2 < seq.length; i += 3) {
    const c = seq.slice(i, i + 3);
    prot += CODON_TABLE[c] || '?';
  }
  return prot;
}

export function analyzeSequence(seq, geneId) {
  const prot = translateDNA(seq);
  const codons = [];
  for (let i = 0; i + 2 < seq.length; i += 3) codons.push(seq.slice(i, i + 3));

  // Real Kyte-Doolittle GRAVY hydropathy + per-residue hydropathy profile
  const hydroProfile = [];
  let hydroSum = 0, netCharge = 0, aromCount = 0;
  for (const aa of prot) {
    const h = KYTE_DOOLITTLE[aa] ?? 0;
    hydroProfile.push(h);
    hydroSum += h;
    netCharge += (AA_CHARGE[aa] || 0);
    if (aa === 'W' || aa === 'Y' || aa === 'F') aromCount += 1;
  }
  const gravy = +(hydroSum / Math.max(1, prot.length)).toFixed(2);
  const aromPct = +((aromCount / Math.max(1, prot.length)) * 100).toFixed(1);
  const gcCount = (seq.match(/[GC]/g) || []).length;
  const gcPct = +((gcCount / Math.max(1, seq.length)) * 100).toFixed(1);

  // Structural Folding & Multi-TP53 Proofreading Gate
  let purged = false;
  let purgeReason = '';
  let ddg = 0.0; // Estimated folding free energy change (kcal/mol; <= 0 = stabilized, > +2.5 = unfolds!)
  let fitness = 1.0;

  if (prot.includes('*')) {
    purged = true;
    purgeReason = 'NONSENSE STOP CODON (*) — Purged immediately by Multi-TP53 & NMD!';
    ddg = +6.5;
    fitness = 0.0;
  } else if (geneId === 'COL3A1') {
    for (let i = 0; i < prot.length; i += 3) {
      if (prot[i] !== 'G') {
        purged = true;
        purgeReason = `GLY-X-Y TRIPLE-HELIX BREAK at Gly${i + 1} (${prot[i]}) — Purged by UPR & Multi-TP53!`;
        ddg = +4.8;
        break;
      }
    }
    if (!purged) {
      const pCount = (prot.match(/P/g) || []).length;
      const krCount = (prot.match(/[KR]/g) || []).length;
      const dCount = (prot.match(/D/g) || []).length;
      fitness = +(1.0 + (pCount * 1.4 + krCount * 2.0 + dCount * 0.9) / prot.length * 2.2).toFixed(2);
      ddg = +(-0.15 * (pCount + krCount - 7)).toFixed(2);
    }
  } else if (geneId === 'TP53') {
    if (prot[0] !== 'R' || prot[7] !== 'R') {
      purged = true;
      purgeReason = 'DNA-CONTACT ARGININE LOSS (R1/R8) — Oncogenic checkpoint failure purged by 20-copy Multi-TP53!';
      ddg = +5.2;
    } else {
      const proCount = (prot.match(/P/g) || []).length;
      const basicCount = (prot.match(/[RKH]/g) || []).length;
      fitness = +(1.0 + Math.max(0, 7 - proCount) * 0.25 + basicCount * 0.28).toFixed(2);
      ddg = +(-0.18 * (basicCount - 2) + 0.12 * Math.max(0, proCount - 4)).toFixed(2);
    }
  } else if (geneId === 'UCP1') {
    if (prot[9] !== 'D') {
      purged = true;
      purgeReason = 'PROTON-GATE ASP10 LOSS — Mitochondrial uncoupling channel broken; purged by UPR!';
      ddg = +4.4;
    } else if (gravy < 0.25) {
      purged = true;
      purgeReason = `TRANSMEMBRANE ANCHOR LOSS (GRAVY ${gravy} < +0.25) — Protein expelled from lipid bilayer!`;
      ddg = +3.9;
    } else {
      const hde = (prot.match(/[HDE]/g) || []).length;
      fitness = +(1.0 + gravy * 0.95 + hde * 0.22).toFixed(2);
      ddg = +(-0.35 * (gravy - 1.2)).toFixed(2);
    }
  } else if (geneId === 'MBP') {
    if (netCharge < 5.0) {
      purged = true;
      purgeReason = `MYELIN ELECTROSTATIC COLLAPSE (Net Charge ${netCharge.toFixed(1)} < +5) — Sheath de-compaction purged!`;
      ddg = +3.6;
    } else {
      fitness = +(1.0 + (netCharge / prot.length) * 3.8 + (aromPct / 100) * 1.6).toFixed(2);
      ddg = +(-0.14 * (netCharge - 8)).toFixed(2);
    }
  } else if (geneId === 'CRY1') {
    if (prot[0] !== 'W' || prot[5] !== 'W' || prot[11] !== 'W') {
      purged = true;
      purgeReason = 'TRP-TRIAD QUANTUM BREAK (W1/W6/W12) — Radical-pair electron transfer severed; purged!';
      ddg = +4.9;
    } else {
      fitness = +(1.0 + (aromPct / 100) * 4.5 + aromCount * 0.16).toFixed(2);
      ddg = +(-0.22 * (aromCount - 6)).toFixed(2);
    }
  } else { // SPP1
    if (netCharge > -5.0) {
      purged = true;
      purgeReason = `BIOMINERAL CHELATION LOSS (Net Charge ${netCharge.toFixed(1)} > -5) — Ca²⁺/Silica binding failed!`;
      ddg = +3.8;
    } else {
      const serCount = (prot.match(/S/g) || []).length;
      fitness = +(1.0 + (Math.abs(netCharge) / prot.length) * 3.6 + serCount * 0.12).toFixed(2);
      ddg = +(-0.16 * (Math.abs(netCharge) - 8)).toFixed(2);
    }
  }

  return {
    seq, prot, codons, hydroProfile, gravy, netCharge: +netCharge.toFixed(1),
    aromPct, gcPct, ddg, fitness: purged ? 0.0 : fitness, purged, purgeReason
  };
}

export function createMolecularDNAEngine() {
  const sequences = {};
  const wtAnalyses = {};
  Object.values(DNA_GENES).forEach(g => {
    sequences[g.id] = g.wtSeq;
    wtAnalyses[g.id] = analyzeSequence(g.wtSeq, g.id);
  });

  let activeGeneId = 'COL3A1';
  let totalMutantsTested = 0;
  let totalTP53Purged = 0;
  let totalAdaptiveAccepted = 0;
  let lastEditInfo = null;
  let chimeras = [];

  function getGeneState(gid = activeGeneId) {
    const spec = DNA_GENES[gid] || DNA_GENES.COL3A1;
    const cur = analyzeSequence(sequences[spec.id], spec.id);
    const wt = wtAnalyses[spec.id];
    const gainPct = +(((cur.fitness / Math.max(0.01, wt.fitness)) - 1.0) * 100).toFixed(1);
    // Compute mutated base indices vs wild-type for live highlighting & 3D DNA rung colors!
    const diffIdx = [];
    for (let i = 0; i < cur.seq.length; i++) {
      if (cur.seq[i] !== spec.wtSeq[i]) diffIdx.push(i);
    }
    return { spec, cur, wt, gainPct, diffIdx };
  }

  function selectGene(gid) {
    if (DNA_GENES[gid]) activeGeneId = gid;
    return getGeneState(activeGeneId);
  }

  // Click any single nucleotide (0..59) to cycle A->T->G->C and test Multi-TP53 live!
  function mutateBase(baseIndex, forceBase = null) {
    const gid = activeGeneId;
    const oldSeq = sequences[gid];
    const oldAna = analyzeSequence(oldSeq, gid);
    const oldBase = oldSeq[baseIndex];
    const nextBase = forceBase || BASES[(BASES.indexOf(oldBase) + 1) % 4];
    const candSeq = oldSeq.slice(0, baseIndex) + nextBase + oldSeq.slice(baseIndex + 1);
    const candAna = analyzeSequence(candSeq, gid);
    const codonIdx = Math.floor(baseIndex / 3);
    const oldAA = oldAna.prot[codonIdx];
    const newAA = candAna.prot[codonIdx];
    totalMutantsTested += 1;

    if (candAna.purged) {
      totalTP53Purged += 1;
      lastEditInfo = {
        outcome: 'PURGED',
        baseIndex, codonIdx, oldBase, nextBase, oldAA, newAA,
        reason: candAna.purgeReason,
        deltaFit: -oldAna.fitness
      };
      // Multi-TP53 reverts the lethal base cleanly via homologous repair!
      return { accepted: false, purged: true, info: lastEditInfo, state: getGeneState(gid) };
    }

    sequences[gid] = candSeq;
    const isSyn = oldAA === newAA;
    const deltaFit = +(candAna.fitness - oldAna.fitness).toFixed(2);
    if (deltaFit > 0) totalAdaptiveAccepted += 1;
    lastEditInfo = {
      outcome: isSyn ? 'SYNONYMOUS' : (deltaFit > 0 ? 'ADAPTIVE' : 'NEUTRAL'),
      baseIndex, codonIdx, oldBase, nextBase, oldAA, newAA,
      reason: isSyn
        ? `Silent codon edit (${oldSeq.slice(codonIdx*3, codonIdx*3+3)}→${candSeq.slice(codonIdx*3, codonIdx*3+3)}, still ${newAA}).`
        : (deltaFit > 0 ? `Beneficial missense ${oldAA}${codonIdx+1}${newAA}! Fitness +${deltaFit} (ΔΔG ${candAna.ddg} kcal/mol).`
                        : `Tolerated missense ${oldAA}${codonIdx+1}${newAA} (ΔFit ${deltaFit}).`),
      deltaFit
    };
    return { accepted: true, purged: false, info: lastEditInfo, state: getGeneState(gid) };
  }

  // Real Directed Molecular Evolution: test N actual point mutations in active gene!
  function runDirectedEvolution(rounds = 120) {
    const gid = activeGeneId;
    let curSeq = sequences[gid];
    let curAna = analyzeSequence(curSeq, gid);
    let burstPurged = 0;
    let burstSyn = 0;
    let burstAccepts = 0;
    const acceptedEdits = [];

    for (let r = 0; r < rounds; r++) {
      const pos = Math.floor(Math.random() * curSeq.length);
      const oldB = curSeq[pos];
      const newB = BASES[(BASES.indexOf(oldB) + 1 + Math.floor(Math.random() * 3)) % 4];
      const candSeq = curSeq.slice(0, pos) + newB + curSeq.slice(pos + 1);
      const candAna = analyzeSequence(candSeq, gid);
      totalMutantsTested += 1;

      if (candAna.purged) {
        burstPurged += 1;
        totalTP53Purged += 1;
      } else {
        const ci = Math.floor(pos / 3);
        if (candAna.prot[ci] === curAna.prot[ci]) burstSyn += 1;
        if (candAna.fitness > curAna.fitness + 0.005) {
          acceptedEdits.push(`${curAna.prot[ci]}${ci + 1}${candAna.prot[ci]}`);
          curSeq = candSeq;
          curAna = candAna;
          burstAccepts += 1;
          totalAdaptiveAccepted += 1;
        }
      }
    }

    sequences[gid] = curSeq;
    return {
      rounds, burstPurged, burstSyn, burstAccepts,
      acceptedEdits: acceptedEdits.slice(0, 8),
      state: getGeneState(gid)
    };
  }

  // Real Exon Chimerization: physically splice 5'-half of Gene A + 3'-half of Gene B -> real translated chimeric protein!
  function spliceRealExons(geneAId, geneBId) {
    if (geneAId === geneBId) return { ok: false, reason: 'Pick two distinct real gene exons to splice!' };
    const seqA = sequences[geneAId];
    const seqB = sequences[geneBId];
    if (!seqA || !seqB) return { ok: false, reason: 'Unknown gene.' };
    // Splice exact codon boundary (first 30 nt of A + last 30 nt of B = 60 nt chimera)
    const chimSeq = seqA.slice(0, 30) + seqB.slice(30, 60);
    const prot = translateDNA(chimSeq);
    if (prot.includes('*')) return { ok: false, reason: 'Chimeric splice introduced a premature STOP codon — purged by Multi-TP53!' };
    let hydro = 0, q = 0;
    for (const aa of prot) { hydro += (KYTE_DOOLITTLE[aa] ?? 0); q += (AA_CHARGE[aa] || 0); }
    const chim = {
      id: `${geneAId.slice(0,3)}_${geneBId.slice(0,3)}_${chimeras.length + 1}`,
      name: `${geneAId}[1-10] ⊕ ${geneBId}[11-20]`,
      seq: chimSeq,
      prot,
      gravy: +(hydro / prot.length).toFixed(2),
      netCharge: +q.toFixed(1)
    };
    chimeras.unshift(chim);
    if (chimeras.length > 4) chimeras.pop();
    return { ok: true, chimera: chim };
  }

  function resetGene(gid = activeGeneId) {
    if (DNA_GENES[gid]) sequences[gid] = DNA_GENES[gid].wtSeq;
    return getGeneState(gid);
  }

  // Map 12 base-pair rungs on the 3D DNA Double-Helix directly to the active gene's real nucleotides!
  function get3DHelixColors() {
    const st = getGeneState(activeGeneId);
    const diffSet = new Set(st.diffIdx);
    const colors = [];
    for (let i = 0; i < 12; i++) {
      const basePos = i * 5;
      const b = st.cur.seq[basePos] || 'G';
      const mutated = diffSet.has(basePos) || diffSet.has(basePos + 1) || diffSet.has(basePos + 2);
      if (mutated) colors.push(0xe879f9); // Violet-magenta glow on evolved adaptive rungs!
      else colors.push((b === 'A' || b === 'T') ? 0xe2b15b : 0x4cc4ab);
    }
    return {
      colors,
      purgedFlash: lastEditInfo && lastEditInfo.outcome === 'PURGED'
    };
  }

  return {
    getActiveGeneId: () => activeGeneId,
    selectGene,
    getGeneState,
    mutateBase,
    runDirectedEvolution,
    spliceRealExons,
    resetGene,
    getChimeras: () => chimeras,
    getTotals: () => ({ totalMutantsTested, totalTP53Purged, totalAdaptiveAccepted }),
    get3DHelixColors
  };
}
