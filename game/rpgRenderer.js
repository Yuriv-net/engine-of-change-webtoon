// =============================================================================
// ENGINE OF CHANGE: SHARN CHRONICLES — rpgRenderer.js
// Full-Viewport 60fps 2D Top-Down Sharn RPG Canvas Renderer
// Dynamic rain/mist/embers, flickering amber lanterns, stealth vision cones,
// animated sprites (Sarah + party followers Maren & Rivet), loot & portals!
// =============================================================================

import { TILE } from './rpgWorld.js';

export function createRPGRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const particles = Array.from({ length: 85 }, () => ({
    x: Math.random() * 1400,
    y: Math.random() * 900,
    spd: 240 + Math.random() * 220,
    len: 10 + Math.random() * 14,
    r: 1.5 + Math.random() * 2.5
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  function drawCharacterSprite(x, y, opts) {
    const { coat = '#3a5d58', hair = '#543523', accent = '#5ce1c6', bob = 0, facing = 0, isWarforged = false, label = '', questMark = false } = opts;
    ctx.save();
    ctx.translate(x, y);

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const yOff = Math.sin(bob * 10) * 2.2;

    // Cloak / Torso
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.roundRect(-11, -6 + yOff, 22, 20, 7);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Trim accent scarf / collar
    ctx.fillStyle = accent;
    ctx.fillRect(-8, -3 + yOff, 16, 4);

    // Head
    ctx.fillStyle = isWarforged ? '#7b8a9e' : '#f1d2b6';
    ctx.beginPath();
    ctx.arc(0, -13 + yOff, isWarforged ? 9.5 : 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.stroke();

    // Hair or Warforged visor
    if (isWarforged) {
      ctx.fillStyle = '#5ce1c6';
      ctx.fillRect(-5, -15 + yOff, 10, 3);
    } else {
      ctx.fillStyle = hair;
      ctx.beginPath();
      ctx.arc(0, -15 + yOff, 8.8, Math.PI * 0.95, Math.PI * 2.05);
      ctx.fill();
    }

    // Direction indicator eyes
    const ex = Math.cos(facing) * 3;
    const ey = Math.sin(facing) * 2;
    if (!isWarforged) {
      ctx.fillStyle = '#111827';
      ctx.fillRect(ex - 3, -13 + yOff + ey, 2, 2.5);
      ctx.fillRect(ex + 1.5, -13 + yOff + ey, 2, 2.5);
    }

    // Floating quest exclamation beacon
    if (questMark) {
      const qy = -32 + Math.sin(performance.now() * 0.006) * 3;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, qy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#070a10';
      ctx.font = '900 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', 0, qy + 4.5);
    }

    // Nameplate
    if (label) {
      ctx.font = '700 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(label).width + 10;
      ctx.fillStyle = 'rgba(6, 9, 15, 0.78)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -44, tw, 16, 5);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(label, 0, -32.5);
    }

    ctx.restore();
  }

  function render(worldCtx) {
    const {
      zone, player, followers, patrols, save, stats,
      nearbyPrompt, floatTexts, timeSec, dt
    } = worldCtx;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const mapRows = zone.map.length;
    const mapCols = zone.map[0].length;
    const mapW = mapCols * TILE;
    const mapH = mapRows * TILE;

    // Smooth centered camera clamped nicely (or centered if map smaller than viewport)
    let camX = player.x - W / 2;
    let camY = player.y - H / 2;
    if (mapW <= W) camX = -(W - mapW) / 2;
    else camX = Math.max(-40, Math.min(mapW - W + 40, camX));
    if (mapH <= H) camY = -(H - mapH) / 2;
    else camY = Math.max(-40, Math.min(mapH - H + 40, camY));

    // Backdrop sky/abyss fill
    ctx.fillStyle = zone.ambient;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(-Math.round(camX), -Math.round(camY));

    // 1. Render Tilemap
    const lanternPositions = [];
    for (let r = 0; r < mapRows; r++) {
      const row = zone.map[r];
      for (let c = 0; c < mapCols; c++) {
        const ch = row[c];
        const tx = c * TILE;
        const ty = r * TILE;

        if (ch === '~') {
          // Bottomless Sharn chasm / mist abyss
          const grd = ctx.createLinearGradient(tx, ty, tx, ty + TILE);
          grd.addColorStop(0, '#04070e');
          grd.addColorStop(1, '#0c1626');
          ctx.fillStyle = grd;
          ctx.fillRect(tx, ty, TILE, TILE);
          const wave = Math.sin(timeSec * 1.4 + c * 0.7 + r * 0.9) * 0.08 + 0.1;
          ctx.fillStyle = `rgba(92, 225, 198, ${wave.toFixed(3)})`;
          ctx.fillRect(tx + 4, ty + 18 + Math.sin(timeSec + c) * 4, TILE - 8, 3);
        } else if (ch === '#') {
          // Raised tower masonry wall
          ctx.fillStyle = zone.wallColor;
          ctx.fillRect(tx, ty, TILE, TILE);
          ctx.fillStyle = 'rgba(255,255,255,0.05)';
          ctx.fillRect(tx, ty, TILE, 5);
          ctx.strokeStyle = 'rgba(0,0,0,0.45)';
          ctx.lineWidth = 1;
          ctx.strokeRect(tx + 0.5, ty + 0.5, TILE - 1, TILE - 1);
        } else if (ch === '=') {
          // Rusted iron bridge catwalk
          ctx.fillStyle = '#252d3a';
          ctx.fillRect(tx, ty, TILE, TILE);
          ctx.fillStyle = '#384457';
          for (let i = 4; i < TILE; i += 10) ctx.fillRect(tx + 2, ty + i, TILE - 4, 4);
          ctx.strokeStyle = 'rgba(226, 177, 91, 0.25)';
          ctx.strokeRect(tx + 1, ty + 1, TILE - 2, TILE - 2);
        } else {
          // Wet cobblestone floor
          ctx.fillStyle = zone.floorColor;
          ctx.fillRect(tx, ty, TILE, TILE);
          ctx.strokeStyle = 'rgba(255,255,255,0.04)';
          ctx.lineWidth = 1;
          ctx.strokeRect(tx + 0.5, ty + 0.5, TILE - 1, TILE - 1);
          // Subtle tile stone variation
          if ((r + c) % 3 === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.025)';
            ctx.fillRect(tx + 4, ty + 4, TILE - 8, TILE - 8);
          }

          if (ch === 'o') {
            lanternPositions.push({ x: tx + TILE / 2, y: ty + TILE / 2, col: 'amber' });
            // Warm brazier / kiln stone
            ctx.fillStyle = '#2c1e16';
            ctx.beginPath();
            ctx.arc(tx + TILE / 2, ty + TILE / 2, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(tx + TILE / 2, ty + TILE / 2, 6 + Math.sin(timeSec * 8 + c) * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (ch === 'S') {
            // Bone-dry scorch ring from Ep 1
            ctx.strokeStyle = 'rgba(92, 225, 198, 0.72)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(tx + TILE / 2, ty + TILE / 2, 18, 0, Math.PI * 2);
            ctx.stroke();
            lanternPositions.push({ x: tx + TILE / 2, y: ty + TILE / 2, col: 'teal' });
          } else if (ch === 'P') {
            // Planar flux vent
            ctx.strokeStyle = zone.act === 3 ? 'rgba(251, 146, 60, 0.8)' : 'rgba(56, 189, 248, 0.8)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(tx + TILE / 2, ty + TILE / 2, 13 + Math.sin(timeSec * 4) * 3, 0, Math.PI * 2);
            ctx.stroke();
            lanternPositions.push({ x: tx + TILE / 2, y: ty + TILE / 2, col: zone.act === 3 ? 'amber' : 'teal' });
          }
        }
      }
    }

    // 2. Portals (District Stairs / Gates)
    for (const p of zone.portals) {
      const px = p.x * TILE + TILE / 2;
      const py = p.y * TILE + TILE / 2;
      const locked = p.reqFlag && !save.flags[p.reqFlag];
      const pulse = 0.5 + 0.3 * Math.sin(timeSec * 4);
      ctx.fillStyle = locked ? 'rgba(148, 163, 184, 0.16)' : `rgba(92, 225, 198, ${(pulse * 0.4).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = locked ? '#64748b' : '#5ce1c6';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = '700 10.5px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = locked ? '#94a3b8' : '#a7f3d0';
      ctx.fillText(locked ? `🔒 ${p.label}` : p.label, px, py - 24);
    }

    // 3. Loot Chests / Salvage Crates
    for (const ch of zone.chests) {
      const opened = Boolean(save.openedChests[ch.id]);
      const cx = ch.x * TILE + TILE / 2;
      const cy = ch.y * TILE + TILE / 2;
      ctx.fillStyle = opened ? '#334155' : '#85582b';
      ctx.beginPath();
      ctx.roundRect(cx - 13, cy - 10, 26, 20, 4);
      ctx.fill();
      ctx.strokeStyle = opened ? '#64748b' : '#fbbf24';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (!opened) {
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(cx - 3, cy - 2, 6, 5);
      }
    }

    // 4. Patrol Vision Cones + Patrol Sprites
    for (const pat of patrols) {
      if (pat.defeated) continue;
      const rad = pat.vision * (pat.crystal ? stats.detectionScale : 1.0);
      ctx.save();
      ctx.translate(pat.x, pat.y);
      ctx.fillStyle = pat.crystal ? 'rgba(244, 63, 94, 0.22)' : 'rgba(226, 177, 91, 0.17)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rad, pat.angle - 0.5, pat.angle + 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pat.crystal ? 'rgba(251, 113, 133, 0.55)' : 'rgba(226, 177, 91, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      drawCharacterSprite(pat.x, pat.y, {
        coat: pat.crystal ? '#5b1f32' : '#4a2520',
        hair: '#1f2937',
        accent: pat.crystal ? '#fb7185' : '#fb923c',
        bob: pat.bob,
        facing: pat.angle,
        label: pat.name
      });
    }

    // 5. District NPCs
    for (const npc of zone.npcs) {
      if (npc.battleFlag && save.flags[npc.battleFlag]) continue;
      if (npc.id === 'maren' && save.party.includes('maren')) continue;
      if (npc.id === 'rivet' && save.party.includes('rivet')) continue;

      const nx = npc.x * TILE + TILE / 2;
      const ny = npc.y * TILE + TILE / 2;
      const isActiveQuest = npc.questId === save.questId || (npc.battleEnemy && !save.flags[npc.battleFlag]);

      if (npc.icon) {
        ctx.fillStyle = 'rgba(12, 18, 29, 0.85)';
        ctx.beginPath();
        ctx.arc(nx, ny, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = npc.color || '#e2b15b';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = '18px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(npc.icon, nx, ny + 6);
        ctx.font = '700 10.5px system-ui, sans-serif';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(npc.name, nx, ny - 22);
      } else {
        const coatMap = {
          rivet: '#475569', maren: '#8c5a2b', kip: '#7f1d1d',
          runner: '#312e81', vela: '#92400e', lorin: '#1e3a5f', fence: '#4c1d95', pell: '#3b0764'
        };
        drawCharacterSprite(nx, ny, {
          coat: coatMap[npc.sprite] || '#334155',
          hair: npc.sprite === 'vela' ? '#d97706' : '#1e293b',
          accent: npc.color || '#e2b15b',
          bob: timeSec * 0.4,
          facing: Math.PI / 2,
          isWarforged: npc.sprite === 'rivet',
          label: npc.name,
          questMark: isActiveQuest
        });
      }
    }

    // 6. Active Party Followers (Maren & Rivet trailing Sarah!)
    for (const fol of followers) {
      drawCharacterSprite(fol.x, fol.y, {
        coat: fol.id === 'rivet' ? '#475569' : '#7c4d24',
        hair: '#3d2817',
        accent: fol.id === 'rivet' ? '#74b3f0' : '#e2b15b',
        bob: fol.bob,
        facing: fol.angle,
        isWarforged: fol.id === 'rivet',
        label: fol.id === 'rivet' ? 'Rivet' : 'Maren'
      });
    }

    // 7. Player Sprite (Sarah / Custom Subject) + Subtle Stealth Ring
    if (save.cloakBuffSteps > 0) {
      ctx.strokeStyle = 'rgba(92, 225, 198, 0.7)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(player.x, player.y, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawCharacterSprite(player.x, player.y, {
      coat: '#264f4c',
      hair: '#3b2416',
      accent: stats.stealthMTh >= 5.0 ? '#fb7185' : '#5ce1c6',
      bob: player.bob,
      facing: player.angle,
      label: save.subject ? save.subject.name.split(' ')[0] : 'Sarah'
    });

    // 8. Flickering Ambient Light Pools
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const lp of lanternPositions) {
      const r = 95 + Math.sin(timeSec * 5 + lp.x) * 8;
      const g = ctx.createRadialGradient(lp.x, lp.y, 4, lp.x, lp.y, r);
      if (lp.col === 'teal') {
        g.addColorStop(0, 'rgba(92, 225, 198, 0.22)');
        g.addColorStop(1, 'rgba(92, 225, 198, 0)');
      } else {
        g.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
        g.addColorStop(1, 'rgba(251, 191, 36, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 9. Contextual Interaction Prompt above nearby target
    if (nearbyPrompt) {
      ctx.save();
      ctx.font = '800 12px system-ui, sans-serif';
      const txt = `[E] ${nearbyPrompt.label}`;
      const tw = ctx.measureText(txt).width + 18;
      ctx.fillStyle = 'rgba(6, 9, 15, 0.92)';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(nearbyPrompt.x - tw / 2, nearbyPrompt.y - 72, tw, 24, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.fillText(txt, nearbyPrompt.x, nearbyPrompt.y - 56);
      ctx.restore();
    }

    // 10. Floating World Texts (+XP, +Silver, Zero-Scar)
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.font = '800 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = ft.color || '#fbbf24';
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    ctx.restore();

    // 11. Screen-Space Weather Particles (Rain / Mist / Embers)
    ctx.save();
    for (const p of particles) {
      if (zone.weather === 'rain') {
        p.x -= p.spd * 0.22 * dt;
        p.y += p.spd * dt;
        if (p.y > H) { p.y = -15; p.x = Math.random() * (W + 180); }
        ctx.strokeStyle = 'rgba(148, 197, 240, 0.26)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.22, p.y + p.len);
        ctx.stroke();
      } else if (zone.weather === 'ember') {
        p.y -= p.spd * 0.16 * dt;
        p.x += Math.sin(timeSec * 2 + p.r) * 18 * dt;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        ctx.fillStyle = 'rgba(251, 146, 60, 0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (zone.weather === 'mist') {
        p.x += p.spd * 0.08 * dt;
        if (p.x > W + 40) p.x = -40;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.07)';
        ctx.beginPath();
        ctx.arc(p.x, p.y % H, 28 + p.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    return { camX, camY };
  }

  return { render, resize };
}
