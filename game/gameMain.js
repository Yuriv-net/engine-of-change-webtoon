// =============================================================================
// ZERO SIGNATURE — ENGINE OF CHANGE: BIO-SURVIVAL ROGUELIKE & WEBTOON RPG
// gameMain.js — Core State Machine, Live Three.js 3D Body Sync, 60-nt DNA
// Forearm Sandbox, Subject Forge, 4 Cortical Gears, 13-Episode Webtoon Reader
// =============================================================================

import {
  WEBTOON_EPISODES,
  CHARACTERS,
  LARDER_SHOP,
  ALCHEMY_RECIPES,
  GENETIC_UPGRADES,
  DE_NOVO_ORGAN_CRAFT,
  CAMPAIGN_ENCOUNTERS,
  ENDLESS_EVENTS,
  DRIFT_WHISPERS,
  ACHIEVEMENTS
} from './gameData.js';
import { createGameAudio } from './gameAudio.js';
import { launchMiniGame } from './gameMiniGames.js';
import { createSarah3D } from '../sarah-evolution-engine/sarah3d.js';
import { createMolecularDNAEngine, DNA_GENES } from '../sarah-evolution-engine/sarahDNA.js';
import {
  CANON_SARAH_PROFILE,
  PRESET_SUBJECTS,
  computeSubjectPhysiology,
  saveCustomSubject,
  loadCustomSubject
} from '../sarah-evolution-engine/sarahSubjects.js';

const SAVE_KEY = 'zero_signature_save_v1';
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const $ = (id) => document.getElementById(id);

// Singletons
const audio = createGameAudio();
const dnaEngine = createMolecularDNAEngine();
let lastDnaStatus = '';
let sarah3d = null;
let cancelActiveMiniGame = null;
let currentZoom = 1;
let activeTab = 'story';
let activeSubject = loadCustomSubject() || { ...CANON_SARAH_PROFILE };

// Active Run State
let state = null;

function createFreshState(mode = 'campaign') {
  const phys = computeSubjectPhysiology(activeSubject);
  const isRush = mode === 'rush';
  return {
    mode, // 'campaign' | 'rush' | 'endless'
    day: 1,
    act: 1,
    encounterIdx: 0,
    endlessCount: 0,
    currentEncounter: null,
    pendingOutcome: null, // { title, body, bad, isEnding, endingId }
    ended: false,
    gear: 'research',
    integrity: 100,
    maxIntegrity: 100,
    food: clamp(phys.arch.startFood || 78, 52, 95),
    protein: 48,
    dha: 38,
    vitc: 64,
    suspicion: isRush ? 18 : 10,
    drift: 6,
    trust: 56,
    silver: isRush ? 42 : 16,
    reagents: isRush ? 6 : 4,
    xp: isRush ? 95 : 15,
    vaelFlasks: isRush ? 2 : 1,
    oilVials: isRush ? 2 : 1,
    brewsDone: 0,
    dnaXpAwards: 0,
    drillXpAwards: 0,
    shownWhisperIdx: -1,
    activeWhisper: null,
    upgrades: {
      tp53_cnv: isRush ? 1 : 0,
      col3a1_vmem: isRush ? 1 : 0,
      mbp_myelin: isRush ? 1 : 0,
      ucp1_furnace: 0,
      nrf2_liver: 0,
      acan_pnn: 0,
      phase_cloak: isRush ? 1 : 0,
      cry4_antenna: 0
    },
    organs: [],
    achievements: {},
    logs: []
  };
}

// Derived Biophysical Metrics
function getDerivedStats() {
  const phys = computeSubjectPhysiology(activeSubject);
  const u = state.upgrades;
  const maxIntegrity = 100 + u.tp53_cnv * 8 + (state.organs.includes('apatite_matrix') ? 15 : 0);

  // Myelin speed (m/s): base archetype + MBP upgrades + Kinetic gear + live DNA MBP fitness
  let dnaMbpBonus = 0;
  try {
    const mbpSt = dnaEngine.getGeneState('MBP');
    if (mbpSt && mbpSt.cur && mbpSt.wt) {
      dnaMbpBonus = Math.max(0, Math.round((mbpSt.cur.fitness - mbpSt.wt.fitness) * 1.6));
    }
  } catch (_) {}
  const myelinMs = clamp(
    phys.arch.myelinStart + u.mbp_myelin * 22 + (state.gear === 'kinetic' ? 8 : 0) + dnaMbpBonus,
    38,
    110
  );

  // External Arcane Signature (mTh) vs 5.0 mTh Jorasco Tripwire
  let rawMTh = 0.25;
  for (const up of GENETIC_UPGRADES) {
    const lvl = u[up.id] || 0;
    if (lvl > 0) rawMTh += up.mThCost * lvl;
  }
  for (const oid of state.organs) {
    const spec = DE_NOVO_ORGAN_CRAFT.find(o => o.id === oid);
    if (spec) rawMTh += spec.mTh;
  }
  if (state.gear === 'social') rawMTh -= 0.55;
  const stealthMTh = +clamp(rawMTh, 0.0, 9.5).toFixed(2);

  const bpm = Math.round(
    clamp(
      phys.baseBpm + (state.suspicion * 0.22) + (100 - state.integrity) * 0.28 + (state.gear === 'kinetic' ? 8 : 0) - (state.gear === 'humanity' ? 4 : 0),
      44,
      138
    )
  );

  const ampkStall = state.food <= 14;
  return { phys, maxIntegrity, myelinMs, stealthMTh, bpm, ampkStall };
}

// =============================================================================
// PERSISTENCE, LOGGING & ACHIEVEMENTS
// =============================================================================
function saveRun() {
  if (!state) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ state, subject: activeSubject }));
  } catch (_) {}
}

function loadSavedRun() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.state && !parsed.state.ended) return parsed;
  } catch (_) {}
  return null;
}

function addLog(msg, kind = 'info') {
  if (!state) return;
  state.logs.unshift({ day: state.day, msg, kind });
  if (state.logs.length > 45) state.logs.pop();
}

function showToast(title, detail = '') {
  const host = $('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.innerHTML = `<strong>${title}</strong>${detail ? `<div style="font-size:12px;color:#94a3b8;margin-top:2px;">${detail}</div>` : ''}`;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3600);
}

function unlockAchievement(id) {
  if (!state || state.achievements[id]) return;
  const spec = ACHIEVEMENTS.find(a => a.id === id);
  if (!spec) return;
  state.achievements[id] = true;
  audio.sfxVictory();
  showToast(`🏆 Achievement Unlocked: ${spec.icon} ${spec.name}`, spec.desc);
  addLog(`Achievement unlocked: ${spec.name}`, 'evo');
}

// =============================================================================
// 3D BODY INITIALIZATION & REAL-TIME SYNC
// =============================================================================
function init3DHologram() {
  if (sarah3d) {
    sarah3d.resize();
    sync3D();
    return;
  }
  const mount = $('sarah-3d-mount');
  if (!mount) return;
  try {
    sarah3d = createSarah3D(mount, {
      onSelectOrgan: (id) => {
        showToast('🫀 Organ Selected', `3D scanner locked onto: ${String(id).toUpperCase()}`);
      },
      onZoomChange: (z) => {
        currentZoom = z;
      }
    });
    sarah3d.setAutoSpin(true);
    sync3D();
  } catch (err) {
    mount.innerHTML = `
      <div style="height:100%;display:grid;place-items:center;padding:18px;text-align:center;color:#94a3b8;font-size:12px;">
        <div>
          <div style="font-size:34px;margin-bottom:8px;">🧬</div>
          <strong>2D Telemetry Fallback Active</strong>
          <div style="margin-top:4px;opacity:0.8;">WebGL context unavailable in this browser window.</div>
        </div>
      </div>`;
  }
}

function sync3D() {
  if (!sarah3d || !state) return;
  const d = getDerivedStats();
  const evolvedSet = new Set();
  if (state.upgrades.tp53_cnv > 0) evolvedSet.add('tp53_vault');
  if (state.upgrades.col3a1_vmem > 0) evolvedSet.add('tendon_col');
  if (state.upgrades.mbp_myelin > 0) evolvedSet.add('myofibril_t2');
  if (state.upgrades.ucp1_furnace > 0) evolvedSet.add('ucp1_bat');
  if (state.upgrades.nrf2_liver > 0) evolvedSet.add('cyp450_detox');
  if (state.upgrades.cry4_antenna > 0) evolvedSet.add('pin01_tap');
  if (state.organs.includes('apatite_matrix')) evolvedSet.add('trabecular');

  const epochNum = Math.min(5, 1 + state.organs.length + Math.floor(Object.values(state.upgrades).reduce((a, b) => a + b, 0) / 5));

  try {
    sarah3d.updateState({
      bpm: d.bpm,
      coreTemp: d.ampkStall ? 35.8 : (36.8 + state.upgrades.ucp1_furnace * 0.25),
      foodLevel: state.food,
      stallNow: d.ampkStall,
      trauma: 100 - state.integrity,
      plane: state.act === 3 ? 'fernia' : 'syrania',
      manifestFlux: state.upgrades.cry4_antenna * 28 + (state.act === 3 ? 30 : 12),
      evolved: evolvedSet,
      pnnOpen: clamp(state.drift / 100, 0.05, 0.95),
      ironCore: state.drift < 50,
      activeWound: state.integrity < 80 ? 'forearm' : 'palm',
      subjectMorph: d.phys.morph3D,
      dnaHelix: dnaEngine.get3DHelixColors(),
      bioField: {
        coherence: clamp(22 + state.xp * 0.35 + state.organs.length * 14, 22, 96),
        bioMode: state.gear === 'kinetic' ? 'adapt' : (state.gear === 'humanity' ? 'restore' : 'evolve')
      },
      genesis: {
        epochNum,
        activeOrgans: {
          thermo: state.organs.includes('thermo_furnace'),
          electro: state.organs.includes('electrocyte_cap'),
          apatite: state.organs.includes('apatite_matrix'),
          stasis: state.organs.includes('cryptobiotic_seal')
        }
      },
      geneticControl: {
        heartScore: 45 + state.upgrades.mbp_myelin * 15,
        liverScore: 42 + state.upgrades.nrf2_liver * 18,
        marrowScore: 42 + state.upgrades.tp53_cnv * 18,
        batScore: 40 + state.upgrades.ucp1_furnace * 18,
        piezoCrystals: state.upgrades.cry4_antenna,
        ucpHeatActive: state.upgrades.ucp1_furnace > 0,
        tp53DriftRisk: state.drift > 70
      }
    });
  } catch (_) {}
}

// =============================================================================
// ENCOUNTER PIPELINE (CAMPAIGN / BOSS RUSH / ENDLESS)
// =============================================================================
function getRushEncounters() {
  return CAMPAIGN_ENCOUNTERS.filter(e => Boolean(e.minigame) || e.id === 'act3_millennium');
}

function loadCurrentEncounter() {
  if (state.mode === 'campaign') {
    state.currentEncounter = CAMPAIGN_ENCOUNTERS[state.encounterIdx] || CAMPAIGN_ENCOUNTERS[CAMPAIGN_ENCOUNTERS.length - 1];
    state.act = state.currentEncounter.act || state.act;
    state.day = Math.max(state.day, state.currentEncounter.day || state.day);
  } else if (state.mode === 'rush') {
    const list = getRushEncounters();
    state.currentEncounter = list[state.encounterIdx] || list[list.length - 1];
    state.act = state.currentEncounter.act || 1;
    state.day = Math.max(state.day, state.currentEncounter.day || state.day);
  } else {
    // Endless mode: rotate smoothly without immediate duplicate
    const prevId = state.currentEncounter ? state.currentEncounter.id : null;
    const pool = ENDLESS_EVENTS.filter(e => e.id !== prevId);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    state.currentEncounter = { ...pick };
    state.act = state.endlessCount < 4 ? 1 : (state.endlessCount < 9 ? 2 : 3);
  }
}

function applyDelta(delta = {}) {
  const d = getDerivedStats();
  state.maxIntegrity = d.maxIntegrity;

  // Cortical gear modifiers
  let xpGain = delta.xp || 0;
  if (xpGain > 0 && state.gear === 'research') xpGain = Math.round(xpGain * 1.2);

  let driftDelta = delta.drift || 0;
  if (driftDelta > 0) {
    const resist = 1 - state.upgrades.acan_pnn * 0.25 - (state.gear === 'humanity' ? 0.35 : 0);
    driftDelta = Math.round(driftDelta * Math.max(0.25, resist));
  }

  let trustDelta = delta.trust || 0;
  if (trustDelta > 0 && state.gear === 'humanity') trustDelta = Math.round(trustDelta * 1.25);

  let dmg = delta.integrity || 0;
  if (dmg < 0) {
    const armor = (state.gear === 'kinetic' ? 0.84 : 1.0) * (state.organs.includes('apatite_matrix') ? 0.72 : 1.0);
    dmg = Math.round(dmg * armor);
  }

  state.integrity = clamp(state.integrity + dmg, 0, state.maxIntegrity);
  state.food = clamp(state.food + (delta.food || 0), 0, 100);
  state.protein = clamp(state.protein + (delta.protein || 0), 0, 120);
  state.dha = clamp(state.dha + (delta.dha || 0), 0, 100);
  state.vitc = clamp(state.vitc + (delta.vitc || 0), 0, 100);
  state.suspicion = clamp(state.suspicion + (delta.suspicion || 0), 0, 100);
  state.drift = clamp(state.drift + driftDelta, 0, 100);
  state.trust = clamp(state.trust + trustDelta, 0, 100);
  state.silver = Math.max(0, state.silver + (delta.silver || 0));
  state.reagents = Math.max(0, state.reagents + (delta.reagents || 0));
  state.xp = Math.max(0, state.xp + xpGain);

  // Overnight passive Zero-Scar regeneration when fed & holding Protein + Vit-C
  if (state.integrity < state.maxIntegrity && state.food > 22 && state.protein >= 8 && state.vitc >= 12) {
    const healAmt = Math.round(6 * (1 + state.upgrades.col3a1_vmem * 0.4));
    const actual = Math.min(state.maxIntegrity - state.integrity, healAmt);
    if (actual > 0) {
      state.integrity += actual;
      state.protein = Math.max(0, state.protein - Math.ceil(actual * 0.4));
      state.vitc = Math.max(0, state.vitc - 4);
      addLog(`Zero-Scar COL3A1 rebuild restored +${actual} Integrity (burned real protein & Vit-C).`, 'evo');
    }
  }

  checkDriftWhisper();
  checkFailStates();
}

function checkDriftWhisper() {
  for (let i = DRIFT_WHISPERS.length - 1; i >= 0; i--) {
    if (state.drift >= DRIFT_WHISPERS[i].threshold && state.shownWhisperIdx < i) {
      state.shownWhisperIdx = i;
      state.activeWhisper = DRIFT_WHISPERS[i];
      addLog(`Efficiency Drift whisper surfaced at ${state.drift}% Drift!`, 'warn');
      break;
    }
  }
}

function checkFailStates() {
  if (state.ended) return;
  if (state.integrity <= 0) {
    triggerEnding('dead_trauma', 'FATAL TRAUMA — ZERO-SCAR EXCEEDED', 'Acute kinetic trauma outran your 1.55 W closed-loop stabilization. In Sharn, conservation of mass always collects its bill.', true);
  } else if (state.suspicion >= 100) {
    triggerEnding('captured_jorasco', 'HOUSE JORASCO INTERROGATION CELLAR', 'Your arcane and behavioral footprint crossed critical threshold. Silver-trimmed diagnosticians locked the warded door behind you.', true);
  } else if (state.drift >= 100) {
    triggerEnding('drift_machine', 'IRON CORE SHATTERED — PURE OPTIMIZATION', 'At 100% Efficiency Drift, the cold optimizing voice won. The organism survived forever—but Sarah Brennan is no longer home.', true);
  } else if (state.food <= 0 && !state.organs.includes('cryptobiotic_seal')) {
    triggerEnding('starved_ampk', 'METABOLIC COLLAPSE — ZERO CALORIC RESERVE', 'Your 1.55 W pilot core cannot fabricate mass from thin air. Without calories or a Cryptobiotic Stasis Membrane, cellular maintenance shut down.', true);
  }
}

function triggerEnding(endingId, title, body, bad = false) {
  state.ended = true;
  if (!bad) {
    unlockAchievement('crucible_victor');
    if (state.drift < 25) unlockAchievement('iron_core');
    audio.sfxVictory();
  } else {
    audio.sfxDefeat();
  }
  state.pendingOutcome = { title, body, bad, isEnding: true, endingId };
  addLog(title, bad ? 'bad' : 'evo');
  saveRun();
  renderAll();
}

function resolveCampaignChoice(choice) {
  audio.enableBio();
  if (choice.costSp && state.silver < choice.costSp) {
    showToast('Not Enough Silver', `Need ${choice.costSp} Sp (you have ${state.silver} Sp).`);
    return;
  }
  if (choice.ending) {
    const endingMap = {
      road_a: {
        title: '🕶️ ROAD A VICTORY — THE NULL-ORGANISM GHOST (κ = 0.000)',
        body: `Age 1,021. Across ten centuries of empires rising and falling below Sharn’s spires, your phase-canceled biology never tripped a single Dragonmarked crystal. You remained ${activeSubject.name}—quiet, untraceable, and free.`
      },
      road_b: {
        title: '✨ ROAD B VICTORY — THE BIO-ARCANE RESONATOR',
        body: `Age 1,021. Bridging Earth biochemistry with Eberron’s manifest zones, you compiled a sovereign arcane-biological interface that no House bloodline could imitate—turning raw survival into a new branch of natural philosophy.`
      },
      road_c: {
        title: '🌌 ROAD C VICTORY — ASTRAL-THERMODYNAMIC SYMBIONT (IRON CORE UNBROKEN)',
        body: `Age 1,021. Your mtDNA capture climbed to 88%, your body outlived towers, and your Constitutional Iron Core ("${activeSubject.ironCorePledge}") never cracked once. The woman who woke in freezing Cogsgate rain stayed human to the end.`
      }
    };
    const e = endingMap[choice.ending];
    triggerEnding(choice.ending, e.title, e.body, false);
    return;
  }

  if (choice.launchMiniGame && state.currentEncounter && state.currentEncounter.minigame) {
    startEncounterMiniGame(state.currentEncounter.minigame, false);
    return;
  }

  audio.sfxClick();
  const gearMatch = choice.gear && choice.gear === state.gear;
  const delta = { ...(choice.delta || {}) };
  if (gearMatch) {
    delta.xp = (delta.xp || 0) + 8;
    addLog(`Cortical Gear synergy (${state.gear.toUpperCase()}) awarded +8 bonus Evo XP!`, 'evo');
  }
  applyDelta(delta);
  if (!state.ended) {
    state.pendingOutcome = {
      title: gearMatch ? '⚡ Gear-Synced Execution!' : 'Outcome Logged',
      body: choice.outcome,
      bad: false
    };
    addLog(`${state.currentEncounter.title}: ${choice.label}`, 'info');
    saveRun();
    renderAll();
  }
}

function startEncounterMiniGame(mgCfg, isDrill = false) {
  audio.enableBio();
  setActiveTab('story');
  const stage = $('tab-story');
  const d = getDerivedStats();

  if (cancelActiveMiniGame) {
    cancelActiveMiniGame();
    cancelActiveMiniGame = null;
  }

  const playerCtx = {
    stealthMTh: d.stealthMTh,
    myelinMs: d.myelinMs,
    cloakLvl: state.upgrades.phase_cloak,
    healLvl: state.upgrades.col3a1_vmem,
    detoxLvl: state.upgrades.nrf2_liver,
    pnnLvl: state.upgrades.acan_pnn,
    tp53Lvl: state.upgrades.tp53_cnv,
    furnaceLvl: state.upgrades.ucp1_furnace,
    planarLvl: state.upgrades.cry4_antenna,
    pilotW: d.phys.pilotW,
    food: state.food,
    vaelFlasks: state.vaelFlasks,
    oilVials: state.oilVials,
    onShake: () => {
      document.body.classList.remove('shake-hit');
      void document.body.offsetWidth;
      document.body.classList.add('shake-hit');
    }
  };

  cancelActiveMiniGame = launchMiniGame(stage, mgCfg, playerCtx, audio, (res) => {
    cancelActiveMiniGame = null;
    if (res.usedVael) state.vaelFlasks = Math.max(0, state.vaelFlasks - 1);
    if (res.usedOil) state.oilVials = Math.max(0, state.oilVials - 1);

    if (isDrill) {
      if (res.passed && state.drillXpAwards < 6) {
        state.drillXpAwards += 1;
        state.xp += 8;
        showToast('Training Drill Passed!', '+8 Evo XP logged from live 60fps calibration.');
      } else {
        showToast(res.passed ? 'Training Drill Passed!' : 'Training Drill Failed', res.summary);
      }
      if (res.type === 'audit' && res.passed) unlockAchievement('first_audit');
      if (res.type === 'reflex' && res.perfect) unlockAchievement('perfect_parry');
      if (res.type === 'triage' && res.perfect) unlockAchievement('zero_scar');
      if (res.type === 'planar' && res.perfect) unlockAchievement('planar_lock');
      addLog(`[DRILL] ${mgCfg.title}: ${res.passed ? 'PASSED' : 'FAILED'}`, res.passed ? 'evo' : 'warn');
      saveRun();
      renderAll();
      return;
    }

    // Story / Boss Mini-Game Resolution
    const delta = {};
    if (res.type === 'audit') {
      if (res.passed) {
        unlockAchievement('first_audit');
        delta.suspicion = res.perfect ? -22 : -12;
        delta.xp = res.perfect ? 55 : 38;
        delta.silver = 10;
      } else {
        delta.suspicion = 28;
        delta.xp = 14;
      }
    } else if (res.type === 'reflex') {
      if (res.perfect) unlockAchievement('perfect_parry');
      const hits = res.hitsTaken || 0;
      delta.integrity = hits > 0 ? -(hits * 16) : 0;
      delta.food = -8;
      delta.xp = res.passed ? (res.perfect ? 68 : 48) : 20;
      delta.silver = res.passed ? 14 : 0;
    } else if (res.type === 'triage') {
      if (res.perfect) unlockAchievement('zero_scar');
      delta.food = -(res.foodSpent || 10);
      delta.protein = -10;
      if (res.passed) {
        delta.xp = res.perfect ? 64 : 44;
        delta.silver = 10;
        delta.reagents = 2;
      } else {
        delta.integrity = -28;
        delta.xp = 16;
      }
    } else if (res.type === 'planar') {
      if (res.perfect) unlockAchievement('planar_lock');
      delta.food = -8;
      if (res.passed) {
        delta.xp = res.perfect ? 72 : 48;
        delta.silver = 12;
      } else {
        delta.integrity = -22;
        delta.xp = 16;
      }
    }

    applyDelta(delta);
    if (!state.ended) {
      state.pendingOutcome = {
        title: res.passed ? (res.perfect ? '🌟 FLAWLESS BIOPHYSICAL MASTERY!' : '✅ CRISIS SURVIVED') : '⚠️ BRUTAL FALLOUT',
        body: res.summary,
        bad: !res.passed
      };
      addLog(`${mgCfg.title}: ${res.passed ? 'CLEARED' : 'FAILED'} — ${res.summary}`, res.passed ? 'evo' : 'bad');
      saveRun();
      renderAll();
    }
  });
}

function advanceNextEncounter() {
  audio.sfxClick();
  state.pendingOutcome = null;
  state.day += 2;
  // Base caloric upkeep for active mutations (conservation of mass!)
  let upkeep = 4;
  for (const up of GENETIC_UPGRADES) {
    upkeep += (state.upgrades[up.id] || 0) * Math.ceil(up.kcalUpkeep * 0.4);
  }
  state.food = clamp(state.food - upkeep, 0, 100);

  if (state.mode === 'endless') {
    state.endlessCount += 1;
  } else {
    state.encounterIdx += 1;
  }
  loadCurrentEncounter();
  checkFailStates();
  saveRun();
  renderAll();
}

// =============================================================================
// SHARN LARDER, ALCHEMY, GENOME & LIVE 60-NT DNA SANDBOX
// =============================================================================
function buyLarderItem(id) {
  const item = LARDER_SHOP.find(i => i.id === id);
  if (!item) return;
  if (state.silver < item.costSp) {
    showToast('Insufficient Coin', `${item.name} costs ${item.costSp} Sp.`);
    return;
  }
  audio.sfxCoin();
  state.silver -= item.costSp;
  applyDelta(item.effect);
  addLog(`Bought ${item.name} (-${item.costSp} Sp).`, 'info');
  showToast(`${item.icon} ${item.name}`, 'Applied real nutrients / OpSec relief.');
  saveRun();
  renderAll();
}

function brewAlchemyRecipe(id) {
  const rec = ALCHEMY_RECIPES.find(r => r.id === id);
  if (!rec) return;
  if (state.reagents < rec.reagentCost) {
    showToast('Missing Reagents', `Need ${rec.reagentCost} Raw Reagents.`);
    return;
  }
  if (state.food < rec.foodCost + 4) {
    showToast('Too Hungry to Brew', 'Eat something at the Sharn Larder first!');
    return;
  }
  audio.sfxBrew();
  state.reagents -= rec.reagentCost;
  state.brewsDone += 1;
  if (rec.consumable === 'vaelFlasks') state.vaelFlasks += 1;
  if (rec.consumable === 'oilVials') state.oilVials += 1;
  applyDelta({
    food: -rec.foodCost,
    silver: rec.payoutSp,
    xp: rec.evoXp,
    suspicion: rec.suspicionAdd
  });
  if (state.brewsDone >= 3) unlockAchievement('alchemist');
  addLog(`Synthesized ${rec.name} (${rec.payoutSp ? `+${rec.payoutSp} Sp` : '+1 Tactical Gadget'}, +${rec.evoXp} XP).`, 'evo');
  showToast(`${rec.icon} Synthesized ${rec.name}`, rec.payoutSp ? `Sold for +${rec.payoutSp} Sp & +${rec.evoXp} Evo XP!` : 'Packed into your tactical belt!');
  saveRun();
  renderAll();
}

function buyGeneticUpgrade(id) {
  const up = GENETIC_UPGRADES.find(g => g.id === id);
  if (!up) return;
  const lvl = state.upgrades[id] || 0;
  if (lvl >= up.maxLvl) return;
  const xpCost = up.xpCost + lvl * 18;
  if (state.xp < xpCost) {
    showToast('Need More Evo XP', `Requires ${xpCost} Evo XP.`);
    return;
  }
  if (up.proteinReq && state.protein < up.proteinReq) {
    showToast('Conservation of Mass Gate!', `Need ${up.proteinReq}g Protein stock to build tissue—buy Broth at the Larder!`);
    return;
  }
  if (up.dhaReq && state.dha < up.dhaReq) {
    showToast('Conservation of Mass Gate!', `Need ${up.dhaReq}% DHA Myelin stock—buy Pickled Herring at the Larder!`);
    return;
  }
  audio.sfxSplice();
  state.xp -= xpCost;
  if (up.proteinReq) state.protein -= up.proteinReq;
  if (up.dhaReq) state.dha -= up.dhaReq;
  state.upgrades[id] = lvl + 1;
  state.maxIntegrity = getDerivedStats().maxIntegrity;
  addLog(`Evolved ${up.name} → Tier ${lvl + 1}/${up.maxLvl} (${up.locus}).`, 'evo');
  showToast(`${up.icon} ${up.name} — Tier ${lvl + 1}`, '3D Bio-Hologram & live mini-game physics updated!');
  saveRun();
  renderAll();
}

function forgeDeNovoOrgan(id) {
  const org = DE_NOVO_ORGAN_CRAFT.find(o => o.id === id);
  if (!org || state.organs.includes(id)) return;
  if (state.xp < org.xpCost) {
    showToast('Need More Evo XP', `Requires ${org.xpCost} Evo XP.`);
    return;
  }
  audio.sfxSplice();
  state.xp -= org.xpCost;
  state.organs.push(id);
  unlockAchievement('codon_splicer');
  addLog(`FORGED DE NOVO ORGAN: ${org.name} (+${org.mTh} mTh signature).`, 'evo');
  showToast(`🌟 Forged ${org.name}!`, 'Visible live on your 3D Bio-Hologram!');
  saveRun();
  renderAll();
}

// =============================================================================
// RENDERING ENGINE
// =============================================================================
function setActiveTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.ops-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  ['story', 'larder', 'alchemy', 'genome', 'dna', 'webtoon'].forEach(t => {
    const sec = $(`tab-${t}`);
    if (sec) sec.classList.toggle('hidden', t !== tab);
  });
  if (tab === 'webtoon') unlockAchievement('webtoon_reader');
  renderActiveTab();
}

function renderAll() {
  if (!state) return;
  renderHUDAndLeftRail();
  renderRightRail();
  renderDriftBanner();
  renderActiveTab();
  sync3D();
}

function renderHUDAndLeftRail() {
  const d = getDerivedStats();
  state.maxIntegrity = d.maxIntegrity;

  $('hud-day').textContent = String(state.day);
  $('hud-act').textContent = ['I', 'II', 'III'][Math.min(2, state.act - 1)] || 'I';
  $('hud-silver').textContent = `${state.silver} Sp`;
  $('hud-xp').textContent = String(state.xp);
  $('hud-mth').textContent = `${d.stealthMTh.toFixed(2)} mTh`;
  $('hud-myelin').textContent = `${Math.round(d.myelinMs)} m/s`;
  $('hud-sig-chip').classList.toggle('chip-danger', d.stealthMTh >= 4.2);

  $('subject-tag').textContent = `${d.phys.profile.age}${d.phys.frameShort} · ${d.phys.profile.massKg.toFixed(0)}kg`;
  $('holo-bpm').textContent = `${d.bpm} BPM · ${d.phys.pilotW} W`;
  const gateBadge = $('holo-gate');
  gateBadge.textContent = d.stealthMTh >= 5.0 ? `⚠ ${d.stealthMTh.toFixed(1)} mTh EXPOSED` : (d.ampkStall ? '❄ AMPK STALL' : '0.000 INERT');
  gateBadge.classList.toggle('warn', d.stealthMTh >= 5.0 || d.ampkStall);

  $('ampk-pill').textContent = d.ampkStall ? '⚠ AMPK FAMINE STALL' : 'METABOLIC OK';
  $('ampk-pill').style.color = d.ampkStall ? '#38bdf8' : '#5ce1c6';

  const intPct = Math.round((state.integrity / state.maxIntegrity) * 100);
  $('val-integrity').textContent = `${state.integrity} / ${state.maxIntegrity}`;
  $('bar-integrity').style.width = `${intPct}%`;
  $('bar-integrity').style.background = intPct < 35 ? '#f43f5e' : '#4cc4ab';

  $('val-food').textContent = `${Math.round(state.food)}%`;
  $('bar-food').style.width = `${state.food}%`;
  $('bar-food').style.background = d.ampkStall ? '#38bdf8' : '#e2b15b';

  $('val-suspicion').textContent = `${Math.round(state.suspicion)}%`;
  $('bar-suspicion').style.width = `${state.suspicion}%`;

  $('val-drift').textContent = `${Math.round(state.drift)}%`;
  $('bar-drift').style.width = `${state.drift}%`;

  $('val-trust').textContent = `${Math.round(state.trust)}%`;
  $('bar-trust').style.width = `${state.trust}%`;

  $('val-protein').textContent = `${Math.round(state.protein)}g`;
  $('val-dha').textContent = `${Math.round(state.dha)}%`;
  $('val-vitc').textContent = `${Math.round(state.vitc)}%`;

  // Body drift filter class
  document.body.classList.toggle('drift-mid', state.drift >= 45 && state.drift < 75);
  document.body.classList.toggle('drift-high', state.drift >= 75);

  // Sync audio heartbeat
  audio.updateBio({ bpm: d.bpm, crisisActive: state.integrity < 35 || state.suspicion > 75 });

  // Gears
  document.querySelectorAll('.gear-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.gear === state.gear);
  });
}

function renderDriftBanner() {
  const box = $('drift-whisper-box');
  if (!state.activeWhisper || state.ended) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  $('drift-whisper-text').textContent = `⚡ ${state.activeWhisper.text}`;
}

function renderRightRail() {
  $('mode-badge').textContent = state.mode.toUpperCase();
  $('val-reagents').textContent = String(state.reagents);
  $('val-vael').textContent = String(state.vaelFlasks);
  $('val-oil').textContent = String(state.oilVials);

  const orgBox = $('organs-active-list');
  if (state.organs.length === 0) {
    orgBox.textContent = 'No De Novo Organs forged yet — evolve in Genome tab.';
  } else {
    orgBox.innerHTML = state.organs.map(id => {
      const o = DE_NOVO_ORGAN_CRAFT.find(x => x.id === id);
      return `<div style="margin-top:4px;color:#e2b15b;">${o.icon} <strong>${o.name}</strong></div>`;
    }).join('');
  }

  $('log-count').textContent = `${state.logs.length} EVENTS`;
  $('log-feed').innerHTML = state.logs.slice(0, 18).map(l => `
    <div class="log-entry ${l.kind}">
      <small>DAY ${l.day}</small>
      ${l.msg}
    </div>
  `).join('') || '<div class="log-entry">Engine initialized in Cogsgate rain.</div>';

  const unlockedCount = Object.keys(state.achievements).length;
  $('ach-count').textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
  $('ach-grid').innerHTML = ACHIEVEMENTS.map(a => `
    <div class="ach-pill ${state.achievements[a.id] ? 'unlocked' : ''}" title="${a.desc}">
      <strong>${a.icon} ${a.name}</strong>
      <span>${state.achievements[a.id] ? 'UNLOCKED' : 'Locked'}</span>
    </div>
  `).join('');
}

function renderActiveTab() {
  if (activeTab === 'story' && !cancelActiveMiniGame) renderStoryTab();
  else if (activeTab === 'larder') renderLarderTab();
  else if (activeTab === 'alchemy') renderAlchemyTab();
  else if (activeTab === 'genome') renderGenomeTab();
  else if (activeTab === 'dna') renderDNATab();
  else if (activeTab === 'webtoon') renderWebtoonTab();
}

function renderStoryTab() {
  const host = $('tab-story');
  const enc = state.currentEncounter;
  if (!enc) return;

  const sp = CHARACTERS[enc.speaker] || CHARACTERS.sarah;
  const epObj = WEBTOON_EPISODES.find(e => e.id === enc.ep);
  const d = getDerivedStats();

  // Compute post-run scorecard if ended
  if (state.ended && state.pendingOutcome) {
    const score = Math.round(
      state.day * 25 +
      state.xp * 4 +
      state.silver * 5 +
      Object.values(state.upgrades).reduce((a, b) => a + b, 0) * 90 +
      state.organs.length * 240 +
      Object.keys(state.achievements).length * 150 +
      (state.pendingOutcome.bad ? 0 : 1200) -
      state.drift * 5
    );
    host.innerHTML = `
      <article class="theatre-card">
        <div class="theatre-art-stage">
          <img class="stage-panel" src="${enc.panel}" alt="${enc.title}" />
          <div class="theatre-speaker-float">
            <img class="speaker-portrait" src="${CHARACTERS.sarah.img}" alt="${activeSubject.name}" />
            <div class="theatre-heading-block">
              <h2>${state.pendingOutcome.title}</h2>
              <div class="theatre-speaker-meta">BIOPHYSICAL SCORECARD · SUBJECT: ${activeSubject.name.toUpperCase()}</div>
            </div>
          </div>
        </div>
        <div class="theatre-body">
          <div class="outcome-banner ${state.pendingOutcome.bad ? 'bad' : ''}">
            <h4>${state.pendingOutcome.bad ? 'RUN TERMINATED' : 'MILLENNIUM HORIZON REACHED'}</h4>
            <p>${state.pendingOutcome.body}</p>
          </div>
          <div class="mg-stats-row">
            <div class="mg-pill"><span>Final Score</span><strong style="color:#fbbf24">${score.toLocaleString()}</strong></div>
            <div class="mg-pill"><span>Days Survived</span><strong>${state.day}</strong></div>
            <div class="mg-pill"><span>Myelin Speed</span><strong style="color:#5ce1c6">${Math.round(d.myelinMs)} m/s</strong></div>
            <div class="mg-pill"><span>Final Drift</span><strong style="color:#c4a8ff">${state.drift}%</strong></div>
            <div class="mg-pill"><span>Achievements</span><strong>${Object.keys(state.achievements).length} / ${ACHIEVEMENTS.length}</strong></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" class="btn-game btn-primary-game" id="btn-end-campaign">↻ Play Campaign Again</button>
            <button type="button" class="btn-game btn-teal" id="btn-end-endless">♾️ Continue in Endless Sharn</button>
            <button type="button" class="btn-game" id="btn-end-home">⌂ Back to Title</button>
          </div>
        </div>
      </article>
    `;
    $('btn-end-campaign').addEventListener('click', () => startNewRun('campaign'));
    $('btn-end-endless').addEventListener('click', () => startNewRun('endless'));
    $('btn-end-home').addEventListener('click', showStartScreen);
    return;
  }

  host.innerHTML = `
    <article class="theatre-card">
      <div class="theatre-art-stage">
        <img class="stage-panel" src="${enc.panel}" alt="${enc.title}" fetchpriority="high" />
        <div class="theatre-top-bar">
          <span class="pill-tag gold">${enc.tag || 'LIVE ENCOUNTER'}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="theatre-loc">📍 ${enc.location}</span>
            ${epObj ? `<button type="button" class="btn-game btn-xs" id="btn-read-ep-inline">📖 Read ${epObj.id.toUpperCase()}</button>` : ''}
          </div>
        </div>
        <div class="theatre-speaker-float">
          <img class="speaker-portrait" src="${sp.img}" alt="${sp.name}" style="border-color:${sp.color}" />
          <div class="theatre-heading-block">
            <h2>${enc.title}</h2>
            <div class="theatre-speaker-meta">${sp.name} (${sp.role}) · Recommended Gear: ${(enc.recommendedGear || 'research').toUpperCase()}</div>
          </div>
        </div>
      </div>

      <div class="theatre-body">
        <blockquote class="theatre-quote">${enc.quote}</blockquote>
        <p class="theatre-prose">${enc.body}</p>

        ${state.pendingOutcome ? `
          <div class="outcome-banner ${state.pendingOutcome.bad ? 'bad' : ''}">
            <h4>${state.pendingOutcome.title}</h4>
            <p>${state.pendingOutcome.body}</p>
            <button type="button" class="btn-game btn-primary-game" id="btn-next-enc">Advance to Next Chapter / Day →</button>
          </div>
        ` : `
          <div class="choice-list" id="choice-list">
            ${enc.choices.map((c, idx) => {
              const syn = c.gear && c.gear === state.gear;
              const unaffordable = c.costSp && state.silver < c.costSp;
              return `
                <button type="button" class="choice-btn ${c.launchMiniGame ? 'is-minigame' : (syn ? 'is-synergy' : '')}" data-cidx="${idx}" ${unaffordable ? 'disabled' : ''}>
                  <span class="choice-top">
                    <span>${c.label}</span>
                    ${syn ? '<span class="synergy-badge">+8 XP GEAR SYNC</span>' : ''}
                    ${c.launchMiniGame ? '<span class="synergy-badge" style="color:#fbbf24;border-color:rgba(251,191,36,0.5);">LIVE 60FPS</span>' : ''}
                  </span>
                  <span class="choice-hint">${c.hint}</span>
                </button>
              `;
            }).join('')}
          </div>
        `}
      </div>
    </article>
  `;

  const epBtn = $('btn-read-ep-inline');
  if (epBtn && epObj) {
    epBtn.addEventListener('click', () => openWebtoonLightbox(epObj.id));
  }
  const nextBtn = $('btn-next-enc');
  if (nextBtn) {
    nextBtn.addEventListener('click', advanceNextEncounter);
  }
  host.querySelectorAll('button[data-cidx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = enc.choices[Number(btn.dataset.cidx)];
      if (c) resolveCampaignChoice(c);
    });
  });
}

function renderLarderTab() {
  const host = $('tab-larder');
  host.innerHTML = `
    <div class="panel-head">
      <h2 class="panel-title">🍲 Sharn Larder &amp; OpSec Market (Conservation of Mass)</h2>
      <span class="hud-chip"><strong>${state.silver} Sp</strong> Available</span>
    </div>
    <p style="margin:0 0 12px;font-size:13px;color:var(--text-dim);">
      Zero-scar tissue rebuilds and hyper-myelin nerve sheaths require <strong>real dietary Protein, DHA lipids, and Vitamin C</strong>—your 1.55 W core never manufactures free atoms.
    </p>
    <div class="ops-grid">
      ${LARDER_SHOP.map(item => `
        <article class="item-card">
          <div class="item-card-top">
            <h4>${item.icon} ${item.name}</h4>
            <span class="item-tag">${item.tag}</span>
          </div>
          <p class="item-desc">${item.desc}</p>
          <div class="item-foot">
            <span class="item-cost">${item.costSp} Silver (Sp)</span>
            <button type="button" class="btn-game btn-sm btn-primary-game" data-buy-larder="${item.id}" ${state.silver < item.costSp ? 'disabled' : ''}>Trade</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
  host.querySelectorAll('button[data-buy-larder]').forEach(btn => {
    btn.addEventListener('click', () => buyLarderItem(btn.dataset.buyLarder));
  });
}

function renderAlchemyTab() {
  const host = $('tab-alchemy');
  host.innerHTML = `
    <div class="panel-head">
      <h2 class="panel-title">⚗️ Sharn Alchemy Bench — Waste Streams to Silver &amp; Gadgets</h2>
      <span class="hud-chip chip-teal"><strong>${state.reagents}</strong> Raw Reagents</span>
    </div>
    <div class="ops-grid">
      ${ALCHEMY_RECIPES.map(rec => {
        const canBrew = state.reagents >= rec.reagentCost && state.food >= rec.foodCost + 4;
        return `
          <article class="item-card">
            <img class="item-thumb" src="${rec.img}" alt="${rec.name}" loading="lazy" />
            <div class="item-card-top">
              <h4>${rec.icon} ${rec.name}</h4>
              <span class="item-tag">${rec.ep}</span>
            </div>
            <p class="item-desc">${rec.desc}</p>
            <div class="item-foot">
              <span class="item-cost">${rec.reagentCost} Reag · -${rec.foodCost}% Food → ${rec.payoutSp ? `+${rec.payoutSp} Sp` : 'Gadget'} · +${rec.evoXp} XP</span>
              <button type="button" class="btn-game btn-sm btn-teal" data-brew="${rec.id}" ${canBrew ? '' : 'disabled'}>Brew</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
  host.querySelectorAll('button[data-brew]').forEach(btn => {
    btn.addEventListener('click', () => brewAlchemyRecipe(btn.dataset.brew));
  });
}

function renderGenomeTab() {
  const host = $('tab-genome');
  host.innerHTML = `
    <div class="panel-head">
      <h2 class="panel-title">🧬 Somatic Genome Loci (Live Mini-Game &amp; 3D Modifiers)</h2>
      <span class="hud-chip chip-teal"><strong>${state.xp}</strong> Evo XP</span>
    </div>
    <div class="ops-grid">
      ${GENETIC_UPGRADES.map(up => {
        const lvl = state.upgrades[up.id] || 0;
        const maxed = lvl >= up.maxLvl;
        const xpCost = up.xpCost + lvl * 18;
        const reqText = up.proteinReq ? `${up.proteinReq}g Prot` : (up.dhaReq ? `${up.dhaReq}% DHA` : '0 Mass');
        const sigText = up.mThCost === 0 ? '0 mTh' : (up.mThCost > 0 ? `+${up.mThCost} mTh` : `${up.mThCost} mTh`);
        return `
          <article class="item-card">
            <div class="item-card-top">
              <h4>${up.icon} ${up.name}</h4>
              <span class="item-tag">Lv ${lvl} / ${up.maxLvl}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:10.5px;color:#94a3b8;">${up.locus} · Upkeep: ${up.kcalUpkeep} kcal · Sig: ${sigText}</div>
            <p class="item-desc">${up.desc}</p>
            <div class="item-foot">
              <span class="item-cost">${maxed ? 'MAXED' : `${xpCost} XP · ${reqText}`}</span>
              <button type="button" class="btn-game btn-sm btn-primary-game" data-upg="${up.id}" ${maxed || state.xp < xpCost ? 'disabled' : ''}>${maxed ? 'Maxed' : 'Evolve'}</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>

    <div class="panel-head" style="margin-top:20px;">
      <h2 class="panel-title">🌟 De Novo Organ Genesis (Unlocks 3D Glowing Organ Nodes)</h2>
      <span class="tb-kicker">STAGE 3–4 BIO-ARCHITECTURE</span>
    </div>
    <div class="ops-grid">
      ${DE_NOVO_ORGAN_CRAFT.map(org => {
        const owned = state.organs.includes(org.id);
        return `
          <article class="item-card" style="${owned ? 'border-color:var(--border-gold);' : ''}">
            <div class="item-card-top">
              <h4>${org.icon} ${org.name}</h4>
              <span class="item-tag">${owned ? 'ACTIVE' : `+${org.mTh} mTh`}</span>
            </div>
            <p class="item-desc">${org.desc}</p>
            <div class="item-foot">
              <span class="item-cost">${owned ? 'Installed in 3D Body' : `${org.xpCost} Evo XP`}</span>
              <button type="button" class="btn-game btn-sm btn-teal" data-organ="${org.id}" ${owned || state.xp < org.xpCost ? 'disabled' : ''}>${owned ? 'Installed' : 'Forge Organ'}</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
  host.querySelectorAll('button[data-upg]').forEach(btn => {
    btn.addEventListener('click', () => buyGeneticUpgrade(btn.dataset.upg));
  });
  host.querySelectorAll('button[data-organ]').forEach(btn => {
    btn.addEventListener('click', () => forgeDeNovoOrgan(btn.dataset.organ));
  });
}

function renderDNATab() {
  const host = $('tab-dna');
  const activeGid = dnaEngine.getActiveGeneId();
  const st = dnaEngine.getGeneState(activeGid);
  const spec = DNA_GENES[activeGid];
  const totals = dnaEngine.getTotals();
  const chimeras = dnaEngine.getChimeras();
  const diffSet = new Set(st.diffIdx || []);

  const codonCells = [];
  for (let c = 0; c < 20; c++) {
    const b0 = c * 3, b1 = c * 3 + 1, b2 = c * 3 + 2;
    const isMut = diffSet.has(b0) || diffSet.has(b1) || diffSet.has(b2);
    const aa = st.cur.prot[c] || '?';
    codonCells.push(`
      <div class="codon-cell ${isMut ? 'mutated' : ''}">
        <div class="codon-aa">${c + 1}:${aa}</div>
        <div class="codon-bases">
          ${[b0, b1, b2].map(idx => {
            const base = st.cur.seq[idx];
            return `<button type="button" class="base-btn b-${base}" data-base-idx="${idx}" title="Click to mutate nucleotide #${idx + 1}">${base}</button>`;
          }).join('')}
        </div>
      </div>
    `);
  }

  host.innerHTML = `
    <div class="panel-head">
      <h2 class="panel-title">🔬 Live 60-nt DNA Forearm Sandbox (Real 64-Codon Translation + Multi-TP53)</h2>
      <span class="tb-kicker">CLICK BASES OR RUN DIRECTED EVOLUTION</span>
    </div>
    <div class="dna-gene-tabs">
      ${Object.keys(DNA_GENES).map(gid => `
        <button type="button" class="btn-game btn-xs ${gid === activeGid ? 'btn-primary-game' : ''}" data-dna-gene="${gid}">${gid}</button>
      `).join('')}
    </div>
    <div style="font-size:13px;color:var(--text-dim);margin-bottom:8px;">
      <strong style="color:${spec.color}">${spec.name}</strong> — ${spec.role}<br/>
      <span style="font-size:12px;">🛡️ TP53 Guard: ${spec.guardDesc}</span>
    </div>
    <div class="mg-stats-row">
      <div class="mg-pill"><span>Fitness</span><strong style="color:#5ce1c6">${st.cur.fitness.toFixed(2)} (WT ${st.wt.fitness.toFixed(2)})</strong></div>
      <div class="mg-pill"><span>GRAVY</span><strong>${st.cur.gravy}</strong></div>
      <div class="mg-pill"><span>Net Charge</span><strong>${st.cur.netCharge > 0 ? '+' : ''}${st.cur.netCharge}</strong></div>
      <div class="mg-pill"><span>TP53 Purged</span><strong style="color:#fb7185">${totals.totalTP53Purged}</strong></div>
    </div>
    <div class="dna-codon-grid">${codonCells.join('')}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
      <button type="button" class="btn-game btn-teal btn-sm" id="btn-dna-evolve">⚡ Run 120-Round Directed Evolution</button>
      <button type="button" class="btn-game btn-primary-game btn-sm" id="btn-dna-chimera">🧬 Splice Exon Chimera (${activeGid} ⊕ ${activeGid === 'COL3A1' ? 'MBP' : 'COL3A1'})</button>
      <button type="button" class="btn-game btn-sm" id="btn-dna-reset">↻ Reset Wild-Type</button>
    </div>
    <div class="dna-log" id="dna-status-log">
      ${lastDnaStatus || 'Click any A/T/G/C nucleotide above or run 120-round Directed Molecular Evolution. Adaptive gains boost your 3D DNA Double-Helix & award bonus Evo XP!'}
    </div>
    ${chimeras.length ? `
      <div style="margin-top:10px;font-size:12px;color:var(--text-dim);">
        <strong style="color:var(--gold)">Synthesized Fusion Chimeras:</strong>
        ${chimeras.map(ch => `<div style="font-family:var(--font-mono);margin-top:3px;">• ${ch.name}: <code>${ch.prot}</code> (GRAVY ${ch.gravy}, q=${ch.netCharge})</div>`).join('')}
      </div>
    ` : ''}
  `;

  host.querySelectorAll('button[data-dna-gene]').forEach(btn => {
    btn.addEventListener('click', () => {
      dnaEngine.selectGene(btn.dataset.dnaGene);
      lastDnaStatus = `Switched Forearm Sandbox exon window to ${btn.dataset.dnaGene}.`;
      audio.sfxClick();
      renderDNATab();
      sync3D();
    });
  });

  host.querySelectorAll('button[data-base-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = dnaEngine.mutateBase(Number(btn.dataset.baseIdx));
      lastDnaStatus = `[${res.info.outcome}] ${res.info.reason}`;
      if (res.purged) audio.sfxHit(); else audio.sfxSplice();
      if (res.accepted && res.info.deltaFit > 0 && state.dnaXpAwards < 8) {
        state.dnaXpAwards += 1;
        state.xp += 6;
        showToast('🧬 Adaptive Codon Accepted!', `+6 Evo XP · ${res.info.reason}`);
      }
      unlockAchievement('codon_splicer');
      saveRun();
      renderHUDAndLeftRail();
      renderDNATab();
      sync3D();
    });
  });

  $('btn-dna-evolve').addEventListener('click', () => {
    const res = dnaEngine.runDirectedEvolution(120);
    lastDnaStatus = `Directed Evolution (${activeGid}, 120 rounds): ${res.burstAccepts} adaptive edits accepted (${res.acceptedEdits.join(', ') || 'none'}), ${res.burstPurged} lethal mutants purged by Multi-TP53, ${res.burstSyn} silent codons.`;
    audio.sfxSplice();
    unlockAchievement('codon_splicer');
    if (res.burstAccepts > 0 && state.dnaXpAwards < 8) {
      state.dnaXpAwards += 1;
      state.xp += 10;
      addLog(`Directed DNA Evolution (${activeGid}): ${res.burstAccepts} adaptive edits, ${res.burstPurged} TP53 purges (+10 XP).`, 'evo');
      showToast('⚡ Directed Evolution Complete', `${res.burstAccepts} adaptive edits accepted · ${res.burstPurged} lethal mutants purged by Multi-TP53 (+10 XP)!`);
    } else {
      showToast('⚡ 120 Rounds Evaluated', `${res.burstPurged} lethal mutants purged · ${res.burstSyn} silent codons.`);
    }
    if (sarah3d) {
      sarah3d.setZoomFactor(12);
      document.querySelectorAll('.holo-btn[data-zoom]').forEach(b => b.classList.toggle('active', Number(b.dataset.zoom) === 12));
    }
    saveRun();
    renderAll();
  });

  $('btn-dna-chimera').addEventListener('click', () => {
    const partner = activeGid === 'COL3A1' ? 'MBP' : 'COL3A1';
    const res = dnaEngine.spliceRealExons(activeGid, partner);
    if (res.ok) {
      lastDnaStatus = `Spliced exon chimera ${res.chimera.name} → ${res.chimera.prot} (GRAVY ${res.chimera.gravy}, q=${res.chimera.netCharge}).`;
      audio.sfxBrew();
      unlockAchievement('codon_splicer');
      if (state.dnaXpAwards < 8) { state.dnaXpAwards += 1; state.xp += 10; }
      addLog(`Spliced real exon chimera ${res.chimera.name} -> ${res.chimera.prot}.`, 'evo');
      showToast('🧬 Exon Chimera Spliced!', `${res.chimera.name} translated cleanly (+10 XP)!`);
    } else {
      lastDnaStatus = `[PURGED] ${res.reason}`;
      audio.sfxHit();
      showToast('🛡️ Multi-TP53 Purged Chimera', res.reason);
    }
    saveRun();
    renderAll();
  });

  $('btn-dna-reset').addEventListener('click', () => {
    dnaEngine.resetGene(activeGid);
    lastDnaStatus = `Reset ${activeGid} exon back to wild-type reference sequence.`;
    audio.sfxClick();
    renderDNATab();
    sync3D();
  });
}

function renderWebtoonTab() {
  const host = $('tab-webtoon');
  host.innerHTML = `
    <div class="panel-head">
      <h2 class="panel-title">📖 Complete Engine of Change Webtoon Archive (13 Episodes · 103 Panels)</h2>
      <span class="tb-kicker">CLICK ANY EPISODE TO READ FULL VERTICAL STRIP</span>
    </div>
    <div class="ep-archive-grid">
      ${WEBTOON_EPISODES.map(ep => `
        <article class="ep-tile" data-open-ep="${ep.id}" tabindex="0" role="button">
          <img src="${ep.cover}" alt="Episode ${ep.num}: ${ep.title}" loading="lazy" />
          <div class="ep-tile-body">
            <div class="ep-tile-kicker">S${ep.season} · EP ${String(ep.num).padStart(2, '0')} · ${ep.ch} (${ep.panels} panels)</div>
            <h4>${ep.title}</h4>
            <p>${ep.summary}</p>
          </div>
        </article>
      `).join('')}
    </div>
  `;
  host.querySelectorAll('[data-open-ep]').forEach(tile => {
    const go = () => openWebtoonLightbox(tile.dataset.openEp);
    tile.addEventListener('click', go);
    tile.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}

function openWebtoonLightbox(epId) {
  const ep = WEBTOON_EPISODES.find(e => e.id === epId);
  if (!ep) return;
  if (state) unlockAchievement('webtoon_reader');
  const dlg = $('webtoon-dialog');
  $('webtoon-dialog-kicker').textContent = `SEASON ${ep.season} · EPISODE ${String(ep.num).padStart(2, '0')} · ${ep.ch} (${ep.panels} PANELS)`;
  $('webtoon-dialog-title').textContent = ep.title;
  $('webtoon-dialog-ext').href = ep.url;

  const strip = $('webtoon-strip');
  strip.innerHTML = Array.from({ length: ep.panels }, (_, i) => {
    const pNum = String(i + 1).padStart(2, '0');
    return `<img src="../assets/${ep.id}/panel_${pNum}.jpg" alt="${ep.title} — Panel ${i + 1}" ${i > 1 ? 'loading="lazy"' : ''} />`;
  }).join('');

  dlg.showModal();
  if (state) renderRightRail();
}

// =============================================================================
// SUBJECT FORGE MODAL (Play as Canon Sarah OR Forge Your Own Human Profile!)
// =============================================================================
function refreshStartSubjectSummary() {
  const phys = computeSubjectPhysiology(activeSubject);
  $('start-subject-summary').textContent =
    `${phys.profile.name.toUpperCase()} (${phys.profile.age}${phys.frameShort} · ${phys.profile.massKg.toFixed(1)} kg · ${phys.profile.heightCm} cm · ${phys.pilotW} W Cap · BMR ${phys.bmrKcal} kcal)`;
}

function openSubjectForge() {
  const dlg = $('forge-dialog');
  $('f-name').value = activeSubject.name;
  $('f-frame').value = activeSubject.frame;
  $('f-age').value = activeSubject.age;
  $('f-height').value = activeSubject.heightCm;
  $('f-mass').value = activeSubject.massKg;
  $('f-arch').value = activeSubject.archetype;
  $('f-pledge').value = activeSubject.ironCorePledge;

  $('forge-presets').innerHTML = PRESET_SUBJECTS.map(p => `
    <button type="button" class="btn-game btn-xs" data-preset-id="${p.id}">${p.isCanon ? '⭐ ' : '🪪 '}${p.name} (${p.age}${p.frame[0].toUpperCase()})</button>
  `).join('');

  $('forge-presets').querySelectorAll('button[data-preset-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRESET_SUBJECTS.find(x => x.id === btn.dataset.presetId);
      if (!p) return;
      $('f-name').value = p.name;
      $('f-frame').value = p.frame;
      $('f-age').value = p.age;
      $('f-height').value = p.heightCm;
      $('f-mass').value = p.massKg;
      $('f-arch').value = p.archetype;
      $('f-pledge').value = p.ironCorePledge;
      updateForgePreview();
    });
  });

  updateForgePreview();
  dlg.showModal();
}

function readForgeForm() {
  return {
    ...activeSubject,
    isCanon: $('f-name').value.trim().toLowerCase() === 'sarah brennan',
    name: $('f-name').value.trim() || 'Subject',
    frame: $('f-frame').value,
    age: Number($('f-age').value) || 21,
    heightCm: Number($('f-height').value) || 173,
    massKg: Number($('f-mass').value) || 59,
    archetype: $('f-arch').value,
    ironCorePledge: $('f-pledge').value.trim() || CANON_SARAH_PROFILE.ironCorePledge
  };
}

function updateForgePreview() {
  const phys = computeSubjectPhysiology(readForgeForm());
  $('forge-preview').innerHTML = `
    <strong>${phys.headerSubtitle}</strong><br/>
    Mifflin-St Jeor BMR: <strong>${phys.bmrKcal} kcal/day</strong> (${phys.basalW} W basal) · Hard-Capped Pilot Core: <strong style="color:#5ce1c6">${phys.pilotW} W (${phys.pilotPct}%)</strong> · 0% Free Structural Mass<br/>
    Starting Myelin: <strong>${phys.arch.myelinStart} m/s</strong> · Resting Pulse: <strong>${phys.baseBpm} BPM</strong> · Daily Protein Target: <strong>${phys.proteinTargetG}g</strong> · 3D Morph: H×${phys.morph3D.heightScale} W×${phys.morph3D.widthScale}
  `;
}

// =============================================================================
// SCREEN TRANSITIONS & BOOTSTRAP
// =============================================================================
function showStartScreen() {
  if (cancelActiveMiniGame) { cancelActiveMiniGame(); cancelActiveMiniGame = null; }
  $('start-screen').classList.remove('hidden');
  $('game-cockpit').classList.add('hidden');
  $('hud-strip').classList.add('hidden');
  $('btn-home').classList.add('hidden');
  refreshStartSubjectSummary();
  const saved = loadSavedRun();
  $('btn-continue-run').classList.toggle('hidden', !saved);
}

function enterCockpit() {
  $('start-screen').classList.add('hidden');
  $('game-cockpit').classList.remove('hidden');
  $('hud-strip').classList.remove('hidden');
  $('btn-home').classList.remove('hidden');
  init3DHologram();
  setActiveTab('story');
  renderAll();
}

function startNewRun(mode = 'campaign') {
  audio.enableBio();
  audio.sfxClick();
  state = createFreshState(mode);
  if (!activeSubject.isCanon) unlockAchievement('custom_you');
  loadCurrentEncounter();
  addLog(`Started ${mode.toUpperCase()} run as ${activeSubject.name} (${computeSubjectPhysiology(activeSubject).pilotW} W cap).`, 'evo');
  saveRun();
  enterCockpit();
}

function continueSavedRun() {
  const saved = loadSavedRun();
  if (!saved) return startNewRun('campaign');
  audio.enableBio();
  activeSubject = saved.subject || activeSubject;
  state = saved.state;
  if (!state.currentEncounter) loadCurrentEncounter();
  enterCockpit();
  showToast('Run Resumed', `Welcome back, ${activeSubject.name} — Day ${state.day}.`);
}

// Progressive light-dismiss fallback for <dialog closedby="any"> on browsers lacking closedBy
function installDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const isOutside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach(dlg => {
    let downOutside = false;
    dlg.addEventListener('pointerdown', (e) => { downOutside = isOutside(e, dlg); });
    dlg.addEventListener('pointerup', (e) => { if (downOutside && isOutside(e, dlg)) dlg.close(); });
  });
}

// Range slider visual progress fallback when accent-color is unsupported
function installRangeFallback() {
  if (CSS.supports('accent-color', 'auto')) return;
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el && el.matches('input[type="range"]')) {
      const min = Number(el.min || 0), max = Number(el.max || 100), val = Number(el.value || 0);
      const pct = ((val - min) / Math.max(0.001, max - min)) * 100;
      el.style.setProperty('--progress', `${pct.toFixed(1)}%`);
    }
  });
}

function wireEvents() {
  installDialogLightDismissFallback();
  installRangeFallback();

  // Start screen mode cards
  document.querySelectorAll('button[data-start-mode]').forEach(btn => {
    btn.addEventListener('click', () => startNewRun(btn.dataset.startMode));
  });
  $('btn-continue-run').addEventListener('click', continueSavedRun);
  $('btn-start-archive').addEventListener('click', () => {
    startNewRun('campaign');
    setActiveTab('webtoon');
  });

  // Topbar controls
  $('btn-audio').addEventListener('click', () => {
    const muted = audio.toggleMute();
    $('btn-audio').textContent = muted ? '🔇 Sound: OFF' : '🔊 Sound: ON';
  });
  $('btn-open-forge').addEventListener('click', openSubjectForge);
  $('btn-start-forge').addEventListener('click', openSubjectForge);
  $('btn-home').addEventListener('click', showStartScreen);

  // Ops tabs
  document.querySelectorAll('.ops-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      if (cancelActiveMiniGame) {
        cancelActiveMiniGame();
        cancelActiveMiniGame = null;
      }
      audio.sfxClick();
      setActiveTab(btn.dataset.tab);
    });
  });

  // 4 Cortical Gears
  document.querySelectorAll('.gear-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state) return;
      state.gear = btn.dataset.gear;
      audio.sfxClick();
      addLog(`Shifted Cortical Gear -> ${state.gear.toUpperCase()}.`, 'info');
      saveRun();
      renderAll();
    });
  });

  // 3D Zoom Controls
  document.querySelectorAll('.holo-btn[data-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const z = Number(btn.dataset.zoom);
      currentZoom = z;
      document.querySelectorAll('.holo-btn[data-zoom]').forEach(b => b.classList.toggle('active', b === btn));
      if (sarah3d) sarah3d.setZoomFactor(z);
      audio.sfxClick();
    });
  });

  // Drift Whisper Resist / Yield
  $('btn-drift-resist').addEventListener('click', () => {
    if (!state) return;
    state.drift = clamp(state.drift - 8, 0, 100);
    state.trust = clamp(state.trust + 6, 0, 100);
    state.activeWhisper = null;
    audio.sfxSplice();
    addLog('Locked Constitutional Iron Core against Efficiency Drift (-8 Drift, +6 Trust).', 'evo');
    saveRun();
    renderAll();
  });
  $('btn-drift-yield').addEventListener('click', () => {
    if (!state) return;
    state.drift = clamp(state.drift + 10, 0, 100);
    state.xp += 20;
    state.activeWhisper = null;
    audio.sfxHit();
    addLog('Yielded to cold optimization (+20 Evo XP, +10 Drift).', 'warn');
    checkFailStates();
    saveRun();
    renderAll();
  });

  // Quick Training Drills (Live 60fps Mini-Games anytime!)
  const DRILL_CONFIGS = {
    audit:  { type: 'audit',  title: 'PRACTICE: BRASS-ROD AUDIT',     subtitle: 'Hold/Release [SPACE] to stay < 5.0 mTh without running dry on O₂!', difficulty: 1.0, durationSec: 9 },
    reflex: { type: 'reflex', title: 'PRACTICE: 0.30s MYELIN PARRY',  subtitle: 'Hit [SPACE] inside the green/gold window!', rounds: 3, difficulty: 1.0, enemyName: 'Sparring Drone' },
    triage: { type: 'triage', title: 'PRACTICE: 1.55 W BIO-TRIAGE',   subtitle: 'Route pips across Burn, Toxin & Cortisol!', hazards: ['burn', 'toxin', 'cortisol'], difficulty: 1.0, durationSec: 10 },
    planar: { type: 'planar', title: 'PRACTICE: SYRANIA THz TUNER',   subtitle: 'Match the 1.65 THz wave without bioheat redline!', zoneId: 'syrania_sharn', difficulty: 1.0, durationSec: 10 }
  };
  document.querySelectorAll('button[data-drill]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state || state.ended) return;
      const cfg = DRILL_CONFIGS[btn.dataset.drill];
      if (cfg) startEncounterMiniGame(cfg, true);
    });
  });

  // Subject Forge Form
  const form = $('forge-form');
  form.addEventListener('input', updateForgePreview);
  form.addEventListener('change', updateForgePreview);
  $('btn-forge-reset').addEventListener('click', () => {
    activeSubject = { ...CANON_SARAH_PROFILE };
    saveCustomSubject(activeSubject);
    openSubjectForge();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    activeSubject = readForgeForm();
    saveCustomSubject(activeSubject);
    $('forge-dialog').close();
    refreshStartSubjectSummary();
    if (state) {
      if (!activeSubject.isCanon) unlockAchievement('custom_you');
      addLog(`Subject updated -> ${activeSubject.name} (${computeSubjectPhysiology(activeSubject).headerSubtitle}).`, 'evo');
      saveRun();
      renderAll();
    }
    showToast('🪪 Subject Applied!', `${activeSubject.name} synced to 3D Body & Mifflin-St Jeor biophysics.`);
  });
}

// Boot
wireEvents();
showStartScreen();
