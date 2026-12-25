// =============================================================================
// SARAH EVOLUTION ENGINE v7.0 — PROCEDURAL WEB AUDIO BIO-SOUNDSCAPE
// Opt-in (muted by default), zero external assets, 100% Web Audio API synthesis:
// - Live S1/S2 ("lub-dub") heartbeat synced to Sarah's real BPM (44–168 BPM)
// - Subtle respiratory airflow synced to autonomic breathing rate
// - 1.4 Hz Hippocampal SWR harmonic ripple shimmer during NREM consolidation
// - Crisp synaptic action-potential impulses at 12x living neuron zoom
// - Vagal calm descent, neurogenesis bloom, and microglia dissolve cues
// =============================================================================

export function createSarahAudio() {
  let ctx = null;
  let master = null;
  let breathGain = null;
  let breathFilter = null;
  let enabled = false;
  let beatTimer = null;
  let breathTimer = null;
  let breathPhase = 0;

  const state = {
    bpm: 56,
    brainMode: 'research',
    isStall: false,
    isNeuronZoom: false,
    crisisActive: false
  };

  function ensureContext() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // Build continuous soft filtered noise bed for subtle respiratory breath cadence
    const bufLen = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04; // soft brown/pink breath noise
      data[i] = last * 2.6;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    breathFilter = ctx.createBiquadFilter();
    breathFilter.type = 'bandpass';
    breathFilter.frequency.value = 340;
    breathFilter.Q.value = 1.6;

    breathGain = ctx.createGain();
    breathGain.gain.value = 0.0001;

    noiseSrc.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(master);
    noiseSrc.start();
    return true;
  }

  function playLubDub(bpm) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const period = 60 / Math.max(36, Math.min(185, bpm));
    const s2Delay = Math.max(0.13, Math.min(0.24, period * 0.25));
    const intensity = bpm > 110 ? 0.34 : (state.isStall ? 0.16 : 0.24);

    // S1 ("lub") — mitral/tricuspid closure (warm low 62 -> 34 Hz thump)
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(64, now);
    o1.frequency.exponentialRampToValueAtTime(34, now + 0.11);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(intensity, now + 0.016);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    o1.connect(g1);
    g1.connect(master);
    o1.start(now);
    o1.stop(now + 0.16);

    // S2 ("dub") — aortic/pulmonic closure (tighter 84 -> 48 Hz tap)
    const t2 = now + s2Delay;
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(84, t2);
    o2.frequency.exponentialRampToValueAtTime(46, t2 + 0.08);
    g2.gain.setValueAtTime(0.0001, t2);
    g2.gain.linearRampToValueAtTime(intensity * 0.65, t2 + 0.012);
    g2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.10);
    o2.connect(g2);
    g2.connect(master);
    o2.start(t2);
    o2.stop(t2 + 0.12);
  }

  function scheduleHeartbeat() {
    if (!enabled) return;
    playLubDub(state.bpm);
    const ms = Math.max(320, Math.min(1600, Math.round((60 / Math.max(38, state.bpm)) * 1000)));
    beatTimer = setTimeout(scheduleHeartbeat, ms);
  }

  function updateBreathTick() {
    if (!enabled || !ctx || !breathGain || !breathFilter) return;
    const respHz = state.bpm > 120 ? 0.42 : (state.isStall ? 0.15 : 0.21);
    breathPhase += 0.12 * respHz * Math.PI * 2;
    const wave = 0.5 + 0.5 * Math.sin(breathPhase);
    const targetGain = 0.012 + wave * (state.bpm > 120 ? 0.048 : 0.026);
    const targetFreq = 260 + wave * (state.bpm > 120 ? 340 : 180);
    const now = ctx.currentTime;
    breathGain.gain.setTargetAtTime(targetGain, now, 0.09);
    breathFilter.frequency.setTargetAtTime(targetFreq, now, 0.09);
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    if (enabled) {
      if (!ensureContext()) { enabled = false; return false; }
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
      master.gain.linearRampToValueAtTime(0.55, now + 0.18);
      if (beatTimer) clearTimeout(beatTimer);
      scheduleHeartbeat();
      if (breathTimer) clearInterval(breathTimer);
      breathTimer = setInterval(updateBreathTick, 120);
      playVagalCalm(0.4);
    } else {
      if (beatTimer) { clearTimeout(beatTimer); beatTimer = null; }
      if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
      if (ctx && master) {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0.0001, now + 0.14);
      }
    }
    return enabled;
  }

  function playSynapticSpike(pitchScale = 1.0) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    const base = 880 * Math.max(0.6, Math.min(1.8, pitchScale));
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.028);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.085, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  function playSWRChime() {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((freq, i) => {
      const t0 = now + i * 0.11;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.075, t0 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);
      osc.connect(g);
      g.connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.75);
    });
  }

  function playNeurogenesisChime() {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const t0 = now + i * 0.085;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.07, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
      osc.connect(g);
      g.connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.45);
    });
  }

  function playMicrogliaPrune() {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.28);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  function playVagalCalm(scale = 1.0) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(196, now);
    osc.frequency.exponentialRampToValueAtTime(130.8, now + 0.45);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09 * scale, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 0.58);
  }

  function playCrisisAlert() {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    [0, 0.16].forEach(off => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 480;
      osc.frequency.setValueAtTime(220, now + off);
      osc.frequency.exponentialRampToValueAtTime(165, now + off + 0.11);
      g.gain.setValueAtTime(0.0001, now + off);
      g.gain.linearRampToValueAtTime(0.07, now + off + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.12);
      osc.connect(filt);
      filt.connect(g);
      g.connect(master);
      osc.start(now + off);
      osc.stop(now + off + 0.14);
    });
  }

  return {
    toggle: () => setEnabled(!enabled),
    setEnabled,
    isEnabled: () => enabled,
    updatePhysiology: (next) => Object.assign(state, next),
    playSynapticSpike,
    playSWRChime,
    playNeurogenesisChime,
    playMicrogliaPrune,
    playVagalCalm,
    playCrisisAlert
  };
}
