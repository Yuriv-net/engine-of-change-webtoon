// =============================================================================
// ENGINE OF CHANGE: SHARN CHRONICLES — rpgCombat.js
// Tactical Turn-Based + Timed Myelin Action RPG Battle System
// Party (Sarah + Maren + Rivet) vs Sharn Thugs, Patrols & Webtoon Bosses!
// =============================================================================

import { PORTRAITS } from './rpgWorld.js';
import { computeRPGStats } from './rpgBioCore.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function startRPGBattle(mountEl, enemySpec, save, audio, onFinish) {
  const stats = computeRPGStats(save);
  const enemy = {
    ...enemySpec,
    hp: enemySpec.hp,
    maxHp: enemySpec.hp,
    blindTurns: 0,
    burnTurns: 0,
    nextMove: enemySpec.moves[0]
  };

  let busy = false;
  let guarding = false;
  let poisoned = false;
  let timingActive = false;
  let timingRaf = null;
  let timingPos = 0;
  let timingDir = 1;
  let logLines = [`⚔️ ${enemy.name} blocks your path! (${enemy.title})`];

  function pickEnemyMove() {
    enemy.nextMove = enemy.moves[Math.floor(Math.random() * enemy.moves.length)];
  }

  function addCombatLog(txt) {
    logLines.unshift(txt);
    if (logLines.length > 5) logLines.pop();
  }

  function cleanupTiming() {
    timingActive = false;
    if (timingRaf) cancelAnimationFrame(timingRaf);
    timingRaf = null;
    window.removeEventListener('keydown', onTimingKey);
  }

  function finishBattle(outcome) {
    cleanupTiming();
    mountEl.classList.add('hidden');
    mountEl.innerHTML = '';
    onFinish(outcome);
  }

  function damageEnemy(amt, label = '') {
    enemy.hp = Math.max(0, enemy.hp - amt);
    addCombatLog(`💥 ${label} dealt ${amt} DMG to ${enemy.name}!`);
    const card = mountEl.querySelector('.battle-enemy-portrait');
    if (card) {
      card.classList.remove('hit-flash');
      void card.offsetWidth;
      card.classList.add('hit-flash');
    }
  }

  function runPartyAndEnemyTurn() {
    busy = true;
    render();

    // 1. Check instant victory before enemy reacts
    if (enemy.hp <= 0) {
      audio.sfxVictory();
      setTimeout(() => finishBattle({ won: true, enemy }), 650);
      return;
    }

    // 2. Burn DoT on enemy
    if (enemy.burnTurns > 0) {
      enemy.burnTurns -= 1;
      damageEnemy(10, '🔥 Vael Blue-Fire burn');
      if (enemy.hp <= 0) {
        audio.sfxVictory();
        setTimeout(() => finishBattle({ won: true, enemy }), 650);
        return;
      }
    }

    // 3. Party Allies Act! (Maren & Rivet)
    setTimeout(() => {
      if (save.party.includes('maren') && enemy.hp > 0) {
        if (save.hp < stats.maxHp * 0.55) {
          const heal = 18;
          save.hp = Math.min(stats.maxHp, save.hp + heal);
          audio.sfxBrew();
          addCombatLog(`⚗️ Maren Dask tosses a warm tonic — restored +${heal} HP!`);
        } else {
          const md = 10 + Math.floor(save.level * 1.5);
          audio.sfxClick();
          damageEnemy(md, '⚗️ Maren’s Acid Vial');
        }
      }
      if (save.party.includes('rivet') && enemy.hp > 0) {
        const rd = 13 + Math.floor(save.level * 2);
        audio.sfxParry(false);
        damageEnemy(rd, '🔧 Rivet’s Heavy Dock-Hook');
      }
      render();

      if (enemy.hp <= 0) {
        audio.sfxVictory();
        setTimeout(() => finishBattle({ won: true, enemy }), 650);
        return;
      }

      // 4. Enemy Turn
      setTimeout(() => {
        const mv = enemy.nextMove;
        if (enemy.blindTurns > 0) {
          enemy.blindTurns -= 1;
          addCombatLog(`🌫️ ${enemy.name} is BLINDED by blue fire and swings wide! (0 DMG)`);
          audio.sfxParry(true);
        } else {
          let raw = mv.dmg - Math.floor(stats.def * 0.45);
          if (mv.crystal && stats.stealthMTh < 2.2) {
            raw = Math.round(raw * 0.65);
            addCombatLog(`🕶️ 0.000 INERT cloak dulled the crystal sweep!`);
          }
          if (mv.poison && (save.adaptations.tp53 || 0) > 0) {
            raw = Math.round(raw * 0.65);
          }
          if (guarding) raw = Math.round(raw * 0.38);
          const dmg = Math.max(3, raw);
          save.hp = Math.max(0, Math.round(save.hp - dmg));
          audio.sfxHit();
          document.body.classList.remove('shake-hit');
          void document.body.offsetWidth;
          document.body.classList.add('shake-hit');
          addCombatLog(`💢 ${enemy.name} ${mv.msg} (-${dmg} HP${guarding ? ' · GUARDED!' : ''})`);
          if (mv.poison && !guarding && (save.adaptations.tp53 || 0) < 2) {
            poisoned = true;
            addCombatLog('☠️ Caustic/Toxin residue burning — use Rose-Hip Tea or 1.55 W Triage!');
          }
          if (guarding && enemy.hp > 0) {
            const ctr = Math.round(stats.atk * 0.65);
            damageEnemy(ctr, '⚡ Counter-Parry');
            audio.sfxParry(true);
          }
        }

        if (poisoned && save.hp > 0) {
          const pd = Math.max(3, 8 - (save.adaptations.tp53 || 0) * 3);
          save.hp = Math.max(0, save.hp - pd);
          addCombatLog(`☠️ Toxin tick: -${pd} HP.`);
        }

        guarding = false;
        pickEnemyMove();
        busy = false;
        render();

        if (enemy.hp <= 0) {
          audio.sfxVictory();
          setTimeout(() => finishBattle({ won: true, enemy }), 600);
        } else if (save.hp <= 0) {
          audio.sfxDefeat();
          setTimeout(() => finishBattle({ won: false, enemy }), 700);
        }
      }, 520);
    }, 360);
  }

  // Timed Myelin Strike Mini-Bar (widened smoothly by background myelinMs!)
  const sweetHalf = 0.09 + stats.critWindowBonus * 0.085;
  function onTimingKey(e) {
    if (!timingActive) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      resolveTimedStrike();
    }
  }

  function startTimedStrike() {
    if (busy || timingActive) return;
    timingActive = true;
    timingPos = 0.05;
    timingDir = 1;
    render();
    window.addEventListener('keydown', onTimingKey);

    let prev = performance.now();
    const speed = 1.65 - stats.critWindowBonus * 0.48;
    function step(now) {
      if (!timingActive) return;
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      timingPos += timingDir * speed * dt;
      if (timingPos >= 1) { timingPos = 1; timingDir = -1; }
      if (timingPos <= 0) { timingPos = 0; timingDir = 1; }
      const cursor = mountEl.querySelector('#strike-cursor');
      if (cursor) cursor.style.left = `${(timingPos * 100).toFixed(1)}%`;
      timingRaf = requestAnimationFrame(step);
    }
    timingRaf = requestAnimationFrame(step);
  }

  function resolveTimedStrike() {
    if (!timingActive) return;
    cleanupTiming();
    const dist = Math.abs(timingPos - 0.5);
    let mult = 0.85;
    let tag = '⚔️ Oak Strike';
    if (dist <= sweetHalf * 0.45) {
      mult = 1.75;
      tag = '⚡ PERFECT MYELIN CRIT!';
      audio.sfxParry(true);
    } else if (dist <= sweetHalf) {
      mult = 1.25;
      tag = '⚔️ Clean Strike';
      audio.sfxParry(false);
    } else {
      audio.sfxClick();
    }
    const dmg = Math.round(stats.atk * mult);
    damageEnemy(dmg, tag);
    runPartyAndEnemyTurn();
  }

  function handleAction(act) {
    if (busy || timingActive) return;
    if (act === 'strike') {
      startTimedStrike();
      return;
    }
    if (act === 'guard') {
      guarding = true;
      audio.sfxClick();
      addCombatLog('🛡️ Sarah drops into a low myelin parry stance (62% DMG cut + counter)!');
      runPartyAndEnemyTurn();
      return;
    }
    if (act === 'triage') {
      if (save.calories < 12) {
        addCombatLog('⚠ Not enough Food/Calories to run 1.55 W Zero-Scar Triage!');
        render();
        return;
      }
      save.calories = Math.max(0, save.calories - 12);
      const heal = 34 + (save.adaptations.col3a1 || 0) * 14;
      save.hp = Math.min(stats.maxHp, Math.round(save.hp + heal));
      poisoned = false;
      audio.sfxSplice();
      addCombatLog(`🩹 1.55 W Bio-Triage burned calories to restore +${heal} HP & purge toxins!`);
      runPartyAndEnemyTurn();
      return;
    }
    if (act === 'vael') {
      if ((save.inv.vael_flask || 0) <= 0) return;
      save.inv.vael_flask -= 1;
      enemy.blindTurns = 2;
      enemy.burnTurns = 2;
      audio.sfxBrew();
      damageEnemy(36, '🔥 Vael Blue-Fire Flask (BLINDED!)');
      runPartyAndEnemyTurn();
      return;
    }
    if (act === 'planar') {
      if ((save.adaptations.planar || 0) <= 0) return;
      const dmg = Math.round(28 + save.adaptations.planar * 16);
      audio.sfxParry(true);
      damageEnemy(dmg, '⚡ Planar Arc Surge');
      runPartyAndEnemyTurn();
      return;
    }
    if (act === 'eat_broth') {
      const k = (save.inv.broth || 0) > 0 ? 'broth' : ((save.inv.herring || 0) > 0 ? 'herring' : null);
      if (!k) return;
      save.inv[k] -= 1;
      const h = k === 'broth' ? 45 : 22;
      const f = k === 'broth' ? 40 : 30;
      save.hp = Math.min(stats.maxHp, Math.round(save.hp + h));
      save.calories = clamp(save.calories + f, 0, 100);
      audio.sfxCoin();
      addCombatLog(`🍲 Ate ${k === 'broth' ? 'Marrow Broth' : 'Pickled Herring'} (+${h} HP, +${f}% Food)!`);
      runPartyAndEnemyTurn();
      return;
    }
    if (act === 'flee') {
      if (enemy.boss) {
        addCombatLog('⚠ Cannot flee a Boss showdown!');
        render();
        return;
      }
      audio.sfxClick();
      finishBattle({ won: false, fled: true, enemy });
    }
  }

  function render() {
    const ePct = Math.round((enemy.hp / enemy.maxHp) * 100);
    const pPct = Math.round((save.hp / stats.maxHp) * 100);
    const rations = (save.inv.broth || 0) + (save.inv.herring || 0);
    const vaels = save.inv.vael_flask || 0;
    const hasPlanar = (save.adaptations.planar || 0) > 0;
    const zoneLeft = ((0.5 - sweetHalf) * 100).toFixed(1);
    const zoneWidth = (sweetHalf * 200).toFixed(1);

    mountEl.classList.remove('hidden');
    mountEl.innerHTML = `
      <div class="battle-backdrop" style="background-image:linear-gradient(180deg, rgba(6,9,15,0.72), rgba(6,9,15,0.95)), url('${enemy.bg}')">
        <div class="battle-shell">
          <div class="battle-top">
            <div>
              <div class="rpg-kicker">${enemy.title}</div>
              <h2 class="battle-enemy-name">${enemy.name}</h2>
            </div>
            <div class="battle-telegraph">
              Next: <strong>${enemy.nextMove.name}</strong> (~${enemy.nextMove.dmg} DMG)
            </div>
          </div>

          <div class="battle-arena">
            <div class="battle-party-col">
              <div class="battle-unit-card">
                <img src="${PORTRAITS.sarah}" alt="Sarah" class="battle-mini-port" />
                <div style="flex:1">
                  <div class="battle-unit-row">
                    <strong>${save.subject.name} (Lv ${stats.level})</strong>
                    <span>${Math.round(save.hp)} / ${stats.maxHp} HP</span>
                  </div>
                  <div class="rpg-bar"><div class="rpg-bar-fill" style="width:${pPct}%;background:${pPct < 35 ? '#f43f5e' : '#4cc4ab'}"></div></div>
                  <div class="battle-unit-sub">Food: ${Math.round(save.calories)}% · Myelin: ${Math.round(stats.myelinMs)} m/s ${poisoned ? '· ☠️ TOXIN' : ''}</div>
                </div>
              </div>
              ${save.party.includes('maren') ? `
                <div class="battle-unit-card ally">
                  <img src="${PORTRAITS.maren}" alt="Maren" class="battle-mini-port" />
                  <div><strong>Maren Dask</strong><div class="battle-unit-sub">Ally · Acid Vial &amp; Tonic Support</div></div>
                </div>` : ''}
              ${save.party.includes('rivet') ? `
                <div class="battle-unit-card ally">
                  <img src="${PORTRAITS.rivet}" alt="Rivet" class="battle-mini-port" />
                  <div><strong>Rivet</strong><div class="battle-unit-sub">Ally · Heavy Iron Dock-Hook</div></div>
                </div>` : ''}
            </div>

            <div class="battle-enemy-col">
              <img src="${enemy.portrait}" alt="${enemy.name}" class="battle-enemy-portrait" />
              <div class="battle-enemy-hp">
                <div class="battle-unit-row">
                  <span>Enemy HP ${enemy.blindTurns > 0 ? '· 🌫️ BLINDED' : ''} ${enemy.burnTurns > 0 ? '· 🔥 BURNING' : ''}</span>
                  <strong>${enemy.hp} / ${enemy.maxHp}</strong>
                </div>
                <div class="rpg-bar"><div class="rpg-bar-fill" style="width:${ePct}%;background:#f43f5e"></div></div>
              </div>
            </div>
          </div>

          <div class="battle-log">
            ${logLines.map(l => `<div>${l}</div>`).join('')}
          </div>

          ${timingActive ? `
            <div class="strike-bar-wrap">
              <div class="rpg-kicker" style="margin-bottom:6px;">⚡ HIT [SPACE] OR CLICK STRIKE INSIDE THE GOLD MYELIN ZONE!</div>
              <div class="strike-track">
                <div class="strike-sweet" style="left:${zoneLeft}%;width:${zoneWidth}%"></div>
                <div class="strike-cursor" id="strike-cursor" style="left:${(timingPos * 100).toFixed(1)}%"></div>
              </div>
              <button type="button" class="rpg-btn rpg-btn-gold" id="btn-resolve-strike" style="width:100%;margin-top:8px;">⚡ LAND STRIKE NOW [SPACE]</button>
            </div>
          ` : `
            <div class="battle-actions">
              <button type="button" class="rpg-btn rpg-btn-gold" data-act="strike" ${busy ? 'disabled' : ''}>⚔️ Strike (Timed Crit)</button>
              <button type="button" class="rpg-btn rpg-btn-teal" data-act="guard" ${busy ? 'disabled' : ''}>🛡️ Guard &amp; Parry</button>
              <button type="button" class="rpg-btn" data-act="triage" ${busy || save.calories < 12 ? 'disabled' : ''}>🩹 1.55 W Heal (-12% Food)</button>
              <button type="button" class="rpg-btn" data-act="vael" ${busy || vaels <= 0 ? 'disabled' : ''}>🔥 Vael Flask (${vaels})</button>
              ${hasPlanar ? `<button type="button" class="rpg-btn" data-act="planar" ${busy ? 'disabled' : ''}>⚡ Planar Surge</button>` : ''}
              <button type="button" class="rpg-btn" data-act="eat_broth" ${busy || rations <= 0 ? 'disabled' : ''}>🍲 Eat Ration (${rations})</button>
              ${enemy.boss ? '' : `<button type="button" class="rpg-btn rpg-btn-danger" data-act="flee" ${busy ? 'disabled' : ''}>🏃 Slip Away</button>`}
            </div>
          `}
        </div>
      </div>
    `;

    mountEl.querySelectorAll('button[data-act]').forEach(btn => {
      btn.addEventListener('click', () => handleAction(btn.dataset.act));
    });
    const resBtn = mountEl.querySelector('#btn-resolve-strike');
    if (resBtn) resBtn.addEventListener('click', resolveTimedStrike);
  }

  render();
}
