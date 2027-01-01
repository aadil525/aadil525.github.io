// Soft sounds, made here in code, so there are no sound files. On unless the visitor turns them off; browsers hold them back until the first click or tap.
(() => {
  const Audio = window.AudioContext || window.webkitAudioContext, buttons = [...document.querySelectorAll(".sound")];
  if (!Audio) { buttons.forEach(b => b.remove()); return; }
  const store = { get: () => { try { return localStorage.getItem("sound") !== "off"; } catch { return true; } }, set: v => { try { localStorage.setItem("sound", v ? "on" : "off"); } catch { /* private window */ } } };
  let on = store.get(), ctx = null, out = null, waiting = null;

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
  // Browsers only allow sound after a click, a tap or a key
  function wake() {
    if (!on) return;
    if (ctx && ctx.state === "closed") ctx = null;
    if (!ctx) { ctx = new Audio(); ctx.addEventListener("statechange", late); out = ctx.createGain(); out.gain.value = .55; out.connect(ctx.destination); }
    return ctx.state === "running" ? null : ctx.resume().then(late, () => {});
  }
  // Phones put sound to sleep. A sound asked for meanwhile waits for it to wake, unless it is too late to make sense
  function late() {
    if (!waiting || !ctx || ctx.state !== "running") return;
    const { name, asked } = waiting; waiting = null;
    if (on && !document.hidden && performance.now() - asked < 900) recipes[name](ctx, out, ctx.currentTime + .06);
  }
  function play(name) {
    if (!on || document.hidden) return;
    if (ctx && ctx.state === "running") { recipes[name](ctx, out, ctx.currentTime + .005); return; }
    if (name !== "key") waiting = { name, asked: performance.now() };
    wake();
  }
  function show() {
    for (const b of buttons) { b.setAttribute("aria-pressed", String(on)); b.title = on ? "Sound is on" : "Sound is off"; const word = b.querySelector("span"); if (word) word.textContent = on ? "Sound on" : "Sound off"; }
  }
  for (const b of buttons) b.addEventListener("click", async () => {
    on = !on; store.set(on); show();
    if (on) { await wake(); play("pop"); }
  });
  for (const kind of ["pointerup", "click", "keydown"]) addEventListener(kind, () => { wake(); }, { capture: true, passive: true });
  show();
  window.sound = { play, recipes };
})();