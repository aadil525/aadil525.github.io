// Soft sounds for the terminals, the same ones as on the first website. Made here in code, so there are no sound files.
// Browsers hold sound back until a click or tap, and opening a terminal is that click. terminal.js decides when to play.
window.sound = (() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return null;
  let ctx = null, out = null, waiting = null;
  function tone(c, to, at, { from, end = from, time, loud, shape = "sine" }) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = shape;
    o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(end, at + time);
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + Math.min(.012, time / 4)); g.gain.exponentialRampToValueAtTime(.0001, at + time);
    o.connect(g).connect(to); o.start(at); o.stop(at + time + .02);
  }
  function hiss(c, to, at, { path, width, time, loud, rise = .003 }) {
    const n = c.createBuffer(1, Math.ceil(c.sampleRate * time), c.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = n; f.type = "bandpass"; f.Q.value = width;
    path.forEach((hz, i) => i ? f.frequency.exponentialRampToValueAtTime(hz, at + time * i / (path.length - 1)) : f.frequency.setValueAtTime(hz, at));
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + rise); g.gain.exponentialRampToValueAtTime(.0001, at + time);
    s.connect(f).connect(g).connect(to); s.start(at);
  }
  const recipes = {
    key: (c, to, at) => { const hz = 1700 + Math.random() * 900; hiss(c, to, at, { path: [hz, hz * .8], width: 1.2, time: .03, loud: .22 }); tone(c, to, at, { from: 210 + Math.random() * 40, end: 120, time: .035, loud: .09 }); },
    wrong: (c, to, at) => tone(c, to, at, { from: 392, time: .17, loud: .13, shape: "triangle" }),
    dive: (c, to, at) => hiss(c, to, at, { path: [700, 3200, 1100], width: .8, time: .5, loud: .34, rise: .14 }),
    pop: (c, to, at) => tone(c, to, at, { from: 280, end: 620, time: .09, loud: .2 }),
    fault: (c, to, at) => tone(c, to, at, { from: 208, end: 156, time: .36, loud: .22, shape: "triangle" }),
    fixed: (c, to, at) => [523.25, 659.25, 783.99].forEach((hz, i) => tone(c, to, at + i * .1, { from: hz, time: .55, loud: .13, shape: "triangle" }))
  };
  function wake() {
    if (ctx && ctx.state === "closed") ctx = null;
    if (!ctx) { ctx = new Audio(); ctx.addEventListener("statechange", late); out = ctx.createGain(); out.gain.value = .55; out.connect(ctx.destination); }
    if (ctx.state !== "running") ctx.resume().then(late, () => {});
  }
  // Phones put sound to sleep. A sound asked for meanwhile waits for it to wake, unless it is too late to make sense
  function late() {
    if (!waiting || !ctx || ctx.state !== "running") return;
    const { name, asked } = waiting; waiting = null;
    if (!document.hidden && performance.now() - asked < 900) recipes[name](ctx, out, ctx.currentTime + .06);
  }
  function play(name) {
    if (document.hidden) return;
    if (ctx && ctx.state === "running") { recipes[name](ctx, out, ctx.currentTime + .005); return; }
    if (name !== "key") waiting = { name, asked: performance.now() };
    wake();
  }
  // Silence at once, even in the middle of a sound
  function stop() { waiting = null; if (ctx) { out.disconnect(); out = ctx.createGain(); out.gain.value = .55; out.connect(ctx.destination); } }
  return { play, stop };
})();
