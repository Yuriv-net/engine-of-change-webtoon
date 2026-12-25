// =============================================================================
// SARAH EVOLUTION ENGINE v17.0 — DYNAMIC WRIGHTIAN FITNESS LANDSCAPE & SHARE URL
// 1. Live 2D Wrightian Fitness Landscape (Somatic Power X vs Bio-Energetic Y)
//    whose adaptive peaks & valleys physically reshape per Eberron/Earth Crucible!
// 2. Conscious Bio-Energetic Compass (click any terrain coordinate to steer
//    migration across valleys toward a chosen adaptive peak + live Pareto costs!)
// 3. Compact Base64URL Shareable Subject & Evolution Build Link Codec (#s=...)
// =============================================================================

export const LANDSCAPE_ENVS = {
  sharn_dura: {
    id: 'sharn_dura',
    label: 'Sharn Lower Dura (Stealth)',
    palette: ['#07131e', '#0c2a3a', '#14535c', '#1f8a70', '#5eead4', '#fef08a'],
    peaks: [
      { x: 0.34, y: 0.74, h: 0.96, s: 0.20, name: 'Zero-Sig Ghost' },
      { x: 0.72, y: 0.42, h: 0.70, s: 0.18, name: 'Alley Brawler' }
    ]
  },
  mournland_mist: {
    id: 'mournland_mist',
    label: 'Mournland Gray Mist',
    palette: ['#090d16', '#1e293b', '#334155', '#475569', '#94a3b8', '#e2e8f0'],
    peaks: [
      { x: 0.56, y: 0.78, h: 0.95, s: 0.21, name: 'Stasis Survivor' },
      { x: 0.24, y: 0.38, h: 0.48, s: 0.19, name: 'Blight Trap' }
    ]
  },
  fernia_foundry: {
    id: 'fernia_foundry',
    label: 'Fernia Volcanic Crucible',
    palette: ['#13080a', '#3b1015', '#7c1d18', '#c2410c', '#fb923c', '#fde047'],
    peaks: [
      { x: 0.80, y: 0.64, h: 0.98, s: 0.21, name: 'Thermal Pioneer' },
      { x: 0.28, y: 0.30, h: 0.44, s: 0.19, name: 'Local Trap' }
    ]
  },
  khyber_abyss: {
    id: 'khyber_abyss',
    label: 'Khyber Deep Abyss',
    palette: ['#060a18', '#0f1c3f', '#1d3a75', '#2563eb', '#60a5fa', '#bae6fd'],
    peaks: [
      { x: 0.84, y: 0.72, h: 0.97, s: 0.21, name: 'Abyssal Apex' },
      { x: 0.35, y: 0.28, h: 0.40, s: 0.18, name: 'Crush Trap' }
    ]
  },
  astral_void: {
    id: 'astral_void',
    label: 'Astral Sea Void Horizon',
    palette: ['#0a0618', '#220f42', '#4c1d95', '#7e22ce', '#c084fc', '#f5d0fe'],
    peaks: [
      { x: 0.48, y: 0.90, h: 0.99, s: 0.21, name: 'Epoch-5 Symbiont' },
      { x: 0.84, y: 0.32, h: 0.45, s: 0.18, name: 'Heavy Void Trap' }
    ]
  }
};

export function sampleLandscapeFitness(x, y, envId) {
  const env = LANDSCAPE_ENVS[envId] || LANDSCAPE_ENVS.sharn_dura;
  let z = 0.16;
  for (const pk of env.peaks) {
    const d2 = (x - pk.x) * (x - pk.x) + (y - pk.y) * (y - pk.y);
    z += pk.h * Math.exp(-d2 / (2 * pk.s * pk.s));
  }
  // Real thermodynamic Pareto penalty at extreme (high mass + high neural overhead)
  const paretoCost = 0.26 * (x * x) * Math.pow(y, 1.5);
  return Math.max(0.05, Math.min(1.0, z - paretoCost));
}

export function computeParetoTradeoffs(x, y, envId, baseBmr = 1405) {
  const fit = Math.round(sampleLandscapeFitness(x, y, envId) * 100);
  const bmrKcal = Math.round(baseBmr * (1.0 + 0.54 * x + 0.18 * y));
  const caloricEff = Math.max(18, Math.min(98, Math.round(100 - 52 * x - 16 * y)));
  const sleepHrs = +(6.4 + 2.4 * y + 0.4 * x).toFixed(1);
  const thermalMargin = Math.max(20, Math.min(99, Math.round(42 + 54 * x - (envId === 'fernia_foundry' ? 18 : 4) * (1 - x))));
  const planarExposure = (envId === 'astral_void' || envId === 'fernia_foundry') ? 32 : 12;
  const stealthCover = Math.max(15, Math.min(100, Math.round(100 - 38 * x - planarExposure * y)));
  return { fit, bmrKcal, caloricEff, sleepHrs, thermalMargin, stealthCover };
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function samplePalette(palette, t) {
  const u = Math.max(0, Math.min(0.999, t)) * (palette.length - 1);
  const i = Math.floor(u);
  const f = u - i;
  const a = hexToRgb(palette[i]);
  const b = hexToRgb(palette[Math.min(palette.length - 1, i + 1)]);
  return [
    Math.round(a[0] + (b[0] - a[0]) * f),
    Math.round(a[1] + (b[1] - a[1]) * f),
    Math.round(a[2] + (b[2] - a[2]) * f)
  ];
}

export function createFitnessLandscape() {
  let envId = 'sharn_dura';
  let pos = { x: 0.16, y: 0.20 };
  let beacon = { x: 0.34, y: 0.74 };
  let trail = [{ x: 0.16, y: 0.20 }];
  let blindTrail = [{ x: 0.16, y: 0.20 }];
  let chronicle = [];

  function setEnvironment(id) {
    if (!LANDSCAPE_ENVS[id]) return;
    envId = id;
    const pk0 = LANDSCAPE_ENVS[id].peaks[0];
    beacon = { x: pk0.x, y: pk0.y };
  }

  function setBeacon(x, y) {
    beacon = { x: Math.max(0.05, Math.min(0.95, x)), y: Math.max(0.05, Math.min(0.95, y)) };
  }

  function syncFromOrganism(somatic01, bioEnergetic01) {
    const nx = Math.max(0.06, Math.min(0.94, somatic01));
    const ny = Math.max(0.06, Math.min(0.94, bioEnergetic01));
    if (Math.hypot(nx - pos.x, ny - pos.y) > 0.015) {
      pos = { x: nx, y: ny };
      trail.push({ x: nx, y: ny });
      if (trail.length > 48) trail.shift();
    }
  }

  function migrateTowardBeacon(steps = 18) {
    const eps = 0.01;
    const lr = 0.052;
    // Also advance a blind local hill-climber from start to show valley trapping vs compass!
    let bx = blindTrail[blindTrail.length - 1].x;
    let by = blindTrail[blindTrail.length - 1].y;

    for (let s = 0; s < steps; s++) {
      // 1. Compass-guided Bio-Energetic trajectory (bridges valleys!)
      const gx = (sampleLandscapeFitness(pos.x + eps, pos.y, envId) - sampleLandscapeFitness(pos.x - eps, pos.y, envId)) / (2 * eps);
      const gy = (sampleLandscapeFitness(pos.x, pos.y + eps, envId) - sampleLandscapeFitness(pos.x, pos.y - eps, envId)) / (2 * eps);
      const dx = beacon.x - pos.x;
      const dy = beacon.y - pos.y;
      const dist = Math.max(0.02, Math.hypot(dx, dy));
      pos = {
        x: Math.max(0.04, Math.min(0.96, pos.x + lr * (gx * 0.55 + (dx / dist) * 0.65))),
        y: Math.max(0.04, Math.min(0.96, pos.y + lr * (gy * 0.55 + (dy / dist) * 0.65)))
      };
      if (s % 2 === 0 || s === steps - 1) {
        trail.push({ x: pos.x, y: pos.y });
        if (trail.length > 56) trail.shift();
      }

      // 2. Blind local hill-climber (no conscious compass)
      const bgx = (sampleLandscapeFitness(bx + eps, by, envId) - sampleLandscapeFitness(bx - eps, by, envId)) / (2 * eps);
      const bgy = (sampleLandscapeFitness(bx, by + eps, envId) - sampleLandscapeFitness(bx, by - eps, envId)) / (2 * eps);
      bx = Math.max(0.04, Math.min(0.96, bx + lr * bgx));
      by = Math.max(0.04, Math.min(0.96, by + lr * bgy));
      if (s % 3 === 0 || s === steps - 1) {
        blindTrail.push({ x: bx, y: by });
        if (blindTrail.length > 42) blindTrail.shift();
      }
    }

    const fit = Math.round(sampleLandscapeFitness(pos.x, pos.y, envId) * 100);
    const blindFit = Math.round(sampleLandscapeFitness(bx, by, envId) * 100);
    chronicle.unshift({
      env: LANDSCAPE_ENVS[envId].label,
      x: Math.round(pos.x * 100),
      y: Math.round(pos.y * 100),
      fit,
      blindFit
    });
    if (chronicle.length > 5) chronicle.pop();
    return { pos: { ...pos }, fit, blindFit, env: LANDSCAPE_ENVS[envId] };
  }

  function reset() {
    pos = { x: 0.16, y: 0.20 };
    trail = [{ x: 0.16, y: 0.20 }];
    blindTrail = [{ x: 0.16, y: 0.20 }];
    chronicle = [];
  }

  function renderCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const env = LANDSCAPE_ENVS[envId] || LANDSCAPE_ENVS.sharn_dura;

    // 1. Render crisp topographic heightfield pixels (4x4 supersampled block grid for 60fps speed)
    const img = ctx.createImageData(W, H);
    const data = img.data;
    const step = 3;
    for (let py = 0; py < H; py += step) {
      const yNorm = 1.0 - py / H;
      for (let px = 0; px < W; px += step) {
        const xNorm = px / W;
        const val = sampleLandscapeFitness(xNorm, yNorm, envId);
        // Subtle topographic contour lines every 0.10 fitness step!
        const contour = Math.abs((val * 10) % 1.0 - 0.5) > 0.45 ? 24 : 0;
        const [r, g, b] = samplePalette(env.palette, val);
        for (let dy = 0; dy < step && py + dy < H; dy++) {
          for (let dx = 0; dx < step && px + dx < W; dx++) {
            const idx = ((py + dy) * W + (px + dx)) * 4;
            data[idx]     = Math.min(255, r + contour);
            data[idx + 1] = Math.min(255, g + contour);
            data[idx + 2] = Math.min(255, b + contour);
            data[idx + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    // 2. Subtle grid + Peak labels
    ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    env.peaks.forEach((pk, idx) => {
      const cx = pk.x * W;
      const cy = (1 - pk.y) * H;
      ctx.beginPath();
      ctx.arc(cx, cy, idx === 0 ? 6 : 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 0 ? '#fde047' : 'rgba(248, 250, 252, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = idx === 0 ? '#fef08a' : '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(pk.name, cx, Math.max(13, cy - 10));
    });

    // 3. Blind local drift comparison trail (dashed crimson)
    if (blindTrail.length > 1) {
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      blindTrail.forEach((pt, i) => {
        const cx = pt.x * W, cy = (1 - pt.y) * H;
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      });
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 4. Conscious Bio-Energetic Compass Beacon (gold crosshair)
    const bx = beacon.x * W, by = (1 - beacon.y) * H;
    ctx.beginPath();
    ctx.arc(bx, by, 9, 0, Math.PI * 2);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 13, by); ctx.lineTo(bx + 13, by);
    ctx.moveTo(bx, by - 13); ctx.lineTo(bx, by + 13);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 5. Active Subject Evolutionary Trail (glowing cyan-emerald)
    if (trail.length > 1) {
      ctx.beginPath();
      trail.forEach((pt, i) => {
        const cx = pt.x * W, cy = (1 - pt.y) * H;
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      });
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }

    // 6. Active Subject Current Position Star/Dot
    const sx = pos.x * W, sy = (1 - pos.y) * H;
    ctx.beginPath();
    ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#34d399';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Axis corner tags
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(248,250,252,0.78)';
    ctx.fillText('↑ Bio-Energetic Coherence & Neural', 8, 14);
    ctx.textAlign = 'right';
    ctx.fillText('Somatic Structure & Kinetic →', W - 8, H - 7);
  }

  return {
    getState: () => ({ envId, pos: { ...pos }, beacon: { ...beacon }, chronicle }),
    setEnvironment,
    setBeacon,
    syncFromOrganism,
    migrateTowardBeacon,
    reset,
    renderCanvas
  };
}

// =============================================================================
// 3. COMPACT SHAREABLE SUBJECT & EVOLUTION URL CODEC (#s=...)
// Allows any reader to copy a clickable URL of their custom Subject Forge build
// and share it in Royal Road comments or with friends!
// =============================================================================
export function encodeShareableSubjectURL(payload) {
  try {
    const compact = {
      n: payload.name,
      f: payload.frame,
      a: payload.age,
      h: payload.heightCm,
      m: payload.massKg,
      p: payload.pilotPct,
      ar: payload.archetype,
      o: payload.origin,
      pl: (payload.ironCorePledge || '').slice(0, 72),
      ce: Math.round(payload.ce || 22),
      re: Math.round(payload.re || 16),
      ev: (payload.evolved || []).slice(0, 16),
      dn: (payload.deNovo || []).slice(0, 8),
      gp: payload.gp ? {
        yr: +(Number(payload.gp.yr) || 0).toFixed(2),
        rd: payload.gp.rd || 'bio_arcane',
        pl: payload.gp.pl || 'syrania',
        k: +(Number(payload.gp.k) || 0).toFixed(3),
        eg: Boolean(payload.gp.eg),
        mc: Boolean(payload.gp.mc)
      } : undefined
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = `${location.origin}${location.pathname}`;
    return `${base}#s=${b64}`;
  } catch (_) {
    return location.href;
  }
}

export function decodeShareableSubjectHash(hashStr = location.hash) {
  try {
    if (!hashStr || !hashStr.startsWith('#s=')) return null;
    let b64 = hashStr.slice(3).replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || !obj.n) return null;
    return {
      profile: {
        id: 'shared_subject',
        isCanon: false,
        name: String(obj.n).slice(0, 26),
        frame: ['female', 'male', 'androgynous'].includes(obj.f) ? obj.f : 'female',
        age: Number(obj.a) || 25,
        heightCm: Number(obj.h) || 173,
        massKg: Number(obj.m) || 65,
        pilotPct: Number(obj.p) || 1.5,
        archetype: obj.ar || 'scholar',
        origin: obj.o || 'sharn_dura',
        ironCorePledge: String(obj.pl || 'Stay curious · Protect loved ones')
      },
      ce: Number(obj.ce) || 22,
      re: Number(obj.re) || 16,
      evolved: Array.isArray(obj.ev) ? obj.ev : [],
      deNovo: Array.isArray(obj.dn) ? obj.dn : [],
      gp: obj.gp && typeof obj.gp === 'object' ? obj.gp : null
    };
  } catch (_) {
    return null;
  }
}
