stage({ name: "Sci-fi", fps: 20,
  still(p, w, h, random) {
    p.fillStyle = "#12141b"; p.fillRect(0, 0, w, h);
    for (const [x, y, r, c] of [[.15, .75, .5, "#1d2130"], [.85, .2, .45, "#241f24"]]) { const g = p.createRadialGradient(w * x, h * y, 0, w * x, h * y, h * r * 1.6); g.addColorStop(0, c); g.addColorStop(1, "rgba(18,20,27,0)"); p.fillStyle = g; p.fillRect(0, 0, w, h); }
    const stars = [];
    for (let i = 0; i < w * h / 2600; i++) { const s = [random() * w, random() * h, .4 + random() ** 4 * 1.5]; stars.push(s); p.fillStyle = random() < .15 ? "#a98d70" : "#7d8494"; p.globalAlpha = .35 + random() * .5; p.beginPath(); p.arc(...s, 0, 7); p.fill(); }
    p.globalAlpha = 1;
    const planet = (x, y, r, a, b, bands) => {
      p.save(); p.beginPath(); p.arc(x, y, r, 0, 7); p.clip();
      const g = p.createLinearGradient(x - r, y - r, x + r * .8, y + r * .8); g.addColorStop(0, a); g.addColorStop(1, b); p.fillStyle = g; p.fillRect(x - r, y - r, r * 2, r * 2);
      p.translate(x, y); p.rotate(-.35); p.fillStyle = "rgba(20,18,20,.16)"; for (const [k, t] of bands) p.fillRect(-r * 1.2, r * k, r * 2.4, r * t);
      p.restore(); p.save(); p.beginPath(); p.arc(x, y, r, 0, 7); p.clip(); const s = p.createRadialGradient(x - r * .5, y - r * .5, r * .4, x - r * .3, y - r * .3, r * 1.6); s.addColorStop(0, "rgba(18,20,27,0)"); s.addColorStop(1, "rgba(18,20,27,.92)"); p.fillStyle = s; p.fillRect(x - r, y - r, r * 2, r * 2); p.restore();
    };
    const R = Math.max(95, Math.min(w * .11, h * .25)), x = w * .9, y = h * .66;
    const ring = (from, to) => { for (const [k, c, l] of [[1.5, "#6d5c4c", 5], [1.68, "#8a7159", 2], [1.85, "#574c43", 6], [2.02, "#6d5c4c", 1.5]]) { p.strokeStyle = c; p.lineWidth = l; p.beginPath(); p.ellipse(x, y, R * k, R * k * .24, -.35, from, to); p.stroke(); } };
    ring(Math.PI, Math.PI * 2);
    planet(x, y, R, "#a8825f", "#3e3230", [[-.6, .12], [-.32, .2], [.05, .08], [.25, .24], [.62, .1]]);
    ring(0, Math.PI);
    planet(w * .07, h * .2, R * .42, "#8b93a3", "#2a2d38", [[-.3, .1], [.2, .2]]);
    const sun = [w * .1, h * .72], orbits = [.55, .95, 1.4, 1.9].map(k => k * R);
    p.strokeStyle = "#373b49"; p.lineWidth = 1; for (const o of orbits) { p.beginPath(); p.ellipse(...sun, o, o * .42, .3, 0, 7); p.stroke(); }
    p.fillStyle = "#b48f67"; p.beginPath(); p.arc(...sun, R * .13, 0, 7); p.fill();
    return { stars: stars.filter((_, i) => i % 23 === 0), sun, orbits };
  },
  tick(p, w, h, t, { stars, sun, orbits }) {
    p.fillStyle = "#c3c7d1"; stars.forEach(([x, y, r], i) => { p.globalAlpha = .25 + .3 * Math.sin(t * .7 + i * 1.9); if (p.globalAlpha > 0) { p.beginPath(); p.arc(x, y, r + .4, 0, 7); p.fill(); } });
    p.globalAlpha = 1;
    orbits.forEach((o, i) => { const a = t * .22 / (i + 1) + i * 2, x = Math.cos(a) * o, y = Math.sin(a) * o * .42, c = Math.cos(.3), s = Math.sin(.3); p.fillStyle = ["#8f98aa", "#b48f67", "#77869a", "#93796a"][i]; p.beginPath(); p.arc(sun[0] + x * c - y * s, sun[1] + x * s + y * c, 3 + i, 0, 7); p.fill(); });
    // A small ship on a long, slow crossing
    const far = w + 300, x = (t * 16) % far - 150, y = h * .13 + Math.sin(t * .25) * 10;
    p.save(); p.translate(x, y); p.rotate(.03); p.fillStyle = "#4b5060"; p.strokeStyle = "#868da0"; p.lineWidth = 1;
    p.beginPath(); p.moveTo(46, 0); p.lineTo(12, -7); p.lineTo(-26, -8); p.lineTo(-40, -17); p.lineTo(-36, 0); p.lineTo(-40, 11); p.lineTo(-26, 7); p.lineTo(14, 6); p.closePath(); p.fill(); p.stroke();
    p.fillStyle = "#cfa679"; for (let i = 0; i < 4; i++) p.fillRect(-14 + i * 9, -2, 4, 2);
    const g = p.createLinearGradient(-38, 0, -95, 0); g.addColorStop(0, "rgba(207,166,121,.5)"); g.addColorStop(1, "rgba(207,166,121,0)"); p.fillStyle = g; p.fillRect(-95, -2, 57, 3); p.restore();
  } });
