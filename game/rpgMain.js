// =============================================================================
// ENGINE OF CHANGE: SHARN CHRONICLES — rpgMain.js
// Full-Viewport 2D Top-Down Web RPG Loop, Movement, Collision, Stealth Patrols,
// Dialogue & Quests, Party Followers, Shops/Alchemy, Webtoon Codex & Endings!
// =============================================================================

import {
  TILE,
  ZONES,
  ITEMS,
  ALCHEMY_FORMULAS,
  ENEMIES,
  QUEST_ORDER,
  WEBTOON_EPISODES,
  PORTRAITS
} from './rpgWorld.js';
import {
  CANON_SARAH_PROFILE,
  PRESET_SUBJECTS,
  BIO_ADAPTATIONS,
  computeRPGStats,
  tickBackgroundBiology,
  saveCustomSubject,
  loadCustomSubject
} from './rpgBioCore.js';
import { createRPGRenderer } from './rpgRenderer.js';
import { startRPGBattle } from './rpgCombat.js';
import { createGameAudio } from './gameAudio.js';

const SAVE_KEY = 'sharn_chronicles_rpg_v1';
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const $ = (id) => document.getElementById(id);

const audio = createGameAudio();
const canvas = $('rpg-canvas');
const renderer = createRPGRenderer(canvas);

// Live runtime entities
let save = null;
let playing = false;
let inDialogue = false;
let dialogueQueue = null;
let patrols = [];
let player = { x: 4 * TILE + 24, y: 8 * TILE + 24, angle: 0, bob: 0 };
let clickTarget = null;
let trail = [];
let followers = [];
let floatTexts = [];
let lastCam = { camX: 0, camY: 0 };
let keys = {};
let nearby = null;
let patrolCooldown = 0;

function createFreshSave() {
  const subj = loadCustomSubject() || { ...CANON_SARAH_PROFILE };
  return {
    subject: subj,
    zoneId: 'cogsgate',
    level: 1,
    xp: 0,
    evoPoints: 1,
    hp: 90,
    calories: 82,
    silver: 14,
    drift: 6,
    weaponId: null,
    weaponAtk: 0,
    cloakBuffSteps: 0,
    questId: 'q1_rivet',
    party: [],
    discoveredZones: ['cogsgate'],
    openedChests: {},
    flags: {},
    adaptations: { col3a1: 0, myelin: 0, tp53: 0, cloak: 0, furnace: 0, planar: 0 },
    inv: { herring: 1, broth: 1, tea: 1, reagent: 3, vael_flask: 1, oil_vial: 1 }
  };
}

function persistSave() {
  if (!save) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
}

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (p && p.zoneId && ZONES[p.zoneId]) return p;
  } catch (_) {}
  return null;
}

function toast(msg) {
  const host = $('toast-host');
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function spawnFloat(x, y, text, color = '#fbbf24') {
  floatTexts.push({ x, y, text, color, life: 1.4 });
}

// =============================================================================
// ZONE LOADING & COLLISION
// =============================================================================
function loadZone(zoneId, spawnX = null, spawnY = null) {
  const zone = ZONES[zoneId] || ZONES.cogsgate;
  save.zoneId = zone.id;
  if (!save.discoveredZones.includes(zone.id)) save.discoveredZones.push(zone.id);

  const sx = spawnX != null ? spawnX : zone.spawn.x;
  const sy = spawnY != null ? spawnY : zone.spawn.y;
  player.x = sx * TILE + TILE / 2;
  player.y = sy * TILE + TILE / 2;
  clickTarget = null;
  trail = [];
  followers = save.party.map((id, i) => ({
    id,
    x: player.x - (i + 1) * 26,
    y: player.y + 10,
    angle: 0,
    bob: 0
  }));

  patrols = (zone.patrols || []).map(p => ({
    ...p,
    x: p.waypoints[0].x * TILE + TILE / 2,
    y: p.waypoints[0].y * TILE + TILE / 2,
    wpIdx: 1 % p.waypoints.length,
    angle: 0,
    bob: 0,
    defeated: Boolean(save.flags[`pat_${p.id}`])
  }));
  patrolCooldown = 1.6;
  persistSave();
  updateHUD();
}

function isWalkable(px, py) {
  const zone = ZONES[save.zoneId];
  const r = 12;
  const pts = [
    [px - r, py - r], [px + r, py - r],
    [px - r, py + r], [px + r, py + r]
  ];
  for (const [cx, cy] of pts) {
    const col = Math.floor(cx / TILE);
    const row = Math.floor(cy / TILE);
    if (row < 0 || row >= zone.map.length || col < 0 || col >= zone.map[0].length) return false;
    const ch = zone.map[row][col];
    if (ch === '#' || ch === '~') return false;
  }
  return true;
}

// =============================================================================
// HUD UPDATE
// =============================================================================
function updateHUD() {
  if (!save) return;
  const st = computeRPGStats(save);
  save.hp = Math.min(st.maxHp, save.hp);

  $('hud-name').textContent = `${save.subject.name.split(' ')[0]} · Lv ${st.level}`;
  $('hud-silver').textContent = `${save.silver} Sp`;
  $('hud-hp-txt').textContent = `${Math.round(save.hp)} / ${st.maxHp}`;
  $('hud-hp-bar').style.width = `${Math.round((save.hp / st.maxHp) * 100)}%`;
  $('hud-hp-bar').style.background = save.hp < st.maxHp * 0.35 ? '#f43f5e' : '#4cc4ab';

  $('hud-food-txt').textContent = `${Math.round(save.calories)}%`;
  $('hud-food-bar').style.width = `${Math.round(save.calories)}%`;
  $('hud-food-bar').style.background = st.ampkStall ? '#38bdf8' : '#e2b15b';

  const pills = [];
  if (st.stealthMTh >= 5.0) pills.push(`<span class="hud-pill warn">⚠ ${st.stealthMTh} mTh EXPOSED</span>`);
  else pills.push(`<span class="hud-pill">🕶️ ${save.cloakBuffSteps > 0 ? 'CLOAKED' : '0.000 INERT'}</span>`);
  if (save.party.includes('maren')) pills.push('<span class="hud-pill">+ Maren</span>');
  if (save.party.includes('rivet')) pills.push('<span class="hud-pill">+ Rivet</span>');
  if (save.evoPoints > 0) pills.push(`<span class="hud-pill" style="border-color:#fbbf24;color:#fde68a;">✨ ${save.evoPoints} Evo Pt!</span>`);
  $('hud-party-row').innerHTML = pills.join('');

  const zone = ZONES[save.zoneId];
  $('hud-act-lbl').textContent = `ACT ${['I', 'II', 'III'][zone.act - 1] || 'I'} · SHARN`;
  $('hud-zone-name').textContent = zone.name;
  const q = QUEST_ORDER.find(x => x.id === save.questId) || QUEST_ORDER[QUEST_ORDER.length - 1];
  $('hud-quest-goal').textContent = q.goal;

  const rations = (save.inv.herring || 0) + (save.inv.broth || 0);
  $('qb-food').textContent = String(rations);
  $('qb-oil').textContent = String(save.inv.oil_vial || 0);
}

// =============================================================================
// INTERACTION, DIALOGUE & QUESTS
// =============================================================================
function findNearestInteractable() {
  const zone = ZONES[save.zoneId];
  let best = null;
  let bestDist = 76;

  // NPCs
  for (const npc of zone.npcs) {
    if (npc.battleFlag && save.flags[npc.battleFlag]) continue;
    if (npc.id === 'maren' && save.party.includes('maren')) continue;
    if (npc.id === 'rivet' && save.party.includes('rivet')) continue;
    const nx = npc.x * TILE + TILE / 2;
    const ny = npc.y * TILE + TILE / 2;
    const d = Math.hypot(player.x - nx, player.y - ny);
    if (d < bestDist) {
      bestDist = d;
      best = { kind: 'npc', obj: npc, x: nx, y: ny, label: npc.name };
    }
  }

  // Chests
  for (const ch of zone.chests) {
    if (save.openedChests[ch.id]) continue;
    const cx = ch.x * TILE + TILE / 2;
    const cy = ch.y * TILE + TILE / 2;
    const d = Math.hypot(player.x - cx, player.y - cy);
    if (d < bestDist) {
      bestDist = d;
      best = { kind: 'chest', obj: ch, x: cx, y: cy, label: `Loot ${ch.label}` };
    }
  }

  // Portals
  for (const p of zone.portals) {
    const px = p.x * TILE + TILE / 2;
    const py = p.y * TILE + TILE / 2;
    const d = Math.hypot(player.x - px, player.y - py);
    if (d < bestDist) {
      bestDist = d;
      best = { kind: 'portal', obj: p, x: px, y: py, label: p.label };
    }
  }
  return best;
}

function triggerInteract() {
  if (!playing || inDialogue || save.inCombat) return;
  const target = findNearestInteractable();
  if (!target) {
    toast('Walk closer to a character, crate, bench, or staircase.');
    return;
  }

  if (target.kind === 'chest') {
    const ch = target.obj;
    save.openedChests[ch.id] = true;
    audio.sfxCoin();
    if (ch.silver) save.silver += ch.silver;
    if (ch.item) {
      const it = ITEMS[ch.item];
      if (it && it.weaponAtk && it.weaponAtk > (save.weaponAtk || 0)) {
        save.weaponId = it.id;
        save.weaponAtk = it.weaponAtk;
        toast(`⚔️ Equipped ${it.name} (+${it.weaponAtk} ATK)!`);
      } else {
        save.inv[ch.item] = (save.inv[ch.item] || 0) + (ch.qty || 1);
      }
    }
    spawnFloat(target.x, target.y - 10, `+${ch.silver || 0} Sp · ${ITEMS[ch.item]?.name || ''}`, '#fbbf24');
    persistSave();
    updateHUD();
    return;
  }

  if (target.kind === 'portal') {
    const p = target.obj;
    if (p.reqFlag && !save.flags[p.reqFlag]) {
      audio.sfxHit();
      toast('🔒 Way blocked — complete the current district objective first!');
      return;
    }
    audio.sfxClick();
    loadZone(p.to, p.toX, p.toY);
    toast(`📍 Entered ${ZONES[p.to].name}`);
    return;
  }

  if (target.kind === 'npc') {
    const npc = target.obj;
    if (npc.reqFlag && !save.flags[npc.reqFlag]) {
      toast('Defeat the Shadow of The Twelve first to reach the Horizon!');
      return;
    }
    if (npc.openModal === 'shop') { openShopModal(); return; }
    if (npc.openModal === 'alchemy') { openAlchemyModal(); return; }
    if (npc.openModal === 'ending') { openEndingModal(); return; }
    openDialogue(npc);
  }
}

function openDialogue(npc) {
  inDialogue = true;
  clickTarget = null;
  dialogueQueue = { npc, idx: 0 };
  audio.sfxClick();
  renderDialogue();
}

function renderDialogue() {
  if (!dialogueQueue) return;
  const { npc, idx } = dialogueQueue;
  const box = $('dialogue-box');
  box.classList.remove('hidden');
  $('dlg-portrait').src = npc.portrait || PORTRAITS.sarah;
  $('dlg-speaker').textContent = npc.name;
  $('dlg-text').textContent = npc.lines[idx] || '';

  const isLast = idx >= npc.lines.length - 1;
  const actions = $('dlg-actions');
  const ep = npc.epCutscene ? WEBTOON_EPISODES.find(e => e.id === npc.epCutscene) : null;

  actions.innerHTML = `
    ${isLast && npc.battleEnemy
      ? `<button type="button" class="rpg-btn rpg-btn-gold" id="dlg-fight">⚔️ Engage Battle!</button>`
      : `<button type="button" class="rpg-btn rpg-btn-gold" id="dlg-next">${isLast ? 'Continue [E]' : 'Next →'}</button>`}
    ${ep ? `<button type="button" class="rpg-btn rpg-btn-sm" id="dlg-comic">📖 View ${ep.id.toUpperCase()} Panel Strip</button>` : ''}
    <button type="button" class="rpg-btn rpg-btn-sm" id="dlg-close">Leave</button>
  `;

  const closeDlg = () => {
    box.classList.add('hidden');
    inDialogue = false;
    dialogueQueue = null;
  };

  if ($('dlg-next')) {
    $('dlg-next').addEventListener('click', () => {
      if (!isLast) {
        dialogueQueue.idx += 1;
        audio.sfxClick();
        renderDialogue();
      } else {
        applyNpcReward(npc);
        closeDlg();
      }
    });
  }
  if ($('dlg-fight')) {
    $('dlg-fight').addEventListener('click', () => {
      closeDlg();
      launchBattle(npc.battleEnemy, {
        onWin: () => {
          if (npc.battleFlag) save.flags[npc.battleFlag] = true;
          if (npc.advanceQuestOnWin) save.questId = npc.advanceQuestOnWin;
        }
      });
    });
  }
  if ($('dlg-comic') && ep) {
    $('dlg-comic').addEventListener('click', () => openWebtoonEpisode(ep.id));
  }
  $('dlg-close').addEventListener('click', closeDlg);
}

function applyNpcReward(npc) {
  if (npc.onTalkFlag) save.flags[npc.onTalkFlag] = true;
  if (!npc.reward || save.flags[`rew_${npc.id}`]) {
    persistSave();
    updateHUD();
    return;
  }
  save.flags[`rew_${npc.id}`] = true;
  const r = npc.reward;
  if (r.silver) { save.silver += r.silver; spawnFloat(player.x, player.y - 24, `+${r.silver} Sp`, '#fbbf24'); }
  if (r.xp) { save.xp += r.xp; spawnFloat(player.x, player.y - 40, `+${r.xp} XP`, '#5ce1c6'); }
  if (r.item) save.inv[r.item] = (save.inv[r.item] || 0) + 1;
  if (r.fullHeal) {
    const st = computeRPGStats(save);
    save.hp = st.maxHp;
    save.calories = Math.max(save.calories, 85);
    toast('🔥 Vela’s Kiln warmed & fully restored you!');
  }
  if (r.setFlag) save.flags[r.setFlag] = true;
  if (r.advanceQuest) save.questId = r.advanceQuest;
  if (r.recruit && !save.party.includes(r.recruit)) {
    save.party.push(r.recruit);
    followers.push({ id: r.recruit, x: player.x - 28, y: player.y + 8, angle: 0, bob: 0 });
    audio.sfxVictory();
    toast(`🤝 ${r.recruit === 'maren' ? 'Maren Dask' : 'Rivet'} joined your party!`);
  } else {
    audio.sfxCoin();
  }
  persistSave();
  updateHUD();
}

// =============================================================================
// COMBAT LAUNCHER
// =============================================================================
function launchBattle(enemyId, hooks = {}) {
  const spec = ENEMIES[enemyId];
  if (!spec) return;
  save.inCombat = true;
  clickTarget = null;
  keys = {};
  $('hud-left').classList.add('hidden');
  $('hud-right').classList.add('hidden');
  $('hud-bottom').classList.add('hidden');

  startRPGBattle($('battle-overlay'), spec, save, audio, (res) => {
    save.inCombat = false;
    $('hud-left').classList.remove('hidden');
    $('hud-right').classList.remove('hidden');
    $('hud-bottom').classList.remove('hidden');
    patrolCooldown = 2.5;
    if (res.won) {
      save.xp += spec.xp;
      save.silver += spec.silver;
      spawnFloat(player.x, player.y - 24, `+${spec.xp} XP · +${spec.silver} Sp`, '#5ce1c6');
      toast(`🏆 Defeated ${spec.name}! (+${spec.xp} XP, +${spec.silver} Sp)`);
      if (hooks.onWin) hooks.onWin();
      tickBackgroundBiology(save, 0.1, toast);
    } else if (res.fled) {
      toast('🏃 Slipped back into the Sharn fog.');
    } else {
      // Knocked out -> Maren/Rivet haul you safely back to zone entrance with 55% HP
      const st = computeRPGStats(save);
      save.hp = Math.round(st.maxHp * 0.6);
      save.calories = Math.max(30, save.calories - 15);
      save.silver = Math.max(0, save.silver - 4);
      const z = ZONES[save.zoneId];
      player.x = z.spawn.x * TILE + TILE / 2;
      player.y = z.spawn.y * TILE + TILE / 2;
      toast('🩹 Hauled clear of the cobbles — Zero-Scar stabilized you at 60% HP.');
    }
    persistSave();
    updateHUD();
  });
}

// =============================================================================
// ON-DEMAND RPG DIALOGS (Character/Hidden Calculator, Bag/Shop/Alchemy, Map, Webtoon)
// =============================================================================
function openModal(kicker, title, html) {
  const dlg = $('rpg-dialog');
  $('rpg-dialog-kicker').textContent = kicker;
  $('rpg-dialog-title').textContent = title;
  $('rpg-dialog-body').innerHTML = html;
  if (!dlg.open) dlg.showModal();
}

function openCharacterModal() {
  const st = computeRPGStats(save);
  const xpNeed = save.level * 70;
  openModal(
    'CHARACTER SHEET · BACKGROUND BIOPHYSICS ENGINE',
    `${save.subject.name} — Level ${st.level}`,
    `
      <div class="card-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-bottom:14px;">
        <div class="rpg-card">
          <h4>Core RPG Combat Stats</h4>
          <p>
            <strong>HP:</strong> ${Math.round(save.hp)} / ${st.maxHp}<br/>
            <strong>ATK:</strong> ${st.atk} ${save.weaponId ? `(${ITEMS[save.weaponId].name})` : '(Bare / Improvised)'}<br/>
            <strong>DEF:</strong> ${st.def} · <strong>XP:</strong> ${save.xp} / ${xpNeed}<br/>
            <strong>Adaptation Points:</strong> <strong style="color:#fbbf24">${save.evoPoints}</strong>
          </p>
        </div>
        <div class="rpg-card">
          <h4>Silent Sarah Engine (Background)</h4>
          <p>
            <strong>Pilot Cap:</strong> ${st.phys.pilotW} W (${st.phys.pilotPct}% · 0% free mass)<br/>
            <strong>Myelin Speed:</strong> ${Math.round(st.myelinMs)} m/s (Crit/Walk boost)<br/>
            <strong>Arcane Signature:</strong> ${st.stealthMTh} mTh (Guard Cones ×${st.detectionScale.toFixed(2)})<br/>
            <strong>BMR:</strong> ${st.phys.bmrKcal} kcal/day · <strong>Pulse:</strong> ${st.bpm} BPM
          </p>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
        <span class="rpg-kicker">EVOLVE ADAPTATIONS (SPEND ADAPTATION POINTS OR XP)</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${PRESET_SUBJECTS.map(p => `<button type="button" class="rpg-btn rpg-btn-sm" data-switch-subj="${p.id}">🪪 ${p.name}</button>`).join('')}
        </div>
      </div>
      <div class="card-grid">
        ${BIO_ADAPTATIONS.map(ad => {
          const lvl = save.adaptations[ad.id] || 0;
          const maxed = lvl >= ad.maxLvl;
          const canPts = save.evoPoints > 0;
          const costXp = ad.xpCost + lvl * 20;
          return `
            <div class="rpg-card">
              <h4>${ad.icon} ${ad.name} (Lv ${lvl}/${ad.maxLvl})</h4>
              <p>${ad.desc}</p>
              <div class="rpg-card-foot">
                <span style="font-family:var(--font-mono);font-size:11px;color:#5ce1c6;">${maxed ? 'MAXED' : (canPts ? '1 Evo Point' : `${costXp} XP`)}</span>
                <button type="button" class="rpg-btn rpg-btn-sm rpg-btn-teal" data-evolve="${ad.id}" ${maxed || (!canPts && save.xp < costXp) ? 'disabled' : ''}>${maxed ? 'Maxed' : 'Evolve'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `
  );

  const body = $('rpg-dialog-body');
  body.querySelectorAll('button[data-evolve]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.evolve;
      const spec = BIO_ADAPTATIONS.find(a => a.id === id);
      const lvl = save.adaptations[id] || 0;
      if (!spec || lvl >= spec.maxLvl) return;
      const costXp = spec.xpCost + lvl * 20;
      if (save.evoPoints > 0) save.evoPoints -= 1;
      else if (save.xp >= costXp) save.xp -= costXp;
      else return;
      save.adaptations[id] = lvl + 1;
      audio.sfxSplice();
      toast(`🧬 Evolved ${spec.name} Lv ${lvl + 1}!`);
      persistSave();
      updateHUD();
      openCharacterModal();
    });
  });

  body.querySelectorAll('button[data-switch-subj]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRESET_SUBJECTS.find(x => x.id === btn.dataset.switchSubj);
      if (!p) return;
      save.subject = { ...p };
      saveCustomSubject(save.subject);
      audio.sfxClick();
      toast(`🪪 Switched Subject -> ${p.name}`);
      persistSave();
      updateHUD();
      openCharacterModal();
    });
  });
}

function openBagModal() {
  const owned = Object.entries(save.inv).filter(([, qty]) => qty > 0);
  openModal(
    'FIELD PACK & RATIONS',
    `Inventory (${save.silver} Silver)`,
    owned.length === 0
      ? '<p style="color:var(--dim);">Your pack is empty. Loot crates or trade with vendors in Lower Dura &amp; Northedge.</p>'
      : `<div class="card-grid">${owned.map(([id, qty]) => {
          const it = ITEMS[id];
          if (!it) return '';
          const usable = id === 'herring' || id === 'broth' || id === 'tea' || id === 'oil_vial';
          return `
            <div class="rpg-card">
              <h4>${it.icon} ${it.name} ×${qty}</h4>
              <p>${it.desc}</p>
              <div class="rpg-card-foot">
                <span style="font-family:var(--font-mono);font-size:11px;color:#94a3b8;">${it.weaponAtk ? 'Equipped' : (usable ? 'Usable Now' : 'Bench / Combat')}</span>
                ${usable ? `<button type="button" class="rpg-btn rpg-btn-sm rpg-btn-gold" data-use-item="${id}">Use</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>`
  );
  $('rpg-dialog-body').querySelectorAll('button[data-use-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      useOverworldItem(btn.dataset.useItem);
      openBagModal();
    });
  });
}

function openShopModal() {
  const shopIds = ['herring', 'broth', 'tea', 'reagent', 'vael_flask', 'oil_vial', 'oak_spoke', 'byeshk_bar'];
  openModal(
    'SHARN MARKET STALL · IN-GAME SILVER TRADE',
    `Provisioner (${save.silver} Sp Available)`,
    `<div class="card-grid">${shopIds.map(id => {
      const it = ITEMS[id];
      const alreadyEq = it.weaponAtk && save.weaponAtk >= it.weaponAtk;
      return `
        <div class="rpg-card">
          <h4>${it.icon} ${it.name}</h4>
          <p>${it.desc}</p>
          <div class="rpg-card-foot">
            <span style="font-family:var(--font-mono);font-size:12px;color:#fbbf24;">${it.price} Silver</span>
            <button type="button" class="rpg-btn rpg-btn-sm rpg-btn-gold" data-trade="${id}" ${alreadyEq || save.silver < it.price ? 'disabled' : ''}>${alreadyEq ? 'Owned' : 'Trade'}</button>
          </div>
        </div>
      `;
    }).join('')}</div>`
  );
  $('rpg-dialog-body').querySelectorAll('button[data-trade]').forEach(btn => {
    btn.addEventListener('click', () => {
      const it = ITEMS[btn.dataset.trade];
      if (!it || save.silver < it.price) return;
      save.silver -= it.price;
      audio.sfxCoin();
      if (it.weaponAtk) {
        save.weaponId = it.id;
        save.weaponAtk = it.weaponAtk;
        toast(`⚔️ Equipped ${it.name} (+${it.weaponAtk} ATK)!`);
      } else {
        save.inv[it.id] = (save.inv[it.id] || 0) + 1;
        toast(`Traded for ${it.icon} ${it.name}`);
      }
      persistSave();
      updateHUD();
      openShopModal();
    });
  });
}

function openAlchemyModal() {
  const reag = save.inv.reagent || 0;
  openModal(
    'SHARN ALCHEMY BENCH',
    `Brew Compounds (${reag} Raw Reagents · ${save.silver} Sp)`,
    `<div class="card-grid">${ALCHEMY_FORMULAS.map(f => `
      <div class="rpg-card">
        <h4>⚗️ ${f.name}</h4>
        <p>${f.desc}</p>
        <div class="rpg-card-foot">
          <span style="font-family:var(--font-mono);font-size:11px;color:#5ce1c6;">${f.reagents} Reagents</span>
          <button type="button" class="rpg-btn rpg-btn-sm rpg-btn-teal" data-brew="${f.id}" ${reag < f.reagents ? 'disabled' : ''}>Brew</button>
        </div>
      </div>
    `).join('')}</div>`
  );
  $('rpg-dialog-body').querySelectorAll('button[data-brew]').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = ALCHEMY_FORMULAS.find(x => x.id === btn.dataset.brew);
      if (!f || (save.inv.reagent || 0) < f.reagents) return;
      save.inv.reagent -= f.reagents;
      if (f.silver) save.silver += f.silver;
      if (f.xp) save.xp += f.xp;
      if (f.giveItem) save.inv[f.giveItem] = (save.inv[f.giveItem] || 0) + 1;
      audio.sfxBrew();
      toast(`⚗️ Brewed ${f.name}!`);
      tickBackgroundBiology(save, 0.1, toast);
      persistSave();
      updateHUD();
      openAlchemyModal();
    });
  });
}

function openMapModal() {
  openModal(
    'SHARN TOWER TRANSIT',
    'Discovered Districts (Click to Fast-Travel)',
    `<div class="card-grid">${Object.values(ZONES).map(z => {
      const disc = save.discoveredZones.includes(z.id);
      const cur = save.zoneId === z.id;
      return `
        <div class="rpg-card">
          <h4>${cur ? '📍 ' : ''}${z.name}</h4>
          <p>Act ${z.act} · ${disc ? 'Discovered & Ready for Transit' : 'Unexplored — reach via stairs/gates first.'}</p>
          <div class="rpg-card-foot">
            <span style="font-family:var(--font-mono);font-size:11px;color:${cur ? '#fbbf24' : '#5ce1c6'}">${cur ? 'HERE' : (disc ? 'OPEN' : 'LOCKED')}</span>
            <button type="button" class="rpg-btn rpg-btn-sm rpg-btn-gold" data-travel="${z.id}" ${!disc || cur ? 'disabled' : ''}>Travel</button>
          </div>
        </div>
      `;
    }).join('')}</div>`
  );
  $('rpg-dialog-body').querySelectorAll('button[data-travel]').forEach(btn => {
    btn.addEventListener('click', () => {
      $('rpg-dialog').close();
      loadZone(btn.dataset.travel);
      toast(`📍 Fast-traveled to ${ZONES[btn.dataset.travel].name}`);
    });
  });
}

function openWebtoonCodex() {
  openModal(
    'ENGINE OF CHANGE · COMPLETE COMIC ARCHIVE',
    'All 13 Painterly Webtoon Episodes (103 Panels)',
    `<div class="card-grid">${WEBTOON_EPISODES.map(ep => `
      <div class="rpg-card" style="padding:0;overflow:hidden;">
        <img src="${ep.cover}" alt="${ep.title}" loading="lazy" style="width:100%;height:112px;object-fit:cover;display:block;" />
        <div style="padding:10px;display:flex;flex-direction:column;gap:5px;flex:1;">
          <div class="rpg-kicker">S${ep.season} · EP ${String(ep.num).padStart(2, '0')} (${ep.panels} panels)</div>
          <h4>${ep.title}</h4>
          <p>${ep.summary}</p>
          <button type="button" class="rpg-btn rpg-btn-sm rpg-btn-gold" data-open-ep="${ep.id}">Read Strip</button>
        </div>
      </div>
    `).join('')}</div>`
  );
  $('rpg-dialog-body').querySelectorAll('button[data-open-ep]').forEach(btn => {
    btn.addEventListener('click', () => openWebtoonEpisode(btn.dataset.openEp));
  });
}

function openWebtoonEpisode(epId) {
  const ep = WEBTOON_EPISODES.find(e => e.id === epId);
  if (!ep) return;
  openModal(
    `SEASON ${ep.season} · EPISODE ${String(ep.num).padStart(2, '0')} · ${ep.ch}`,
    ep.title,
    `
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
        <button type="button" class="rpg-btn rpg-btn-sm" id="btn-back-codex">← All 13 Episodes</button>
        <a href="${ep.url}" target="_blank" rel="noopener" class="rpg-btn rpg-btn-sm rpg-btn-teal">Open Standalone Page ↗</a>
      </div>
      <div class="comic-strip">
        ${Array.from({ length: ep.panels }, (_, i) =>
          `<img src="../assets/${ep.id}/panel_${String(i + 1).padStart(2, '0')}.jpg" alt="${ep.title} Panel ${i + 1}" ${i > 1 ? 'loading="lazy"' : ''} />`
        ).join('')}
      </div>
    `
  );
  const backBtn = $('btn-back-codex');
  if (backBtn) backBtn.addEventListener('click', openWebtoonCodex);
}

function openEndingModal() {
  openModal(
    'THE ONE PIVOT · AGE 21 → 1,021',
    'Choose Your Millennium Horizon',
    `
      <p style="margin-top:0;color:#dbe6f5;font-size:14px;">
        Standing above Ashblack’s glowing spires with Maren and Rivet behind you, Sarah’s hidden bio-energetic engine reaches full maturity. Choose how your chronicle echoes across the next thousand years:
      </p>
      <div class="card-grid">
        <div class="rpg-card">
          <h4>🕶️ Road A — Null-Organism Ghost</h4>
          <p>Lock κ = 0.000 forever. Invisible to every Dragonmarked crystal and planar watcher — free, quiet, and untouchable.</p>
          <button type="button" class="rpg-btn rpg-btn-gold" data-road="Null-Organism Ghost">Choose Road A</button>
        </div>
        <div class="rpg-card">
          <h4>✨ Road B — Bio-Arcane Resonator</h4>
          <p>Bridge Earth biochemistry and Eberron’s manifest zones into a brand-new discipline of living arcane craft.</p>
          <button type="button" class="rpg-btn rpg-btn-teal" data-road="Bio-Arcane Resonator">Choose Road B</button>
        </div>
        <div class="rpg-card">
          <h4>🌌 Road C — Iron Core Symbiont</h4>
          <p>Keep your 21-year-old humanity unbroken beside the people you chose to save — immortal body, mortal heart.</p>
          <button type="button" class="rpg-btn rpg-btn-gold" data-road="Iron Core Symbiont">Choose Road C</button>
        </div>
      </div>
    `
  );
  $('rpg-dialog-body').querySelectorAll('button[data-road]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.sfxVictory();
      const road = btn.dataset.road;
      openModal(
        'CHRONICLE COMPLETE · VICTORY!',
        `🏆 ${road}`,
        `
          <img src="../assets/hero_rail.jpg" alt="Sharn Horizon" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:12px;" />
          <p style="font-size:15px;color:#f8fafc;">Congratulations! <strong>${save.subject.name}</strong> conquered all 6 Sharn districts at <strong>Level ${save.level}</strong> with <strong>${save.silver} Sp</strong> and sealed the <strong>${road}</strong> ending!</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="rpg-btn rpg-btn-gold" id="btn-keep-roaming">Keep Exploring Sharn</button>
            <button type="button" class="rpg-btn rpg-btn-teal" id="btn-new-adventure">Start Fresh Adventure</button>
          </div>
        `
      );
      $('btn-keep-roaming').addEventListener('click', () => $('rpg-dialog').close());
      $('btn-new-adventure').addEventListener('click', () => {
        $('rpg-dialog').close();
        startAdventure(true);
      });
    });
  });
}

function useOverworldItem(id) {
  if (!save || (save.inv[id] || 0) <= 0) return;
  const st = computeRPGStats(save);
  save.inv[id] -= 1;
  if (id === 'herring') {
    save.calories = clamp(save.calories + 32, 0, 100);
    save.hp = Math.min(st.maxHp, save.hp + 18);
    audio.sfxCoin();
    spawnFloat(player.x, player.y - 20, '+32% Food · +18 HP', '#5ce1c6');
  } else if (id === 'broth') {
    save.calories = clamp(save.calories + 45, 0, 100);
    save.hp = Math.min(st.maxHp, save.hp + 45);
    audio.sfxCoin();
    spawnFloat(player.x, player.y - 20, '+45% Food · +45 HP', '#5ce1c6');
  } else if (id === 'tea') {
    save.hp = Math.min(st.maxHp, save.hp + 20);
    save.drift = Math.max(0, save.drift - 12);
    audio.sfxBrew();
    spawnFloat(player.x, player.y - 20, '+20 HP · Warm Calm', '#e2b15b');
  } else if (id === 'oil_vial') {
    save.cloakBuffSteps = 45;
    audio.sfxSplice();
    toast('🛢️ Rock-Oil Cloak active (45s) — guard crystal vision cones shrunk!');
  }
  persistSave();
  updateHUD();
}

// =============================================================================
// MAIN 60FPS GAME LOOP
// =============================================================================
let prevFrame = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - prevFrame) / 1000);
  prevFrame = now;
  const timeSec = now / 1000;

  // Render live rain-drenched Cogsgate even behind the title screen!
  const activeSave = save || createFreshSave();
  const zone = ZONES[activeSave.zoneId] || ZONES.cogsgate;
  const stats = computeRPGStats(activeSave);

  if (playing && !inDialogue && !activeSave.inCombat && !$('rpg-dialog').open) {
    // 1. Player Movement (WASD / Arrows OR Click-to-Walk)
    let dx = 0, dy = 0;
    if (keys.KeyW || keys.ArrowUp) dy -= 1;
    if (keys.KeyS || keys.ArrowDown) dy += 1;
    if (keys.KeyA || keys.ArrowLeft) dx -= 1;
    if (keys.KeyD || keys.ArrowRight) dx += 1;

    if (dx !== 0 || dy !== 0) {
      clickTarget = null;
      const len = Math.hypot(dx, dy);
      dx /= len; dy /= len;
    } else if (clickTarget) {
      const tx = clickTarget.x - player.x;
      const ty = clickTarget.y - player.y;
      const dist = Math.hypot(tx, ty);
      if (dist < 8) {
        clickTarget = null;
      } else {
        dx = tx / dist;
        dy = ty / dist;
      }
    }

    activeSave.isMoving = (dx !== 0 || dy !== 0);
    if (activeSave.isMoving) {
      player.angle = Math.atan2(dy, dx);
      player.bob += dt;
      const step = stats.moveSpeed * dt;
      const nx = player.x + dx * step;
      const ny = player.y + dy * step;
      if (isWalkable(nx, player.y)) player.x = nx;
      if (isWalkable(player.x, ny)) player.y = ny;

      trail.unshift({ x: player.x, y: player.y, angle: player.angle });
      if (trail.length > 60) trail.pop();
    }

    // 2. Smooth Party Followers (Maren & Rivet!)
    followers.forEach((f, idx) => {
      const sample = trail[Math.min(trail.length - 1, (idx + 1) * 16)];
      if (sample) {
        const fx = sample.x - f.x;
        const fy = sample.y - f.y;
        const fd = Math.hypot(fx, fy);
        if (fd > 4) {
          f.x += fx * Math.min(1, dt * 7);
          f.y += fy * Math.min(1, dt * 7);
          f.angle = Math.atan2(fy, fx);
          f.bob += dt;
        }
      }
    });

    // 3. Patrol Movement & Stealth Cone Detection
    if (patrolCooldown > 0) patrolCooldown -= dt;
    for (const pat of patrols) {
      if (pat.defeated) continue;
      const wp = pat.waypoints[pat.wpIdx];
      const tx = wp.x * TILE + TILE / 2;
      const ty = wp.y * TILE + TILE / 2;
      const px = tx - pat.x;
      const py = ty - pat.y;
      const pd = Math.hypot(px, py);
      if (pd < 6) {
        pat.wpIdx = (pat.wpIdx + 1) % pat.waypoints.length;
      } else {
        pat.x += (px / pd) * pat.speed * dt;
        pat.y += (py / pd) * pat.speed * dt;
        pat.angle = Math.atan2(py, px);
        pat.bob += dt * 0.7;
      }

      // Check if player walked inside vision cone!
      if (patrolCooldown <= 0) {
        const rad = pat.vision * (pat.crystal ? stats.detectionScale : 1.0);
        const distP = Math.hypot(player.x - pat.x, player.y - pat.y);
        if (distP < rad) {
          const angToP = Math.atan2(player.y - pat.y, player.x - pat.x);
          let diff = Math.abs(angToP - pat.angle);
          if (diff > Math.PI) diff = Math.PI * 2 - diff;
          if (diff < 0.48 || distP < 36) {
            toast(`🚨 Spotted by ${pat.name}!`);
            launchBattle(pat.enemy, {
              onWin: () => {
                pat.defeated = true;
                activeSave.flags[`pat_${pat.id}`] = true;
              }
            });
            break;
          }
        }
      }
    }

    // 4. Silent Background Sarah Biophysics Tick!
    tickBackgroundBiology(activeSave, dt, toast);
    nearby = findNearestInteractable();
    updateHUD();
  }

  lastCam = renderer.render({
    zone,
    player,
    followers,
    patrols,
    save: activeSave,
    stats,
    nearbyPrompt: playing && !inDialogue && !activeSave.inCombat ? nearby : null,
    floatTexts,
    timeSec,
    dt
  });

  requestAnimationFrame(loop);
}

// =============================================================================
// BOOT & CONTROLS
// =============================================================================
function startAdventure(fresh = false) {
  audio.enableBio();
  audio.sfxClick();
  save = fresh ? createFreshSave() : (readSave() || createFreshSave());
  playing = true;
  $('title-overlay').classList.add('hidden');
  $('hud-left').classList.remove('hidden');
  $('hud-right').classList.remove('hidden');
  $('hud-bottom').classList.remove('hidden');
  loadZone(save.zoneId);
  toast(fresh ? '🌧️ Woke beside a dry chalk scorch ring in Cogsgate Slag.' : `▶ Resumed in ${ZONES[save.zoneId].name}`);
}

function installDialogFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const dlg = $('rpg-dialog');
  const outside = (e) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let downOut = false;
  dlg.addEventListener('pointerdown', (e) => { downOut = outside(e); });
  dlg.addEventListener('pointerup', (e) => { if (downOut && outside(e)) dlg.close(); });
}

function wireControls() {
  installDialogFallback();

  if (readSave()) $('btn-continue-game').classList.remove('hidden');
  $('btn-new-game').addEventListener('click', () => startAdventure(true));
  $('btn-continue-game').addEventListener('click', () => startAdventure(false));
  $('btn-title-codex').addEventListener('click', openWebtoonCodex);

  $('btn-menu-char').addEventListener('click', openCharacterModal);
  $('btn-menu-bag').addEventListener('click', openBagModal);
  $('btn-menu-map').addEventListener('click', openMapModal);
  $('btn-menu-codex').addEventListener('click', openWebtoonCodex);
  $('btn-interact').addEventListener('click', triggerInteract);

  $('btn-sound').addEventListener('click', () => {
    const muted = audio.toggleMute();
    $('btn-sound').textContent = muted ? '🔇' : '🔊';
  });

  $('btn-quick-eat').addEventListener('click', () => {
    if (!save) return;
    if ((save.inv.broth || 0) > 0) useOverworldItem('broth');
    else if ((save.inv.herring || 0) > 0) useOverworldItem('herring');
    else toast('Out of rations — visit the Sharn Larder stall!');
  });
  $('btn-quick-cloak').addEventListener('click', () => {
    if (!save) return;
    if ((save.inv.oil_vial || 0) > 0) useOverworldItem('oil_vial');
    else toast('No Rock-Oil Cloak Vials — brew one at an alchemy bench!');
  });

  // Click-to-Walk & Click-to-Interact right on the 2D RPG canvas!
  canvas.addEventListener('pointerdown', (e) => {
    if (!playing || inDialogue || save.inCombat || $('rpg-dialog').open) return;
    const rect = canvas.getBoundingClientRect();
    const wx = (e.clientX - rect.left) + lastCam.camX;
    const wy = (e.clientY - rect.top) + lastCam.camY;
    // If clicking right on the nearby interactable, interact immediately!
    if (nearby && Math.hypot(wx - nearby.x, wy - nearby.y) < 38) {
      triggerInteract();
      return;
    }
    clickTarget = { x: wx, y: wy };
  });

  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (!playing || save.inCombat) return;
    if ($('rpg-dialog').open) return;
    if (inDialogue) {
      if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        const btn = $('dlg-next') || $('dlg-fight');
        if (btn) btn.click();
      }
      return;
    }
    if (e.code === 'KeyE' || e.code === 'Space') { e.preventDefault(); triggerInteract(); }
    else if (e.code === 'KeyC') openCharacterModal();
    else if (e.code === 'KeyI') openBagModal();
    else if (e.code === 'KeyM') openMapModal();
    else if (e.code === 'KeyB') openWebtoonCodex();
    else if (e.code === 'Digit1') $('btn-quick-eat').click();
    else if (e.code === 'Digit2') $('btn-quick-cloak').click();
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
}

wireControls();
requestAnimationFrame(loop);
