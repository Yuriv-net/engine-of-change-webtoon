// =============================================================================
// SARAH EVOLUTION ENGINE v22.0 — SHAREABLE FIELD DOSSIER CARD (PNG EXPORTER)
// Renders a crisp 1200x675 dark-brass Engine of Change character dossier card
// right in the browser with zero external dependencies, ready for Royal Road
// comments, Discord, or reader build sharing!
// =============================================================================

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function exportSarahDossierPNG(data) {
  const W = 1200, H = 675;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Deep Obsidian & Subtle Brass Atmospheric Background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#070a10');
  bg.addColorStop(0.55, '#0e1522');
  bg.addColorStop(1, '#141926');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle corner radial accents (Bio-Teal + Brass Amber)
  const g1 = ctx.createRadialGradient(180, 120, 20, 180, 120, 420);
  g1.addColorStop(0, 'rgba(76, 196, 171, 0.14)');
  g1.addColorStop(1, 'rgba(76, 196, 171, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(1040, 560, 20, 1040, 560, 440);
  g2.addColorStop(0, 'rgba(226, 177, 91, 0.15)');
  g2.addColorStop(1, 'rgba(226, 177, 91, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Outer Brass Frame
  roundRect(ctx, 22, 22, W - 44, H - 44, 18);
  ctx.strokeStyle = 'rgba(226, 177, 91, 0.42)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 2. Top Dossier Header Banner
  const subName = String(data.subjectName || 'Sarah Brennan').toUpperCase();
  const subAge = data.age || 21;
  const subFrame = data.frameShort || 'F';
  const subHt = data.heightCm || 173;
  ctx.fillStyle = '#e2b15b';
  ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText('ENGINE OF CHANGE [EBERRON] · BIO-ENERGETIC GENETIC & EVOLUTION DOSSIER (v22.0)', 52, 62);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = '800 32px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(`${subName} — EVOLUTION ENGINE`, 52, 102);

  ctx.fillStyle = '#9aa8ba';
  ctx.font = '600 15px system-ui, -apple-system, Segoe UI, sans-serif';
  const epLabel = data.genesisEpoch ? ` · ${data.genesisEpoch}` : '';
  ctx.fillText(`${subAge}${subFrame} · ${subHt} cm · ${data.massKg.toFixed(1)} kg · Day ${data.day} · ${data.milestoneLabel}${epLabel}`, 52, 128);

  // Right Tier Stamp Pill
  roundRect(ctx, W - 340, 46, 288, 66, 12);
  ctx.fillStyle = 'rgba(226, 177, 91, 0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 177, 91, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#e2b15b';
  ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText(data.genesisEpoch ? 'GENESIS EPOCH / TIER' : 'EVOLUTION TIER', W - 322, 70);
  ctx.fillStyle = '#f4f1ea';
  ctx.font = '800 19px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(String(data.genesisEpoch || data.tier || 'Tier 0 · Unconscious').slice(0, 26), W - 322, 97);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(52, 148);
  ctx.lineTo(W - 52, 148);
  ctx.stroke();

  // 3. Left Visual Emblem (Stylized Bio-Neural Ring + Core Law Seal)
  const cx = 185, cy = 325;
  [104, 82, 58].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx === 0 ? 'rgba(76, 196, 171, 0.45)' : (idx === 1 ? 'rgba(196, 168, 255, 0.45)' : 'rgba(226, 177, 91, 0.85)');
    ctx.lineWidth = idx === 2 ? 3 : 1.5;
    ctx.setLineDash(idx === 1 ? [6, 6] : []);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Stylized Human Silhouette + Brain Node inside Emblem
  ctx.fillStyle = 'rgba(76, 196, 171, 0.20)';
  ctx.beginPath();
  ctx.arc(cx, cy - 34, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#74f0ff';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 22, cy - 10);
  ctx.quadraticCurveTo(cx, cy - 18, cx + 22, cy - 10);
  ctx.lineTo(cx + 15, cy + 44);
  ctx.lineTo(cx - 15, cy + 44);
  ctx.closePath();
  ctx.fillStyle = 'rgba(226, 177, 91, 0.16)';
  ctx.fill();
  ctx.strokeStyle = '#e2b15b';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Glowing Heart & Iron Core Dots
  ctx.fillStyle = '#e05a52';
  ctx.beginPath(); ctx.arc(cx + 5, cy + 6, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e2b15b';
  ctx.beginPath(); ctx.arc(cx, cy - 34, 4.5, 0, Math.PI * 2); ctx.fill();

  // Arcane & Bio-Energetic Core Rule Badges below Emblem
  const bf = data.bioField || null;
  const isInert = !bf || bf.confinement >= 95;
  roundRect(ctx, 52, 464, 266, 54, 10);
  ctx.fillStyle = 'rgba(12, 18, 28, 0.85)';
  ctx.fill();
  ctx.strokeStyle = isInert ? 'rgba(116, 240, 255, 0.35)' : 'rgba(232, 121, 249, 0.55)';
  ctx.stroke();
  ctx.fillStyle = isInert ? '#74f0ff' : '#e879f9';
  ctx.font = '800 12.5px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText(isInert ? 'ARCANE CRYSTAL: 0.000 INERT' : `PLANAR COUPLING: Q ${Math.round(bf.confinement)}%`, 66, 487);
  ctx.fillStyle = '#9aa8ba';
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.fillText(bf ? `Core ${bf.pctCap}% (${bf.powerW.toFixed(2)}W) · 98.5% Food · 0% Mass` : '1–2% Pilot · 98–99% Food · 0% Free Mass', 66, 506);

  roundRect(ctx, 52, 530, 266, 52, 10);
  ctx.fillStyle = 'rgba(12, 18, 28, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 177, 91, 0.35)';
  ctx.stroke();
  ctx.fillStyle = '#e2b15b';
  ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText('CONSTITUTIONAL IRON CORE', 66, 552);
  ctx.fillStyle = '#d7e0ec';
  ctx.font = '600 11px system-ui, sans-serif';
  ctx.fillText(String(data.ironCorePledge || 'PNN-Locked Identity · 100% Immutable').slice(0, 38), 66, 571);

  // 4. Center-Right 6 Biophysical, Neural & Bio-Energetic Genetic KPI Cards
  const gp = data.geneticProfile || null;
  const kpis = [
    { k: 'GENETIC PROFILE', v: gp ? `${gp.sexChroms} + mtDNA` : `${data.myelinMs} m/s`, s: gp ? `γ ${gp.gamma.toFixed(3)} · Stability ${gp.genomicStabilityPct}% · 21 Loci` : `Reflex: ~${data.reflexMs} ms`, col: '#38bdf8' },
    { k: 'BIO-ENERGETIC CORE', v: gp ? `${gp.pilotW.toFixed(2)}W (${gp.pilotPct}%)` : (bf ? `C_E ${Math.round(bf.coherence)}% · R_E ${Math.round(bf.resolution)}%` : `${data.snrPct}% SNR`), s: gp ? `${gp.wasteNgDay.toFixed(2)} ng/d E=mc² · ${gp.mitoEfficiencyPct}% eff` : (bf ? `η_cat ${bf.etaCat.toFixed(2)}×/mW · ${bf.opsPerCellSec.toLocaleString()} ops/c/s` : `Pruned: ${data.prunedCount} trash`), col: '#22d3ee' },
    { k: 'MYELIN & PULSE', v: `${data.myelinMs} m/s · ${data.bpm} BPM`, s: `Reflex ~${data.reflexMs} ms · VO₂ ${data.vo2}`, col: '#ff8a80' },
    { k: 'DG NEUROGENESIS', v: `+${data.newbornNeurons.toLocaleString()}`, s: `Memory SNR: ${data.snrPct}%`, col: '#74f0ff' },
    { k: 'FOOD LARDER BANK', v: `${Math.round(data.kcalBank)} kcal`, s: `Protein ${Math.round(data.proteinG)}g · DHA ${data.dhaG}g`, col: '#e2b15b' },
    { k: 'DE NOVO & CRUCIBLES', v: data.crucibleSummary || `${(data.deNovoNames || []).length} / 8+`, s: `Somatic Pathways: ${data.evolvedNames.length}/16`, col: '#e879f9' }
  ];

  kpis.forEach((m, idx) => {
    const colIdx = idx % 3;
    const rowIdx = Math.floor(idx / 3);
    const x = 348 + colIdx * 272;
    const y = 172 + rowIdx * 96;
    roundRect(ctx, x, y, 256, 82, 11);
    ctx.fillStyle = 'rgba(16, 23, 35, 0.90)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#8b99ab';
    ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText(m.k, x + 14, y + 23);

    ctx.fillStyle = m.col;
    ctx.font = '800 20px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText(String(m.v).slice(0, 20), x + 14, y + 51);

    ctx.fillStyle = '#b7c3d3';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillText(String(m.s).slice(0, 34), x + 14, y + 71);
  });

  // 5. Left sub-box: De Novo Organs & Evolved Adaptations
  roundRect(ctx, 348, 376, 394, 206, 12);
  ctx.fillStyle = 'rgba(14, 20, 30, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(76, 196, 171, 0.30)';
  ctx.stroke();

  ctx.fillStyle = '#5ce1c6';
  ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText('DE NOVO ORGANS & EVOLVED PATHWAYS', 366, 402);

  const combinedTraits = [...(data.deNovoNames || []).map(n => `⚡ ${n}`), ...(data.evolvedNames || [])];
  const traits = combinedTraits.length ? combinedTraits.slice(0, 7) : ['Tier 0 Baseline — Scarless Palm Repair Active', 'Autonomic LC Panic Damping (56 BPM)'];
  ctx.fillStyle = '#e8e3d9';
  ctx.font = '600 13px system-ui, sans-serif';
  traits.forEach((tr, i) => {
    ctx.fillText(`• ${String(tr).slice(0, 42)}`, 366, 428 + i * 21);
  });

  // Right sub-box: Perfect & Synthesized Engrams
  roundRect(ctx, 758, 376, 390, 206, 12);
  ctx.fillStyle = 'rgba(14, 20, 30, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(196, 168, 255, 0.34)';
  ctx.stroke();

  ctx.fillStyle = '#c4a8ff';
  ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText('PERFECT MEMORIES & REM INSIGHTS', 776, 402);

  const engrams = (data.topEngrams || []).slice(0, 7);
  ctx.fillStyle = '#e8e3d9';
  ctx.font = '600 13px system-ui, sans-serif';
  engrams.forEach((en, i) => {
    const tag = en.status === 'insight' ? '✦' : (en.status === 'locked' ? '🔒' : '★');
    ctx.fillText(`${tag} ${String(en.name).slice(0, 40)} (${en.retention}%)`, 776, 428 + i * 21);
  });

  // 6. Footer Share Code + Simulator URL
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.beginPath();
  ctx.moveTo(52, 602);
  ctx.lineTo(W - 52, 602);
  ctx.stroke();

  ctx.fillStyle = '#e2b15b';
  ctx.font = '700 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText(`BUILD CODE: ${String(data.buildCode || 'SEE4-LEVEL1').slice(0, 42)}`, 52, 631);

  ctx.fillStyle = '#9aa8ba';
  ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('yuriv-net.github.io/engine-of-change-webtoon/sarah-evolution-engine/', W - 52, 631);

  // Trigger clean instant PNG download
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `sarah-evolution-dossier-day${data.day}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  return dataUrl;
}
