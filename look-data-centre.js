stage({ name: "Data centre", fps: 8,
  still(p, w, h, random) {
    const f = Math.max(w * .36, h * .55), vx = w / 2, vy = h * .46, at = (x, y, z) => [vx + x * f / z, vy + y * f / z];
    const shape = (fill, ...points) => { p.fillStyle = fill; p.beginPath(); points.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q)); p.closePath(); p.fill(); };
    const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`, FOG = [30, 33, 38];
    p.fillStyle = "#1e2126"; p.fillRect(0, 0, w, h);
    const top = -1.15, low = 1.1, wall = 1.25;
    shape("#202328", at(-wall, low, .5), at(wall, low, .5), at(wall, low, 14), at(-wall, low, 14));
    p.strokeStyle = "#2c3037"; p.lineWidth = 1; for (let z = .6; z < 14; z += .5) inkLine(p, [at(-wall, low, z), at(wall, low, z)]); for (let x = -1.25; x <= 1.26; x += .5) inkLine(p, [at(x, low, .5), at(x, low, 14)]);
    for (let z = .8; z < 12; z += 1.1) for (const x of [-.5, .5]) shape(mix([86, 96, 108], FOG, Math.min(.85, z / 9)), at(x - .09, top, z), at(x + .09, top, z), at(x + .09, top, z + .7), at(x - .09, top, z + .7));
    const lights = [];
    for (let z = 12; z > .3; z -= .62) for (const side of [-1, 1]) {
      const x = side * wall, a = z, b = z + .56, k = Math.min(.9, z / 10), q = (y, t) => at(x, y, a + (b - a) * t);
      shape(mix([44, 48, 55], FOG, k), q(top, 0), q(top, 1), q(low, 1), q(low, 0));
      shape(mix([23, 25, 29], FOG, k), q(top + .05, .07), q(top + .05, .93), q(low - .05, .93), q(low - .05, .07));
      const units = 17, tall = (low - top - .14) / units;
      for (let u = 0; u < units; u++) {
        const y = top + .07 + u * tall, kind = random(); if (kind < .1) continue;
        shape(mix(kind < .45 ? [58, 63, 71] : [48, 52, 59], FOG, k), q(y + .012, .1), q(y + .012, .9), q(y + tall - .012, .9), q(y + tall - .012, .1));
        p.strokeStyle = mix([82, 89, 100], FOG, k); p.lineWidth = .8; if (kind > .45) for (const t of [.35, .65]) inkLine(p, [q(y + tall * t, .36), q(y + tall * t, .84)]);
        else for (let s = .38; s < .85; s += .09) inkLine(p, [q(y + tall * .25, s), q(y + tall * .75, s)]);
        for (const s of [.16, .22, .28]) { const [lx, ly] = q(y + tall * .5, s); if (lx > -5 && lx < w + 5 && ly > 0 && ly < h) { const light = { x: lx, y: ly, r: Math.min(3, Math.max(.6, 1.5 * 2.2 / z)), c: random() < .12 ? "#c0a06c" : random() < .6 ? "#86a7c6" : "#7fa98d", s: random() * 50, v: .4 + random() * 1.5 }; lights.push(light); p.fillStyle = "#3d444e"; p.beginPath(); p.arc(lx, ly, light.r, 0, 7); p.fill(); } }
      }
    }
    const haze = p.createRadialGradient(vx, vy, 0, vx, vy, w * .3); haze.addColorStop(0, "rgba(58,66,77,.8)"); haze.addColorStop(1, "rgba(58,66,77,0)"); p.fillStyle = haze; p.fillRect(0, 0, w, h);
    return { lights };
  },
  tick(p, w, h, t, { lights }) { for (const l of lights) { p.globalAlpha = .3 + .5 * (Math.sin(t * l.v + l.s) > -.2); p.fillStyle = l.c; p.beginPath(); p.arc(l.x, l.y, l.r, 0, 7); p.fill(); } p.globalAlpha = 1; } });
