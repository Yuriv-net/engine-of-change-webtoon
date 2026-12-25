// ============================================================================
// SARAH EVOLUTION ENGINE — ZERO-JARGON GRAPHICAL MICRO-THEATER (v27.0)
// 6 Crystal-Clear 60fps Animated Visual Simulations Designed so Anyone with
// Zero Science Background Can Immediately See the One Evolutionary Pivot
// & Watch DNA Changes Transform Cells and Organs Live
// ============================================================================

export const MICRO_SCENES = [
  {
    id: 'one_pivot',
    icon: '⚖️',
    short: 'The One Pivot',
    title: 'The One Pivot: Propagate Species vs. Propagate Self Through Time',
    durationLabel: 'Age 20→80',
    durationSec: 10.0,
    focusView: 'genome',
    plainHint: 'Drag the One-Pivot slider below from 👤 Normal Human (0%) to ✨ Sarah (100%) — ONE flipped survival goal forces every other biological change!'
  },
  {
    id: 'laceration',
    icon: '🩹',
    short: 'Healing a Cut',
    title: 'Healing a Deep Cut — Smooth Skin vs. Scar',
    durationLabel: '36h',
    durationSec: 8.5,
    focusView: 'cell',
    plainHint: 'Try clicking "🩹 Super Healing", "❄️ Survival Freeze", or "⚠️ Cut DNA Guard" below to watch the cut react live!'
  },
  {
    id: 'cold_rain',
    icon: '🥶',
    short: 'Freezing Storm',
    title: 'Freezing Storm — Making Her Own Body Heat',
    durationLabel: '12h',
    durationSec: 8.0,
    focusView: 'body',
    plainHint: 'Click "🔥 Inner Furnace" below to watch her body light up warm and melt away the freezing rain!'
  },
  {
    id: 'potash_toxin',
    icon: '☠️',
    short: 'Fighting Poison',
    title: 'Fighting Poison — Liver Clean-Up Wave',
    durationLabel: '24h',
    durationSec: 8.5,
    focusView: 'body',
    plainHint: 'Click "🛡️ Poison Shield" below to watch turquoise clean-up waves shatter green poison clouds fast!'
  },
  {
    id: 'ambush_combat',
    icon: '⚡',
    short: 'Dodging Attack',
    title: 'Sudden Ambush — Sarah vs. Normal Human Reflexes',
    durationLabel: '0.30s',
    durationSec: 7.0,
    focusView: 'brain',
    plainHint: 'Click "⚡ Hyper Reflexes" below to watch Sarah’s nerve signal finish dodging while a normal human is still frozen!'
  },
  {
    id: 'famine_48h',
    icon: '🍽️',
    short: 'No Food (48h)',
    title: '48 Hours Without Food — Fuel Tank & Survival Freeze',
    durationLabel: '48h',
    durationSec: 9.0,
    focusView: 'cell',
    plainHint: 'Compare "🔥 Inner Furnace" (runs out of fuel!) vs. "❄️ Survival Freeze" (saves fuel and survives all 48 hours!).'
  }
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

function drawHeartIcon(ctx, cx, cy, size, color, shakeX = 0, shakeY = 0) {
  ctx.save();
  ctx.translate(cx + shakeX, cy + shakeY);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(-size * 0.85, -size * 0.25, -size * 0.5, -size * 0.95, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.5, -size * 0.95, size * 0.85, -size * 0.25, 0, size * 0.35);
  ctx.fill();
  ctx.restore();
}

export function createMicroTheater() {
  let activeSceneId = 'one_pivot';
  let playing = true;
  let speed = 1;
  let progress = 0;
  let lastMs = 0;
  let bannerText = '';
  let bannerColor = '#38bdf8';
  let bannerAlpha = 0;
  let rippleRadius = -1;

  function getScene() {
    return MICRO_SCENES.find(s => s.id === activeSceneId) || MICRO_SCENES[0];
  }

  function triggerChangeBanner(text, color = '#38bdf8') {
    bannerText = text || '';
    bannerColor = color;
    bannerAlpha = 1.0;
    rippleRadius = 0;
  }

  function setScene(id) {
    if (MICRO_SCENES.some(s => s.id === id)) {
      activeSceneId = id;
      progress = 0;
      playing = true;
    }
  }

  function replay() {
    progress = 0;
    playing = true;
  }

  function togglePlay() {
    if (progress >= 0.995) progress = 0;
    playing = !playing;
    return playing;
  }

  function setSpeed(mult) {
    speed = mult >= 2 ? 2 : 1;
  }

  function setProgress(p) {
    progress = clamp(Number(p) || 0, 0, 1);
  }

  function step(nowMs) {
    const tSec = (typeof nowMs === 'number' ? nowMs : performance.now()) * 0.001;
    const dt = lastMs ? clamp(tSec - lastMs, 0.004, 0.06) : 0.016;
    lastMs = tSec;
    if (playing) {
      const sc = getScene();
      progress += (dt * speed) / sc.durationSec;
      if (progress >= 1.22) progress = 0;
    }
    if (bannerAlpha > 0) bannerAlpha = Math.max(0, bannerAlpha - dt * 0.36);
    if (rippleRadius >= 0) {
      rippleRadius += dt * 760;
      if (rippleRadius > 720) rippleRadius = -1;
    }
    return { tSec, p: clamp(progress, 0, 1) };
  }

  function drawOverlayBadge(ctx, x, y, text, color, bg = 'rgba(6, 11, 20, 0.88)') {
    ctx.save();
    ctx.font = '800 10px ui-sans-serif, system-ui, -apple-system, sans-serif';
    const tw = ctx.measureText(text).width + 16;
    roundRectPath(ctx, x, y, tw, 22, 6);
    ctx.fillStyle = bg;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 8, y + 11.5);
    ctx.restore();
  }

  // =========================================================================
  // SCENE 1: HEALING A DEEP CUT (ZERO-JARGON VISUAL CROSS-SECTION)
  // =========================================================================
  function drawLaceration(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const skinScore = c.organs.skin.score;
    const colScore = c.cellFunctions.collagen_er.score;
    const vmemScore = c.cellFunctions.vmem_gap.score;
    const locked = c.ampkLocked;
    const drift = c.biophysics.tp53DriftRisk;
    const hrs = +(p * 36).toFixed(1);

    const sealHrs = Math.max(10, Math.round(48 - skinScore * 0.34));
    const healFrac = locked ? 0.04 : clamp(hrs / sealHrs, 0, 1);
    const scarless = skinScore >= 66 && vmemScore >= 58;

    // Clean night-lab air backdrop
    ctx.fillStyle = '#070d18';
    ctx.fillRect(0, 0, W, 68);

    const epiY = 68;
    const dermY = 110;
    const capY = 206;

    // Deep Skin (Dermis)
    const dermGrad = ctx.createLinearGradient(0, dermY, 0, H);
    dermGrad.addColorStop(0, locked ? '#1e293b' : '#4a2330');
    dermGrad.addColorStop(1, locked ? '#0f172a' : '#2a131c');
    ctx.fillStyle = dermGrad;
    ctx.fillRect(0, dermY, W, H - dermY);

    // Top Skin Surface (Epidermis)
    const epiGrad = ctx.createLinearGradient(0, epiY, 0, dermY);
    epiGrad.addColorStop(0, locked ? '#64748b' : '#d69974');
    epiGrad.addColorStop(1, locked ? '#475569' : '#ad6e50');
    ctx.fillStyle = epiGrad;
    ctx.fillRect(0, epiY, W, dermY - epiY);

    // Friendly side labels so anyone understands the layers!
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('TOP SKIN', 12, epiY + 24);
    ctx.fillStyle = 'rgba(255,220,220,0.65)';
    ctx.fillText('DEEP TISSUE', 12, dermY + 46);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('BLOOD + FOOD FUEL →', 12, capY + 15);

    // Blood Vessel carrying Red Blood Cells + Golden Food Fuel bubbles
    ctx.fillStyle = 'rgba(185, 28, 28, 0.58)';
    ctx.fillRect(0, capY, W, 24);
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.6)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, capY); ctx.lineTo(W, capY);
    ctx.moveTo(0, capY + 24); ctx.lineTo(W, capY + 24);
    ctx.stroke();

    for (let i = 0; i < 16; i++) {
      const rx = ((tSec * (locked ? 16 : 68) + i * 44) % (W + 20)) - 10;
      const ry = capY + 7 + (i % 3) * 5;
      ctx.fillStyle = i % 3 === 0 ? '#fbbf24' : '#ef4444';
      ctx.beginPath();
      ctx.ellipse(rx, ry, i % 3 === 0 ? 3.5 : 6.2, i % 3 === 0 ? 3.5 : 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Two Stem-Cell Repair Wells flanking the cut
    const cx = W * 0.52;
    [cx - 122, cx + 122].forEach(dx => {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(dx, epiY + 4);
      ctx.bezierCurveTo(dx - 8, 132, dx + 10, 166, dx, 198);
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.font = '700 9px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Repair Cells', dx, 200);
    });

    // V-shaped Deep Cut Opening
    const maxHalfW = 92;
    const maxDepth = 102;
    const openHalfW = maxHalfW * (1 - healFrac * 0.94);
    const floorY = epiY + maxDepth * (1 - healFrac * 0.90);

    if (healFrac < 0.98) {
      ctx.fillStyle = '#070b13';
      ctx.beginPath();
      ctx.moveTo(cx - maxHalfW, epiY);
      ctx.lineTo(cx, epiY + maxDepth);
      ctx.lineTo(cx + maxHalfW, epiY);
      ctx.closePath();
      ctx.fill();
    }

    // Rising New Tissue + Woven Golden Healing Fibers!
    if (healFrac > 0.03) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - maxHalfW, epiY);
      ctx.lineTo(cx, epiY + maxDepth);
      ctx.lineTo(cx + maxHalfW, epiY);
      ctx.closePath();
      ctx.clip();

      ctx.fillStyle = scarless ? 'rgba(52, 211, 153, 0.34)' : 'rgba(251, 146, 60, 0.38)';
      ctx.fillRect(cx - maxHalfW, floorY, maxHalfW * 2, epiY + maxDepth - floorY + 8);

      const strandCount = Math.round(6 + (colScore / 100) * 14);
      ctx.strokeStyle = scarless ? '#fbbf24' : '#fb923c';
      ctx.lineWidth = 1.9;
      ctx.globalAlpha = 0.80;
      for (let s = 0; s < strandCount; s++) {
        const sy = floorY + 6 + (s / strandCount) * (epiY + maxDepth - floorY);
        ctx.beginPath();
        ctx.moveTo(cx - maxHalfW + 6, sy);
        ctx.quadraticCurveTo(cx, sy + Math.sin(tSec * 3.2 + s) * 6, cx + maxHalfW - 6, sy + (s % 2 ? 5 : -5));
        ctx.stroke();
      }

      if (!locked) {
        for (let a = 0; a < 10; a++) {
          const life = (tSec * 0.65 + a * 0.1) % 1;
          const ax = cx + Math.sin(a * 2.3) * 56;
          const ay = capY - life * (capY - floorY);
          ctx.fillStyle = '#fde047';
          ctx.globalAlpha = Math.sin(life * Math.PI);
          ctx.beginPath(); ctx.arc(ax, ay, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // New Skin Cells Bridging Smoothly Across Top (or Raised Bump for Scar!)
    const bridgeSpan = maxHalfW - openHalfW;
    ctx.fillStyle = scarless ? '#6ee7b7' : '#fdba74';
    const cellsPerSide = Math.max(1, Math.round((bridgeSpan / maxHalfW) * 8));
    for (let k = 0; k < cellsPerSide; k++) {
      const frac = k / 8;
      const lx = cx - maxHalfW + frac * maxHalfW + 6;
      const rx = cx + maxHalfW - frac * maxHalfW - 6;
      const ridgeBump = (!scarless && healFrac > 0.72) ? -Math.sin(frac * Math.PI) * 13 : 0;
      ctx.beginPath(); ctx.ellipse(lx, epiY + 8 + ridgeBump, 7.5, 4.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rx, epiY + 8 + ridgeBump, 7.5, 4.8, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Glowing Bio-Guide Arc (Shows smooth skin blueprint!)
    if (!locked && vmemScore >= 45) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.45 + 0.4 * Math.sin(tSec * 4.5);
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(cx, epiY + 4, Math.max(24, openHalfW + 18), Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // DNA Guard OFF -> Flashing Red Broken Cells!
    if (drift && healFrac > 0.14) {
      const blink = 0.5 + 0.5 * Math.abs(Math.sin(tSec * 10));
      for (let r = 0; r < 4; r++) {
        const rx = cx - 34 + r * 22;
        const ry = floorY + 18 + (r % 2) * 14;
        ctx.save();
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.6 + 0.4 * blink).toFixed(2)})`;
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(rx, ry, 7.5 + blink * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '900 9px ui-sans-serif, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('!', rx, ry + 0.5);
        ctx.restore();
      }
      ctx.fillStyle = '#fca5a5';
      ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚠️ DNA GUARD OFF — BROKEN CELLS GROWING IN WOUND!', cx, epiY - 12);
    } else if (!locked && healFrac > 0.1 && healFrac < 0.99) {
      const sx = cx + Math.sin(tSec * 2.8) * 52;
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx, floorY + 14, 13, 0, Math.PI * 2); ctx.stroke();
    }

    // Survival Freeze Frost Crystals!
    if (locked) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.20)';
      ctx.fillRect(0, epiY, W, H - epiY);
      ctx.fillStyle = '#bae6fd';
      ctx.font = '800 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('❄️ SURVIVAL FREEZE ON — HEALING PAUSED TO SAVE FOOD!', cx, 46);
    } else {
      ctx.fillStyle = healFrac >= 0.99 ? (scarless ? '#34d399' : '#fbbf24') : '#e0f2fe';
      ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      const status = healFrac >= 0.99
        ? (scarless ? `✓ SMOOTH SKIN HEALED IN ${sealHrs} HOURS — ZERO SCAR!` : `✓ CLOSED IN ${sealHrs} HOURS WITH A SCAR (Try 🩹 Super Healing!)`)
        : `HOUR ${hrs.toFixed(0)} of ${sealHrs}h  ·  ${Math.round(healFrac * 100)}% HEALED`;
      ctx.fillText(status, cx, 46);
    }

    // Visual Progress Pill Badges
    drawOverlayBadge(ctx, 10, 10, locked ? '❄️ HEALING PAUSED' : (scarless ? '✨ NO-SCAR MODE' : '🩹 NORMAL HEALING'), locked ? '#60a5fa' : (scarless ? '#34d399' : '#fbbf24'));
    drawOverlayBadge(ctx, W - 166, 10, `Needs Real Food (+1 Meal)`, '#fbbf24');
  }

  // =========================================================================
  // SCENE 2: FREEZING STORM & INNER FURNACE (BIG VISUAL THERMOMETER!)
  // =========================================================================
  function drawColdRain(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const batScore = c.organs.brownfat.score;
    const ucpOn = c.cellFunctions.atp_mito.ucpHeatActive || batScore >= 65;
    const locked = c.ampkLocked;
    const hrs = +(p * 12).toFixed(1);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#071122');
    bg.addColorStop(1, '#0d2038');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Slashing icy rain streaks
    ctx.save();
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.36)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 44; i++) {
      const rx = ((i * 37 + tSec * 145) % (W + 80)) - 40;
      const ry = ((i * 53 + tSec * 360) % (H + 40)) - 20;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 13, ry + 25); ctx.stroke();
    }
    ctx.restore();

    // Left: Human Silhouette (Shivering Blue vs. Blazing Warm Amber Core!)
    const shiver = ucpOn ? 0 : Math.sin(tSec * 36) * 2.2;
    const tx = 175 + shiver, ty = 152;
    ctx.save();
    ctx.fillStyle = ucpOn ? 'rgba(251, 146, 60, 0.24)' : 'rgba(96, 165, 250, 0.18)';
    ctx.strokeStyle = ucpOn ? '#fbbf24' : '#60a5fa';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(tx, ty - 72, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tx - 12, ty - 48); ctx.lineTo(tx - 66, ty - 26); ctx.lineTo(tx - 56, ty + 78);
    ctx.lineTo(tx + 56, ty + 78); ctx.lineTo(tx + 66, ty - 26); ctx.lineTo(tx + 12, ty - 48);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Glowing Inner Heat Furnaces at Collarbone/Shoulders!
    const pulse = 0.65 + 0.35 * Math.sin(tSec * (ucpOn ? 7 : 2));
    [tx - 28, tx + 28].forEach(bx => {
      const rad = ucpOn ? 28 + pulse * 12 : 11;
      const g = ctx.createRadialGradient(bx, ty - 22, 2, bx, ty - 22, rad);
      g.addColorStop(0, ucpOn ? '#fef08a' : '#93c5fd');
      g.addColorStop(0.45, ucpOn ? 'rgba(251, 146, 60, 0.78)' : 'rgba(96, 165, 250, 0.32)');
      g.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, ty - 22, rad, 0, Math.PI * 2); ctx.fill();
    });

    if (ucpOn) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.lineWidth = 2;
      for (let w = 0; w < 3; w++) {
        const wy = ty - 38 - ((tSec * 40 + w * 24) % 72);
        ctx.globalAlpha = 1 - ((ty - 38 - wy) / 72);
        ctx.beginPath(); ctx.arc(tx, wy, 38 + w * 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      }
    }
    ctx.restore();

    ctx.fillStyle = ucpOn ? '#fde68a' : '#93c5fd';
    ctx.font = '800 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ucpOn ? '🔥 INNER FURNACE WARMING BODY' : '🥶 SHIVERING IN 4°C RAIN', 175, H - 16);

    // Center-Right: BIG VISUAL BODY THERMOMETER + HEAT BATTERY
    const coreTempNum = ucpOn ? (36.9 + 0.15 * Math.sin(tSec * 2)) : (36.8 - p * (locked ? 1.4 : 1.2));
    const tempFrac = clamp((coreTempNum - 34.5) / 3.0, 0.12, 0.96);

    roundRectPath(ctx, 324, 48, 294, 188, 12);
    ctx.fillStyle = 'rgba(8, 15, 28, 0.90)';
    ctx.strokeStyle = ucpOn ? 'rgba(251, 191, 36, 0.55)' : 'rgba(96, 165, 250, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.fill(); ctx.stroke();

    // Vertical Mercury Thermometer graphic
    const thX = 368, thY = 72, thH = 114;
    roundRectPath(ctx, thX - 10, thY, 20, thH, 10);
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
    ctx.fill(); ctx.stroke();
    const fillH = thH * tempFrac;
    const thCol = ucpOn ? '#fb923c' : '#60a5fa';
    roundRectPath(ctx, thX - 6, thY + thH - fillH, 12, fillH, 6);
    ctx.fillStyle = thCol; ctx.fill();
    ctx.beginPath(); ctx.arc(thX, thY + thH + 8, 16, 0, Math.PI * 2);
    ctx.fillStyle = thCol; ctx.fill(); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5; ctx.stroke();

    // Plain-English Big Readouts next to Thermometer
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('BODY TEMPERATURE', 406, 82);
    ctx.fillStyle = ucpOn ? '#fde047' : '#93c5fd';
    ctx.font = '900 26px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`${coreTempNum.toFixed(1)}°C`, 406, 114);
    ctx.fillStyle = ucpOn ? '#6ee7b7' : '#fda4af';
    ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(ucpOn ? '✓ SAFE & WARM (No Shivering)' : '⚠️ GETTING TOO COLD!', 406, 136);

    // Visual Heat Power Meter Bar
    const heatPct = clamp(batScore, 10, 100);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`HEAT FURNACE POWER: ${heatPct}%`, 406, 166);
    roundRectPath(ctx, 406, 174, 192, 12, 6);
    ctx.fillStyle = '#1e293b'; ctx.fill();
    roundRectPath(ctx, 406, 174, 192 * (heatPct / 100), 12, 6);
    ctx.fillStyle = ucpOn ? '#fbbf24' : '#60a5fa'; ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`Hour ${hrs.toFixed(0)} of 12h · Uses real food fat as fuel`, 406, 206);

    drawOverlayBadge(ctx, 10, 10, `FREEZING RAIN STORM (4°C)`, '#93c5fd');
    drawOverlayBadge(ctx, W - 200, 10, ucpOn ? '🔥 INNER FURNACE ACTIVE' : '🥶 TRY "🔥 INNER FURNACE"', ucpOn ? '#fbbf24' : '#fda4af');
  }

  // =========================================================================
  // SCENE 3: FIGHTING POISON — BIG VISUAL CLEAN-UP WAVE & CLEANLINESS METER
  // =========================================================================
  function drawPotashToxin(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const liverScore = c.organs.liver.score;
    const hrs = +(p * 24).toFixed(1);
    const clearHrs = Math.max(6, Math.round(38 - liverScore * 0.28));
    const clearedFrac = clamp((hrs - 1.2) / clearHrs, 0, 1);

    ctx.fillStyle = '#070e19';
    ctx.fillRect(0, 0, W, H);

    // Stylized Glowing Liver Filter Organ
    const lx = 235, ly = 138;
    ctx.save();
    ctx.fillStyle = clearedFrac > 0.65 ? 'rgba(45, 212, 191, 0.24)' : 'rgba(134, 25, 143, 0.24)';
    ctx.strokeStyle = clearedFrac > 0.65 ? '#2dd4bf' : '#c084fc';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lx - 135, ly + 48);
    ctx.bezierCurveTo(lx - 145, ly - 58, lx + 42, ly - 92, lx + 130, ly - 24);
    ctx.bezierCurveTo(lx + 114, ly + 50, lx - 30, ly + 74, lx - 135, ly + 48);
    ctx.fill(); ctx.stroke();

    // Expanding Turquoise Clean-Up Waves!
    const waveSpeed = 0.65 + (liverScore / 100) * 1.5;
    for (let w = 0; w < 3; w++) {
      const rFrac = (tSec * waveSpeed * 0.45 + w / 3) % 1;
      ctx.strokeStyle = '#2dd4bf';
      ctx.globalAlpha = (1 - rFrac) * 0.72;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(lx - 10, ly, 16 + rFrac * 96, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = '#f1f5f9';
    ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIVER CLEAN-UP FILTER', lx - 6, ly + 4);

    // Animated Green Poison Bubbles turning into Safe Golden Bubbles flushed away!
    const total = 30;
    const remPoison = Math.round(total * (1 - clearedFrac));
    for (let i = 0; i < total; i++) {
      const isClean = i >= remPoison;
      const ang = i * 1.9 + tSec * (isClean ? 2.0 : 0.9);
      const px = isClean
        ? 355 + ((tSec * 96 + i * 28) % 255)
        : lx - 10 + Math.cos(ang) * (24 + (i % 5) * 17);
      const py = isClean
        ? 226 + Math.sin(tSec * 4 + i) * 9
        : ly + Math.sin(ang * 1.2) * (18 + (i % 4) * 12);
      ctx.fillStyle = isClean ? '#fbbf24' : (i % 2 === 0 ? '#a3e635' : '#e879f9');
      ctx.beginPath(); ctx.arc(px, py, isClean ? 3.5 : 5.8, 0, Math.PI * 2); ctx.fill();
    }

    // Right: Giant Visual Body Cleanliness Gauge!
    const cleanPct = Math.round(clearedFrac * 100);
    roundRectPath(ctx, 412, 54, 206, 150, 12);
    ctx.fillStyle = 'rgba(8, 15, 28, 0.90)';
    ctx.strokeStyle = cleanPct >= 95 ? '#34d399' : '#2dd4bf';
    ctx.lineWidth = 1.6;
    ctx.fill(); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('POISON CLEANED OUT', 515, 78);
    ctx.fillStyle = cleanPct >= 95 ? '#34d399' : '#5eead4';
    ctx.font = '900 32px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`${cleanPct}%`, 515, 118);

    roundRectPath(ctx, 434, 136, 162, 14, 7);
    ctx.fillStyle = '#1e293b'; ctx.fill();
    roundRectPath(ctx, 434, 136, 162 * (cleanPct / 100), 14, 7);
    ctx.fillStyle = cleanPct >= 95 ? '#34d399' : '#2dd4bf'; ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(cleanPct >= 95 ? '✓ BODY 100% CLEAN!' : `Hour ${hrs.toFixed(0)} of ${clearHrs}h to clear`, 515, 174);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('🟢 Green = Poison   →   🟡 Gold = Safely Flushed Out', 16, H - 14);

    drawOverlayBadge(ctx, 10, 10, `POISON ENTERING BODY`, '#a3e635');
    drawOverlayBadge(ctx, W - 204, 10, liverScore >= 68 ? '🛡️ SUPER POISON SHIELD ON' : '⚠️ TRY "🛡️ POISON SHIELD"', liverScore >= 68 ? '#2dd4bf' : '#fbbf24');
  }

  // =========================================================================
  // SCENE 4: DODGING AN ATTACK — SARAH VS. NORMAL HUMAN RACE (ZERO JARGON!)
  // =========================================================================
  function drawAmbushCombat(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const brainScore = c.organs.brain.score;
    const heartScore = c.organs.heart.score;
    const ms = Math.round(p * 300);

    const sarahMs = Math.max(118, Math.round(285 - brainScore * 1.45));
    const baseMs = 278;
    const sarahBpm = Math.max(40, Math.round(72 - heartScore * 0.28));

    ctx.fillStyle = '#070b15';
    ctx.fillRect(0, 0, W, H);

    const startX = 82, endX = W - 116, trackLen = endX - startX;

    // Danger Flash on Left
    const flash = Math.max(0, 1 - p * 4);
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${(0.28 + flash * 0.65).toFixed(2)})`;
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(40, 136, 24 + flash * 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '900 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DANGER!', 40, 134);
    ctx.fillText('GO!', 40, 147);
    ctx.restore();

    const drawRaceTrack = (y, title, latencyMs, color, heartText, isSarah) => {
      const frac = clamp(ms / latencyMs, 0, 1);
      const px = startX + frac * trackLen;

      // Nerve Path
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(endX, y); ctx.stroke();

      // Speed Booster Pads along nerve
      const segs = 7;
      const segW = (trackLen / segs) - 10;
      for (let s = 0; s < segs; s++) {
        const sx = startX + s * (trackLen / segs) + 4;
        const lit = px >= sx;
        roundRectPath(ctx, sx, y - (isSarah ? 11 : 6), segW, isSarah ? 22 : 12, 7);
        ctx.fillStyle = lit ? (isSarah ? 'rgba(196, 168, 255, 0.38)' : 'rgba(148, 163, 184, 0.22)') : 'rgba(30, 41, 59, 0.65)';
        ctx.strokeStyle = lit ? color : 'rgba(100, 116, 139, 0.4)';
        ctx.lineWidth = isSarah ? 2 : 1.1;
        ctx.fill(); ctx.stroke();
      }

      // Leaping Signal Spark!
      if (frac > 0 && frac < 1) {
        const jumpY = y - Math.abs(Math.sin(frac * segs * Math.PI)) * (isSarah ? 24 : 9);
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(px, jumpY, isSarah ? 7.2 : 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Finish Dodge Shield on Right
      const dodged = frac >= 1;
      ctx.save();
      ctx.fillStyle = dodged ? (isSarah ? '#34d399' : '#94a3b8') : 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = dodged ? '#6ee7b7' : color;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(endX + 52, y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = dodged ? '#04070d' : '#e2e8f0';
      ctx.font = '900 10px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(dodged ? 'DODGED!' : 'REACTING', endX + 52, y - 2);
      ctx.fillText(`${(latencyMs / 1000).toFixed(2)}s`, endX + 52, y + 11);
      ctx.restore();

      // Label + Calm vs Shaking Panic Heart Icon!
      ctx.fillStyle = color;
      ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(title, startX, y - 24);

      const hx = startX + 245;
      const shake = isSarah ? 0 : Math.sin(tSec * 42) * 2.5;
      const pulse = 1 + 0.14 * Math.sin(tSec * (isSarah ? 5 : 18));
      drawHeartIcon(ctx, hx, y - 27, 9 * pulse, isSarah ? '#34d399' : '#ef4444', shake, 0);
      ctx.fillStyle = isSarah ? '#6ee7b7' : '#fca5a5';
      ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(heartText, hx + 14, y - 24);
    };

    drawRaceTrack(98, 'EVOLVED SARAH (Boosted Nerves)', sarahMs, '#c4a8ff', `CALM HEART (${sarahBpm} BPM)`, true);
    drawRaceTrack(196, 'NORMAL HUMAN (Un-Evolved)', baseMs, '#94a3b8', 'PANIC HEART (138 BPM!)', false);

    drawOverlayBadge(ctx, 10, 10, `TIME: ${(ms / 1000).toFixed(2)} sec`, '#c4a8ff');
    drawOverlayBadge(ctx, W - 216, 10, `⚡ SARAH IS ${(baseMs / sarahMs).toFixed(1)}× FASTER!`, '#34d399');
  }

  // =========================================================================
  // SCENE 5: 48 HOURS WITHOUT FOOD — GIANT FUEL TANK + LIVING CELL!
  // =========================================================================
  function drawFamine48h(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const locked = c.ampkLocked;
    const dailyKcal = c.biophysics.totalDailyKcal;
    const hrs = +(p * 48).toFixed(1);

    const startKcal = 1600;
    const remKcal = Math.max(0, Math.round(startKcal - (hrs / 24) * dailyKcal));
    const tankFrac = remKcal / startKcal;
    const crashed = !locked && remKcal <= 0;

    // 48-Hour Animated Day/Night Sky
    const skyLight = 0.5 + 0.5 * Math.cos(p * Math.PI * 4);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, skyLight > 0.5 ? '#122644' : '#060a14');
    bg.addColorStop(1, '#080f1d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Moving Sun / Moon
    const orbX = 48 + p * (W - 96);
    const orbY = 38 - Math.sin(p * Math.PI * 4) * 14;
    ctx.fillStyle = skyLight > 0.5 ? '#fde047' : '#e2e8f0';
    ctx.beginPath(); ctx.arc(orbX, orbY, 9, 0, Math.PI * 2); ctx.fill();

    // Left: GIANT BODY FUEL TANK
    const tx = 54, ty = 62, tw = 212, th = 172;
    roundRectPath(ctx, tx, ty, tw, th, 12);
    ctx.fillStyle = 'rgba(10, 17, 30, 0.92)';
    ctx.strokeStyle = crashed ? '#ef4444' : (locked ? '#60a5fa' : '#fbbf24');
    ctx.lineWidth = 2.4;
    ctx.fill(); ctx.stroke();

    if (tankFrac > 0.01) {
      ctx.save();
      roundRectPath(ctx, tx + 3, ty + 3, tw - 6, th - 6, 9);
      ctx.clip();
      const liqH = (th - 6) * tankFrac;
      const topY = ty + th - 3 - liqH;
      ctx.fillStyle = locked ? 'rgba(56, 189, 248, 0.52)' : (tankFrac < 0.25 ? 'rgba(239, 68, 68, 0.62)' : 'rgba(251, 191, 36, 0.58)');
      ctx.beginPath();
      ctx.moveTo(tx, ty + th);
      for (let x = tx; x <= tx + tw; x += 12) {
        ctx.lineTo(x, topY + Math.sin(tSec * 4 + x * 0.05) * 3.5);
      }
      ctx.lineTo(tx + tw, ty + th);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 11px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('BODY FOOD FUEL TANK', tx + tw * 0.5, ty + 24);
    ctx.font = '900 26px ui-sans-serif, system-ui, sans-serif';
    ctx.fillStyle = crashed ? '#fca5a5' : (locked ? '#bae6fd' : '#fef08a');
    ctx.fillText(crashed ? 'EMPTY!' : `${Math.round(tankFrac * 100)}%`, tx + tw * 0.5, ty + 98);
    ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(locked ? 'Saving 65% Energy!' : (dailyKcal >= 1950 ? 'Burning Fuel VERY Fast!' : 'Normal Fuel Burn'), tx + tw * 0.5, ty + 128);

    // Right: Living Cell Bubble Reacting to Fuel Level
    const cx = 456, cy = 148;
    ctx.save();
    const cellCol = crashed ? '#ef4444' : (locked ? '#60a5fa' : '#34d399');
    ctx.fillStyle = crashed ? 'rgba(153, 27, 27, 0.34)' : (locked ? 'rgba(30, 58, 138, 0.34)' : 'rgba(16, 185, 129, 0.18)');
    ctx.strokeStyle = cellCol;
    ctx.lineWidth = 3;
    ctx.setLineDash(locked ? [9, 5] : []);
    ctx.beginPath(); ctx.ellipse(cx, cy, 122, 76, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(196, 168, 255, 0.28)';
    ctx.strokeStyle = '#c4a8ff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.font = '800 12px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    if (crashed) {
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('⚠️ OUT OF FOOD ENERGY!', cx, cy - 42);
      ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Click "❄️ Survival Freeze" below!', cx, cy + 50);
    } else if (locked) {
      ctx.fillStyle = '#bae6fd';
      ctx.fillText('❄️ SAFE SLEEP SHIELD', cx, cy - 42);
      ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('✓ Survives all 48 hours safely!', cx, cy + 50);
    } else {
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('LIVING CELL ACTIVE', cx, cy - 42);
      ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(tankFrac < 0.3 ? '⚠️ Running Low on Food!' : 'Burning Stored Food', cx, cy + 50);
    }
    ctx.fillStyle = '#f1f5f9';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('DNA CORE', cx, cy + 3);
    ctx.restore();

    drawOverlayBadge(ctx, 10, 10, `HOUR ${hrs.toFixed(0)} of 48h · NO FOOD`, locked ? '#60a5fa' : '#fbbf24');
    drawOverlayBadge(ctx, W - 216, 10, crashed ? '⚠️ CRASHED — TRY ❄️ FREEZE!' : (locked ? '✓ SURVIVED ALL 48 HOURS' : `FUEL LEFT: ${Math.round(tankFrac * 100)}%`), crashed ? '#ef4444' : '#34d399');
  }

  // =========================================================================
  // SCENE 0: THE ONE PIVOT — PROPAGATE SPECIES VS. PROPAGATE SELF THROUGH TIME
  // =========================================================================
  function drawOnePivotComparison(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const piv = res.pivotAnalysis || { pivotPct: 100, isNormalHuman: false };
    const pivotFrac = clamp((piv.pivotPct || 0) / 100, 0, 1);
    const sarahActive = pivotFrac >= 0.5;
    const locked = c.ampkLocked;
    const drift = c.biophysics.tp53DriftRisk;
    const age = Math.round(20 + p * 60);
    const mid = W * 0.5;

    // Split Backdrop: Left (Warm Muted Human) vs Right (Cosmic Bio-Energy Sarah)
    const leftGrad = ctx.createLinearGradient(0, 0, 0, H);
    leftGrad.addColorStop(0, sarahActive ? '#0c1018' : '#1b1410');
    leftGrad.addColorStop(1, sarahActive ? '#080b11' : '#120d0a');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, mid, H);

    const rightGrad = ctx.createLinearGradient(0, 0, 0, H);
    rightGrad.addColorStop(0, sarahActive ? '#071b24' : '#0a121a');
    rightGrad.addColorStop(1, sarahActive ? '#051018' : '#070b11');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(mid, 0, mid, H);

    // Active-Side Highlight Frame so dragging the Pivot Slider lights up the chosen side!
    ctx.save();
    ctx.strokeStyle = sarahActive ? 'rgba(52, 211, 153, 0.55)' : 'rgba(251, 146, 60, 0.65)';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, sarahActive ? mid + 3 : 3, 3, mid - 6, H - 10, 10);
    ctx.stroke();
    ctx.restore();

    // Vertical Center Divider
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(mid, 46);
    ctx.lineTo(mid, H - 18);
    ctx.stroke();

    // Top Headers (Left = Normal Human, Right = Sarah)
    ctx.textAlign = 'left';
    ctx.fillStyle = sarahActive ? '#cbd5e1' : '#fdba74';
    ctx.font = '900 11px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('👤 NORMAL HUMAN', 12, 21);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 8.8px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('GOAL: Propagate the Species (Disposable)', 12, 35);

    ctx.textAlign = 'right';
    ctx.fillStyle = sarahActive ? '#6ee7b7' : '#94a3b8';
    ctx.font = '900 11px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('✨ SARAH BRENNAN', W - 12, 21);
    ctx.fillStyle = sarahActive ? '#a7f3d0' : '#94a3b8';
    ctx.font = '700 8.8px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('GOAL: Propagate Self Through Time', W - 12, 35);

    // Center Age Counter Pill (Age 20 -> 80)
    ctx.save();
    roundRectPath(ctx, mid - 33, 8, 66, 26, 13);
    ctx.fillStyle = '#09111f';
    ctx.strokeStyle = sarahActive ? '#34d399' : '#fb923c';
    ctx.lineWidth = 1.6;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`AGE ${age}`, mid, 21.5);
    ctx.restore();

    const leftX = 12, rightX = mid + 10, boxW = mid - 22, rowH = 56;

    // -----------------------------------------------------------------------
    // ROW 1: WOUNDS & SCARS (y = 50..106)
    // -----------------------------------------------------------------------
    const r1y = 50;
    // Left Box: Cheap Fast Scar Patch (scars pile up over decades)
    roundRectPath(ctx, leftX, r1y, boxW, rowH, 8);
    ctx.fillStyle = 'rgba(30, 22, 18, 0.78)';
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.30)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    // Skin strip on left
    const stripY1 = r1y + 24;
    roundRectPath(ctx, leftX + 10, stripY1, boxW - 20, 22, 5);
    ctx.fillStyle = '#8b5a42';
    ctx.fill();
    // Accumulating jagged scars as Age advances
    const numScars = Math.min(4, Math.floor(p * 4.5) + 1);
    for (let s = 0; s < numScars; s++) {
      const sx = leftX + 34 + s * 66;
      ctx.save();
      ctx.fillStyle = '#c2410c';
      ctx.strokeStyle = '#fdba74';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx - 18, stripY1 + 11);
      ctx.lineTo(sx - 8, stripY1 + 4);
      ctx.lineTo(sx, stripY1 + 16);
      ctx.lineTo(sx + 10, stripY1 + 5);
      ctx.lineTo(sx + 20, stripY1 + 12);
      ctx.stroke();
      ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
      ctx.fillRect(sx - 14, stripY1 + 6, 28, 10);
      ctx.restore();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fdba74';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('1. WOUNDS: Cheap Scar Patch (Saves Energy)', leftX + 10, r1y + 14);

    // Right Box: Sarah Zero-Scar Rebuild (Paid by Food)
    roundRectPath(ctx, rightX, r1y, boxW, rowH, 8);
    ctx.fillStyle = 'rgba(8, 28, 34, 0.80)';
    ctx.strokeStyle = locked ? 'rgba(96, 165, 250, 0.45)' : 'rgba(52, 211, 153, 0.40)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    roundRectPath(ctx, rightX + 10, stripY1, boxW - 20, 22, 5);
    ctx.fillStyle = locked ? '#475569' : '#c08463';
    ctx.fill();

    if (!locked) {
      // Smooth emerald-gold repair wave sealing cuts seamlessly
      const waveX = rightX + 16 + ((tSec * 92) % (boxW - 36));
      const gWave = ctx.createLinearGradient(waveX - 28, 0, waveX + 28, 0);
      gWave.addColorStop(0, 'rgba(52, 211, 153, 0)');
      gWave.addColorStop(0.5, 'rgba(52, 211, 153, 0.72)');
      gWave.addColorStop(1, 'rgba(52, 211, 153, 0)');
      ctx.fillStyle = gWave;
      ctx.fillRect(rightX + 10, stripY1, boxW - 20, 22);
      // Golden food-fuel droplets feeding the rebuild
      for (let f = 0; f < 5; f++) {
        const fx = rightX + 28 + ((tSec * 46 + f * 52) % (boxW - 56));
        const fy = stripY1 + 11 + Math.sin(tSec * 5 + f) * 5;
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(fx, fy, 2.7, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = locked ? '#93c5fd' : '#6ee7b7';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(locked ? '1. WOUNDS: ❄️ Paused (Survival Freeze)' : '1. WOUNDS: Zero-Scar Rebuild (Paid by Food)', rightX + 10, r1y + 14);

    // -----------------------------------------------------------------------
    // ROW 2: CELL ERRORS & AGING (y = 113..169)
    // -----------------------------------------------------------------------
    const r2y = 113;
    // Left Box: Errors Kept -> Aging
    roundRectPath(ctx, leftX, r2y, boxW, rowH, 8);
    ctx.fillStyle = 'rgba(30, 18, 22, 0.78)';
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.30)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    const errCount = Math.min(8, Math.floor(p * 8.5));
    for (let i = 0; i < 10; i++) {
      const cx = leftX + 24 + i * 27;
      const cy = r2y + 36;
      const broken = i < errCount;
      ctx.fillStyle = broken ? 'rgba(239, 68, 68, 0.75)' : 'rgba(148, 163, 184, 0.38)';
      ctx.strokeStyle = broken ? '#fca5a5' : '#94a3b8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, broken ? 7.5 + Math.sin(tSec * 6 + i) * 1.1 : 6.8, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      if (broken) {
        ctx.fillStyle = '#fff';
        ctx.font = '900 8px ui-sans-serif, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('×', cx, cy + 2.8);
      }
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fca5a5';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`2. ERRORS: Kept → Aging (${errCount}/10 Damaged)`, leftX + 10, r2y + 14);

    // Right Box: Sarah Ruthless Error Pruning!
    roundRectPath(ctx, rightX, r2y, boxW, rowH, 8);
    ctx.fillStyle = 'rgba(8, 28, 34, 0.80)';
    ctx.strokeStyle = drift ? 'rgba(239, 68, 68, 0.65)' : 'rgba(52, 211, 153, 0.42)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    const scanIdx = Math.floor((tSec * 3.4) % 10);
    const scanX = rightX + 24 + scanIdx * 27;
    for (let i = 0; i < 10; i++) {
      const cx = rightX + 24 + i * 27;
      const cy = r2y + 36;
      const isBad = drift ? (i % 3 === 0) : (i === (scanIdx + 1) % 10);
      const isZapped = !drift && i === scanIdx;
      ctx.fillStyle = isBad ? 'rgba(239, 68, 68, 0.85)' : 'rgba(52, 211, 153, 0.40)';
      ctx.strokeStyle = isBad ? '#fecaca' : '#6ee7b7';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (isZapped) {
        // Emerald Pruning Laser Reticle vaporizing error instantly!
        ctx.save();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, 11.5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ecfdf5';
        ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    if (!drift) {
      // Sweeping scanner beam line
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(scanX, r2y + 20); ctx.lineTo(scanX, r2y + 50); ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = drift ? '#fca5a5' : '#6ee7b7';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(drift ? '2. ERRORS: ⚠️ DNA Guard OFF — Spreading!' : '2. ERRORS: Ruthless Pruning (Zaps Bad Cells)', rightX + 10, r2y + 14);

    // -----------------------------------------------------------------------
    // ROW 3: BRAIN & ADULT IDENTITY CORE (y = 176..234)
    // -----------------------------------------------------------------------
    const r3y = 176;
    // Left Box: Brain locks rigid in adulthood
    roundRectPath(ctx, leftX, r3y, boxW, rowH + 2, 8);
    ctx.fillStyle = 'rgba(24, 24, 34, 0.80)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    const lbx = leftX + 66, lby = r3y + 37;
    // Brain oval
    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(lbx, lby, 34, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Rigid gray lock bars closing in after Age 25
    const lockAlpha = clamp(0.25 + p * 0.75, 0.25, 1);
    ctx.strokeStyle = `rgba(203, 213, 225, ${lockAlpha.toFixed(2)})`;
    ctx.lineWidth = 2.2;
    for (let b = -22; b <= 22; b += 11) {
      ctx.beginPath(); ctx.moveTo(lbx + b, lby - 16); ctx.lineTo(lbx + b, lby + 16); ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('Locked into 1 environment', leftX + 114, r3y + 34);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 8.8px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('Rigid after youth to save energy', leftX + 114, r3y + 47);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('3. BRAIN: Locks Rigid in Adulthood', leftX + 10, r3y + 14);

    // Right Box: Adapting Brain + Guarded Gold Adult Core Shield!
    roundRectPath(ctx, rightX, r3y, boxW, rowH + 2, 8);
    ctx.fillStyle = 'rgba(16, 18, 42, 0.85)';
    ctx.strokeStyle = 'rgba(196, 168, 255, 0.45)';
    ctx.lineWidth = 1.1;
    ctx.fill(); ctx.stroke();

    const rbx = rightX + 68, rby = r3y + 37;
    // Outer pulsing violet adaptive learning branches
    ctx.save();
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2 + tSec * 0.55;
      const len = 18 + Math.sin(tSec * 3.5 + a) * 5;
      ctx.strokeStyle = '#c4a8ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(rbx + Math.cos(ang) * 11, rby + Math.sin(ang) * 8);
      ctx.lineTo(rbx + Math.cos(ang) * (11 + len), rby + Math.sin(ang) * (8 + len * 0.52));
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(rbx + Math.cos(ang) * (11 + len), rby + Math.sin(ang) * (8 + len * 0.52), 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Inner Golden Adult Identity Core Shield (Guards against external sway!)
    const shieldPulse = 1 + 0.08 * Math.sin(tSec * 4.5);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(rbx, rby, 11 * shieldPulse, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 7.5px ui-sans-serif, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SELF', rbx, rby + 2.5);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#e9d5ff';
    ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('Adapts forever across centuries', rightX + 114, r3y + 34);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 8.8px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('🛡️ Gold Adult Core blocks sway', rightX + 114, r3y + 47);
    ctx.fillStyle = '#c4a8ff';
    ctx.font = '800 9.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('3. BRAIN: Adapts + Guards Adult Identity Core', rightX + 10, r3y + 14);

    // Bottom Strip: Live Current Pivot Status
    ctx.textAlign = 'center';
    ctx.fillStyle = sarahActive ? '#6ee7b7' : '#fdba74';
    ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
    const modeNote = piv.isNormalHuman
      ? 'ACTIVE SETTING: 👤 0% NORMAL HUMAN — Body saves energy for species reproduction'
      : `ACTIVE SETTING: ✨ ${piv.pivotPct}% SARAH — One flipped goal forces Pruning + Zero-Scar + Guarded Plasticity!`;
    ctx.fillText(modeNote, mid, H - 12);
  }

  function renderFrame(canvas, res, nowMs) {
    if (!canvas || !res || !res.cascade) return { p: 0 };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { p: 0 };
    const { tSec, p } = step(nowMs);
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (activeSceneId === 'one_pivot') drawOnePivotComparison(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'cold_rain') drawColdRain(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'potash_toxin') drawPotashToxin(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'ambush_combat') drawAmbushCombat(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'famine_48h') drawFamine48h(ctx, W, H, p, tSec, res);
    else drawLaceration(ctx, W, H, p, tSec, res);

    // Expanding Change Ripple + Floating Plain-English Callout whenever user mutates a power!
    if (rippleRadius >= 0) {
      ctx.save();
      ctx.strokeStyle = bannerColor;
      ctx.globalAlpha = Math.max(0, 1 - rippleRadius / 720) * 0.7;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(W * 0.5, H * 0.5, rippleRadius, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (bannerAlpha > 0.02 && bannerText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, bannerAlpha * 1.4);
      ctx.font = '800 12px ui-sans-serif, system-ui, sans-serif';
      const tw = ctx.measureText(bannerText).width + 26;
      const bx = (W - tw) * 0.5;
      const by = H - 46;
      roundRectPath(ctx, bx, by, tw, 28, 999);
      ctx.fillStyle = 'rgba(6, 11, 22, 0.94)';
      ctx.strokeStyle = bannerColor;
      ctx.lineWidth = 2;
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bannerText, W * 0.5, by + 14.5);
      ctx.restore();
    }

    // Smooth bottom timeline bar
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(0, H - 5, W, 5);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, H - 5, W * p, 5);

    return { p, scene: getScene(), playing, speed };
  }

  return {
    setScene,
    replay,
    togglePlay,
    setSpeed,
    setProgress,
    triggerChangeBanner,
    renderFrame,
    getState: () => ({ activeSceneId, playing, speed, progress: clamp(progress, 0, 1), scene: getScene() })
  };
}
