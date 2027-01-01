stage({ name: "Blueprint", fps: 24,
  still(p, w, h, random) {
    p.fillStyle = "#1d2f43"; p.fillRect(0, 0, w, h);
    for (const [s, c] of [[24, "#22364c"], [120, "#2a4159"]]) { p.strokeStyle = c; p.lineWidth = 1; for (let x = .5; x < w; x += s) inkLine(p, [[x, 0], [x, h]]); for (let y = .5; y < h; y += s) inkLine(p, [[0, y], [w, y]]); }
    const small = w < 760, W = small ? 200 : 300, H = small ? 170 : 220, k = small ? .72 : 1, columns = Math.ceil(w / W) + 1, rows = Math.ceil(h / H), left = (w - columns * W) / 2, INK = "#57738d", nodes = [], wires = [];
    const ring = (x, y, r) => { p.beginPath(); p.arc(x, y, r, 0, 7); p.stroke(); }, arrow = (x, y, a, n) => { p.save(); p.translate(x, y); p.rotate(a); inkLine(p, [[0, 0], [n, 0]]); inkLine(p, [[n - 6, -4], [n, 0], [n - 6, 4]]); p.restore(); };
    const DRAW = [
      ["RTR-01", "10.0.1.1/24", () => { ring(0, 0, 36); for (let i = 0; i < 4; i++) arrow(Math.cos(i * 1.571) * 8, Math.sin(i * 1.571) * 8, i * 1.571, 20); }],
      ["SW-02", "24 x 1G", () => { p.strokeRect(-62, -18, 124, 36); for (let i = 0; i < 12; i++) p.strokeRect(-54 + i * 9, -5, 6, 10); }],
      ["FW-01", "OUTSIDE / INSIDE", () => { p.strokeRect(-48, -30, 96, 60); for (let r = 0; r < 4; r++) { inkLine(p, [[-48, -30 + r * 15], [48, -30 + r * 15]]); for (let x = -48 + (r % 2 ? 16 : 32); x < 48; x += 32) inkLine(p, [[x, -30 + r * 15], [x, -15 + r * 15]]); } }],
      ["VPC", "10.0.0.0/16", () => { p.beginPath(); p.moveTo(-44, 24); p.bezierCurveTo(-78, 22, -70, -18, -40, -12); p.bezierCurveTo(-34, -46, 16, -46, 22, -16); p.bezierCurveTo(60, -24, 72, 22, 42, 24); p.closePath(); p.stroke(); }],
      ["SRV-04", "42U", () => { p.strokeRect(-26, -46, 52, 92); for (let i = 0; i < 6; i++) { p.strokeRect(-20, -40 + i * 14, 40, 10); ring(13, -35 + i * 14, 1.6); } }],
      ["VPN", "IKEv2 / AES-256", () => { p.beginPath(); p.ellipse(-46, 0, 9, 20, 0, 0, 7); p.stroke(); p.beginPath(); p.ellipse(46, 0, 9, 20, 0, -1.571, 1.571); p.stroke(); inkLine(p, [[-46, -20], [46, -20]]); inkLine(p, [[-46, 20], [46, 20]]); p.setLineDash([5, 5]); inkLine(p, [[-36, 0], [52, 0]]); p.setLineDash([]); }]];
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) { const [name, note, draw] = DRAW[(c * 2 + r * 3 + (r >> 1)) % 6], x = left + (c + .5) * W, y = (r + .5) * H; nodes.push({ x, y, name, note, draw, c, r }); }
    p.strokeStyle = "#456079"; p.setLineDash([7, 6]);
    for (const n of nodes) { const right = nodes.find(m => m.r === n.r && m.c === n.c + 1), under = nodes.find(m => m.r === n.r + 1 && m.c === n.c);
      if (right) wires.push([[n.x + 74 * k, n.y], [right.x - 74 * k, n.y]]); if (under && (n.c + n.r) % 2) wires.push([[n.x, n.y + 74 * k], [n.x, under.y - 62 * k]]); }
    wires.forEach(a => inkLine(p, a)); p.setLineDash([]);
    for (const n of nodes) { p.save(); p.translate(n.x, n.y); p.scale(k, k); p.strokeStyle = INK; p.lineWidth = 1.4; n.draw();
      p.strokeStyle = "#3b556e"; p.lineWidth = 1; inkLine(p, [[-64, 60], [64, 60]]); inkLine(p, [[-64, 55], [-64, 65]]); inkLine(p, [[64, 55], [64, 65]]); inkLine(p, [[-7, -62], [7, -62]]);
      p.font = "600 11px 'JetBrains Mono', monospace"; p.fillStyle = "#7892aa"; p.textAlign = "center"; p.fillText(n.name, 0, -50); p.fillStyle = "#5f7a93"; p.font = "10px 'JetBrains Mono', monospace"; const wide = p.measureText(n.note).width + 10; p.clearRect; p.fillStyle = "#1d2f43"; p.fillRect(-wide / 2, 54, wide, 12); p.fillStyle = "#6c879f"; p.fillText(n.note, 0, 64); p.restore(); }
    return { wires, nodes, k };
  },
  tick(p, w, h, t, { wires, nodes, k }) {
    // A sand pencil goes over one line at a time, and circles what it reaches
    for (let i = 0; i < 4; i++) { const turn = t / 4 + i * .25, n = Math.floor(turn), s = turn - n, wire = wires[(n * 7 + i * 11) % wires.length], size = inkLength(wire);
      p.globalAlpha = s > .75 ? (1 - s) * 4 : 1; p.strokeStyle = "#a89d80"; p.lineWidth = 1.6; inkLine(p, [wire[0], pointAlong(wire, size * Math.min(1, s * 2))]);
      if (s > .45) { const q = wire[1], node = nodes.reduce((a, b) => Math.hypot(a.x - q[0], a.y - q[1]) < Math.hypot(b.x - q[0], b.y - q[1]) ? a : b); p.beginPath(); p.arc(node.x, node.y, 74 * k, 3.1, 3.1 + Math.min(1, (s - .45) * 4) * 6.3); p.stroke(); } }
    p.globalAlpha = 1;
  } });
