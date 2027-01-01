stage({ name: "Tech circuit", fps: 24,
  still(p, w, h, random) {
    p.fillStyle = "#14201c"; p.fillRect(0, 0, w, h);
    const S = 13, C = Math.ceil(w / S) + 1, R = Math.ceil(h / S) + 1, used = new Uint8Array(C * R), paths = [], chips = [];
    const free = (x, y) => x >= 0 && y >= 0 && x < C && y < R && !used[y * C + x], take = (x, y) => { if (x >= 0 && y >= 0 && x < C && y < R) used[y * C + x] = 1; };
    const D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    const NAMES = ["ASA-5516", "TGW-01", "VPC-CORE", "BGP-65010", "DNS-53", "WAF-V2", "IKEV2", "NAT-GW"];
    for (let tries = 0, want = w * h / 52000; tries < 900 && chips.length < want; tries++) {
      const cw = 5 + Math.floor(random() * 5), ch = 4 + Math.floor(random() * 4), x = Math.floor(random() * (C - cw)), y = Math.floor(random() * (R - ch));
      if (chips.some(c => x < c.x + c.cw + 6 && c.x < x + cw + 6 && y < c.y + c.ch + 6 && c.y < y + ch + 6)) continue;
      chips.push({ x, y, cw, ch, name: NAMES[chips.length % NAMES.length] });
      for (let a = x; a <= x + cw; a++) for (let b = y; b <= y + ch; b++) take(a, b);
    }
    const walk = (x, y, d, most) => {
      const path = [[x, y]]; take(x, y);
      for (let run = 0, n = 0; n < most; n++) {
        const open = k => { const [a, b] = D[(k + 8) % 8]; return free(x + a, y + b) && !(a && b && !free(x + a, y) && !free(x, y + b)); };
        if (!open(d) || (run > 3 && random() < .14)) { const turn = random() < .5 ? 1 : -1, go = [turn, -turn].find(k => open(d + k)); if (go) { d = (d + go + 8) % 8; run = 0; } else if (!open(d)) break; }
        x += D[d][0]; y += D[d][1]; take(x, y); path.push([x, y]); run++;
      }
      if (path.length > 2) paths.push(path.map(([a, b]) => [a * S, b * S]));
    };
    for (const c of chips) { for (let i = 1; i < c.cw; i++) { walk(c.x + i, c.y - 1, 6, 8 + random() * 26); walk(c.x + i, c.y + c.ch + 1, 2, 8 + random() * 26); } for (let i = 1; i < c.ch; i++) { walk(c.x - 1, c.y + i, 4, 8 + random() * 30); walk(c.x + c.cw + 1, c.y + i, 0, 8 + random() * 30); } }
    for (let i = 0; i < C * R / 26; i++) { const x = Math.floor(random() * C), y = Math.floor(random() * R); if (free(x, y)) walk(x, y, Math.floor(random() * 4) * 2, 6 + random() * 24); }
    p.lineJoin = "round"; p.lineWidth = 2.4; p.strokeStyle = "#2b4238"; for (const path of paths) inkLine(p, path);
    for (const path of paths) for (const [x, y] of [path[0], path.at(-1)]) { p.fillStyle = "#6e5a46"; p.beginPath(); p.arc(x, y, 4, 0, 7); p.fill(); p.fillStyle = "#14201c"; p.beginPath(); p.arc(x, y, 1.7, 0, 7); p.fill(); }
    p.font = "600 10px 'JetBrains Mono', monospace"; p.textAlign = "center";
    for (const c of chips) {
      const x = c.x * S, y = c.y * S, cw = c.cw * S, ch = c.ch * S; p.fillStyle = "#7d6650";
      for (let i = 1; i < c.cw; i++) { p.fillRect(x + i * S - 2.5, y - 8, 5, 8); p.fillRect(x + i * S - 2.5, y + ch, 5, 8); } for (let i = 1; i < c.ch; i++) { p.fillRect(x - 8, y + i * S - 2.5, 8, 5); p.fillRect(x + cw, y + i * S - 2.5, 8, 5); }
      p.fillStyle = "#1b2723"; p.strokeStyle = "#4a6156"; p.lineWidth = 1; p.beginPath(); p.roundRect(x, y, cw, ch, 3); p.fill(); p.stroke();
      p.strokeStyle = "#31443b"; p.strokeRect(x + 6, y + 6, cw - 12, ch - 12); p.beginPath(); p.arc(x + 12, y + 12, 2.5, 0, 7); p.stroke(); p.fillStyle = "#6f877b"; p.fillText(c.name, x + cw / 2, y + ch / 2 + 4);
    }
    return { long: paths.filter(a => a.length > 12).map(path => ({ path, size: inkLength(path), shift: random() * 20 })) };
  },
  tick(p, w, h, t, { long }) {
    long.forEach((l, i) => { if (i % 3) return; const at = ((t + l.shift) * 70) % (l.size + 900); if (at > l.size + 40) return;
      const bit = []; for (let k = 0; k <= 5; k++) { const d = at - k * 8; if (d >= 0 && d <= l.size) bit.push(pointAlong(l.path, d)); }
      if (bit.length > 1) { p.strokeStyle = "#b58f6d"; p.lineWidth = 2.4; p.lineJoin = "round"; inkLine(p, bit); } });
  } });
