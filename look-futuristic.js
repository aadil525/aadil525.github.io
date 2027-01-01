stage({ name: "Futuristic", fps: 24,
  still(p, w, h) {
    const sky = p.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#141b22"); sky.addColorStop(.56, "#1d2831"); sky.addColorStop(1, "#141b22");
    p.fillStyle = sky; p.fillRect(0, 0, w, h);
    const level = h * .58;
    // Far towers on the horizon
    for (let x = -10, i = 0; x < w; i++) { const wide = 18 + (i * 37) % 34, tall = 20 + (i * 53) % 90 * (.4 + Math.abs(x / w - .5) * 1.5); p.fillStyle = i % 2 ? "#1b262f" : "#202c36"; p.fillRect(x, level - tall, wide, tall);
      p.fillStyle = "#3c525d"; for (let y = level - tall + 7; y < level - 6; y += 9) if ((i * 7 + Math.round(y)) % 4 === 0) p.fillRect(x + 5, y, wide - 10, 1.5); x += wide + 3; }
    p.strokeStyle = "#2f414c"; p.lineWidth = 1;
    for (let i = -26; i <= 26; i++) inkLine(p, [[w / 2 + i * w * .022, level], [w / 2 + i * w * .17, h]]);
    p.strokeStyle = "#54727b"; inkLine(p, [[0, level], [w, level]]);
    const r = Math.max(120, Math.min(w * .13, h * .27)), rings = [[w * .1, h * .3, r], [w * .92, h * .36, r * 1.15]];
    for (const [x, y, size] of rings) {
      p.strokeStyle = "#33464f"; for (const k of [1, .8, .52]) { p.beginPath(); p.arc(x, y, size * k, 0, 7); p.stroke(); }
      for (let a = 0; a < 72; a++) { const t = a / 72 * Math.PI * 2, long = a % 6 ? .96 : .91; inkLine(p, [[x + Math.cos(t) * size * long, y + Math.sin(t) * size * long], [x + Math.cos(t) * size, y + Math.sin(t) * size]]); }
      inkLine(p, [[x - size * .2, y], [x + size * .2, y]]); inkLine(p, [[x, y - size * .2], [x, y + size * .2]]);
    }
    return { rings, level };
  },
  tick(p, w, h, t, { rings, level }) {
    p.strokeStyle = "#2f414c"; p.lineWidth = 1;
    for (let i = 0; i < 12; i++) { const k = ((i + t * .22) % 12) / 12, y = level + (h - level) * k ** 2.3; p.globalAlpha = Math.min(1, k * 3); inkLine(p, [[0, y], [w, y]]); }
    p.globalAlpha = .75;
    rings.forEach(([x, y, r], i) => { const way = i ? -1 : 1;
      [[.9, .16, 1.1, 5], [.66, -.11, 1.7, 2.5], [.66, -.11, .5, 2.5, 3], [.4, .25, .9, 2]].forEach(([k, speed, long, wide, shift = 0]) => { const a = t * speed * way + shift; p.strokeStyle = wide > 4 ? "#4d6d76" : "#7ba9ae"; p.lineWidth = wide; p.beginPath(); p.arc(x, y, r * k, a, a + long); p.stroke(); }); });
    p.globalAlpha = 1;
  } });
