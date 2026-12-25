// ============================================================================
// SARAH EVOLUTION ENGINE — ANIMATED TISSUE, CELL & ORGAN MICRO-THEATER (v25.0)
// 5 Real-Time 60fps Animated Biological Simulations Driven Directly by Live
// Genetic Edits (46,XX + mtDNA), Cell Functions, Organ Phenotypes & Trade-Offs
// ============================================================================

export const MICRO_SCENES = [
  {
    id: 'laceration',
    icon: '🩸',
    short: 'Scarless Cut',
    title: 'Slag Palm Laceration — Scarless Skin Rebuild',
    durationLabel: '36h',
    durationSec: 8.5,
    focusView: 'cell',
    summary: 'Watch keratinocytes bridge from 0.55 mm sweat ducts while COL3A1 weaves Collagen III→I, GJA1 holds Vmem polarity, and TP53 purges mutating cells.'
  },
  {
    id: 'cold_rain',
    icon: '🥶',
    short: '4°C Rain',
    title: '4°C Sharn Freezing Rain — UCP1 Brown-Fat Furnace',
    durationLabel: '12h',
    durationSec: 8.0,
    focusView: 'body',
    summary: 'Watch supraclavicular brown-fat mitochondria uncouple H⁺ protons into non-shivering warmth—burning real dietary fat to hold 36.9°C core temp.'
  },
  {
    id: 'potash_toxin',
    icon: '☠️',
    short: 'Potash Detox',
    title: 'Potash & Heavy-Metal Load — Liver CYP450 Purge',
    durationLabel: '24h',
    durationSec: 8.5,
    focusView: 'body',
    summary: 'Watch hepatic CYP3A4/G6PD detox waves and splenic α7 vagal calm neutralize caustic toxins into harmless cleared bilirubin.'
  },
  {
    id: 'ambush_combat',
    icon: '⚡',
    short: 'Alley Ambush',
    title: 'Alley Ambush — Myelin Saltatory Reflex vs. Baseline Human',
    durationLabel: '300ms',
    durationSec: 7.0,
    focusView: 'brain',
    summary: 'Race Sarah’s MBP/BDNF myelinated action potential + vagal cardiac clamp directly against an un-evolved baseline human ghost signal.'
  },
  {
    id: 'famine_48h',
    icon: '🍽️',
    short: '48h Famine',
    title: '48-Hour Zero-Food Famine — Glycogen Vault & AMPK Lock',
    durationLabel: '48h',
    durationSec: 9.0,
    focusView: 'cell',
    summary: 'Watch real thermodynamics in action: genetic overdrive crashes glycogen at hour 19, while PRKAA2 AMPK Lockdown survives 48h with zero necrosis.'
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

export function createMicroTheater() {
  let activeSceneId = 'laceration';
  let playing = true;
  let speed = 1;
  let progress = 0; // 0..1 across scene timeline
  let lastMs = 0;

  function getScene() {
    return MICRO_SCENES.find(s => s.id === activeSceneId) || MICRO_SCENES[0];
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
      if (progress >= 1) {
        // Brief hold then loop smoothly so the visual theater stays alive!
        if (progress >= 1.18) progress = 0;
      }
    }
    return { tSec, p: clamp(progress, 0, 1) };
  }

  // =========================================================================
  // SCENE 1: SCARLESS WOUND SEAL CROSS-SECTION (0h -> 36h)
  // =========================================================================
  function drawLaceration(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const skinScore = c.organs.skin.score;
    const colScore = c.cellFunctions.collagen_er.score;
    const vmemScore = c.cellFunctions.vmem_gap.score;
    const locked = c.ampkLocked;
    const drift = c.biophysics.tp53DriftRisk;
    const hrs = +(p * 36).toFixed(1);

    // Seal fraction depends directly on live genetics!
    const sealHrs = Math.max(10, Math.round(48 - skinScore * 0.34));
    const healFrac = locked ? 0.04 : clamp(hrs / sealHrs, 0, 1);
    const scarless = skinScore >= 66 && vmemScore >= 58;

    // Sky/Air band
    ctx.fillStyle = '#070c16';
    ctx.fillRect(0, 0, W, 62);

    // Epidermis & Dermis layers
    const epiY = 62;
    const dermY = 104;
    const capY = 206;

    const dermGrad = ctx.createLinearGradient(0, dermY, 0, H);
    dermGrad.addColorStop(0, locked ? '#1e293b' : '#3a1d26');
    dermGrad.addColorStop(1, locked ? '#0f172a' : '#241118');
    ctx.fillStyle = dermGrad;
    ctx.fillRect(0, dermY, W, H - dermY);

    const epiGrad = ctx.createLinearGradient(0, epiY, 0, dermY);
    epiGrad.addColorStop(0, locked ? '#475569' : '#c68b67');
    epiGrad.addColorStop(1, locked ? '#334155' : '#9c6348');
    ctx.fillStyle = epiGrad;
    ctx.fillRect(0, epiY, W, dermY - epiY);

    // Capillary bed at bottom with flowing RBCs + golden Food ATP orbs!
    ctx.fillStyle = 'rgba(185, 28, 28, 0.55)';
    ctx.fillRect(0, capY, W, 24);
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, capY); ctx.lineTo(W, capY);
    ctx.moveTo(0, capY + 24); ctx.lineTo(W, capY + 24);
    ctx.stroke();

    for (let i = 0; i < 16; i++) {
      const rx = ((tSec * (locked ? 18 : 64) + i * 44) % (W + 20)) - 10;
      const ry = capY + 7 + (i % 3) * 5;
      ctx.fillStyle = i % 3 === 0 ? '#fbbf24' : '#ef4444';
      ctx.beginPath();
      ctx.ellipse(rx, ry, i % 3 === 0 ? 3.2 : 6, i % 3 === 0 ? 3.2 : 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Two 0.55 mm Eccrine Sweat Duct Stem-Cell Islands flanking the cut
    const cx = W * 0.5;
    [cx - 128, cx + 128].forEach(dx => {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(dx, epiY + 4);
      ctx.bezierCurveTo(dx - 8, 130, dx + 10, 165, dx, 198);
      ctx.stroke();
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 8.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0.55mm Duct', dx, 202);
    });

    // V-shaped Slag Wound Cavity (progressively narrows & fills from bottom up as healFrac -> 1!)
    const maxHalfW = 92;
    const maxDepth = 104;
    const openHalfW = maxHalfW * (1 - healFrac * 0.92);
    const floorY = epiY + maxDepth * (1 - healFrac * 0.88);

    // Unhealed cavity cutout
    if (healFrac < 0.98) {
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.moveTo(cx - maxHalfW, epiY);
      ctx.lineTo(cx, epiY + maxDepth);
      ctx.lineTo(cx + maxHalfW, epiY);
      ctx.closePath();
      ctx.fill();
    }

    // Regenerating Dermal Blastema + Woven Golden Collagen III->I Fibers!
    if (healFrac > 0.03) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - maxHalfW, epiY);
      ctx.lineTo(cx, epiY + maxDepth);
      ctx.lineTo(cx + maxHalfW, epiY);
      ctx.closePath();
      ctx.clip();

      // New regenerated tissue rising from floorY down to cavity bottom
      ctx.fillStyle = scarless ? 'rgba(52, 211, 153, 0.28)' : 'rgba(251, 146, 60, 0.34)';
      ctx.fillRect(cx - maxHalfW, floorY, maxHalfW * 2, epiY + maxDepth - floorY + 6);

      // Woven Collagen III -> I golden cross-hatch strands
      const strandCount = Math.round(6 + (colScore / 100) * 14);
      ctx.strokeStyle = scarless ? '#fbbf24' : '#fb923c';
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.72;
      for (let s = 0; s < strandCount; s++) {
        const sy = floorY + 6 + (s / strandCount) * (epiY + maxDepth - floorY);
        ctx.beginPath();
        ctx.moveTo(cx - maxHalfW + 8, sy);
        ctx.quadraticCurveTo(cx, sy + Math.sin(tSec * 3 + s) * 6, cx + maxHalfW - 8, sy + (s % 2 ? 5 : -5));
        ctx.stroke();
      }

      // Rising Food ATP golden particles feeding the blastema from capillaries
      if (!locked) {
        for (let a = 0; a < 10; a++) {
          const life = (tSec * 0.6 + a * 0.1) % 1;
          const ax = cx + Math.sin(a * 2.3) * 58;
          const ay = capY - life * (capY - floorY);
          ctx.fillStyle = '#fbbf24';
          ctx.globalAlpha = Math.sin(life * Math.PI);
          ctx.beginPath(); ctx.arc(ax, ay, 2.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // Migrating Keratinocyte Monolayer Bridging Top of Cut
    const bridgeSpan = maxHalfW - openHalfW;
    ctx.fillStyle = scarless ? '#6ee7b7' : '#fdba74';
    const cellsPerSide = Math.max(1, Math.round((bridgeSpan / maxHalfW) * 8));
    for (let k = 0; k < cellsPerSide; k++) {
      const frac = k / 8;
      const lx = cx - maxHalfW + frac * maxHalfW + 6;
      const rx = cx + maxHalfW - frac * maxHalfW - 6;
      const ridgeBump = (!scarless && healFrac > 0.75) ? -Math.sin(frac * Math.PI) * 11 : 0;
      ctx.beginPath(); ctx.ellipse(lx, epiY + 8 + ridgeBump, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rx, epiY + 8 + ridgeBump, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Cyan Vmem Bioelectric Morphogenetic Arcs Guiding Smooth Ridges!
    if (!locked && vmemScore >= 45) {
      ctx.save();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.45 + 0.35 * Math.sin(tSec * 4.5);
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, epiY + 4, Math.max(22, openHalfW + 18), Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // TP53 Proofreading vs Crimson Mutated Rogue Cells (8-oxoG Drift!)
    if (drift && healFrac > 0.15) {
      const blink = 0.5 + 0.5 * Math.abs(Math.sin(tSec * 10));
      for (let r = 0; r < 4; r++) {
        const rx = cx - 34 + r * 22;
        const ry = floorY + 18 + (r % 2) * 14;
        ctx.save();
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.55 + 0.45 * blink).toFixed(2)})`;
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(rx, ry, 7 + blink * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#fca5a5';
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('⚠️ TP53 SILENCED — MUTANT CELLS ERUPTING!', cx, epiY - 10);
    } else if (!locked && healFrac > 0.1 && healFrac < 0.99) {
      // Emerald TP53 scanning ring sweeping across blastema
      const sx = cx + Math.sin(tSec * 2.8) * 52;
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.8)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(sx, floorY + 14, 12, 0, Math.PI * 2); ctx.stroke();
    }

    // AMPK Ice-Blue Stasis Overlay when Locked
    if (locked) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.fillRect(0, epiY, W, H - epiY);
      ctx.fillStyle = '#93c5fd';
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('❄️ PRKAA2 AMPK LOCKED · 0% MITOSIS (MASS CONSERVED)', cx, 42);
    } else {
      ctx.fillStyle = healFrac >= 0.99 ? (scarless ? '#34d399' : '#fbbf24') : '#7dd3fc';
      ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      const status = healFrac >= 0.99
        ? (scarless ? `✓ SCARLESS FINGERPRINT SEAL COMPLETE (${sealHrs}h)` : `✓ FIBROTIC SCAR SEALED (${sealHrs}h · Boost COL3A1/GJA1)`)
        : `HOUR ${hrs.toFixed(1)} / ${sealHrs}h · SEALING ${Math.round(healFrac * 100)}% · Vmem ${c.cellFunctions.vmem_gap.vmemMv} mV`;
      ctx.fillText(status, cx, 40);
    }

    // Top-left & Top-right crisp pills
    drawOverlayBadge(ctx, 10, 10, `COL3A1 ${colScore}% · GJA1 ${vmemScore}%`, '#fbbf24');
    drawOverlayBadge(ctx, W - 154, 10, `Food Bill: +360 kcal`, '#34d399');
  }

  // =========================================================================
  // SCENE 2: 4°C FREEZING RAIN & UCP1 BROWN-FAT FURNACE (0h -> 12h)
  // =========================================================================
  function drawColdRain(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const batScore = c.organs.brownfat.score;
    const ucpOn = c.cellFunctions.atp_mito.ucpHeatActive || batScore >= 65;
    const locked = c.ampkLocked;
    const hrs = +(p * 12).toFixed(1);

    // Stormy Sharn background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#07101f');
    bg.addColorStop(1, '#0c1c30');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Animated freezing diagonal rain streaks across full viewport
    ctx.save();
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.34)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 37 + tSec * 140) % (W + 80)) - 40;
      const ry = ((i * 53 + tSec * 360) % (H + 40)) - 20;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 12, ry + 24); ctx.stroke();
    }
    ctx.restore();

    // Left: Torso Silhouette with Bilateral Supraclavicular Brown-Fat Depots
    const tx = 165, ty = 152;
    ctx.save();
    ctx.fillStyle = ucpOn ? 'rgba(251, 146, 60, 0.18)' : 'rgba(96, 165, 250, 0.14)';
    ctx.strokeStyle = ucpOn ? '#fbbf24' : '#60a5fa';
    ctx.lineWidth = 2;
    // Head + Neck + Shoulders silhouette
    ctx.beginPath();
    ctx.arc(tx, ty - 74, 24, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tx - 12, ty - 50); ctx.lineTo(tx - 64, ty - 28); ctx.lineTo(tx - 54, ty + 78);
    ctx.lineTo(tx + 54, ty + 78); ctx.lineTo(tx + 64, ty - 28); ctx.lineTo(tx + 12, ty - 50);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Glowing Supraclavicular UCP1 Brown Fat Depots!
    const heatPulse = 0.65 + 0.35 * Math.sin(tSec * (ucpOn ? 7 : 2.2));
    [tx - 28, tx + 28].forEach(bx => {
      const rad = ucpOn ? 24 + heatPulse * 10 : 12;
      const g = ctx.createRadialGradient(bx, ty - 26, 2, bx, ty - 26, rad);
      g.addColorStop(0, ucpOn ? '#fef08a' : '#93c5fd');
      g.addColorStop(0.45, ucpOn ? 'rgba(251, 146, 60, 0.72)' : 'rgba(96, 165, 250, 0.32)');
      g.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, ty - 26, rad, 0, Math.PI * 2); ctx.fill();
    });

    // Rising thermal shimmer waves when UCP1 active
    if (ucpOn) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 1.6;
      for (let w = 0; w < 3; w++) {
        const wy = ty - 42 - ((tSec * 36 + w * 24) % 68);
        ctx.globalAlpha = 1 - ((ty - 42 - wy) / 68);
        ctx.beginPath();
        ctx.arc(tx, wy, 36 + w * 8, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Right: Magnified Living UCP1 Mitochondrion (H+ Proton Uncoupling -> HEAT!)
    const mx = 455, my = 128;
    roundRectPath(ctx, 308, 46, 314, 168, 10);
    ctx.fillStyle = 'rgba(8, 14, 26, 0.88)';
    ctx.strokeStyle = ucpOn ? 'rgba(251, 191, 36, 0.55)' : 'rgba(148, 163, 184, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = ucpOn ? '#fde68a' : '#93c5fd';
    ctx.font = '800 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(ucpOn ? 'UCP1 PROTON UNCOUPLING → NON-SHIVERING HEAT' : 'QUIESCENT MITOCHONDRION (LOW UCP1)', mx, 64);

    // Mitochondrion outer & cristae membrane
    ctx.save();
    ctx.fillStyle = ucpOn ? 'rgba(251, 146, 60, 0.24)' : 'rgba(100, 116, 139, 0.2)';
    ctx.strokeStyle = ucpOn ? '#fbbf24' : '#64748b';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(mx, my, 110, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mx - 88, my);
    for (let k = -3; k <= 3; k++) {
      ctx.quadraticCurveTo(mx + k * 24, my + (k % 2 === 0 ? -24 : 24), mx + (k + 0.5) * 24, my);
    }
    ctx.stroke();

    // Streaming H+ protons through UCP1 pores releasing heat bursts!
    const protonCount = ucpOn ? 14 : 4;
    for (let i = 0; i < protonCount; i++) {
      const life = (tSec * (ucpOn ? 0.9 : 0.3) + i / protonCount) % 1;
      const px = mx - 78 + (i % 7) * 26;
      const py = my - 38 + life * 76;
      ctx.fillStyle = life > 0.65 && ucpOn ? '#fb923c' : '#38bdf8';
      ctx.beginPath(); ctx.arc(px, py, ucpOn ? 3.4 : 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Live Core Temperature & Fat Burn Strip at Bottom
    const coreTemp = ucpOn ? (36.8 + 0.2 * Math.sin(tSec * 2)).toFixed(1) : (36.8 - p * (locked ? 1.4 : 1.1)).toFixed(1);
    const heatW = Math.round(batScore * 0.48);
    const fatKcal = Math.round(hrs * (ucpOn ? 46 : 18));
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '800 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`HR ${hrs} / 12h · CORE TEMP: ${coreTemp}°C · BAT OUTPUT: +${heatW}W · FAT BURNED: ${fatKcal} kcal`, mx, 198);

    drawOverlayBadge(ctx, 10, 10, `4°C SHARN RAIN · UCP1 ${batScore}%`, ucpOn ? '#fbbf24' : '#60a5fa');
    drawOverlayBadge(ctx, W - 188, 10, ucpOn ? '✓ 36.9°C ZERO SHIVER' : '⚠️ COLD STRAIN (Boost UCP1)', ucpOn ? '#34d399' : '#fb7185');
  }

  // =========================================================================
  // SCENE 3: POTASH TOXIN & LIVER CYP450 PURGE (0h -> 24h)
  // =========================================================================
  function drawPotashToxin(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const liverScore = c.organs.liver.score;
    const spleenScore = c.organs.spleen.score;
    const hrs = +(p * 24).toFixed(1);
    const clearHrs = Math.max(6, Math.round(38 - liverScore * 0.28));
    const clearedFrac = clamp((hrs - 1.5) / clearHrs, 0, 1);

    ctx.fillStyle = '#070d17';
    ctx.fillRect(0, 0, W, H);

    // Stylized Liver Lobule (Left-Center) & Spleen α7 Node (Bottom-Right)
    const lx = 240, ly = 138;
    ctx.save();
    ctx.fillStyle = clearedFrac > 0.7 ? 'rgba(45, 212, 191, 0.20)' : 'rgba(134, 25, 143, 0.22)';
    ctx.strokeStyle = clearedFrac > 0.7 ? '#2dd4bf' : '#c084fc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(lx - 130, ly + 46);
    ctx.bezierCurveTo(lx - 140, ly - 58, lx + 40, ly - 88, lx + 126, ly - 24);
    ctx.bezierCurveTo(lx + 110, ly + 48, lx - 30, ly + 72, lx - 130, ly + 46);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '800 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`LIVER CYP3A4 / G6PD VAULT (${liverScore}%)`, lx - 8, ly + 4);

    // Expanding Emerald CYP450 Detox Waves pulsing inside Liver!
    const waveSpeed = 0.6 + (liverScore / 100) * 1.4;
    for (let w = 0; w < 3; w++) {
      const rFrac = (tSec * waveSpeed * 0.45 + w / 3) % 1;
      ctx.strokeStyle = '#2dd4bf';
      ctx.globalAlpha = (1 - rFrac) * 0.65;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(lx - 10, ly, 16 + rFrac * 92, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // Spleen α7 Vagal Anti-Inflammatory Hub
    const sx = 505, sy = 152;
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(sx, sy, 66, 36, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.font = '800 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`SPLEEN α7`, sx, sy - 4);
    ctx.fillText(`-${Math.round(spleenScore * 0.65)}% TNF-α`, sx, sy + 10);
    ctx.restore();

    // Animated Toxic Potash/Metal Particles Entering -> Shattered into Amber Cleared Bilirubin!
    const totalParticles = 28;
    const remainingToxic = Math.round(totalParticles * (1 - clearedFrac));
    for (let i = 0; i < totalParticles; i++) {
      const isCleared = i >= remainingToxic;
      const angle = i * 1.9 + tSec * (isCleared ? 1.8 : 0.9);
      const px = isCleared
        ? 340 + ((tSec * 90 + i * 29) % 270)
        : lx - 10 + Math.cos(angle) * (24 + (i % 5) * 16);
      const py = isCleared
        ? 228 + Math.sin(tSec * 4 + i) * 10
        : ly + Math.sin(angle * 1.2) * (18 + (i % 4) * 11);
      ctx.fillStyle = isCleared ? '#fbbf24' : (i % 2 === 0 ? '#a3e635' : '#e879f9');
      ctx.beginPath(); ctx.arc(px, py, isCleared ? 3.2 : 5.2, 0, Math.PI * 2); ctx.fill();
    }

    // Clearance Progress Bar
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 9.5px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`HOUR ${hrs} / 24h · TOXIN CLEARED: ${Math.round(clearedFrac * 100)}% (Amber Bilirubin Outflow →)`, 16, H - 14);

    drawOverlayBadge(ctx, 10, 10, `POTASH + METAL LOAD · CLEAR ${clearHrs}h`, '#2dd4bf');
    drawOverlayBadge(ctx, W - 182, 10, clearedFrac >= 0.95 ? '✓ DETOX COMPLETE' : (liverScore >= 65 ? '⚡ RAPID CYP450 PURGE' : '⚠️ SLOW DETOX'), clearedFrac >= 0.95 ? '#34d399' : (liverScore >= 65 ? '#2dd4bf' : '#fb7185'));
  }

  // =========================================================================
  // SCENE 4: ALLEY AMBUSH & MYELIN SALTATORY CONDUCTION RACE (0ms -> 300ms)
  // =========================================================================
  function drawAmbushCombat(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const brainScore = c.organs.brain.score;
    const heartScore = c.organs.heart.score;
    const hasPiezo = c.cellFunctions.quantum_piezo.crystals > 0;
    const ms = Math.round(p * 300);

    const sarahLatency = Math.max(118, Math.round(285 - brainScore * 1.45));
    const baseLatency = 278;
    const sarahMyelin = Math.round(38 + brainScore * 0.68);
    const sarahBpm = Math.max(40, Math.round(72 - heartScore * 0.28));

    ctx.fillStyle = '#070b15';
    ctx.fillRect(0, 0, W, H);

    const startX = 72, endX = W - 108, trackLen = endX - startX;

    // Threat Cue Flash on Left (t = 0ms)
    const threatPulse = Math.max(0, 1 - p * 4);
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${(0.25 + threatPulse * 0.65).toFixed(2)})`;
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(36, 136, 22 + threatPulse * 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fecaca';
    ctx.font = '800 9px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('AMBUSH', 36, 134);
    ctx.fillText('0 ms', 36, 146);
    ctx.restore();

    // Helper to draw a myelinated axon track + jumping saltatory action potential!
    const drawAxonTrack = (y, label, latencyMs, color, bpmTxt, isSarah) => {
      const frac = clamp(ms / latencyMs, 0, 1);
      const px = startX + frac * trackLen;

      // Axon core wire
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(endX, y); ctx.stroke();

      // Myelin Sheath Segments (thicker & brighter on Sarah!)
      const segs = 7;
      const segW = (trackLen / segs) - 10;
      for (let s = 0; s < segs; s++) {
        const sx = startX + s * (trackLen / segs) + 4;
        const lit = px >= sx;
        roundRectPath(ctx, sx, y - (isSarah ? 10 : 6), segW, isSarah ? 20 : 12, 6);
        ctx.fillStyle = lit ? (isSarah ? 'rgba(196, 168, 255, 0.34)' : 'rgba(148, 163, 184, 0.22)') : 'rgba(30, 41, 59, 0.6)';
        ctx.strokeStyle = lit ? color : 'rgba(100, 116, 139, 0.4)';
        ctx.lineWidth = isSarah ? 1.8 : 1.1;
        ctx.fill(); ctx.stroke();
      }

      // Saltatory Jump Arcs + Glowing Action Potential Bolt
      if (frac > 0 && frac < 1) {
        const jumpY = y - Math.abs(Math.sin(frac * segs * Math.PI)) * (isSarah ? 22 : 10);
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(px, jumpY, isSarah ? 6.5 : 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Dodge Target Circle on Right
      const dodged = frac >= 1;
      ctx.save();
      ctx.fillStyle = dodged ? color : 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(endX + 46, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = dodged ? '#04070d' : '#cbd5e1';
      ctx.font = '800 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(dodged ? 'DODGE!' : 'WAIT', endX + 46, y - 2);
      ctx.fillText(`${latencyMs}ms`, endX + 46, y + 10);
      ctx.restore();

      // Label above track
      ctx.fillStyle = color;
      ctx.font = '800 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${label}  ·  ${bpmTxt}`, startX, y - 22);
    };

    drawAxonTrack(96, `SARAH (${sarahMyelin} m/s MBP/BDNF${hasPiezo ? ' + CRY1' : ''})`, sarahLatency, '#c4a8ff', `${sarahBpm} BPM CLAMPED`, true);
    drawAxonTrack(190, `BASELINE HUMAN (38 m/s Un-Evolved)`, baseLatency, '#94a3b8', `138 BPM TREMOR`, false);

    // Live Stopwatch Pill
    drawOverlayBadge(ctx, 10, 10, `REFLEX CLOCK: ${ms} ms / 300 ms`, '#c4a8ff');
    drawOverlayBadge(ctx, W - 208, 10, `ADVANTAGE: -${baseLatency - sarahLatency} ms FASTER`, '#34d399');
  }

  // =========================================================================
  // SCENE 5: 48-HOUR ZERO-FOOD FAMINE & AMPK SURVIVAL (0h -> 48h)
  // =========================================================================
  function drawFamine48h(ctx, W, H, p, tSec, res) {
    const c = res.cascade;
    const locked = c.ampkLocked;
    const dailyKcal = c.biophysics.totalDailyKcal;
    const hrs = +(p * 48).toFixed(1);

    // Starting glycogen vault = 1,600 kcal; drains hourly at dailyKcal / 24!
    const startKcal = 1600;
    const remKcal = Math.max(0, Math.round(startKcal - (hrs / 24) * dailyKcal));
    const tankFrac = remKcal / startKcal;
    const crashed = !locked && remKcal <= 0;

    // Animated Day/Night Sky Header (48 hours = 2 full day-night cycles)
    const skyLight = 0.5 + 0.5 * Math.cos(p * Math.PI * 4);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, skyLight > 0.5 ? '#0f2038' : '#060a14');
    bg.addColorStop(1, '#080e1a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Sun/Moon arc icon
    const orbX = 40 + p * (W - 80);
    const orbY = 38 - Math.sin(p * Math.PI * 4) * 14;
    ctx.fillStyle = skyLight > 0.5 ? '#fde047' : '#cbd5e1';
    ctx.beginPath(); ctx.arc(orbX, orbY, 8, 0, Math.PI * 2); ctx.fill();

    // Left: Translucent Liver Glycogen Vault Tank
    const tx = 58, ty = 64, tw = 196, th = 166;
    roundRectPath(ctx, tx, ty, tw, th, 10);
    ctx.fillStyle = 'rgba(10, 17, 30, 0.9)';
    ctx.strokeStyle = crashed ? '#ef4444' : (locked ? '#60a5fa' : '#fbbf24');
    ctx.lineWidth = 2;
    ctx.fill(); ctx.stroke();

    // Liquid level with gentle animated surface wave
    if (tankFrac > 0.01) {
      ctx.save();
      roundRectPath(ctx, tx + 3, ty + 3, tw - 6, th - 6, 8);
      ctx.clip();
      const liqH = (th - 6) * tankFrac;
      const topY = ty + th - 3 - liqH;
      ctx.fillStyle = locked ? 'rgba(56, 189, 248, 0.45)' : (tankFrac < 0.25 ? 'rgba(239, 68, 68, 0.55)' : 'rgba(251, 191, 36, 0.52)');
      ctx.beginPath();
      ctx.moveTo(tx, ty + th);
      for (let x = tx; x <= tx + tw; x += 12) {
        ctx.lineTo(x, topY + Math.sin(tSec * 4 + x * 0.05) * 3);
      }
      ctx.lineTo(tx + tw, ty + th);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LIVER GLYCOGEN VAULT', tx + tw * 0.5, ty + 24);
    ctx.font = '800 18px ui-monospace, monospace';
    ctx.fillStyle = crashed ? '#fca5a5' : (locked ? '#93c5fd' : '#fde68a');
    ctx.fillText(`${remKcal} kcal`, tx + tw * 0.5, ty + 96);
    ctx.font = '700 9.5px ui-monospace, monospace';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`Burn: ${dailyKcal.toLocaleString()} kcal/d`, tx + tw * 0.5, ty + 122);

    // Right: Living Somatic Cell Responding to Energy Deficit!
    const cx = 448, cy = 148;
    ctx.save();
    const cellCol = crashed ? '#ef4444' : (locked ? '#60a5fa' : '#34d399');
    ctx.fillStyle = crashed ? 'rgba(153, 27, 27, 0.28)' : (locked ? 'rgba(30, 58, 138, 0.30)' : 'rgba(16, 185, 129, 0.16)');
    ctx.strokeStyle = cellCol;
    ctx.lineWidth = 2.6;
    ctx.setLineDash(locked ? [8, 5] : []);
    ctx.beginPath(); ctx.ellipse(cx, cy, 114, 72, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);

    // Nucleus + 1.50W Astral Anti-Necrosis Floor Core
    ctx.fillStyle = 'rgba(196, 168, 255, 0.24)';
    ctx.strokeStyle = '#c4a8ff';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    if (crashed) {
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('⚠️ HYPOGLYCEMIC CRASH!', cx, cy - 42);
      ctx.fillText('Toggle ❄️ AMPK Lock!', cx, cy + 48);
    } else if (locked) {
      ctx.fillStyle = '#93c5fd';
      ctx.fillText('❄️ AMPK STASIS SHIELD', cx, cy - 42);
      ctx.fillText('1.50W Astral · 0% Necrosis', cx, cy + 48);
    } else {
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('CELL ACTIVE (BURNING)', cx, cy - 42);
      ctx.fillText(tankFrac < 0.3 ? '⚠️ Low Glycogen!' : 'ATP Normal', cx, cy + 48);
    }
    ctx.fillStyle = '#e0e7ff';
    ctx.font = '800 9px ui-monospace, monospace';
    ctx.fillText(`Vmem ${c.cellFunctions.vmem_gap.vmemMv}mV`, cx, cy + 3);
    ctx.restore();

    drawOverlayBadge(ctx, 10, 10, `HOUR ${hrs} / 48h · 0 FOOD INTAKE`, locked ? '#60a5fa' : '#fbbf24');
    drawOverlayBadge(ctx, W - 196, 10, crashed ? '⚠️ CRASHED (TRY AMPK)' : (locked ? '✓ SURVIVES ALL 48h' : `RESERVE: ${Math.round(tankFrac * 100)}%`), crashed ? '#ef4444' : '#34d399');
  }

  function drawOverlayBadge(ctx, x, y, text, color) {
    ctx.save();
    ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    const tw = ctx.measureText(text).width + 14;
    roundRectPath(ctx, x, y, tw, 20, 5);
    ctx.fillStyle = 'rgba(6, 11, 20, 0.86)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 7, y + 10.5);
    ctx.restore();
  }

  function renderFrame(canvas, res, nowMs) {
    if (!canvas || !res || !res.cascade) return { p: 0 };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { p: 0 };
    const { tSec, p } = step(nowMs);
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    if (activeSceneId === 'cold_rain') drawColdRain(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'potash_toxin') drawPotashToxin(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'ambush_combat') drawAmbushCombat(ctx, W, H, p, tSec, res);
    else if (activeSceneId === 'famine_48h') drawFamine48h(ctx, W, H, p, tSec, res);
    else drawLaceration(ctx, W, H, p, tSec, res);

    // Subtle bottom timeline bar right inside canvas
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(0, H - 4, W, 4);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, H - 4, W * p, 4);

    return { p, scene: getScene(), playing, speed };
  }

  return {
    setScene,
    replay,
    togglePlay,
    setSpeed,
    setProgress,
    renderFrame,
    getState: () => ({ activeSceneId, playing, speed, progress: clamp(progress, 0, 1), scene: getScene() })
  };
}
