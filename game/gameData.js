// =============================================================================
// ZERO SIGNATURE — ENGINE OF CHANGE: BIO-SURVIVAL ROGUELIKE & WEBTOON RPG
// gameData.js — Complete Webtoon Archive (Ep 1–13 · 103 Panels), Character Cast,
// Story Campaign Encounters, Crucible Bosses, Sharn Larder, Alchemy Recipes,
// Genetic Upgrades, De Novo Organs, Efficiency Drift Whispers & Achievements
// =============================================================================

export const WEBTOON_EPISODES = [
  { id: 'ep01', num: 1, season: 1, title: 'Bimodal', ch: 'Prologue & Ch 1', panels: 8, cover: '../assets/ep01/panel_01.jpg', url: '../episodes/ep01.html', summary: '1:30 AM basement electrophoresis shear, ozone tear, and waking beside a bone-dry scorch ring in Sharn’s Cogsgate slag.' },
  { id: 'ep02', num: 2, season: 1, title: 'Effluent & Iron', ch: 'Ch 1–2', panels: 8, cover: '../assets/ep02/panel_01.jpg', url: '../episodes/ep02.html', summary: 'First steps into Lower Dura’s freezing rain, encountering Warforged rigger Rivet and surviving on sheer grit.' },
  { id: 'ep03', num: 3, season: 1, title: 'Syr-Kael & Sulfur', ch: 'Ch 2', panels: 8, cover: '../assets/ep03/panel_01.jpg', url: '../episodes/ep03.html', summary: 'Meeting Cyran alchemist Maren Dask and testing Eberron’s bizarre local chemistry against Earth first principles.' },
  { id: 'ep04', num: 4, season: 1, title: 'The Cold Larder', ch: 'Ch 2–3', panels: 8, cover: '../assets/ep04/panel_01.jpg', url: '../episodes/ep04.html', summary: 'Counting every copper piece for herring and broth while Sarah’s changing metabolism demands real calories.' },
  { id: 'ep05', num: 5, season: 1, title: 'Waste Streams & Kael-Ash', ch: 'Ch 3', panels: 8, cover: '../assets/ep05/panel_06.jpg', url: '../episodes/ep05.html', summary: 'Master Drev’s gnome shop, sky-blue copper mud chemistry, and Maren’s pink crystal test.' },
  { id: 'ep06', num: 6, season: 1, title: 'Sarah Brassen', ch: 'Ch 3–4', panels: 8, cover: '../assets/ep06/panel_05.jpg', url: '../episodes/ep06.html', summary: 'Forger Cobb’s wax seal, Sharn tariff patrolmen bursting through the door, and Pell’s clean-booted runner.' },
  { id: 'ep07', num: 7, season: 1, title: 'Brine, Lye & Chestnut Shells', ch: 'Ch 4', panels: 8, cover: '../assets/ep07/panel_02.jpg', url: '../episodes/ep07.html', summary: 'Kip’s steaming lye sabotage burns Sarah’s left forearm; currier lime, betrayal, and slipping the net.' },
  { id: 'ep08', num: 8, season: 1, title: 'Blue Flame in the Roots', ch: 'Ch 4–5', panels: 8, cover: '../assets/ep08/panel_05.jpg', url: '../episodes/ep08.html', summary: 'Five hundred feet over the chasm, blinding blue vael spirit fire, and a brutal iron-collared oak spoke brawl.' },
  { id: 'ep09', num: 9, season: 1, title: 'Vela’s Kiln & Red Rouge', ch: 'Ch 5', panels: 8, cover: '../assets/ep09/panel_03.jpg', url: '../episodes/ep09.html', summary: 'Lower Northedge sunlight, Vela’s cherry-red annealing kiln, and unwinding the bandage to reveal smooth scarless skin.' },
  { id: 'ep10', num: 10, season: 1, title: 'Storm-Beacons & Letters', ch: 'Ch 5', panels: 8, cover: '../assets/ep10/panel_01.jpg', url: '../episodes/ep10.html', summary: 'Twelve brass storm-beacons, hemp-and-oak winch physics, phonetic Common drills, and meeting scrivener Lorin.' },
  { id: 'ep11', num: 11, season: 1, title: 'Midnight Ink & Morgrave', ch: 'Ch 5', panels: 8, cover: '../assets/ep11/panel_03.jpg', url: '../episodes/ep11.html', summary: 'Six pale-green drops blooming instant velvet midnight ink, a mud-cornered Morgrave notice, and Lorin’s startled silence.' },
  { id: 'ep12', num: 12, season: 1, title: 'Casein-Lime & Iron Stairs', ch: 'Ch 5 Finale', panels: 8, cover: '../assets/ep12/panel_06.jpg', url: '../episodes/ep12.html', summary: 'Cooper Hask’s weeping 40-gallon casks, rail-less exterior iron stairs in the gale, and burning the old High Walls pass.' },
  { id: 'ep13', num: 13, season: 2, title: 'The Map & The Climb', ch: 'Ch 6 · S2 Premiere', panels: 7, cover: '../assets/ep13/panel_07.jpg', url: '../episodes/ep13.html', summary: 'Healed palms at dawn, Maren’s four-box charcoal map, brine-clarified amber resin, and 400 wet cliff treads over the abyss.' }
];

export const CHARACTERS = {
  sarah: { id: 'sarah', name: 'Sarah Brennan', alias: 'Sarah Brassen', role: 'Bioinformatics Alchemist', img: '../assets/chars/sarah_sharn.jpg', earthImg: '../assets/chars/sarah.jpg', color: '#4cc4ab' },
  maren: { id: 'maren', name: 'Maren Dask', alias: 'Dara Holst', role: 'Cyran Guild Alchemist & Partner', img: '../assets/chars/maren.jpg', color: '#e2b15b' },
  rivet: { id: 'rivet', name: 'Rivet', alias: 'Cogsgate Rigger', role: 'Warforged Dockworker', img: '../assets/chars/rivet.jpg', color: '#74b3f0' },
  master_drev: { id: 'master_drev', name: 'Master Drev', alias: 'Bench Landlord', role: 'Gnome Workshop Master', img: '../assets/chars/master_drev.jpg', color: '#fb923c' },
  kip: { id: 'kip', name: 'Kip', alias: 'Shop Rat', role: 'Spiteful Apprentice & Informant', img: '../assets/chars/kip.jpg', color: '#e05a52' },
  pell: { id: 'pell', name: 'Pell', alias: 'Lower Dura Broker', role: 'Enclave Fixer', img: '../assets/chars/pell.jpg', color: '#c4a8ff' },
  runner: { id: 'runner', name: 'Clean-Booted Runner', alias: 'Pell’s Hound', role: 'Tracker & Collector', img: '../assets/chars/clean_booted_runner.jpg', color: '#f43f5e' },
  vela: { id: 'vela', name: 'Vela', alias: 'Northedge Glazier', role: 'Kiln Master & Shelter', img: '../assets/chars/vela.jpg', color: '#fbbf24' },
  lorin: { id: 'lorin', name: 'Lorin', alias: 'Ink Cubby', role: 'Half-Elf Scrivener', img: '../assets/chars/lorin.jpg', color: '#38bdf8' },
  fence: { id: 'fence', name: 'Gnome Fence', alias: 'Forger Cobb’s Desk', role: 'Enclave Paper & Seal Broker', img: '../assets/chars/gnome_fence.jpg', color: '#a78bfa' }
};

export const LARDER_SHOP = [
  {
    id: 'herring',
    name: 'Pickled Sharn Herring',
    icon: '🐟',
    costSp: 2,
    tag: 'DHA · Myelin Fuel',
    desc: '+22 Food · +18 DHA Myelin stock · Fuels high-speed nerve wiring & 1.4 Hz sleep replay.',
    effect: { food: 22, dha: 24, protein: 12, vitc: 4 }
  },
  {
    id: 'pottage',
    name: 'Salt-Pork & Marrow Broth',
    icon: '🍲',
    costSp: 3,
    tag: 'Collagen · Zero-Scar Mass',
    desc: '+34 Food · +30 Protein/Glycine · Pays real structural mass for zero-scar wound rebuilds.',
    effect: { food: 34, protein: 32, dha: 6, vitc: 5 }
  },
  {
    id: 'sauerkraut',
    name: 'Pickled Cabbage & Rose-Hip Tea',
    icon: '🫖',
    costSp: 2,
    tag: 'Ascorbate · Anti-Stall',
    desc: '+14 Food · +45 Vit-C · Unblocks collagen cross-linking & restores warm calm (-8 Drift).',
    effect: { food: 14, vitc: 45, drift: -8, stress: -10 }
  },
  {
    id: 'maren_dinner',
    name: 'Shared Hearth Supper w/ Maren',
    icon: '🔥',
    costSp: 4,
    tag: 'Pack Core · Anti-Drift',
    desc: '+26 Food · -22 Efficiency Drift · +14 Maren Trust · Anchors your PNN Iron Core.',
    effect: { food: 26, protein: 16, vitc: 14, drift: -22, trust: 14, stress: -18 }
  },
  {
    id: 'reagent_pack',
    name: 'Raw Salvage Reagents Bundle',
    icon: '⚗️',
    costSp: 3,
    tag: 'Potash · Copper · Brine',
    desc: '+3 Raw Reagents for the Sharn Alchemy Bench to synthesize high-margin compounds.',
    effect: { reagents: 3 }
  },
  {
    id: 'clean_papers',
    name: 'Fresh Waxed Enclave Slip',
    icon: '📜',
    costSp: 9,
    tag: 'OpSec Scrub',
    desc: '-28 Suspicion · Resets tariff patrols & cools House Jorasco scrutiny.',
    effect: { suspicion: -28 }
  }
];

export const ALCHEMY_RECIPES = [
  {
    id: 'kael_ash',
    name: 'Kael-Ash Blue Copper Flux',
    ep: 'Ep 5',
    icon: '💎',
    img: '../assets/ep05/panel_06.jpg',
    reagentCost: 2,
    foodCost: 6,
    payoutSp: 11,
    evoXp: 18,
    suspicionAdd: 4,
    desc: 'Exothermic green foam precipitated into velvety sky-blue copper mud. Lamp-wright Tova pays top silver.',
    consumable: null
  },
  {
    id: 'midnight_ink',
    name: 'Velvet Midnight Gall-Ink',
    ep: 'Ep 11',
    icon: '🖋️',
    img: '../assets/ep11/panel_03.jpg',
    reagentCost: 2,
    foodCost: 5,
    payoutSp: 13,
    evoXp: 24,
    suspicionAdd: 6,
    desc: 'Six pale-green ferrous sulfate drops blooming murky acorn tannin into razor-crisp iron-gall ink for Lorin.',
    consumable: null
  },
  {
    id: 'casein_lime',
    name: 'Ash-Camouflaged Casein-Lime',
    ep: 'Ep 12',
    icon: '🪣',
    img: '../assets/ep12/panel_03.jpg',
    reagentCost: 3,
    foodCost: 8,
    payoutSp: 16,
    evoXp: 20,
    suspicionAdd: 5,
    desc: 'Waterproof milk-curd & slaked lime croze mortar that seals weeping 40-gallon oak casks bone-dry.',
    consumable: null
  },
  {
    id: 'amber_varnish',
    name: 'Brine-Clarified Amber Varnish',
    ep: 'Ep 13',
    icon: '🍯',
    img: '../assets/ep13/panel_05.jpg',
    reagentCost: 3,
    foodCost: 7,
    payoutSp: 18,
    evoXp: 26,
    suspicionAdd: 4,
    desc: 'Saturated boiling salt-brine flocculation strips bilge fouling into crystal-clear luthier resin.',
    consumable: null
  },
  {
    id: 'vael_flask',
    name: 'Vael Spirit Blue-Fire Flask',
    ep: 'Ep 8',
    icon: '🔥',
    img: '../assets/ep08/panel_05.jpg',
    reagentCost: 2,
    foodCost: 4,
    payoutSp: 0,
    evoXp: 14,
    suspicionAdd: 2,
    desc: 'Combat gadget! Shatter during any ambush or boss fight to blind attackers & cut incoming trauma by 65%.',
    consumable: 'vaelFlasks'
  },
  {
    id: 'rock_oil_vial',
    name: 'Anhydrous Rock-Oil Cloak Vial',
    ep: 'Canon',
    icon: '🛢️',
    img: '../assets/ep09/panel_04.jpg',
    reagentCost: 2,
    foodCost: 4,
    payoutSp: 0,
    evoXp: 16,
    suspicionAdd: -4,
    desc: 'OpSec gadget! Silences stray Siberys whine & gives +40% wider safe band during Brass-Rod Audits.',
    consumable: 'oilVials'
  }
];

export const GENETIC_UPGRADES = [
  {
    id: 'tp53_cnv',
    locus: 'TP53 · 17p13.1',
    name: 'TP53 Multi-Copy Purge (3×→5×)',
    icon: '🧬',
    maxLvl: 3,
    xpCost: 30,
    proteinReq: 15,
    kcalUpkeep: 2,
    mThCost: 0.0,
    desc: 'Zero tolerated error debt. Slashes toxin/radiation damage & boosts Bio-Triage purge speed by +35%/lvl.',
    effects: { detoxMult: 0.35, integrityMax: 8 }
  },
  {
    id: 'col3a1_vmem',
    locus: 'COL3A1 + GJA1',
    name: 'Zero-Scar Bioelectric Rebuild',
    icon: '🩹',
    maxLvl: 3,
    xpCost: 28,
    proteinReq: 20,
    kcalUpkeep: 3,
    mThCost: 0.3,
    desc: 'Rebuilds cuts and lye burns back to smooth original dermis overnight (+40% heal rate, 0 permanent scar debt).',
    effects: { healMult: 0.40 }
  },
  {
    id: 'mbp_myelin',
    locus: 'MBP · Exon-2',
    name: 'Hyper-Myelin Conduction (105 m/s)',
    icon: '⚡',
    maxLvl: 3,
    xpCost: 34,
    dhaReq: 18,
    kcalUpkeep: 3,
    mThCost: 0.4,
    desc: 'Accelerates nerve impulse speed toward 105 m/s — literally slows down time in 0.30s Reflex Parry mini-games!',
    effects: { myelinMs: 22 }
  },
  {
    id: 'ucp1_furnace',
    locus: 'UCP1 · Brown Fat',
    name: 'Demand-Driven Inner Furnace',
    icon: '🔥',
    maxLvl: 3,
    xpCost: 26,
    proteinReq: 10,
    kcalUpkeep: 4,
    mThCost: 0.6,
    desc: 'Shrugs off freezing Sharn rain & Arctic cold (+45% cold immunity), but raises thermal bleed if uncloaked.',
    effects: { coldResist: 0.45 }
  },
  {
    id: 'nrf2_liver',
    locus: 'NFE2L2 · Nrf2',
    name: 'Glutathione Liver Clean-Up Wave',
    icon: '🛡️',
    maxLvl: 3,
    xpCost: 30,
    proteinReq: 14,
    kcalUpkeep: 2,
    mThCost: 0.2,
    desc: 'Rapidly shatters potash lye, heavy metals, and Red Queen biotoxins during triage and street ambushes.',
    effects: { toxinResist: 0.40 }
  },
  {
    id: 'acan_pnn',
    locus: 'ACAN · CSPG-PNN',
    name: 'Iron Core PNN Identity Shield',
    icon: '🧠',
    maxLvl: 3,
    xpCost: 32,
    dhaReq: 14,
    kcalUpkeep: 1,
    mThCost: 0.0,
    desc: 'Locks autobiographical identity against Efficiency Drift (-35% drift gain) & cuts Cortical Gear switching lag.',
    effects: { driftResist: 0.35, gearLagCut: 0.35 }
  },
  {
    id: 'phase_cloak',
    locus: 'Dielectric Sheath',
    name: 'Active Phase-Cancel Cloak',
    icon: '🕶️',
    maxLvl: 3,
    xpCost: 38,
    dhaReq: 16,
    kcalUpkeep: 2,
    mThCost: -1.8,
    desc: 'Compresses external arcane dipole toward 0.000 INERT — widens Brass-Rod Audit safe window & hides exotic organs!',
    effects: { stealthBonus: 1.8 }
  },
  {
    id: 'cry4_antenna',
    locus: 'CRY4 + Fe3O4',
    name: 'Magnetite-Collagen Planar Antenna',
    icon: '📡',
    maxLvl: 3,
    xpCost: 42,
    proteinReq: 18,
    kcalUpkeep: 3,
    mThCost: 1.4,
    desc: 'Couples cleanly to Syrania/Lamannia/Irian/Fernia carrier waves (+35% Planar Tuner harvest, +mTh signature risk!).',
    effects: { planarBonus: 0.35 }
  }
];

export const DE_NOVO_ORGAN_CRAFT = [
  { id: 'thermo_furnace', name: 'Thermochemical Toxin Furnace', icon: '🌋', xpCost: 55, mTh: 1.2, desc: 'Converts absorbed toxins directly into usable ATP warmth (+25% Fernia/Toxin mastery).' },
  { id: 'electrocyte_cap', name: 'Myocyte-Myelin Burst Capacitor', icon: '⚡', xpCost: 60, mTh: 1.5, desc: 'Stores bioelectric charge for instant emergency Reflex Slow-Mo & planar discharge shielding.' },
  { id: 'apatite_matrix', name: 'Apatite Compression Bone Matrix', icon: '🦴', xpCost: 55, mTh: 0.5, desc: 'Ceramic-reinforced trabecular struts (-35% kinetic blunt/fall trauma in Sharn & Khyber).' },
  { id: 'cryptobiotic_seal', name: 'Cryptobiotic Stasis Membrane', icon: '❄️', xpCost: 65, mTh: 0.2, desc: 'Turns AMPK Famine Stall into a protective hibernation shield — survive 0-food days & Mournland Mist!' }
];

// =============================================================================
// CAMPAIGN & CRUCIBLE ENCOUNTERS (Powered by All 13 Webtoon Episodes + Engine)
// =============================================================================
export const CAMPAIGN_ENCOUNTERS = [
  // ACT I — SHARN LOWER DURA (WEBTOON EPISODES 1–8)
  {
    id: 'act1_shear',
    act: 1,
    day: 1,
    ep: 'ep01',
    title: '1:30 AM — The Bimodal Shear',
    location: 'University Sub-Basement → Cogsgate Slag',
    panel: '../assets/ep01/panel_02.jpg',
    altPanel: '../assets/ep01/panel_03.jpg',
    speaker: 'sarah',
    recommendedGear: 'research',
    tag: 'PROLOGUE · EP 01',
    quote: '“Cold bit through wet denim at my knees before I remembered having legs. Black glass. Five slow seconds on the side button. Not even a dead-battery icon.”',
    body: 'A 14.9 kV electrophoresis discharge folded the cinderblock basement sideways and dumped you beside a bone-dry scorch ring in freezing Sharn gravel. Your phone is dead. Your pulse is strangely calm at 56 BPM—and a quiet 1.50 W hum sits inside your cells, reading 0.000 INERT.',
    choices: [
      {
        label: 'Assess vitals & map the vertical skyline first',
        gear: 'research',
        hint: '🔬 Deep Research · +20 Evo XP · Calm baseline',
        outcome: 'You check pupils, pulse, and breath before standing. Rain sheets off mile-high sandstone towers. The One Pivot locks in silently: survive as yourself, not a statistic.',
        delta: { xp: 20, stress: -5, food: -4 }
      },
      {
        label: 'Grab an iron pipe & scout the slag alley fast',
        gear: 'kinetic',
        hint: '⚔️ Kinetic · +15 Evo XP · +4 Sp salvage · +6 Stress',
        outcome: 'Muscle memory snaps online. You salvage four loose brass fittings from a collapsed culvert before the rain turns your fingers numb.',
        delta: { xp: 15, silver: 4, stress: 6, food: -6 }
      },
      {
        label: 'Pocket the dead phone & hail the towering metal dockworker',
        gear: 'humanity',
        hint: '🔥 Humanity · Meet Rivet · +10 Trust · -6 Drift',
        outcome: 'Warforged rigger Rivet watches you without blinking, tosses you an oiled scrap of canvas against the drizzle, and points toward the dry stairs of Lower Dura.',
        delta: { xp: 14, trust: 10, drift: -6, food: -3 }
      }
    ]
  },
  {
    id: 'act1_kael_ash',
    act: 1,
    day: 4,
    ep: 'ep05',
    title: 'Master Drev’s Line & Kael-Ash',
    location: 'Lower Dura · Gnome Workshop',
    panel: '../assets/ep05/panel_06.jpg',
    speaker: 'maren',
    recommendedGear: 'research',
    tag: 'ALCHEMY · EP 05',
    quote: '“Maren hovered the pink crystal rod over the lamp-slop jar—pale rose blush—while Kip peered from behind the lime tubs with narrow eyes.”',
    body: 'Cyran alchemist Maren Dask splits bench rent with you behind Master Drev’s chalk line. Your exothermic blue copper-mud filtration beats guild yield by 40%—which is great for groceries, and dangerous if Kip starts asking why a “border junior” works this fast.',
    choices: [
      {
        label: 'Throttle output & sell clean blue flux to Lamp-Wright Tova',
        gear: 'social',
        hint: '🎭 Social Warfare · +12 Sp · +2 Suspicion · +22 XP',
        outcome: 'You deliberately smudge two test jars and pace your handoff like an exhausted apprentice. Tova pays eleven crisp silvers and asks no questions.',
        delta: { silver: 12, suspicion: 2, xp: 22, food: -8 }
      },
      {
        label: 'Push full exothermic yield & pocket the extra profit',
        gear: 'research',
        hint: '🔬 Deep Research · +20 Sp · +12 Suspicion · +28 XP',
        outcome: 'The sapphire precipitate sparkles under the loupe. Huge payout—but Kip spots the clean separation and whispers near the doorway.',
        delta: { silver: 20, suspicion: 12, xp: 28, food: -10, drift: 5 }
      },
      {
        label: 'Split the bench haul evenly & buy Maren hot pottage',
        gear: 'humanity',
        hint: '🔥 Humanity · +9 Sp · +14 Trust · -10 Drift · +18 Food',
        outcome: 'Maren scoffs at first, then eats half the pot in silence. Two pairs of eyes watching one locked oak door beats twice the coin.',
        delta: { silver: 9, trust: 14, drift: -10, food: 18, xp: 18 }
      }
    ]
  },
  {
    id: 'act1_tariff_audit',
    act: 1,
    day: 7,
    ep: 'ep06',
    title: 'Sarah Brassen & The Tariff Raid',
    location: 'Master Drev’s Workshop · Door Kicked Open',
    panel: '../assets/ep06/panel_05.jpg',
    speaker: 'fence',
    recommendedGear: 'social',
    tag: 'MINI-GAME · BRASS-ROD AUDIT · EP 06',
    quote: '“Three Sharn tariff patrolmen burst into Drev’s shop. The sour corporal pressed a rose-tinted testing crystal close to Sarah’s wrist while scanning the freshly waxed enclave slip.”',
    body: 'Forger Cobb’s red-waxed slip for “Sarah Brassen” sits in the corporal’s thumb—and an arcane testing-rod hovers two inches from your pulse! If your bio-field spikes past 5.0 mTh or your heart rate betrays you, you end up in a Jorasco interrogation cellar.',
    minigame: {
      type: 'audit',
      title: 'BRASS-ROD & PINK CRYSTAL AUDIT',
      subtitle: 'Hold/Release breath to clamp pulse & stay strictly inside 0.000 INERT (< 5.0 mTh)!',
      difficulty: 1.0,
      durationSec: 10
    },
    choices: [
      {
        label: '🫀 Face the Brass-Rod Audit (Live Stealth Mini-Game!)',
        gear: 'social',
        hint: 'PLAY MINI-GAME · Pass: -12 Suspicion, +35 XP, +8 Sp',
        launchMiniGame: true
      },
      {
        label: 'Bribe the corporal quietly with 10 Silvers before he scans',
        gear: 'social',
        costSp: 10,
        hint: 'Costs 10 Sp · Skip audit · +4 Suspicion',
        outcome: 'Ten silvers slide beneath the ledger board. He pockets the rod without touching your wrist—expensive, and Pell’s runner down the alley saw the handoff.',
        delta: { silver: -10, suspicion: 4, xp: 14 }
      }
    ]
  },
  {
    id: 'act1_lye_sabotage',
    act: 1,
    day: 10,
    ep: 'ep07',
    title: 'Boiling Lye & Chestnut Shells',
    location: 'Lower Dura Workshop · Sabotage!',
    panel: '../assets/ep07/panel_02.jpg',
    speaker: 'kip',
    recommendedGear: 'kinetic',
    tag: 'MINI-GAME · 1.55W BIO-TRIAGE · EP 07',
    quote: '“A brass collar smashed the steaming potash lye bowl straight across Sarah’s bare left forearm—alkali biting through skin before the ceramic hit the stones.”',
    body: 'Kip rigged the collar—and two roasted chestnut shells on his apron prove it. Caustic potash is saponifying your forearm tissue right now while stress cortisol spikes! Pilot your hard-capped 1.55 W bio-energy core + real protein/Vit-C reserves to neutralize the burn without scarring or triggering an AMPK famine crash!',
    minigame: {
      type: 'triage',
      title: '1.55 W EMERGENCY BIO-TRIAGE',
      subtitle: 'Route finite bio-energy pips to stop Caustic Lye Burn, Toxin Shock & Cortisol Surge!',
      hazards: ['burn', 'toxin', 'cortisol'],
      difficulty: 1.0,
      durationSec: 12
    },
    choices: [
      {
        label: '🔥 Pilot the 1.55 W Core (Live Organ Triage Mini-Game!)',
        gear: 'kinetic',
        hint: 'PLAY MINI-GAME · Zero-Scar Heal + 40 Evo XP!',
        launchMiniGame: true
      }
    ]
  },
  {
    id: 'act1_blue_flame',
    act: 1,
    day: 13,
    ep: 'ep08',
    title: 'Blue Flame in the Roots',
    location: '500 ft Below Lower Dura · Collapsed Conduit',
    panel: '../assets/ep08/panel_05.jpg',
    speaker: 'runner',
    recommendedGear: 'kinetic',
    tag: 'ACT I BOSS · 0.30s REFLEX PARRY · EP 08',
    quote: '“Blinding blue-white vael spirit fire exploded across wet flagstones as Pell’s Clean-Booted Runner lunged through the smoke with an iron-capped belaying pin!”',
    body: 'Kip sold you out for a flipped copper. You’re cornered beneath sweating iron conduits 500 feet above the mist with a 3-lb oak spoke in your grip. Your evolved myelin nerve conduction speed (`m/s`) literally governs how slow the runner’s blade moves across your vision!',
    minigame: {
      type: 'reflex',
      title: '0.30s MYELIN REFLEX PARRY',
      subtitle: 'Hit SPACE / STRIKE inside the glowing green nerve-window! Higher Myelin widens time!',
      rounds: 3,
      difficulty: 1.05,
      enemyName: 'Pell’s Clean-Booted Runner'
    },
    choices: [
      {
        label: '⚡ Drop Off the Step & Parry (Live 0.30s Reflex Mini-Game!)',
        gear: 'kinetic',
        hint: 'PLAY MINI-GAME · Survive Act I Climax · +55 XP · Unlock Act II!',
        launchMiniGame: true
      }
    ]
  },

  // ACT II — LOWER NORTHEDGE & THE CLIMB (WEBTOON EPISODES 9–13 + SHARN DEPTHS)
  {
    id: 'act2_vela_kiln',
    act: 2,
    day: 16,
    ep: 'ep09',
    title: 'Vela’s Kiln & The Unscarred Arm',
    location: 'Lower Northedge · Limestone Glazier Shed',
    panel: '../assets/ep09/panel_03.jpg',
    speaker: 'vela',
    recommendedGear: 'humanity',
    tag: 'ACT II · EP 09',
    quote: '“You unwind Kip’s stained bandage beside the cherry-red annealing kiln—revealing completely smooth, glossy pale-pink new skin where third-degree lye burn sat forty-eight hours ago.”',
    body: 'Vela’s pale amber feline eyes catch the red rouge streak on the sill—and Maren stares from your flawless forearm back to her own plum-purple bruise. The repairable-vs-mortal asymmetry just stepped into the lamplight.',
    choices: [
      {
        label: 'Stay honest with Maren behind bolted oak & share candlelit pottage',
        gear: 'humanity',
        hint: '🔥 Humanity · +18 Trust · -18 Drift · +25 XP · +16 Food',
        outcome: 'Maren sets her spoon down hard, curses in Cyran dock-slang, and swears on the locked door that neither of you walks alone. Your PNN Iron Core steadies.',
        delta: { trust: 18, drift: -18, xp: 25, food: 16 }
      },
      {
        label: 'Run Stokes’-Law red-rouge polishing batches for Vela’s kiln',
        gear: 'research',
        hint: '🔬 Deep Research · +18 Sp · +28 XP · +2 Reagents',
        outcome: 'Fine steel flour oxidizes on hot iron into velvet optical rouge. Vela slides eighteen silvers across the plank and asks zero personal questions.',
        delta: { silver: 18, xp: 28, reagents: 2, food: -8 }
      },
      {
        label: 'Wrap the healthy forearm anyway & practice faking pain wince',
        gear: 'social',
        hint: '🎭 Social Warfare · -14 Suspicion · +22 XP · +8 Drift',
        outcome: 'Clean tradecraft: nobody outside this shed knows how fast you rebuild. Still, keeping a mask up even beside the kiln leaves a cold hollow behind your ribs.',
        delta: { suspicion: -14, xp: 22, drift: 8, food: -5 }
      }
    ]
  },
  {
    id: 'act2_lorin_morgrave',
    act: 2,
    day: 20,
    ep: 'ep11',
    title: 'Midnight Ink & The Morgrave Flyer',
    location: 'Lower Northedge · Lorin’s Ink Cubby',
    panel: '../assets/ep11/panel_03.jpg',
    speaker: 'lorin',
    recommendedGear: 'social',
    tag: 'ALCHEMY & OPSEC · EP 11',
    quote: '“Six pale-green drops into murky brown acorn-water bloomed instant velvet midnight ink—and Lorin froze dead mid-knot, staring wide-eyed at how fast you read the Morgrave docket.”',
    body: 'Half-elf scrivener Lorin is thrilled by your iron-gall ink—until you accidentally read cramped Brelish ligatures three times faster than a “border compounder” should. A mud-cornered Morgrave University lecture flyer sits on his scrap crate.',
    choices: [
      {
        label: 'Manually throttle speech, mispronounce a book-word & deflect',
        gear: 'social',
        hint: '🎭 Social Warfare · -10 Suspicion · +14 Sp · +30 XP',
        outcome: 'You deliberately stumble over “stone-naphtha” and rub your eyes like you’ve been up since dawn. Lorin relaxes, pays fourteen silvers, and gifts you the Morgrave notice.',
        delta: { suspicion: -10, silver: 14, xp: 30, food: -5 }
      },
      {
        label: 'Swap midnight ink directly for Morgrave planar physics pamphlets',
        gear: 'research',
        hint: '🔬 Deep Research · +45 Evo XP · Unlocks Planar Compiler Clues! · +6 Suspicion',
        outcome: 'Inside the marginalia you spot Syrania sky-tower carrier frequencies (`1.65 THz`) and dragonshard impedance notes—your bio-lattice wakes up hungry.',
        delta: { xp: 45, suspicion: 6, compilerBoost: 1, food: -6 }
      }
    ]
  },
  {
    id: 'act2_climb_400',
    act: 2,
    day: 24,
    ep: 'ep13',
    title: 'Four Hundred Wet Stone Treads',
    location: 'Sharn Cliff-Face · 600 ft Over Syrania Abyss',
    panel: '../assets/ep13/panel_07.jpg',
    speaker: 'maren',
    recommendedGear: 'kinetic',
    tag: 'MINI-GAME · SYRANIA PLANAR TUNER · EP 13',
    quote: '“Four hundred wet cliff stairs bolted into sheer sandstone with only a rusted cable—and Sharn’s Syrania Manifest Zone singing at 1.65 THz straight through your molars.”',
    body: 'High above Lower Northedge, Sharn’s buoyant Syrania sky-flux saturates the wet wind! If you match your bio-lattice impedance dial cleanly to `1.65 THz`, you can harvest clean kinetic-piezo lift without tripping Pennes Bioheat or glowing to Upper-Tier wards!',
    minigame: {
      type: 'planar',
      zoneId: 'syrania_sharn',
      title: 'SYRANIA MANIFEST ZONE IMPEDANCE TUNER',
      subtitle: 'Track the shifting 1.65 THz carrier wave to harvest planar flux WITHOUT thermal overheat!',
      difficulty: 1.0,
      durationSec: 12
    },
    choices: [
      {
        label: '📡 Tune to Sharn’s Syrania Flux (Live Planar Tuner Mini-Game!)',
        gear: 'research',
        hint: 'PLAY MINI-GAME · Harvest Planar Adaptation + 50 Evo XP!',
        launchMiniGame: true
      },
      {
        label: 'Clamp Q_conf → 99.9% & climb strictly on muscle & iron will',
        gear: 'kinetic',
        hint: '⚔️ Kinetic · 0.000 INERT Stealth · -12 Food · +22 XP · +12 Sp',
        outcome: 'Zero planar leakage. Your calves burn like hot wire, and you reach the upper terrace cold, soaked, and completely invisible to every ward-stone on the spire.',
        delta: { food: -12, xp: 22, silver: 12, suspicion: -6 }
      }
    ]
  },
  {
    id: 'act2_jorasco_boss',
    act: 2,
    day: 28,
    ep: 'ep12',
    title: 'House Jorasco Pink-Crystal Sweep',
    location: 'Middle Dura Bridge Checkpoint · High-Alert Audit',
    panel: '../assets/ep12/panel_06.jpg',
    speaker: 'maren',
    recommendedGear: 'social',
    tag: 'ACT II BOSS · JORASCO CRYSTAL AUDIT',
    quote: '“A silver-trimmed House Jorasco diagnostician blocks the narrow bridge stair with a calibrated twin-prong brass rod. ‘Wrist out, citizen. Plague screening.’”',
    body: 'This is no bored tariff corporal—this is a real Dragonmarked diagnostician sweeping for unregulated bio-anomaly and unlicensed healing! Your active mutations & high `mTh` signature make the rod buzz like an angry hornet unless you snap perfect Phase-Cloak control!',
    minigame: {
      type: 'audit',
      title: 'HOUSE JORASCO MASTER AUDIT (BOSS)',
      subtitle: 'High-sensitivity crystal! Keep dipole < 5.0 mTh & heart rate inside mortal human range!',
      difficulty: 1.45,
      durationSec: 13
    },
    choices: [
      {
        label: '🫀 Step Up to the Diagnostician (BOSS Audit Mini-Game!)',
        gear: 'social',
        hint: 'PLAY BOSS MINI-GAME · Pass: -25 Suspicion · +65 XP · Unlock Act III!',
        launchMiniGame: true
      }
    ]
  },

  // ACT III — THE EXTREME CRUCIBLES & MILLENNIUM ENDGAME (ENGINE DEEP-TIME)
  {
    id: 'act3_red_queen',
    act: 3,
    day: 35,
    ep: 'ep02',
    title: 'Crucible I — The Red Queen Bilge Blight',
    location: 'Lower Dura Flooded Cisterns · Mutagenic Outbreak',
    panel: '../assets/ep02/panel_06.jpg',
    speaker: 'rivet',
    recommendedGear: 'research',
    tag: 'CRUCIBLE BOSS · RED QUEEN TRIAGE',
    quote: '“The spore-cloud adapts mid-breath—every time your immune system locks onto its outer coat, it sheds a fresh antigenic shell.”',
    body: 'A Khyber-tainted bilge blight has rolled through Cogsgate, dropping mortal laborers in hours. Rivet hauls survivors onto dry iron grates while you dive in to sample the live vector. Pilot your 1.55 W engine against an actively mutating pathogen!',
    minigame: {
      type: 'triage',
      title: 'RED QUEEN PATHOGEN ARMS RACE',
      subtitle: 'Pathogen jumps antigens mid-run! Balance TP53 DNA Purge, Nrf2 Liver Detox & Core Heat!',
      hazards: ['blight', 'toxin', 'hypoxia', 'cortisol'],
      difficulty: 1.4,
      durationSec: 14
    },
    choices: [
      {
        label: '🧬 Enter the Blight & Out-Evolve It (Crucible Bio-Triage!)',
        gear: 'research',
        hint: 'PLAY CRUCIBLE · +75 Evo XP · +25 Sp · +16 Trust',
        launchMiniGame: true
      }
    ]
  },
  {
    id: 'act3_fernia_foundry',
    act: 3,
    day: 42,
    ep: 'ep09',
    title: 'Crucible II — The 85°C Fernia Foundry',
    location: 'Ashblack Industrial Core · Volcanic Manifest Zone',
    panel: '../assets/ep09/panel_02.jpg',
    speaker: 'vela',
    recommendedGear: 'kinetic',
    tag: 'CRUCIBLE BOSS · FERNIA 4.05 THz',
    quote: '“Volcanic Fernia flux slams the furnace floor at 4.05 THz and 260 Watts peak—one half-second of detuning turns your own fascia into steam.”',
    body: 'Inside the deep foundry manifest zone, ambient planar heat can forge your bio-energetic lattice into Tier-4 mastery—or trigger catastrophic Wild Magic thermal backlash. Lock onto the ferocious 4.05 THz Fernia wave without crossing the 41°C bioheat redline!',
    minigame: {
      type: 'planar',
      zoneId: 'fernia_fire',
      title: 'FERNIA VOLCANIC IMPEDANCE CRUCIBLE (BOSS)',
      subtitle: '4.05 THz high-energy carrier! Stay locked on-phase or Pennes Bioheat redlines!',
      difficulty: 1.45,
      durationSec: 14
    },
    choices: [
      {
        label: '🌋 Step Into the Fernia Flux (BOSS Planar Tuner!)',
        gear: 'research',
        hint: 'PLAY BOSS MINI-GAME · +85 Evo XP · Unlock Deep-Time Roads!',
        launchMiniGame: true
      }
    ]
  },
  {
    id: 'act3_khyber_ambush',
    act: 3,
    day: 50,
    ep: 'ep08',
    title: 'Crucible III — Shadow of The Twelve',
    location: 'High Spire Skybridge · Midnight Intercept',
    panel: '../assets/ep08/panel_06.jpg',
    speaker: 'runner',
    recommendedGear: 'kinetic',
    tag: 'CRUCIBLE BOSS · 0.30s LETHAL INTERCEPT',
    quote: '“Three arcane-backed strike hounds drop from the fog-line simultaneously—cold iron chains, paralytic darts, and a live null-ward lantern.”',
    body: 'Someone connected the dots between your spotless blood-assays and impossible recovery timelines. You have four seconds on wet flagstones over a thousand-foot drop. Everything you wired into your myelin, bones, and reflexes comes down to five lethal beats!',
    minigame: {
      type: 'reflex',
      title: 'THE TWELVE INTERCEPT — 5-BEAT GAUNTLET',
      subtitle: 'Parry all 5 high-velocity strikes! Vael Flasks & Hyper-Myelin give huge advantages!',
      rounds: 5,
      difficulty: 1.45,
      enemyName: 'Twelve-Chartered Hunter Team'
    },
    choices: [
      {
        label: '⚔️ Break the Encirclement (BOSS Reflex Gauntlet!)',
        gear: 'kinetic',
        hint: 'PLAY BOSS MINI-GAME · +95 Evo XP · Advance to The Millennium Horizon!',
        launchMiniGame: true
      }
    ]
  },
  {
    id: 'act3_millennium',
    act: 3,
    day: 60,
    ep: 'ep13',
    title: 'THE ONE PIVOT — Age 21 → 1,021',
    location: 'Deep-Time Horizon · Above the Towers of Sharn',
    panel: '../assets/hero_rail.jpg',
    speaker: 'sarah',
    recommendedGear: 'humanity',
    tag: 'FINAL CHOICE · MILLENNIUM DIVERGENCE',
    quote: '“Centuries stretch forward like lit rails through the mist. Your cells can outlast empires—if you don’t optimize away the woman who started walking in the rain.”',
    body: 'Your closed-loop bio-energetic engine reaches full Stage-4 maturity (`γ → 0.999`). The cold optimizing voice in the back of your skull offers one final shortcut—amputate mortal grief and become pure thermodynamic perfection—OR lock your Iron Core and choose one of the **Three Deep-Time Roads**.',
    choices: [
      {
        label: '🕶️ Road A — Null-Organism Ghost (κ = 0.000 · Eternal Invisible Architect)',
        gear: 'social',
        hint: 'PURE BIOLOGY + STEALTH VICTORY · Undetectable by every House & Plane',
        ending: 'road_a'
      },
      {
        label: '✨ Road B — Bio-Arcane Resonator (Planar Master · Syrania/Irian/Fernia)',
        gear: 'research',
        hint: 'BIO-ARCANE VICTORY · Living transducer bridging Earth science & Eberron magic',
        ending: 'road_b'
      },
      {
        label: '🌌 Road C — Astral-Thermodynamic Symbiont (88% mtDNA Capture · Pack Core)',
        gear: 'humanity',
        hint: 'SOVEREIGN HUMANITY VICTORY · Immortal body, unbroken 21-year-old heart',
        ending: 'road_c'
      }
    ]
  }
];

// Procedural / Endless Sharn & Expedition Event Pool
export const ENDLESS_EVENTS = [
  {
    id: 'end_winter',
    ep: 'ep04',
    title: 'Freezing Lower Dura Squall (4°C)',
    location: 'Lower Dura Rooftops',
    panel: '../assets/ep04/panel_03.jpg',
    speaker: 'maren',
    recommendedGear: 'kinetic',
    tag: 'WEATHER CRISIS',
    quote: '“Rain turns to sleet off the iron gutters. Every calorie you burn just to keep fingers moving comes straight out of tomorrow’s repair budget.”',
    body: 'Ambient temperature plunges to 4°C. Without an evolved Inner Furnace or warm broth, AMPK stalls cellular repair to keep your core alive.',
    choices: [
      { label: 'Fire up Inner Furnace & push through the rain', gear: 'kinetic', hint: 'Heavy Food drain · +22 XP · +8 Sp salvage', delta: { food: -18, xp: 22, silver: 8 } },
      { label: 'Enter low-burn AMPK Stasis behind bolted shutters', gear: 'research', hint: 'Conserves Food (-4) · +12 XP · -6 Stress', delta: { food: -4, xp: 12, stress: -6 } },
      { label: 'Split coal & hot broth with Maren', gear: 'humanity', hint: '-4 Sp · -14 Drift · +10 Trust · +12 Food', costSp: 4, delta: { silver: -4, drift: -14, trust: 10, food: 12, xp: 14 } }
    ]
  },
  {
    id: 'end_audit',
    ep: 'ep06',
    title: 'Surprise Pink-Crystal Street Check',
    location: 'Bridge Toll Gate',
    panel: '../assets/ep06/panel_04.jpg',
    speaker: 'fence',
    recommendedGear: 'social',
    tag: 'LIVE AUDIT',
    quote: '“Toll sergeant taps a brass rod against the iron rail. ‘Hold there—new directive from Upper Dura.’”',
    body: 'A random arcane sweep catches you mid-errand! Snap your confinement shield clean and keep your heart rate looking bored and tired.',
    minigame: { type: 'audit', title: 'SURPRISE STREET CRYSTAL CHECK', subtitle: 'Stay below 5.0 mTh and clamp pulse calm!', difficulty: 1.15, durationSec: 10 },
    choices: [{ label: '🫀 Pass the Crystal Check (Live Mini-Game!)', gear: 'social', hint: 'PLAY MINI-GAME · -14 Suspicion · +30 XP', launchMiniGame: true }]
  },
  {
    id: 'end_ambush',
    ep: 'ep08',
    title: 'Daask Alley Shakedown',
    location: 'Shadowed Viaduct Steps',
    panel: '../assets/ep08/panel_02.jpg',
    speaker: 'runner',
    recommendedGear: 'kinetic',
    tag: 'LIVE AMBUSH',
    quote: '“Two heavy shadows step off the wet grate blocking the stair rail. ‘Coin bag or broken ribs, little alchemist.’”',
    body: 'Steel flashes in the fog. Time to test what your myelin sheaths and iron-collared oak spoke are worth!',
    minigame: { type: 'reflex', title: 'VIADUCT AMBUSH — 0.30s PARRY', subtitle: 'Nail the myelin timing window!', rounds: 3, difficulty: 1.15, enemyName: 'Daask Bruisers' },
    choices: [
      { label: '⚡ Fight Back (Live Reflex Mini-Game!)', gear: 'kinetic', hint: 'PLAY MINI-GAME · +14 Sp loot · +36 XP', launchMiniGame: true },
      { label: 'Toss 7 Silvers & slip down the laundry chute', gear: 'social', costSp: 7, hint: '-7 Sp · Zero injury · -4 Suspicion', delta: { silver: -7, suspicion: -4, xp: 12 } }
    ]
  },
  {
    id: 'end_poison',
    ep: 'ep07',
    title: 'Caustic Reagent Rupture',
    location: 'Bench Emergency',
    panel: '../assets/ep07/panel_05.jpg',
    speaker: 'master_drev',
    recommendedGear: 'research',
    tag: 'LIVE BIO-TRIAGE',
    quote: '“A cracked stoneware carboy hisses sulfurous vapor and splashes caustic slag across your sleeve!”',
    body: 'Route your 1.55 W pilot core fast before liver detox stalls or scar-glue sets in!',
    minigame: { type: 'triage', title: 'BENCH CHEMICAL SPILL TRIAGE', subtitle: 'Route bio-energy pips to purge toxin & rebuild tissue!', hazards: ['burn', 'toxin', 'cortisol'], difficulty: 1.2, durationSec: 11 },
    choices: [{ label: '🔥 Pilot 1.55 W Triage (Live Mini-Game!)', gear: 'research', hint: 'PLAY MINI-GAME · +34 XP · +2 Reagents salvaged', launchMiniGame: true }]
  },
  {
    id: 'end_planar',
    ep: 'ep10',
    title: 'Storm-Beacon Planar Surge',
    location: 'High-Tier Brass Array',
    panel: '../assets/ep10/panel_01.jpg',
    speaker: 'vela',
    recommendedGear: 'research',
    tag: 'LIVE PLANAR TUNER',
    quote: '“Twelve brass storm-beacons hum in unison as an Irian/Syrania squall rolls over the towers.”',
    body: 'Rare chance to tune your magnetite-collagen lattice to pure high-altitude planar flux!',
    minigame: { type: 'planar', zoneId: 'irian_radiant', title: 'IRIAN STORM-BEACON RESONANCE', subtitle: 'Track the 3.15 THz carrier wave without overheating!', difficulty: 1.2, durationSec: 11 },
    choices: [{ label: '📡 Siphon the Surge (Live Planar Tuner!)', gear: 'research', hint: 'PLAY MINI-GAME · +42 XP · +12 Sp', launchMiniGame: true }]
  },
  {
    id: 'end_hearth',
    ep: 'ep11',
    title: 'Quiet Lamplight & Cold Tea',
    location: 'Vela’s Kiln Loft · Behind Bolted Oak',
    panel: '../assets/ep11/panel_06.jpg',
    speaker: 'maren',
    recommendedGear: 'humanity',
    tag: 'PACK CORE ANCHOR',
    quote: '“Maren leans against the warm brick, arms folded, half-scoffing before handing you the last mug of spiced cider. ‘You’ve been staring at that ledger like a counting-house clerk for six hours, Sarah.’”',
    body: 'A rare unhurried evening. Staying recognizably human is active maintenance—not passive default.',
    choices: [
      { label: 'Drop the armor, laugh, eat warm food & sleep deep', gear: 'humanity', hint: '🔥 Humanity · -24 Drift · +16 Trust · +18 Food · +18 Integrity', delta: { drift: -24, trust: 16, food: 18, integrity: 18, stress: -20, xp: 16 } },
      { label: 'Stay up till 3 AM running 400× blood microscopy instead', gear: 'research', hint: '🔬 Deep Research · +40 Evo XP · +12 Drift · -8 Trust', delta: { xp: 40, drift: 12, trust: -8, food: -10 } }
    ]
  }
];

export const DRIFT_WHISPERS = [
  { threshold: 35, text: 'INTERNAL AUDIT: Social politeness latency costs 11.4% conversational throughput. Consider trimming small talk.' },
  { threshold: 55, text: 'OPTIMIZATION NOTICE: Shared meals introduce asymmetric caloric loss (-14% weekly glycogen). Solo rationing yields higher survival margin.' },
  { threshold: 75, text: 'CRITICAL DRIFT PROPOSAL: Emotional tether to mortal companion [MAREN DASK] creates predictable tactical vulnerability. Recommend gradual detachment.' },
  { threshold: 90, text: 'SOVEREIGNTY CLIFF: Human affective noise interferes with optimal survival computation. One switch disables grief permanently.' }
];

export const ACHIEVEMENTS = [
  { id: 'first_audit', icon: '🫀', name: '0.000 INERT Ghost', desc: 'Pass a Brass-Rod or House Jorasco Audit with clean stealth.' },
  { id: 'perfect_parry', icon: '⚡', name: '0.30s Untouchable', desc: 'Clear a Myelin Reflex Parry mini-game with zero hits taken.' },
  { id: 'zero_scar', icon: '🩹', name: 'Zero-Scar Architect', desc: 'Ace a 1.55 W Emergency Bio-Triage without hitting AMPK crash.' },
  { id: 'planar_lock', icon: '📡', name: 'Manifest Resonator', desc: 'Achieve ≥ 85% lock in a Planar Impedance Tuner session.' },
  { id: 'alchemist', icon: '⚗️', name: 'Kael-Ash Alchemist', desc: 'Synthesize 3+ compounds at the Sharn Alchemy Bench in one run.' },
  { id: 'codon_splicer', icon: '🧬', name: 'Forearm Sandbox', desc: 'Splice live 60-nt DNA codons or forge a De Novo Organ.' },
  { id: 'iron_core', icon: '🔥', name: 'Iron Core Unbroken', desc: 'Reach the Millennium Horizon with Efficiency Drift under 25%.' },
  { id: 'custom_you', icon: '🪪', name: 'Subject Forged', desc: 'Launch a run playing as your own custom Subject Forge profile.' },
  { id: 'webtoon_reader', icon: '📖', name: 'Chronicle Keeper', desc: 'Open the built-in Painterly Webtoon Archive during a run.' },
  { id: 'crucible_victor', icon: '🏆', name: 'Engine of Change', desc: 'Conquer the full Campaign or Crucible Boss Rush!' }
];
