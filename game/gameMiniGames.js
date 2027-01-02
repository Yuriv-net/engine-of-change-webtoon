// =============================================================================
// ZERO SIGNATURE — gameMiniGames.js
// Four Live 60fps Biophysics-Coupled Interactive Mini-Games:
//   1. audit  — Brass-Rod & Pink Crystal Stealth Audit (Papers Please × Heartbeat)
//   2. reflex — 0.30s Myelin Reflex Parry (Time-dilation driven by real m/s!)
//   3. triage — Pilot the 1.55 Watts (FTL-style real-time organ power routing!)
//   4. planar — Manifest Zone THz Impedance Tuner (Wave phase lock vs Bioheat!)
// =============================================================================

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

export function launchMiniGame(mountEl, config, playerCtx, audio, onComplete) {
  let rafId = null;
  let finished = false;
  const cleanups = [];

  function stop(result) {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    cleanups.forEach(fn => { try { fn(); } catch (_) {} });
    onComplete(result);
  }

  if (config.type === 'audit') runAuditGame(mountEl, config, playerCtx, audio, cleanups, stop, id => { rafId = id; });
  else if (config.type === 'reflex') runReflexGame(mountEl, config, playerCtx, audio, cleanups, stop, id => { rafId = id; });
  else if (config.type === 'triage') runTriageGame(mountEl, config, playerCtx, audio, cleanups, stop, id => { rafId = id; });
  else if (config.type === 'planar') runPlanarGame(mountEl, config, playerCtx, audio, cleanups, stop, id => { rafId = id; });

  return () => {
    if (!finished) {
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      cleanups.forEach(fn => { try { fn(); } catch (_) {} });
    }
  };
}

// =============================================================================
// 1. BRASS-ROD & PINK CRYSTAL STEALTH AUDIT
// =============================================================================
function runAuditGame(mountEl, cfg, ctx, audio, cleanups, finish, setRaf) {
  const dur = cfg.durationSec || 10;
  const diff = cfg.difficulty || 1.0;
  const baseMTh = Math.max(0.4, ctx.stealthMTh || 1.2);
  let rockOilActive = false;

  mountEl.innerHTML = `
    <div class="mg-shell mg-audit">
      <div class="mg-head">
        <div>
          <div class="mg-kicker">🫀 LIVE STEALTH CHECK · 0.000 INERT LAW</div>
          <h3 class="mg-title">${cfg.title}</h3>
          <p class="mg-sub">${cfg.subtitle}</p>
        </div>
        <div class="mg-timer" id="mg-timer">${dur.toFixed(1)}s</div>
      </div>
      <canvas id="mg-canvas" width="680" height="230" class="mg-canvas"></canvas>
      <div class="mg-stats-row">
        <div class="mg-pill"><span>Crystal Read</span><strong id="mg-mth">1.10 mTh</strong></div>
        <div class="mg-pill"><span>Breath O₂</span><strong id="mg-o2">100%</strong></div>
        <div class="mg-pill"><span>Rod Alert</span><strong id="mg-alert">0%</strong></div>
        <div class="mg-pill"><span>Pulse</span><strong id="mg-bpm">58 BPM</strong></div>
      </div>
      <div class="mg-controls">
        <button type="button" class="btn-game btn-primary-game mg-hold-btn" id="mg-clamp-btn">
          HOLD [SPACE] or PRESS — CLAMP Q_CONF → 99.9%
        </button>
        ${ctx.oilVials > 0 ? `<button type="button" class="btn-game btn-teal" id="mg-oil-btn">🛢️ Use Rock-Oil Vial (${ctx.oilVials})</button>` : ''}
      </div>
      <div class="mg-tip">Tip: Holding dampens crystal reading below <strong>5.0 mTh</strong>, but drains Breath O₂. Release briefly to inhale before O₂ hits 0%!</div>
    </div>
  `;

  const canvas = mountEl.querySelector('#mg-canvas');
  const g = canvas.getContext('2d');
  const clampBtn = mountEl.querySelector('#mg-clamp-btn');
  const oilBtn = mountEl.querySelector('#mg-oil-btn');

  let holding = false;
  let elapsed = 0;
  let mTh = Math.min(4.2, baseMTh * 0.9 + 1.4);
  let o2 = 100;
  let alertMeter = 0;
  let lastHum = 0;
  const wave = new Array(110).fill(mTh);

  const onDown = (e) => {
    if (e.type === 'keydown') {
      if (e.code !== 'Space') return;
      e.preventDefault();
    }
    holding = true;
    clampBtn.classList.add('is-active');
  };
  const onUp = (e) => {
    if (e.type === 'keyup' && e.code !== 'Space') return;
    holding = false;
    clampBtn.classList.remove('is-active');
  };

  clampBtn.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('keydown', onDown);
  window.addEventListener('keyup', onUp);
  cleanups.push(() => {
    clampBtn.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onDown);
    window.removeEventListener('keyup', onUp);
  });

  if (oilBtn) {
    oilBtn.addEventListener('click', () => {
      if (rockOilActive) return;
      rockOilActive = true;
      oilBtn.disabled = true;
      oilBtn.textContent = '🛢️ Rock-Oil Cloak Active!';
      audio.sfxBrew();
    });
  }

  let prev = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    elapsed += dt;

    // Wandering Jorasco probe surges + player base mTh pressure
    const oilFactor = rockOilActive ? 0.58 : 1.0;
    const cloakHelp = 1 + (ctx.cloakLvl || 0) * 0.25;
    const surge = (Math.sin(elapsed * 2.6 * diff) * 0.9 + Math.sin(elapsed * 5.3) * 0.65 + 1.25) * diff * oilFactor;
    const passiveDrift = (0.85 + baseMTh * 0.35 + surge) * dt;

    if (holding && o2 > 4) {
      mTh -= (3.7 * cloakHelp) * dt;
      o2 = Math.max(0, o2 - 28 * dt);
    } else {
      mTh += passiveDrift * 2.3;
      o2 = Math.min(100, o2 + (holding ? 0 : 34 * dt));
      if (o2 <= 4) mTh += 2.2 * dt; // gasp!
    }
    mTh = clamp(mTh, 0.05, 8.2);

    const tripped = mTh > 5.0;
    if (tripped) alertMeter = Math.min(100, alertMeter + (28 + (mTh - 5.0) * 18) * dt);
    else alertMeter = Math.max(0, alertMeter - 10 * dt);

    const bpm = Math.round(52 + mTh * 9 + (o2 < 30 ? 20 : 0));
    audio.updateBio({ bpm, crisisActive: tripped });
    if (elapsed - lastHum > 0.32) {
      lastHum = elapsed;
      audio.sfxAuditHum(clamp(mTh / 6.5, 0, 1));
    }

    wave.push(mTh);
    if (wave.length > 110) wave.shift();

    // Draw oscilloscope
    const W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#090d14';
    g.fillRect(0, 0, W, H);

    // Safe green zone (< 5.0 mTh) vs crimson danger zone
    const threshY = H - (5.0 / 8.5) * H;
    g.fillStyle = 'rgba(224, 90, 82, 0.14)';
    g.fillRect(0, 0, W, threshY);
    g.fillStyle = 'rgba(76, 196, 171, 0.08)';
    g.fillRect(0, threshY, W, H - threshY);

    // Grid
    g.strokeStyle = 'rgba(255,255,255,0.06)';
    g.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      g.beginPath(); g.moveTo(0, (H / 6) * i); g.lineTo(W, (H / 6) * i); g.stroke();
    }

    // 5.0 mTh Tripwire
    g.strokeStyle = '#e05a52';
    g.setLineDash([7, 5]);
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, threshY); g.lineTo(W, threshY); g.stroke();
    g.setLineDash([]);
    g.fillStyle = '#fca5a5';
    g.font = 'bold 11px monospace';
    g.fillText('5.0 mTh JORASCO TRIPWIRE (EXPOSED)', 12, threshY - 7);
    g.fillStyle = '#6ee7b7';
    g.fillText('0.000 INERT SAFE BAND', 12, H - 10);

    // Live Crystal Trace
    g.beginPath();
    wave.forEach((v, idx) => {
      const x = (idx / (wave.length - 1)) * (W - 24) + 12;
      const y = H - (v / 8.5) * H;
      if (idx === 0) g.moveTo(x, y); else g.lineTo(x, y);
    });
    g.strokeStyle = tripped ? '#fb7185' : '#5ce1c6';
    g.lineWidth = 3;
    g.stroke();

    // Glowing Pink Crystal Indicator on right
    const curY = H - (mTh / 8.5) * H;
    g.beginPath();
    g.arc(W - 18, curY, tripped ? 9 : 6, 0, Math.PI * 2);
    g.fillStyle = tripped ? '#f43f5e' : '#5ce1c6';
    g.fill();

    // DOM readouts
    mountEl.querySelector('#mg-timer').textContent = `${Math.max(0, dur - elapsed).toFixed(1)}s`;
    mountEl.querySelector('#mg-mth').textContent = `${mTh.toFixed(2)} mTh`;
    mountEl.querySelector('#mg-mth').style.color = tripped ? '#fb7185' : '#5ce1c6';
    mountEl.querySelector('#mg-o2').textContent = `${Math.round(o2)}%`;
    mountEl.querySelector('#mg-o2').style.color = o2 < 25 ? '#fbbf24' : '#e2e8f0';
    mountEl.querySelector('#mg-alert').textContent = `${Math.round(alertMeter)}%`;
    mountEl.querySelector('#mg-alert').style.color = alertMeter > 50 ? '#fb7185' : '#e2b15b';
    mountEl.querySelector('#mg-bpm').textContent = `${bpm} BPM`;

    if (alertMeter >= 100) {
      audio.sfxDefeat();
      return finish({
        type: 'audit', passed: false, perfect: false, usedOil: rockOilActive,
        summary: 'The pink crystal blazed crimson! The diagnostician snapped her ledger shut and flagged your warrant.'
      });
    }
    if (elapsed >= dur) {
      const perfect = alertMeter < 12;
      audio.sfxVictory();
      return finish({
        type: 'audit', passed: true, perfect, usedOil: rockOilActive,
        summary: perfect
          ? '0.000 INERT! The crystal stayed dead-pale ice while your pulse looked drowsy and ordinary.'
          : 'Passed by a hair—the rod flickered faint rose before you clamped confinement back to 99.9%.'
      });
    }
    setRaf(requestAnimationFrame(frame));
  }
  setRaf(requestAnimationFrame(frame));
}

// =============================================================================
// 2. 0.30s MYELIN REFLEX PARRY (Time Dilation Driven by Real Nerve Velocity!)
// =============================================================================
function runReflexGame(mountEl, cfg, ctx, audio, cleanups, finish, setRaf) {
  const totalRounds = cfg.rounds || 3;
  const diff = cfg.difficulty || 1.0;
  const myelinMs = clamp(ctx.myelinMs || 44, 38, 110);
  // Real biophysics: faster myelin slows perceived projectile & widens parry window!
  const speedScale = 1.18 - ((myelinMs - 38) / 72) * 0.42;
  const zoneHalfBase = 0.075 + ((myelinMs - 38) / 72) * 0.065;

  let usedVael = false;
  let round = 1;
  let hitsTaken = 0;
  let perfects = 0;
  let pos = 0;
  let dir = 1;
  let zoneCenter = 0.65;
  let pauseTimer = 0;
  let flashText = '';
  let flashColor = '#5ce1c6';
  const sparks = [];

  mountEl.innerHTML = `
    <div class="mg-shell mg-reflex">
      <div class="mg-head">
        <div>
          <div class="mg-kicker">⚡ LIVE COMBAT · MYELIN SPEED: ${Math.round(myelinMs)} m/s</div>
          <h3 class="mg-title">${cfg.title}</h3>
          <p class="mg-sub">${cfg.subtitle}</p>
        </div>
        <div class="mg-timer" id="mg-round">STRIKE 1 / ${totalRounds}</div>
      </div>
      <canvas id="mg-canvas" width="680" height="210" class="mg-canvas"></canvas>
      <div class="mg-stats-row">
        <div class="mg-pill"><span>Enemy</span><strong>${cfg.enemyName || 'Assailant'}</strong></div>
        <div class="mg-pill"><span>Time Dilation</span><strong style="color:#5ce1c6">${Math.round((1 / speedScale) * 100)}%</strong></div>
        <div class="mg-pill"><span>Perfects</span><strong id="mg-perf">0</strong></div>
        <div class="mg-pill"><span>Hits Taken</span><strong id="mg-hits">0</strong></div>
      </div>
      <div class="mg-controls">
        <button type="button" class="btn-game btn-primary-game mg-strike-btn" id="mg-parry-btn">
          ⚡ STRIKE / PARRY [SPACE]
        </button>
        ${ctx.vaelFlasks > 0 ? `<button type="button" class="btn-game btn-teal" id="mg-vael-btn">🔥 Throw Vael Fire-Flask (${ctx.vaelFlasks})</button>` : ''}
      </div>
    </div>
  `;

  const canvas = mountEl.querySelector('#mg-canvas');
  const g = canvas.getContext('2d');
  const parryBtn = mountEl.querySelector('#mg-parry-btn');
  const vaelBtn = mountEl.querySelector('#mg-vael-btn');

  function spawnSparks(x, y, col) {
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 60 + Math.random() * 190;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45, col });
    }
  }

  function triggerParry() {
    if (pauseTimer > 0) return;
    const zHalf = zoneHalfBase * (usedVael ? 1.38 : 1.0);
    const dist = Math.abs(pos - zoneCenter);
    const px = 44 + pos * (canvas.width - 88);
    if (dist <= zHalf * 0.45) {
      perfects += 1;
      flashText = 'PERFECT COUNTER! (0.08s MYELIN LOCK)';
      flashColor = '#fbbf24';
      audio.sfxParry(true);
      spawnSparks(px, 115, '#fbbf24');
    } else if (dist <= zHalf) {
      flashText = 'CLEAN PARRY!';
      flashColor = '#5ce1c6';
      audio.sfxParry(false);
      spawnSparks(px, 115, '#5ce1c6');
    } else {
      hitsTaken += 1;
      flashText = 'GRAZED! TRAUMA LOGGED';
      flashColor = '#fb7185';
      audio.sfxHit();
      spawnSparks(px, 115, '#fb7185');
      if (ctx.onShake) ctx.onShake();
    }
    mountEl.querySelector('#mg-perf').textContent = String(perfects);
    mountEl.querySelector('#mg-hits').textContent = String(hitsTaken);
    pauseTimer = 0.55;
  }

  const onKey = (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      triggerParry();
    }
  };
  parryBtn.addEventListener('click', triggerParry);
  window.addEventListener('keydown', onKey);
  cleanups.push(() => {
    parryBtn.removeEventListener('click', triggerParry);
    window.removeEventListener('keydown', onKey);
  });

  if (vaelBtn) {
    vaelBtn.addEventListener('click', () => {
      if (usedVael) return;
      usedVael = true;
      vaelBtn.disabled = true;
      vaelBtn.textContent = '🔥 Blue Vael Fire Active (Slowed!)';
      audio.sfxBrew();
    });
  }

  let prev = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;

    if (pauseTimer > 0) {
      pauseTimer -= dt;
      if (pauseTimer <= 0) {
        round += 1;
        if (round > totalRounds) {
          const passed = hitsTaken < Math.ceil(totalRounds / 2) + 1;
          if (passed) audio.sfxVictory(); else audio.sfxDefeat();
          return finish({
            type: 'reflex', passed, perfect: hitsTaken === 0, hitsTaken, perfects, usedVael,
            summary: hitsTaken === 0
              ? `Untouchable! ${myelinMs.toFixed(0)} m/s myelinated nerves beat steel cold (${perfects} perfect counters).`
              : `Scraped through with ${hitsTaken} solid hit${hitsTaken > 1 ? 's' : ''} absorbed—zero-scar repair will demand real calories tonight.`
          });
        }
        mountEl.querySelector('#mg-round').textContent = `STRIKE ${round} / ${totalRounds}`;
        pos = 0;
        dir = 1;
        zoneCenter = 0.32 + Math.random() * 0.44;
        flashText = '';
      }
    } else {
      const vaelSlow = usedVael ? 0.65 : 1.0;
      const spd = (0.95 + round * 0.16) * diff * speedScale * vaelSlow;
      pos += dir * spd * dt;
      if (pos >= 1) { pos = 1; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
    }

    // Draw reflex arena
    const W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#090d14';
    g.fillRect(0, 0, W, H);

    // Track bar
    const pad = 44;
    const tw = W - pad * 2;
    const ty = 115;
    g.fillStyle = '#182230';
    g.fillRect(pad, ty - 18, tw, 36);
    g.strokeStyle = 'rgba(226,177,91,0.35)';
    g.strokeRect(pad, ty - 18, tw, 36);

    // Sweet-spot parry zone
    const zHalf = zoneHalfBase * (usedVael ? 1.38 : 1.0);
    const zx = pad + (zoneCenter - zHalf) * tw;
    const zw = zHalf * 2 * tw;
    g.fillStyle = 'rgba(76, 196, 171, 0.36)';
    g.fillRect(zx, ty - 18, zw, 36);
    // Perfect golden core
    const pxCore = pad + (zoneCenter - zHalf * 0.45) * tw;
    const pwCore = zHalf * 0.9 * tw;
    g.fillStyle = 'rgba(251, 191, 36, 0.55)';
    g.fillRect(pxCore, ty - 18, pwCore, 36);

    // Moving strike blade indicator
    const bx = pad + pos * tw;
    g.fillStyle = '#f43f5e';
    g.fillRect(bx - 4, ty - 28, 8, 56);
    g.fillStyle = '#fff';
    g.fillRect(bx - 1.5, ty - 26, 3, 52);

    // Labels
    g.fillStyle = '#94a3b8';
    g.font = 'bold 11px monospace';
    g.fillText('INCOMING STRIKE VECTOR', pad, 46);
    g.fillStyle = '#5ce1c6';
    g.fillText(`MYELIN WINDOW (${Math.round(myelinMs)} m/s)`, zx, ty - 26);

    // Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      g.fillStyle = s.col;
      g.globalAlpha = clamp(s.life * 2.2, 0, 1);
      g.beginPath(); g.arc(s.x, s.y, 3.2, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
    }

    if (flashText) {
      g.fillStyle = flashColor;
      g.font = '800 18px system-ui, sans-serif';
      g.textAlign = 'center';
      g.fillText(flashText, W / 2, 182);
      g.textAlign = 'left';
    }

    setRaf(requestAnimationFrame(frame));
  }
  setRaf(requestAnimationFrame(frame));
}

// =============================================================================
// 3. PILOT THE 1.55 WATTS (FTL-Style Real-Time Bio-Triage!)
// =============================================================================
function runTriageGame(mountEl, cfg, ctx, audio, cleanups, finish, setRaf) {
  const dur = cfg.durationSec || 12;
  const diff = cfg.difficulty || 1.0;
  const maxPips = 10;

  const HAZARD_SPECS = {
    burn:     { id: 'burn',     name: 'Caustic Lye Burn',    sys: 'COL3A1 Zero-Scar', icon: '🩹', color: '#fb923c', boost: 1 + (ctx.healLvl || 0) * 0.28 },
    toxin:    { id: 'toxin',    name: 'Potash / Metal Toxin', sys: 'Nrf2 Liver Wave',  icon: '🛡️', color: '#4cc4ab', boost: 1 + (ctx.detoxLvl || 0) * 0.28 },
    cortisol: { id: 'cortisol', name: 'Cortisol Panic Spike', sys: 'Vagal α2A Clamp',  icon: '🧠', color: '#c4a8ff', boost: 1 + (ctx.pnnLvl || 0) * 0.25 },
    blight:   { id: 'blight',   name: 'Red Queen Blight',     sys: 'TP53 Purge Loop',  icon: '🧬', color: '#f43f5e', boost: 1 + (ctx.tp53Lvl || 0) * 0.30 },
    hypoxia:  { id: 'hypoxia',  name: 'Core Heat / O₂ Drop',  sys: 'UCP1 Furnace',     icon: '🔥', color: '#38bdf8', boost: 1 + (ctx.furnaceLvl || 0) * 0.28 }
  };

  const lanes = (cfg.hazards || ['burn', 'toxin', 'cortisol']).map(id => ({
    ...HAZARD_SPECS[id],
    severity: 44 + Math.random() * 14,
    pips: 2
  }));

  let elapsed = 0;
  let foodTank = Math.max(18, ctx.food || 65);
  let ampkStall = false;
  let antigenJumpAt = cfg.hazards && cfg.hazards.includes('blight') ? dur * 0.5 : -1;

  function usedPips() { return lanes.reduce((s, l) => s + l.pips, 0); }

  mountEl.innerHTML = `
    <div class="mg-shell mg-triage">
      <div class="mg-head">
        <div>
          <div class="mg-kicker">🔥 REAL-TIME ORGAN ROUTING · CAP: ${ctx.pilotW || 1.55} W (${maxPips} PIPS)</div>
          <h3 class="mg-title">${cfg.title}</h3>
          <p class="mg-sub">${cfg.subtitle}</p>
        </div>
        <div class="mg-timer" id="mg-timer">${dur.toFixed(1)}s</div>
      </div>
      <div class="mg-stats-row">
        <div class="mg-pill"><span>Free Pilot Pips</span><strong id="mg-free-pips" style="color:#fbbf24">${maxPips - usedPips()} / ${maxPips}</strong></div>
        <div class="mg-pill"><span>Real Food Tank</span><strong id="mg-food">${Math.round(foodTank)}%</strong></div>
        <div class="mg-pill"><span>Metabolic Gate</span><strong id="mg-gate" style="color:#5ce1c6">ACTIVE</strong></div>
      </div>
      <div class="mg-lanes" id="mg-lanes"></div>
      <div class="mg-tip">Click <strong>+ / −</strong> (or press keys <strong>1–${lanes.length}</strong>) to route bio-energy pips! Keep every crisis below 100% until stabilization completes.</div>
    </div>
  `;

  const lanesEl = mountEl.querySelector('#mg-lanes');
  function renderLanesStatic() {
    lanesEl.innerHTML = lanes.map((l, idx) => `
      <div class="mg-lane" data-idx="${idx}">
        <div class="mg-lane-top">
          <span><strong>${idx + 1}. ${l.icon} ${l.name}</strong> · <em>${l.sys}</em></span>
          <span class="mg-lane-sev" id="mg-sev-${idx}">${Math.round(l.severity)}%</span>
        </div>
        <div class="mg-bar-bg"><div class="mg-bar-fill" id="mg-bar-${idx}" style="width:${l.severity}%;background:${l.color}"></div></div>
        <div class="mg-pip-row">
          <button type="button" class="btn-game btn-sm" data-act="dec" data-idx="${idx}">− Pip</button>
          <div class="mg-pips" id="mg-pips-${idx}"></div>
          <button type="button" class="btn-game btn-sm btn-primary-game" data-act="inc" data-idx="${idx}">+ Pip</button>
        </div>
      </div>
    `).join('');
  }
  renderLanesStatic();

  function refreshPips() {
    mountEl.querySelector('#mg-free-pips').textContent = `${maxPips - usedPips()} / ${maxPips}`;
    lanes.forEach((l, idx) => {
      const box = mountEl.querySelector(`#mg-pips-${idx}`);
      box.innerHTML = Array.from({ length: 6 }, (_, i) =>
        `<span class="mg-pip ${i < l.pips ? 'on' : ''}" style="${i < l.pips ? `background:${l.color}` : ''}"></span>`
      ).join('');
    });
  }
  refreshPips();

  function adjustPip(idx, delta) {
    const l = lanes[idx];
    if (!l) return;
    if (delta > 0 && usedPips() < maxPips && l.pips < 6) { l.pips += 1; audio.sfxClick(); }
    if (delta < 0 && l.pips > 0) { l.pips -= 1; audio.sfxClick(); }
    refreshPips();
  }

  lanesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    adjustPip(Number(btn.dataset.idx), btn.dataset.act === 'inc' ? 1 : -1);
  });

  const onKey = (e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= lanes.length) {
      e.preventDefault();
      adjustPip(n - 1, e.shiftKey ? -1 : 1);
    }
  };
  window.addEventListener('keydown', onKey);
  cleanups.push(() => window.removeEventListener('keydown', onKey));

  let prev = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    elapsed += dt;

    if (antigenJumpAt > 0 && elapsed >= antigenJumpAt) {
      antigenJumpAt = -1;
      const blight = lanes.find(l => l.id === 'blight');
      if (blight) { blight.severity = Math.min(92, blight.severity + 22); audio.sfxHit(); }
    }

    // Conservation of mass: active pips consume real food calories!
    const activePips = usedPips();
    foodTank = Math.max(0, foodTank - activePips * 0.24 * dt);
    ampkStall = foodTank <= 2;

    let anyCritical = false;
    lanes.forEach((l, idx) => {
      const surge = (8.8 + Math.sin(elapsed * 2.1 + idx * 1.9) * 3.8) * diff;
      const repair = ampkStall ? l.pips * 0.8 : l.pips * 4.4 * l.boost;
      l.severity = clamp(l.severity + (surge - repair) * dt, 0, 100);
      if (l.severity >= 100) anyCritical = true;

      const sevEl = mountEl.querySelector(`#mg-sev-${idx}`);
      const barEl = mountEl.querySelector(`#mg-bar-${idx}`);
      sevEl.textContent = `${Math.round(l.severity)}%`;
      sevEl.style.color = l.severity > 75 ? '#fb7185' : '#e2e8f0';
      barEl.style.width = `${l.severity}%`;
    });

    mountEl.querySelector('#mg-timer').textContent = `${Math.max(0, dur - elapsed).toFixed(1)}s`;
    mountEl.querySelector('#mg-food').textContent = `${Math.round(foodTank)}%`;
    const gateEl = mountEl.querySelector('#mg-gate');
    gateEl.textContent = ampkStall ? 'AMPK STALL!' : 'OPTIMAL';
    gateEl.style.color = ampkStall ? '#38bdf8' : '#5ce1c6';

    if (anyCritical) {
      audio.sfxDefeat();
      return finish({
        type: 'triage', passed: false, perfect: false, foodSpent: Math.round((ctx.food || 65) - foodTank),
        summary: 'Organ overload! Emergency triage slipped past critical threshold—heavy recovery required.'
      });
    }
    if (elapsed >= dur) {
      const avgSev = lanes.reduce((s, l) => s + l.severity, 0) / lanes.length;
      const perfect = !ampkStall && avgSev < 35;
      audio.sfxVictory();
      return finish({
        type: 'triage', passed: true, perfect, foodSpent: Math.round((ctx.food || 65) - foodTank),
        summary: perfect
          ? 'Flawless 1.55 W closed-loop stabilization! Zero scar tissue laid down.'
          : 'Crisis contained—metabolic warmth burned heavy calories to clear the damage.'
      });
    }
    setRaf(requestAnimationFrame(frame));
  }
  setRaf(requestAnimationFrame(frame));
}

// =============================================================================
// 4. MANIFEST ZONE PLANAR IMPEDANCE TUNER (Wave Lock vs Pennes Bioheat!)
// =============================================================================
function runPlanarGame(mountEl, cfg, ctx, audio, cleanups, finish, setRaf) {
  const dur = cfg.durationSec || 12;
  const diff = cfg.difficulty || 1.0;
  const zoneMeta = {
    syrania_sharn: { name: 'Syrania (Sharn Sky)', baseTHz: 1.65, color: '#38bdf8' },
    irian_radiant: { name: 'Irian (Eternal Day)', baseTHz: 3.15, color: '#fde047' },
    fernia_fire:   { name: 'Fernia (Volcanic)',   baseTHz: 4.05, color: '#fb923c' }
  }[cfg.zoneId || 'syrania_sharn'] || { name: 'Syrania', baseTHz: 1.65, color: '#38bdf8' };

  let targetFreq = zoneMeta.baseTHz;
  let playerFreq = zoneMeta.baseTHz;
  let harvest = 0;
  let bioheatC = 37.1;
  let elapsed = 0;
  let leftHeld = false, rightHeld = false;

  mountEl.innerHTML = `
    <div class="mg-shell mg-planar">
      <div class="mg-head">
        <div>
          <div class="mg-kicker">📡 MANIFEST ZONE · ${zoneMeta.name.toUpperCase()}</div>
          <h3 class="mg-title">${cfg.title}</h3>
          <p class="mg-sub">${cfg.subtitle}</p>
        </div>
        <div class="mg-timer" id="mg-timer">${dur.toFixed(1)}s</div>
      </div>
      <canvas id="mg-canvas" width="680" height="220" class="mg-canvas"></canvas>
      <div class="mg-stats-row">
        <div class="mg-pill"><span>Planar Lock</span><strong id="mg-lock" style="color:#5ce1c6">0%</strong></div>
        <div class="mg-pill"><span>Carrier / You</span><strong id="mg-freq">${targetFreq.toFixed(2)} THz</strong></div>
        <div class="mg-pill"><span>Fascial Temp</span><strong id="mg-temp">37.1°C</strong></div>
      </div>
      <div class="mg-slider-wrap">
        <label for="mg-freq-slider">Tune Bio-Lattice Frequency (or hold ← / → keys)</label>
        <input id="mg-freq-slider" type="range" min="${(zoneMeta.baseTHz - 1.2).toFixed(2)}" max="${(zoneMeta.baseTHz + 1.2).toFixed(2)}" step="0.01" value="${playerFreq.toFixed(2)}" />
      </div>
    </div>
  `;

  const canvas = mountEl.querySelector('#mg-canvas');
  const g = canvas.getContext('2d');
  const slider = mountEl.querySelector('#mg-freq-slider');

  slider.addEventListener('input', () => { playerFreq = Number(slider.value); });
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') leftHeld = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') rightHeld = true;
  };
  const onKeyUp = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') leftHeld = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') rightHeld = false;
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  cleanups.push(() => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  });

  let prev = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    elapsed += dt;

    if (leftHeld) playerFreq -= 1.35 * dt;
    if (rightHeld) playerFreq += 1.35 * dt;
    playerFreq = clamp(playerFreq, zoneMeta.baseTHz - 1.2, zoneMeta.baseTHz + 1.2);
    slider.value = playerFreq.toFixed(2);

    // Shifting planar carrier
    targetFreq = zoneMeta.baseTHz + Math.sin(elapsed * 0.95 * diff) * 0.65 + Math.cos(elapsed * 1.85 * diff) * 0.28;
    const err = Math.abs(playerFreq - targetFreq);
    const antennaTol = 0.24 + (ctx.planarLvl || 0) * 0.05;
    const inPhase = err <= antennaTol;

    if (inPhase) {
      harvest = Math.min(100, harvest + (12.5 + (ctx.planarLvl || 0) * 2.2) * dt);
      bioheatC = Math.max(37.0, bioheatC - 0.65 * dt);
    } else {
      bioheatC = Math.min(41.8, bioheatC + (0.65 + err * 1.25) * diff * dt);
    }

    // Draw dual sine waves
    const W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#090d14';
    g.fillRect(0, 0, W, H);

    const drawWave = (freq, col, lw, dash) => {
      g.beginPath();
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.setLineDash(dash);
      for (let x = 0; x < W; x += 4) {
        const t = x / W;
        const y = H / 2 + Math.sin(t * Math.PI * 2 * (freq * 2.1) + elapsed * 4.2) * (H * 0.32);
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      g.setLineDash([]);
    };

    drawWave(targetFreq, zoneMeta.color, 3, [8, 5]);
    drawWave(playerFreq, inPhase ? '#5ce1c6' : '#fb7185', 3.5, []);

    g.fillStyle = inPhase ? '#5ce1c6' : '#fca5a5';
    g.font = 'bold 12px monospace';
    g.fillText(inPhase ? '● PHASE-LOCKED — HARVESTING CLEAN FLUX' : '▲ IMPEDANCE MISMATCH — PENNES BIOHEAT RISING!', 14, 24);

    mountEl.querySelector('#mg-timer').textContent = `${Math.max(0, dur - elapsed).toFixed(1)}s`;
    mountEl.querySelector('#mg-lock').textContent = `${Math.round(harvest)}%`;
    mountEl.querySelector('#mg-freq').textContent = `${targetFreq.toFixed(2)} / ${playerFreq.toFixed(2)} THz`;
    const tempEl = mountEl.querySelector('#mg-temp');
    tempEl.textContent = `${bioheatC.toFixed(1)}°C`;
    tempEl.style.color = bioheatC > 39.8 ? '#fb7185' : '#e2b15b';

    if (bioheatC >= 41.5) {
      audio.sfxDefeat();
      return finish({
        type: 'planar', passed: false, perfect: false, lockPct: Math.round(harvest),
        summary: '41.5°C Fascial Overheat! Wild Magic thermal backlash scorched your nerves—forced emergency disconnect.'
      });
    }
    if (elapsed >= dur || harvest >= 100) {
      const passed = harvest >= 55;
      const perfect = harvest >= 85;
      if (passed) audio.sfxVictory(); else audio.sfxHit();
      return finish({
        type: 'planar', passed, perfect, lockPct: Math.round(harvest),
        summary: perfect
          ? `Immaculate ${Math.round(harvest)}% harmonic lock! Your magnetite-collagen lattice drank ${zoneMeta.name} flux cleanly.`
          : passed
            ? `Solid ${Math.round(harvest)}% lock—usable planar energy compiled with manageable heat load.`
            : `Weak lock (${Math.round(harvest)}%)—carrier wave slipped before full compilation.`
      });
    }
    setRaf(requestAnimationFrame(frame));
  }
  setRaf(requestAnimationFrame(frame));
}
