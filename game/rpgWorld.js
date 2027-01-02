// =============================================================================
// ENGINE OF CHANGE: SHARN CHRONICLES — rpgWorld.js
// Complete 6-District Explorable Sharn World, NPCs, Quests, Dialogue Trees,
// Patrols, Loot Chests, Items, Alchemy Recipes, Enemies & All 13 Webtoon Episodes
// =============================================================================

export const TILE = 48;

export const WEBTOON_EPISODES = [
  { id: 'ep01', num: 1, season: 1, title: 'Bimodal', ch: 'Prologue & Ch 1', panels: 8, cover: '../assets/ep01/panel_01.jpg', url: '../episodes/ep01.html', summary: '1:30 AM electrophoresis shear and waking beside a dry scorch ring in Cogsgate.' },
  { id: 'ep02', num: 2, season: 1, title: 'Effluent & Iron', ch: 'Ch 1–2', panels: 8, cover: '../assets/ep02/panel_01.jpg', url: '../episodes/ep02.html', summary: 'Freezing Lower Dura rain and meeting Warforged rigger Rivet.' },
  { id: 'ep03', num: 3, season: 1, title: 'Syr-Kael & Sulfur', ch: 'Ch 2', panels: 8, cover: '../assets/ep03/panel_01.jpg', url: '../episodes/ep03.html', summary: 'Cyran alchemist Maren Dask and testing Eberron chemistry.' },
  { id: 'ep04', num: 4, season: 1, title: 'The Cold Larder', ch: 'Ch 2–3', panels: 8, cover: '../assets/ep04/panel_01.jpg', url: '../episodes/ep04.html', summary: 'Counting every copper for herring and broth to feed a changing metabolism.' },
  { id: 'ep05', num: 5, season: 1, title: 'Waste Streams & Kael-Ash', ch: 'Ch 3', panels: 8, cover: '../assets/ep05/panel_06.jpg', url: '../episodes/ep05.html', summary: 'Master Drev’s bench, sky-blue copper mud, and Maren’s pink crystal test.' },
  { id: 'ep06', num: 6, season: 1, title: 'Sarah Brassen', ch: 'Ch 3–4', panels: 8, cover: '../assets/ep06/panel_05.jpg', url: '../episodes/ep06.html', summary: 'Forger Cobb’s wax seal, Sharn tariff patrolmen, and Pell’s runner.' },
  { id: 'ep07', num: 7, season: 1, title: 'Brine, Lye & Chestnut Shells', ch: 'Ch 4', panels: 8, cover: '../assets/ep07/panel_02.jpg', url: '../episodes/ep07.html', summary: 'Kip’s steaming lye sabotage and slipping the Lower Dura net.' },
  { id: 'ep08', num: 8, season: 1, title: 'Blue Flame in the Roots', ch: 'Ch 4–5', panels: 8, cover: '../assets/ep08/panel_05.jpg', url: '../episodes/ep08.html', summary: '500 feet above the chasm: blinding blue vael spirit fire and an oak-spoke brawl.' },
  { id: 'ep09', num: 9, season: 1, title: 'Vela’s Kiln & Red Rouge', ch: 'Ch 5', panels: 8, cover: '../assets/ep09/panel_03.jpg', url: '../episodes/ep09.html', summary: 'Lower Northedge sunlight, Vela’s kiln, and smooth scarless new skin.' },
  { id: 'ep10', num: 10, season: 1, title: 'Storm-Beacons & Letters', ch: 'Ch 5', panels: 8, cover: '../assets/ep10/panel_01.jpg', url: '../episodes/ep10.html', summary: 'Brass storm-beacons, phonetic Common drills, and scrivener Lorin.' },
  { id: 'ep11', num: 11, season: 1, title: 'Midnight Ink & Morgrave', ch: 'Ch 5', panels: 8, cover: '../assets/ep11/panel_03.jpg', url: '../episodes/ep11.html', summary: 'Instant velvet midnight gall-ink and a mud-cornered Morgrave lecture notice.' },
  { id: 'ep12', num: 12, season: 1, title: 'Casein-Lime & Iron Stairs', ch: 'Ch 5 Finale', panels: 8, cover: '../assets/ep12/panel_06.jpg', url: '../episodes/ep12.html', summary: 'Sealing Cooper Hask’s weeping casks and climbing exterior iron stairs in the gale.' },
  { id: 'ep13', num: 13, season: 2, title: 'The Map & The Climb', ch: 'Ch 6 · S2 Premiere', panels: 7, cover: '../assets/ep13/panel_07.jpg', url: '../episodes/ep13.html', summary: 'Healed palms, Maren’s four-box map, amber resin, and 400 wet cliff treads.' }
];

export const PORTRAITS = {
  sarah: '../assets/chars/sarah.jpg',
  maren: '../assets/chars/maren.jpg',
  rivet: '../assets/chars/rivet.jpg',
  drev: '../assets/chars/master_drev.jpg',
  kip: '../assets/chars/kip.jpg',
  pell: '../assets/chars/pell.jpg',
  runner: '../assets/chars/clean_booted_runner.jpg',
  vela: '../assets/chars/vela.jpg',
  lorin: '../assets/chars/lorin.jpg',
  fence: '../assets/chars/gnome_fence.jpg'
};

export const ITEMS = {
  herring: { id: 'herring', name: 'Pickled Sharn Herring', icon: '🐟', price: 3, desc: '+32 Food/Stamina & +18 HP. Rich in myelin DHA.' },
  broth: { id: 'broth', name: 'Marrow & Salt-Pork Broth', icon: '🍲', price: 5, desc: '+45 Food/Stamina & +45 HP. Fuels zero-scar tissue rebuild.' },
  tea: { id: 'tea', name: 'Rose-Hip & Cabbage Tea', icon: '🫖', price: 4, desc: '+20 HP, -12 Drift & clears Poison/Burn in combat.' },
  reagent: { id: 'reagent', name: 'Raw Salvage Reagents', icon: '⚗️', price: 4, desc: 'Potash, copper filings & brine used at alchemy benches.' },
  vael_flask: { id: 'vael_flask', name: 'Vael Blue-Fire Flask', icon: '🔥', price: 9, desc: 'Combat throwable: 36 Fire DMG + Blinds enemy for 2 turns!' },
  oil_vial: { id: 'oil_vial', name: 'Rock-Oil Cloak Vial', icon: '🛢️', price: 8, desc: 'Drops Arcane Signature near 0.000 INERT for 45s & cools guard cones.' },
  oak_spoke: { id: 'oak_spoke', name: 'Iron-Collared Oak Spoke', icon: '🏏', price: 14, weaponAtk: 6, desc: 'Weapon (+6 ATK). Balanced weight from Cogsgate cart-wrights.' },
  byeshk_bar: { id: 'byeshk_bar', name: 'Byeshk-Tipped Pry-Rod', icon: '⚔️', price: 28, weaponAtk: 13, desc: 'Weapon (+13 ATK). Bites through arcane wards & Khyber blight.' }
};

export const ALCHEMY_FORMULAS = [
  { id: 'brew_kael', name: 'Kael-Ash Blue Flux', reagents: 2, silver: 14, xp: 24, desc: 'Sell clean sky-blue copper precipitate to lamp-wrights (+14 Sp, +24 XP).' },
  { id: 'brew_ink', name: 'Velvet Midnight Gall-Ink', reagents: 2, silver: 18, xp: 30, desc: 'Instant iron-gall ink for Lorin & Morgrave clerks (+18 Sp, +30 XP).' },
  { id: 'brew_vael', name: 'Vael Blue-Fire Flask', reagents: 2, giveItem: 'vael_flask', xp: 18, desc: 'Craft 1 Vael Fire-Flask for blinding ambushes & bosses.' },
  { id: 'brew_oil', name: 'Rock-Oil Cloak Vial', reagents: 2, giveItem: 'oil_vial', xp: 18, desc: 'Craft 1 Rock-Oil Cloak Vial to slip past pink-crystal patrols.' }
];

export const ENEMIES = {
  daask_thug: {
    id: 'daask_thug', name: 'Lower Dura Alley Bruiser', title: 'Daask Enforcer',
    hp: 58, atk: 11, xp: 32, silver: 9, portrait: PORTRAITS.kip, bg: '../assets/ep08/panel_02.jpg',
    moves: [
      { name: 'Iron Knuckle Swing', dmg: 11, msg: 'swings a heavy iron knuckle toward your ribs!' },
      { name: 'Shove into Wet Stone', dmg: 14, msg: 'lunges low to slam you into the slick cobbles!' }
    ]
  },
  tariff_patrol: {
    id: 'tariff_patrol', name: 'Sharn Tariff Corporal', title: 'Pink-Crystal Sweep',
    hp: 72, atk: 13, xp: 40, silver: 12, portrait: PORTRAITS.fence, bg: '../assets/ep06/panel_05.jpg',
    moves: [
      { name: 'Pink-Crystal Pulse', dmg: 12, msg: 'jabs a humming pink testing-rod toward your pulse!', crystal: true },
      { name: 'Truncheon Strike', dmg: 15, msg: 'swings a weighted oak watch-truncheon!' }
    ]
  },
  kip_ambush: {
    id: 'kip_ambush', name: 'Kip & Caustic Lye Trap', title: 'Spiteful Apprentice',
    hp: 82, atk: 14, xp: 52, silver: 16, portrait: PORTRAITS.kip, bg: '../assets/ep07/panel_02.jpg',
    moves: [
      { name: 'Steaming Potash Splash', dmg: 15, poison: true, msg: 'flings a ladle of scalding potash lye across your sleeve!' },
      { name: 'Thrown Brass Collar', dmg: 12, msg: 'hurls a heavy brass fixture from behind the lime tubs!' }
    ]
  },
  pell_runner: {
    id: 'pell_runner', name: 'Clean-Booted Runner', title: 'ACT I BOSS · PELL’S HOUND',
    boss: true, hp: 135, atk: 18, xp: 95, silver: 28, portrait: PORTRAITS.runner, bg: '../assets/ep08/panel_05.jpg',
    moves: [
      { name: 'Iron Belaying Pin', dmg: 18, msg: 'feints through the blue smoke and whips an iron-capped pin!' },
      { name: 'Chasm Lunge', dmg: 23, msg: 'drives you hard toward the 500-foot chasm drop!' }
    ]
  },
  jorasco_boss: {
    id: 'jorasco_boss', name: 'House Jorasco Diagnostician', title: 'ACT II BOSS · CRYSTAL SWEEP',
    boss: true, hp: 175, atk: 21, xp: 130, silver: 38, portrait: PORTRAITS.pell, bg: '../assets/ep12/panel_06.jpg',
    moves: [
      { name: 'Twin-Prong Resonance Sweep', dmg: 20, crystal: true, msg: 'sweeps a calibrated Dragonmarked crystal rod across your aura!' },
      { name: 'Neuro-Stun Vial', dmg: 24, poison: true, msg: 'snaps a Jorasco paralytic ampoule at close range!' }
    ]
  },
  red_queen: {
    id: 'red_queen', name: 'Red Queen Bilge Blight', title: 'CRUCIBLE BOSS · MUTAGENIC HORROR',
    boss: true, hp: 210, atk: 24, xp: 160, silver: 44, portrait: PORTRAITS.runner, bg: '../assets/ep02/panel_06.jpg',
    moves: [
      { name: 'Adaptive Spore Lash', dmg: 23, poison: true, msg: 'sheds its outer shell and lashes out with necrotic spores!' },
      { name: 'Khyber Bile Surge', dmg: 28, msg: 'erupts from the cistern grate in a scalding wave!' }
    ]
  },
  twelve_boss: {
    id: 'twelve_boss', name: 'Shadow of The Twelve', title: 'FINAL BOSS · HIGH SPIRE INTERCEPT',
    boss: true, hp: 265, atk: 28, xp: 240, silver: 70, portrait: PORTRAITS.pell, bg: '../assets/ep08/panel_06.jpg',
    moves: [
      { name: 'Null-Ward Chain Bind', dmg: 26, crystal: true, msg: 'whips cold-iron null-chains crackling with arcane static!' },
      { name: 'Arcanix Lance Barrage', dmg: 33, msg: 'channels a blinding sky-spire lightning bolt across the stones!' }
    ]
  }
};

export const QUEST_ORDER = [
  { id: 'q1_rivet', title: 'Wake in Cogsgate', goal: 'Inspect the dry scorch ring or talk to Warforged rigger Rivet in Cogsgate Slag.' },
  { id: 'q2_maren', title: 'Find Maren in Lower Dura', goal: 'Climb the northeast stairs to Lower Dura and meet Maren Dask by Master Drev’s bench.' },
  { id: 'q3_kip', title: 'Survive Kip’s Sabotage', goal: 'Confront spiteful apprentice Kip near the east lime vats (or stock broth & craft at Drev’s bench first!).' },
  { id: 'q4_roots', title: 'Blue Flame in the Roots', goal: 'Enter The Roots (south chasm gate in Lower Dura) and defeat Pell’s Clean-Booted Runner.' },
  { id: 'q5_northedge', title: 'Vela’s Kiln & Lorin’s Ink', goal: 'Ascend to Lower Northedge, speak with glazier Vela and scrivener Lorin to earn the Morgrave Pass.' },
  { id: 'q6_jorasco', title: 'Cross the Jorasco Bridge', goal: 'Cross Middle Dura Skybridge and beat the House Jorasco Diagnostician checkpoint.' },
  { id: 'q7_horizon', title: 'Ashblack & The One Pivot', goal: 'Brave the Ashblack Foundry, defeat the Shadow of The Twelve, and reach the Millennium Horizon!' }
];

// =============================================================================
// 6 EXPLORABLE SHARN DISTRICTS (20 cols × 13 rows tilemaps, TILE = 48px)
// Tile legend:
//   '#' = stone wall / tower masonry
//   '.' = wet Sharn cobblestone / stone floor
//   '~' = misty bottomless chasm / canal water (impassable)
//   '=' = iron catwalk / bridge plank
//   'o' = warm hearth / kiln / brazier glow tile
//   'S' = bone-dry chalk scorch ring (Prologue landing)
//   'P' = glowing planar anomaly / forge heat tile
// =============================================================================
export const ZONES = {
  cogsgate: {
    id: 'cogsgate',
    name: 'Cogsgate Slag Alley',
    act: 1,
    weather: 'rain',
    ambient: '#0a1220',
    floorColor: '#1a2332',
    wallColor: '#101722',
    spawn: { x: 4, y: 8 },
    map: [
      '####################',
      '#....#........#===##',
      '#....#........#....#',
      '#....#...o....#....#',
      '#.............=....#',
      '#....~~~~..........#',
      '#....~~~~....###...#',
      '#............#.#...#',
      '#...S........#.#...#',
      '#..................#',
      '#..o......##.......#',
      '#.........##.......#',
      '####################'
    ],
    portals: [
      { x: 18, y: 2, to: 'lower_dura', toX: 2, toY: 9, label: 'Stairs to Lower Dura ↑' }
    ],
    chests: [
      { id: 'ch_cogs_1', x: 2, y: 2, item: 'reagent', qty: 2, silver: 6, label: 'Salvage Crate' },
      { id: 'ch_cogs_2', x: 16, y: 10, item: 'herring', qty: 1, silver: 4, label: 'Dry Canvas Pack' }
    ],
    npcs: [
      {
        id: 'scorch_ring', name: 'Dry Scorch Ring', x: 4, y: 8, icon: '✨', color: '#5ce1c6',
        portrait: PORTRAITS.sarah, epCutscene: 'ep01',
        lines: [
          'A bone-dry half-yard chalk ring in the middle of pouring Cogsgate sleet. Your black-glass phone sits dead in your pocket.',
          'Somewhere beneath your ribs, an invisible 1.55 W rhythm hums silently — reading 0.000 INERT.'
        ],
        onTalkFlag: 'inspected_ring'
      },
      {
        id: 'rivet', name: 'Rivet (Warforged Rigger)', x: 9, y: 4, sprite: 'rivet', color: '#74b3f0',
        portrait: PORTRAITS.rivet, epCutscene: 'ep02',
        questId: 'q1_rivet',
        lines: [
          '“Cold night to lie in the slag, little alchemist. Keep your hands inside wool and stay off the tariff stair when the pink rods come out.”',
          '“Cyran woman named Maren Dask rents a bench up in Lower Dura. Take these five silvers and get warm — call me if the alleys turn bloody.”'
        ],
        reward: { silver: 5, xp: 20, recruit: 'rivet', advanceQuest: 'q2_maren' }
      }
    ],
    patrols: [
      {
        id: 'pat_cogs_1', enemy: 'daask_thug', name: 'Alley Scavenger',
        waypoints: [{ x: 12, y: 9 }, { x: 12, y: 4 }], speed: 58, vision: 130
      }
    ]
  },

  lower_dura: {
    id: 'lower_dura',
    name: 'Lower Dura · Market & Drev’s Shop',
    act: 1,
    weather: 'rain',
    ambient: '#111622',
    floorColor: '#222836',
    wallColor: '#131720',
    spawn: { x: 2, y: 9 },
    map: [
      '####################',
      '#....#......#......#',
      '#..o.#......#..o...#',
      '#....=......=......#',
      '#..................#',
      '#.....o............#',
      '#.............###..#',
      '#.............#.#..#',
      '#..................#',
      '#..................#',
      '#......~~~~........#',
      '#......====........#',
      '####################'
    ],
    portals: [
      { x: 1, y: 9, to: 'cogsgate', toX: 17, toY: 2, label: 'Down to Cogsgate ↓' },
      { x: 8, y: 11, to: 'the_roots', toX: 2, toY: 6, label: 'Descend into The Roots ↘' },
      { x: 18, y: 5, to: 'northedge', toX: 2, toY: 6, label: 'Climb to Lower Northedge ↑', reqFlag: 'defeated_runner' }
    ],
    chests: [
      { id: 'ch_dura_1', x: 14, y: 2, item: 'reagent', qty: 3, silver: 5, label: 'Copper-Mud Vat' }
    ],
    npcs: [
      {
        id: 'maren', name: 'Maren Dask', x: 4, y: 3, sprite: 'maren', color: '#e2b15b',
        portrait: PORTRAITS.maren, epCutscene: 'ep03',
        questId: 'q2_maren',
        lines: [
          '“You’re either mad or brilliant walking through Lower Dura in soaked denim. Still — you know copper precipitation better than half the guild.”',
          '“I’m watching your back from here on out. Watch Kip by the east lime tubs though — the little rat smells like Pell’s silver.”'
        ],
        reward: { xp: 28, recruit: 'maren', item: 'broth', advanceQuest: 'q3_kip' }
      },
      {
        id: 'drev_bench', name: 'Alchemy Bench (Brew / Rest)', x: 3, y: 2, icon: '⚗️', color: '#4cc4ab',
        portrait: PORTRAITS.drev, openModal: 'alchemy',
        lines: ['Master Drev’s chalk-lined bench. Synthesize Kael-Ash, Midnight Ink, or combat flasks!']
      },
      {
        id: 'herring_vendor', name: 'Sharn Larder & Gear Stall', x: 7, y: 4, icon: '🍲', color: '#fbbf24',
        portrait: PORTRAITS.drev, openModal: 'shop',
        lines: ['Hot marrow broth, pickled herring, oak spokes, and rock-oil vials — all traded in honest Sharn silver.']
      },
      {
        id: 'cobb_fence', name: 'Forger Cobb (OpSec Papers)', x: 11, y: 2, sprite: 'fence', color: '#a78bfa',
        portrait: PORTRAITS.fence, epCutscene: 'ep06',
        lines: [
          '“Fresh red-waxed enclave slip for ‘Sarah Brassen’ — keeps the tariff corporals bored for three days. Keep your pulse steady if they tap the pink rod.”'
        ],
        reward: { item: 'oil_vial', xp: 15 }
      },
      {
        id: 'kip', name: 'Kip (Saboteur)', x: 16, y: 3, sprite: 'kip', color: '#f43f5e',
        portrait: PORTRAITS.kip, epCutscene: 'ep07',
        battleEnemy: 'kip_ambush', battleFlag: 'defeated_kip', advanceQuestOnWin: 'q4_roots',
        lines: [
          '“Think you’re clever showing up Master Drev’s bench? Pell paid two coppers to see how fast a ‘border junior’ screams under boiling potash!”'
        ]
      }
    ],
    patrols: [
      {
        id: 'pat_dura_1', enemy: 'tariff_patrol', name: 'Tariff Corporal',
        waypoints: [{ x: 6, y: 8 }, { x: 15, y: 8 }], speed: 66, vision: 155, crystal: true
      }
    ]
  },

  the_roots: {
    id: 'the_roots',
    name: 'The Roots · 500ft Chasm Conduit',
    act: 1,
    weather: 'mist',
    ambient: '#070b14',
    floorColor: '#1b202b',
    wallColor: '#0c1018',
    spawn: { x: 2, y: 6 },
    map: [
      '####################',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~=====~~~~=====~~#',
      '#~~=o..=~~~~=..o=~~#',
      '#~~=...======...=~~#',
      '#~~=............=~~#',
      '#===....~~~~....===#',
      '#~~=....~~~~....=~~#',
      '#~~=............=~~#',
      '#~~=...======...=~~#',
      '#~~=====~~~~=====~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '####################'
    ],
    portals: [
      { x: 1, y: 6, to: 'lower_dura', toX: 8, toY: 10, label: 'Back to Lower Dura ↑' },
      { x: 18, y: 6, to: 'northedge', toX: 2, toY: 6, label: 'Escape Up to Lower Northedge ↑', reqFlag: 'defeated_runner' }
    ],
    chests: [
      { id: 'ch_roots_1', x: 5, y: 3, item: 'vael_flask', qty: 1, silver: 8, label: 'Vael Spirit Flask Cache' }
    ],
    npcs: [
      {
        id: 'pell_runner', name: 'Clean-Booted Runner (ACT I BOSS)', x: 15, y: 6, sprite: 'runner', color: '#f43f5e',
        portrait: PORTRAITS.runner, epCutscene: 'ep08',
        battleEnemy: 'pell_runner', battleFlag: 'defeated_runner', advanceQuestOnWin: 'q5_northedge',
        lines: [
          '“Five hundred feet of mist below us and no watchmen in earshot. Drop the alchemy notes and step off the grate, Sarah Brassen.”'
        ]
      }
    ],
    patrols: [
      {
        id: 'pat_roots_1', enemy: 'daask_thug', name: 'Pell’s Enforcer',
        waypoints: [{ x: 7, y: 5 }, { x: 12, y: 8 }], speed: 62, vision: 140
      }
    ]
  },

  northedge: {
    id: 'northedge',
    name: 'Lower Northedge · Vela’s Kiln',
    act: 2,
    weather: 'clear',
    ambient: '#17131a',
    floorColor: '#2c2623',
    wallColor: '#1a1514',
    spawn: { x: 2, y: 6 },
    map: [
      '####################',
      '#......#....#......#',
      '#..o...#....#..o...#',
      '#......=....=......#',
      '#..................#',
      '#..................#',
      '#..................#',
      '#.........o........#',
      '#..................#',
      '#...###......###...#',
      '#...#.#......#.#...#',
      '#..................#',
      '####################'
    ],
    portals: [
      { x: 1, y: 6, to: 'lower_dura', toX: 17, toY: 5, label: 'Down to Lower Dura ↓' },
      { x: 18, y: 6, to: 'skybridge', toX: 2, toY: 6, label: '400 Wet Cliff Treads → Skybridge ↑', reqFlag: 'met_lorin' }
    ],
    chests: [
      { id: 'ch_north_1', x: 10, y: 2, item: 'byeshk_bar', qty: 1, silver: 12, label: 'Glazier’s Iron Locker' }
    ],
    npcs: [
      {
        id: 'vela', name: 'Vela (Kiln Master)', x: 4, y: 3, sprite: 'vela', color: '#fbbf24',
        portrait: PORTRAITS.vela, epCutscene: 'ep09',
        lines: [
          '“Stand by the cherry-red annealing kiln and unwind that bandage. Hm… smooth pale skin where lye sat two nights ago. Keep your secrets behind my bolted oak — I ask nothing as long as your red-rouge polish holds.”'
        ],
        reward: { fullHeal: true, silver: 14, xp: 35, setFlag: 'met_vela' }
      },
      {
        id: 'lorin', name: 'Lorin (Half-Elf Scrivener)', x: 15, y: 3, sprite: 'lorin', color: '#38bdf8',
        portrait: PORTRAITS.lorin, epCutscene: 'ep11',
        lines: [
          '“Six pale-green drops turning acorn water into velvet midnight ink? Stars above… here’s twenty silvers and that Morgrave lecture docket. Watch the Middle Dura skybridge — House Jorasco set up a crystal checkpoint!”'
        ],
        reward: { silver: 20, xp: 45, setFlag: 'met_lorin', advanceQuest: 'q6_jorasco' }
      },
      {
        id: 'north_bench', name: 'Vela’s Kiln Bench (Alchemy)', x: 3, y: 2, icon: '⚗️', color: '#4cc4ab',
        portrait: PORTRAITS.vela, openModal: 'alchemy',
        lines: ['Clean Northedge hearth bench — ideal for Midnight Gall-Ink and Vael Flasks.']
      },
      {
        id: 'north_shop', name: 'Northedge Provisioner', x: 10, y: 7, icon: '🍲', color: '#e2b15b',
        portrait: PORTRAITS.vela, openModal: 'shop',
        lines: ['Stock broth, rose-hip tea, Byeshk rods, and reagents before facing House Jorasco!']
      }
    ],
    patrols: []
  },

  skybridge: {
    id: 'skybridge',
    name: 'Middle Dura · Syrania Skybridge',
    act: 2,
    weather: 'rain',
    ambient: '#0a1426',
    floorColor: '#212b3d',
    wallColor: '#111827',
    spawn: { x: 2, y: 6 },
    map: [
      '####################',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '#==================#',
      '#..P....o....o...P.#',
      '#..................#',
      '#..o.............o.#',
      '#==================#',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '####################'
    ],
    portals: [
      { x: 1, y: 6, to: 'northedge', toX: 17, toY: 6, label: 'Back to Northedge ↓' },
      { x: 18, y: 6, to: 'ashblack', toX: 2, toY: 6, label: 'Ascend to Ashblack & High Spire ↑', reqFlag: 'defeated_jorasco' }
    ],
    chests: [
      { id: 'ch_sky_1', x: 5, y: 5, item: 'oil_vial', qty: 1, silver: 12, label: 'Syrania Conduit Cache' }
    ],
    npcs: [
      {
        id: 'jorasco_diag', name: 'House Jorasco Diagnostician (ACT II BOSS)', x: 14, y: 6, sprite: 'pell', color: '#c4a8ff',
        portrait: PORTRAITS.pell, epCutscene: 'ep12',
        battleEnemy: 'jorasco_boss', battleFlag: 'defeated_jorasco', advanceQuestOnWin: 'q7_horizon',
        lines: [
          '“Hold right there, citizen. Unlicensed zero-scar tissue regeneration and irregular arcane resonance on the Lower Northedge tally. Hold out your wrist for the twin-prong crystal!”'
        ]
      }
    ],
    patrols: [
      {
        id: 'pat_sky_1', enemy: 'tariff_patrol', name: 'Bridge Sweep Guard',
        waypoints: [{ x: 6, y: 6 }, { x: 11, y: 6 }], speed: 74, vision: 170, crystal: true
      }
    ]
  },

  ashblack: {
    id: 'ashblack',
    name: 'Ashblack Foundry & Millennium Horizon',
    act: 3,
    weather: 'ember',
    ambient: '#1a0c0c',
    floorColor: '#261b1b',
    wallColor: '#140c0c',
    spawn: { x: 2, y: 6 },
    map: [
      '####################',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~=====~~~~=====~~#',
      '#~~=P..=~~~~=..P=~~#',
      '#~~=....====....=~~#',
      '#===....o..o....===#',
      '#..................#',
      '#===....o..o....===#',
      '#~~=....====....=~~#',
      '#~~=P..=~~~~=..P=~~#',
      '#~~=====~~~~=====~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '####################'
    ],
    portals: [
      { x: 1, y: 6, to: 'skybridge', toX: 17, toY: 6, label: 'Back to Skybridge ↓' }
    ],
    chests: [
      { id: 'ch_ash_1', x: 5, y: 3, item: 'broth', qty: 2, silver: 20, label: 'Foundry Supply Crate' },
      { id: 'ch_ash_2', x: 5, y: 9, item: 'vael_flask', qty: 2, silver: 0, label: 'Alchemist Flask Rack' }
    ],
    npcs: [
      {
        id: 'red_queen_npc', name: 'Red Queen Blight (CRUCIBLE BOSS)', x: 9, y: 5, sprite: 'runner', color: '#fb923c',
        portrait: PORTRAITS.runner, epCutscene: 'ep02',
        battleEnemy: 'red_queen', battleFlag: 'defeated_red_queen',
        lines: [
          'A Khyber-mutated bilge blight boils up out of the foundry grate, shifting antigenic coats mid-breath!'
        ]
      },
      {
        id: 'twelve_npc', name: 'Shadow of The Twelve (FINAL BOSS)', x: 14, y: 6, sprite: 'pell', color: '#f43f5e',
        portrait: PORTRAITS.pell, epCutscene: 'ep13',
        battleEnemy: 'twelve_boss', battleFlag: 'defeated_twelve',
        lines: [
          '“Three Dragonmarked strike hounds drop from the fog-line simultaneously. ‘No uncrested anomaly walks past Sharn’s spires unmeasured.’”'
        ]
      },
      {
        id: 'millennium_beacon', name: 'The Millennium Horizon (Final Choice)', x: 17, y: 6, icon: '🌌', color: '#5ce1c6',
        portrait: PORTRAITS.sarah, openModal: 'ending', reqFlag: 'defeated_twelve',
        lines: ['Centuries stretch forward above Sharn’s rain-lit towers. Choose your Deep-Time Road.']
      }
    ],
    patrols: []
  }
};
