# Sarah Evolution Engine v27.0 — The One Pivot & Closed-Loop Bio-Energetic Genome Framework

This document binds the **Sarah Evolution Engine** interactive simulator (`sarah-evolution-engine/`) directly into the *Engine of Change [Eberron]* narrative, scientific, and mathematical framework (`SEED_STATE_2`, `DOSSIER_Sarah`, `EVOLUTION_ENGINE_SCIENTIFIC_ARCHITECTURE`, and `EVOLUTION_AND_MAGIC_MATHEMATICAL_ARCHITECTURE`).

---

## 0. The Foundational Evolutionary Thesis — The One Pivot

Everything that separates Sarah Brennan from a normal biological human flows from **one single logical turning point**:

| Dimension | Normal Biological Human (`γ = 0.38`) | Sarah Brennan (`γ → 0.999`) |
| :--- | :--- | :--- |
| **Core Objective** | **Propagate the Species** — reproduce and conserve calories; the adult body is disposable once offspring are raised because eternal repair costs far more energy than making new humans. | **Propagate THIS Exact Self Through Time** — keep one continuous body and adult mind intact across decades and centuries. |
| **Cell Errors & Aging** | Tolerates accumulating DNA/cellular errors after reproduction (aging & senescence are energy-saving trade-offs). | **Ruthless Error Pruning** (`TP53` 3×–5× CNV + `TERT` pulsed control) — every broken or drifting cell must be detected and destroyed immediately; zero tolerated error debt. |
| **Wounds & Scars** | **Cheap Fast Scar Patch** — slams collagen across a wound to stop bleeding today, leaving permanent structural scar debt. | **Complete Zero-Scar Rebuild** (`COL3A1` + `GJA1` Vmem bioelectric blueprint) — heals every scar back to original tissue architecture, paid strictly by real food calories and amino acids. |
| **Brain & Identity** | **Environment-Locked Adult Brain** — plastic in childhood to learn one environment, then locks rigid in adulthood to save energy. | **Controlled Lifelong Plasticity + Guarded Adult Core** (`BDNF` + `ACAN` PNN shields) — must keep adapting across centuries *without* losing her adult point of view or being swayed/overwritten by external forces. |
| **Energy & Control Architecture** | Minimum adult upkeep; calories directed toward survival to breeding age and raising offspring. | **98–99% Real Food ATP + 1–2% Bio-Energy Integrity Control** — real food pays 100% of structural mass and bulk repair work, while the 1–2% bio-energy layer supplies the thermodynamic information/error-pruning headroom that normal evolution refuses to fund. |

In **v27.0**, this single pivot is executable directly inside [`sarahGeneticProfile.js`](sarahGeneticProfile.js) (`setPersistencePivot(pct)` + `pivotAnalysis`), visualized at 60fps in [`sarahMicroTheater.js`](sarahMicroTheater.js) (`⚖️ The One Pivot` split-screen animation from Age 20 → 80), and wired interactively into both **✨ Easy Visual** mode and **🔬 Science Lab (13)** Tab 13.

---

## 1. Hard Biophysical & Narrative Invariants (Enforced in Code)

| Invariant | Canon Source | Enforced In |
| :--- | :--- | :--- |
| **Dual-Source Metabolism (98–99% Food / 1–2% Astral)** | `SEED_STATE_2`, `sci_arch.md` §3.5 | `sarahGeneticProfile.js`, `sarahEvoEngine.js`, `sarahSubjects.js` (`pilotW` clamped strictly `≤ 2.00%` of Mifflin-St Jeor active wattage) |
| **Strict Conservation of Mass (`0.000 g` Free Mass)** | `SEED_STATE_2`, `sci_arch.md` §3.5 & §7 Bridge 5 | All 21 mapped loci declare explicit food `kcal/d` and molecular substrates (Glycine/Proline/Vit-C, Herring DHA, Heme Iron, Bio-Silica); adiabatic $E=mc^2$ (`0.96–1.92 ng/d`) never synthesizes bulk tissue |
| **Zero-Signature Stealth (`Regime I · κ = 0.000`)** | `SEED_STATE_2`, `evo_magic_math.md` §5.1 | Chapters 1–46 read `0.000 INERT` on pink crystals & brass rods (`120.3×` Landauer DNA proofreading headroom, zero external arcane dipole) |
| **Magic Activation Gate & Wild Magic Protocol Errors** | `SEED_STATE_2` (Hidden Cosmology #5) | `sarahGeneticProfile.js` (`exposureGate` + `morgraveCompiler`): reading spellbooks alone cannot wake Sarah's doped lattice; uncompiled exposure causes high Wild Magic protocol error risk until Morgrave spellcraft + Copper/Byeshk/Shard compiler bridges compile |
| **Fluid Rim / Immutable Iron Core (No Efficiency Drift)** | `DOSSIER_Sarah` §3, `sci_arch.md` §3.4 | `ACAN` / `CSPG-PNN` (`15q26.1`) + Tab 10 `sarahChronos.js` + Tab 12 `sarahSynthesis.js` (4 Cortical-Biological Gears + Pack-Core Humanity anchor) |

---

## 2. How Sarah's DNA, Bioenergy & Magic Evolve Through Time (`sarahGeneticProfile.js`)

| Stage | Time Window | Biological & Genomic Mechanism | Bioenergy & Magic State |
| :--- | :--- | :--- | :--- |
| **Stage 0** | Day 0 (Earth) | Unmodified `46,XX + 16,569 bp mtDNA` human genome (`γ = 0.38`, Disposable Soma) | `0.00 W` Astral · Normal scarring & aging |
| **Stage 1** | Days 1–180 (Ch 1–14) | **Epigenetic Remodeling** (`H3K27ac` / CpG switches — **zero DNA sequence edits**, 100% reversible) | `1.50 W` (`1.43%`) cellular doping in `MT-CO1`/`MT-ATP6` & chromatin shells · **Regime I** (`0.000 INERT`) |
| **Stage 2** | Months 6–36 (Ch 15–46+) | **Somatic CNV & Splice Amplification** (`TP53` 2×→3×, `COL3A1` 2.4×, `MBP` Exon-2 → 105 m/s, `mtDNA` expansion) | `1.55 W` · 400× clean blood smear · 4 Cortical Gears · **Regime I** (`0.000 INERT`) |
| **Stage 3** | Years 3–25 (Tier 3–4) | **2 mm Forearm Germinal Sandbox** (`AID` somatic hypermutation + `ADAR` RNA editing + Multi-TP53 purge → exosome export; drives live nucleotide evolution in `sarahDNA.js`) | Exposure Gate + Morgrave Compiler → **Regime II** ($P_{\text{net}} = P_{\text{harvest}} - Q_{\text{backlash}}$, $S_{\text{crystal}} = (\kappa/0.14)^2$) |
| **Stage 4** | Years 25–1,000+ (Millennium) | **De Novo Organogenesis & Road Divergence** (`TP53` up to 5× CNV, `Pulsed TERT` Bio Age ~22 yr, `2,800 mtDNA/cell`) | Diverges across **Road A (Null-Organism `κ=0.000`)**, **Road B (Bio-Arcane Resonator · Regime III Tier-5 Planar Impedance: Syrania / Fernia / Irian / Dolurrh)**, or **Road C (Astral-Thermodynamic Symbiont · 88% mtDNA capture)** |

---

## 3. Unified Simulator Module Matrix (Visual Mode + 13 Science Lab Tabs)

| Mode / Tab | Module(s) | Canon Pillar & Live Coupling |
| :--- | :--- | :--- |
| **✨ Easy Visual Mode** | `sarahMicroTheater.js`, `index.html` | Zero-jargon default view with 6 live 60fps animated scenes (**⚖️ The One Pivot**, Healing a Cut, Freezing Storm, Fighting Poison, Dodging Attack, No Food 48h), interactive **One-Pivot Slider & 4 Forced Consequences**, 8 plain-English DNA Power buttons, and 3 animated trade-off meters |
| **Story Bar (Lv 1–7)** | `index.html` (`MILESTONES`, Ch 2 → Ch 41–46) | Spoiler-safe chapter progression syncing traits, repair presets, 3D camera, and `sarahGeneticProfile.syncToStoryMilestone()` |
| **1–2. Evolve & Body/Larder** | `sarah3d.js`, `sarahEvoEngine.js` | Living 3D WebGL body (`1×→12×` Cell/DNA), repair biophysics, AMPK cold stall, 12-locus somatic evolution |
| **3–5. Mind, Crisis & Triad** | `sarahBrain3D.js`, `sarahAudio.js`, `sarahAutonomous.js` | 3D sagittal brain, 1.4 Hz SWR replay, Dentate Gyrus neurogenesis, vagal LQR, autonomous Sharn life-loop |
| **6–8. Math, Genesis & DNA** | `sarahGenesis.js`, `sarahLandscape.js`, `sarahDNA.js` | COBRApy/Brian2/LQR lab, Wrightian Fitness Landscape, Ohno Exon Shuffling, 60-nt 64-codon molecular DNA editor |
| **9–11. Ecology, Chronos & Arcane** | `sarahEcology.js`, `sarahChronos.js`, `sarahArcane.js` | Red Queen arms race, Holobiont microbiome, 1,000-year longevity & PNN identity, 4 Bio-Arcane transducer organelles |
| **12. Unified Crucible** | `sarahSynthesis.js` | **7-Domain Grand Unified Organism Radar** (Body/DNA, `46,XX+E`, Mind/PNN, Energy, Bio-Arcane, Ecology, 1000y) + 4 Cortical Gears + 5 Crucible Trials |
| **13. Genetic Profile (v27.0)** | `sarahGeneticProfile.js` | Master **46,XX + mtDNA** One-Pivot & Bio-Energetic Deep-Time Evolution Lab with Gene → Cell Function → Organ cascade, one-click **Sync Entire Framework**, and PNG/JSON & `#s=...` Share URL export |
| **Subject Forge & Dossier** | `sarahSubjects.js`, `sarahDossier.js` | Mifflin-St Jeor generic human simulator (`46,XX`/`46,XY`) + shareable Field Dossier PNG exporter |
