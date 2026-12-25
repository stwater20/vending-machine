// Everything you hear is synthesised: coins, compressor hum, snow hush, cicadas.
export class Sound {
  constructor() { this.ctx = null; this.on = true; this.place = 'snow'; this.beds = []; this.nextBit = 0; }
  start() {
    if (this.ctx) { this.ctx.resume?.(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.ctx = new C(), o = this.out = c.createDynamicsCompressor(); o.threshold.value = -14; o.ratio.value = 4; this.master = c.createGain(); this.master.gain.value = this.on ? .85 : 0; o.connect(this.master).connect(c.destination); this.sfx = c.createGain(); this.sfx.connect(o); this.amb = c.createGain(); this.amb.gain.value = 0; this.amb.connect(o); this.amb.gain.setTargetAtTime(1, c.currentTime, 1.2);
    const n = c.sampleRate * 3, b = this.noise = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const ir = c.createBuffer(2, c.sampleRate * 1.7, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 4); } this.rev = c.createConvolver(); this.rev.buffer = ir; const g = c.createGain(); g.gain.value = .32; this.rev.connect(g).connect(o); this.setPlace(this.place);
  }
  mute(v) { this.on = !v; if (this.ctx) this.master.gain.setTargetAtTime(v ? 0 : .85, this.ctx.currentTime, .05); }
  hold(v) { if (this.ctx) v ? this.ctx.suspend() : this.ctx.resume(); }
  bed(type, f, q, gain, lfo = 0, depth = 0) { const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = gain; s.connect(fl).connect(g).connect(this.amb); s.start(0, Math.random() * 2); const out = [s, g]; if (lfo) { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = lfo; a.gain.value = depth; o.connect(a).connect(g.gain); o.start(); out.push(o, a); } this.beds.push(out); return { fl, g }; }
  osc(type, f, gain, trem = 0) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.value = gain; o.connect(g).connect(this.amb); o.start(); const out = [o, g]; if (trem) { const l = c.createOscillator(), a = c.createGain(); l.type = 'square'; l.frequency.value = trem; a.gain.value = gain * .9; l.connect(a).connect(g.gain); l.start(); out.push(l, a); } this.beds.push(out); }
  setPlace(p) {
    this.place = p; if (!this.ctx) return; for (const b of this.beds) for (const n of b) { try { n.stop?.(); } catch {} n.disconnect(); } this.beds = []; this.osc('sine', 60, .018); this.osc('triangle', 120, .012); this.osc('sine', 180.6, .005); this.bed('bandpass', 420, 1.4, .012); // the machine itself
    if (p === 'snow') { this.bed('lowpass', 420, .4, .055, .07, .03); this.bed('bandpass', 1500, 2.4, .008, .11, .007); }
    if (p === 'rain') { this.bed('highpass', 2600, .3, .05, .13, .008); this.bed('bandpass', 900, .5, .055); this.bed('lowpass', 240, .5, .06); }
    if (p === 'rice') { this.bed('bandpass', 4700, 7, .05, 7.3, .036); this.bed('bandpass', 5600, 9, .035, 11.1, .028); this.bed('lowpass', 700, .3, .035, .09, .025); }
    if (p === 'sea') { this.bed('lowpass', 620, .3, .075, .11, .06); this.bed('bandpass', 2300, .5, .016, .11, .014); this.bed('lowpass', 300, .4, .03); }
  }
  burst(f, q, dur, gain, type = 'bandpass', when = 0, sweep = 1, wet = 0) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + when, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(Math.max(40, f * sweep), t + dur); fl.Q.value = q; g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(fl).connect(g).connect(this.sfx); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.rev); } s.start(t, Math.random() * 2, dur + .02); }
  tone(f, dur, gain, { type = 'sine', when = 0, to = f, wet = .2, atk = .004 } = {}) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + when, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + atk); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(this.sfx); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.rev); } o.start(t); o.stop(t + dur + .03); }
  metal(f, dur, gain, when = 0) { for (const [k, a] of [[1, 1], [2.76, .6], [5.4, .35], [8.9, .16]]) this.tone(f * k, dur / (1 + k * .24), gain * a, { when, wet: .3, atk: .001 }); }
  coin(v) { const f = { 10: 2350, 50: 3150, 100: 2900, 500: 2150 }[v] || 2700; if (v === 1000) { this.burst(1900, .8, .5, .1, 'bandpass', .25, 1.3); this.tone(210, .5, .04, { when: .25, type: 'sawtooth', wet: 0 }); this.beep(.85); return; } this.metal(f, .32, .06); this.burst(3800, 3, .03, .16); let t = .17; for (let i = 0; i < 4; i++) { this.metal(f * (.62 + Math.random() * .1), .11, .03 / (1 + i * .3), t); t += .055 + Math.random() * .05; } this.burst(240, 1, .06, .16, 'lowpass', t); this.beep(t + .05); }
  beep(w = 0) { this.tone(1975, .07, .03, { type: 'square', when: w, wet: .08 }); }
  button() { this.burst(2100, 3, .025, .24); this.burst(480, 2, .05, .2, 'bandpass', .012); this.tone(1318, .09, .035, { type: 'square', when: .04, wet: .1 }); this.tone(1760, .16, .035, { type: 'square', when: .12, wet: .1 }); }
  deny() { this.tone(392, .12, .04, { type: 'square', wet: .05 }); this.tone(330, .2, .04, { type: 'square', when: .13, wet: .05 }); }
  gakon() { this.burst(700, 1.5, .05, .22, 'bandpass', 0); this.burst(130, .8, .3, .85, 'lowpass', .1, .6, .3); this.tone(92, .26, .4, { when: .1, to: 54, wet: .2 }); this.metal(410, .34, .07, .11); this.burst(95, .8, .2, .5, 'lowpass', .27, .6, .2); this.metal(520, .2, .035, .28); this.burst(1200, 2, .05, .08, 'bandpass', .4); }
  flap() { this.burst(520, 1.1, .09, .3); this.burst(1700, 2, .04, .12, 'bandpass', .05); }
  clack() { this.burst(420, 1.2, .08, .32); this.burst(300, 1.2, .07, .18, 'bandpass', .1); }
  tick() { this.tone(1244, .03, .022, { type: 'square', wet: 0 }); }
  stop(i) { this.tone([784, 988, 1175, 1568][i], .16, .045, { type: 'square', wet: .15 }); }
  lose() { this.tone(523, .13, .03, { type: 'square' }); this.tone(415, .25, .03, { type: 'square', when: .15 }); }
  win() { [784, 988, 1175, 1568, 1175, 1568, 1976].forEach((f, i) => { this.tone(f, .22, .05, { type: 'square', when: i * .105, wet: .35 }); this.tone(f / 2, .22, .04, { type: 'triangle', when: i * .105, wet: .2 }); }); }
  jingle() { const m = { snow: [659, 784, 988, 880], rain: [587, 740, 880, 1175], rice: [523, 659, 784, 1047], sea: [698, 880, 1047, 880] }[this.place] || [659, 784, 988]; m.forEach((f, i) => this.tone(f, .5, .042, { type: 'triangle', when: i * .13, wet: .5 })); }
  change(n) { for (let i = 0; i < Math.min(n, 9); i++) { const w = .1 + i * .1 + Math.random() * .04; this.metal(2000 + Math.random() * 1200, .22, .045, w); this.burst(2500, 2, .03, .1, 'bandpass', w); } }
  tab(fizz) { this.burst(3200, 2, .03, .2); this.metal(1500, .1, .05, .02); this.burst(2600, .7, .07, .55, 'highpass', .13); this.tone(230, .06, .2, { when: .13, to: 110, wet: .1 }); this.burst(5200, .5, fizz ? 1.5 : .35, fizz ? .2 : .12, 'highpass', .17, .8); if (fizz) for (let i = 0; i < 26; i++) this.tone(2200 + Math.random() * 4200, .02, .006, { when: .3 + Math.random() * 1.5, wet: 0 }); }
  cap() { for (let i = 0; i < 9; i++) this.burst(1900 + Math.random() * 900, 5, .02, .26, 'bandpass', i * .028); this.burst(2600, .8, .12, .16, 'highpass', .3); }
  gulp(w = 0) { this.tone(190, .11, .22, { when: w, to: 380, wet: .05 }); this.burst(420, 2.4, .1, .12, 'bandpass', w, 1.6); }
  ahh() { this.burst(900, 1.2, .55, .07, 'bandpass', 0, .5, .3); }
  shake() { this.burst(700, 1.4, .09, .2, 'bandpass', 0, 1.5); this.burst(420, 1.6, .08, .16, 'bandpass', .07); }
  whoosh() { this.burst(520, .8, .34, .09, 'bandpass', 0, 2.2); }
  bin(pet) { this.whoosh(); if (pet) { this.burst(900, 1.5, .07, .3, 'bandpass', .44); this.burst(420, 1.4, .1, .24, 'bandpass', .52, 1, .3); } else { this.metal(690, .3, .1, .44); this.metal(560, .34, .07, .56); this.burst(1600, 1.4, .12, .24, 'bandpass', .44, 1, .3); this.metal(820, .2, .04, .7); } }
  found() { [988, 1319].forEach((f, i) => this.tone(f, .5, .05, { when: i * .08, wet: .4 })); this.metal(2700, .25, .04, .02); }
  fresh() { [659, 784, 988, 1319].forEach((f, i) => this.tone(f, .6, .045, { type: 'triangle', when: i * .07, wet: .6 })); }
  meow() { this.tone(620, .16, .07, { type: 'sawtooth', to: 930, wet: .3, atk: .04 }); this.tone(930, .34, .07, { type: 'sawtooth', to: 540, when: .15, wet: .3, atk: .02 }); }
  shutter() { this.burst(4200, 2, .03, .26); this.burst(2300, 2, .05, .2, 'bandpass', .08); }
  swap() { for (let i = 0; i < 14; i++) this.burst(900 + Math.random() * 900, 3, .03, .12, 'bandpass', i * .045); this.jingle(); }
  ui() { this.tone(880, .04, .02, { type: 'triangle', wet: 0 }); }
  /** Little events that make a place feel inhabited. */
  life(dt, t) {
    if (!this.ctx || t < this.nextBit) return; const p = this.place, r = Math.random; if (p === 'snow') { this.nextBit = t + 9 + r() * 14; this.burst(260, 1, .7, .03, 'lowpass', 0, .5, .6); } else if (p === 'rain') { this.nextBit = t + .12 + r() * .5; this.tone(900 + r() * 1500, .035, .008, { to: 600 + r() * 500, wet: .3 }); } else if (p === 'rice') { this.nextBit = t + 14 + r() * 16; [2093, 2637].forEach((f, i) => this.tone(f, 1.6, .012, { when: i * .3, wet: .9 })); } else { this.nextBit = t + 12 + r() * 18; for (let i = 0; i < 3; i++) this.tone(1500, .2, .008, { type: 'sawtooth', to: 1050, when: i * .28 + r() * .06, wet: .9, atk: .03 }); }
  }
}
