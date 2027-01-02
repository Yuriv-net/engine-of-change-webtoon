// =============================================================================
// ZERO SIGNATURE — gameAudio.js
// Bridges Sarah's live Web Audio Bio-Soundscape (S1/S2 Heartbeat & Breath)
// with crisp zero-asset procedural Web Audio SFX foley for game juice!
// =============================================================================
import { createSarahAudio } from '../sarah-evolution-engine/sarahAudio.js';

export function createGameAudio() {
  const bio = createSarahAudio();
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = 'triangle', vol = 0.08, endFreq = null, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function sfxClick() { tone(520, 0.055, 'triangle', 0.05, 340); }
  function sfxCoin() {
    tone(1480, 0.09, 'sine', 0.06, 1520, 0);
    tone(2120, 0.14, 'sine', 0.05, 2080, 0.06);
  }
  function sfxBrew() {
    tone(320, 0.12, 'sine', 0.06, 620, 0);
    tone(480, 0.14, 'triangle', 0.055, 880, 0.09);
    tone(740, 0.22, 'sine', 0.05, 1120, 0.18);
  }
  function sfxSplice() {
    tone(660, 0.08, 'sine', 0.05, 990, 0);
    tone(990, 0.15, 'triangle', 0.05, 1320, 0.07);
  }
  function sfxParry(perfect = false) {
    tone(perfect ? 1280 : 880, 0.16, 'triangle', 0.09, perfect ? 2200 : 1320, 0);
    tone(perfect ? 1760 : 620, 0.24, 'sine', 0.06, perfect ? 1480 : 520, 0.04);
  }
  function sfxHit() {
    tone(130, 0.22, 'sawtooth', 0.10, 42, 0);
    tone(88, 0.26, 'square', 0.06, 36, 0.02);
  }
  function sfxAuditHum(danger01) {
    const f = 220 + danger01 * 560;
    tone(f, 0.09, danger01 > 0.72 ? 'sawtooth' : 'sine', 0.03 + danger01 * 0.04, f * 1.04);
  }
  function sfxVictory() {
    [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, 0.32, 'triangle', 0.065, f * 1.005, i * 0.08));
  }
  function sfxDefeat() {
    [320, 260, 195, 130].forEach((f, i) => tone(f, 0.36, 'sawtooth', 0.055, f * 0.92, i * 0.11));
  }

  return {
    bio,
    toggleMute() {
      muted = !muted;
      bio.setEnabled(!muted);
      return muted;
    },
    isMuted: () => muted,
    enableBio() {
      if (!muted && !bio.isEnabled()) bio.setEnabled(true);
    },
    updateBio(next) {
      bio.updatePhysiology(next);
    },
    sfxClick, sfxCoin, sfxBrew, sfxSplice, sfxParry, sfxHit, sfxAuditHum, sfxVictory, sfxDefeat
  };
}
