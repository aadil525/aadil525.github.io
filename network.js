// A small live network. Traffic takes the shortest working route from the
// visitor to the website. Break a point and it finds another way.
(() => {
  const canvas = document.getElementById("net");
  const status = document.getElementById("net-status");
  const pauseButton = document.getElementById("net-pause");
  const ctx = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = {}, LIGHT = { line: "196,200,202", soft: "125,130,133", accent: "60,63,66", warm: "30,32,34", bad: "161,70,60" }, DARK = { line: "104,118,126", soft: "150,162,168", accent: "178,190,196", warm: "226,231,233", bad: "217,147,132" };
  const tone = () => Object.assign(C, /^(original|classy)$/.test(document.documentElement.dataset.look) ? LIGHT : DARK);
  tone(); addEventListener("look", tone);
  const COLS = 6, ROWS = 5;

  // Same layout every visit
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const nodes = [], edges = [];
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    nodes.push({
      x: (c / (COLS - 1) - .5) * 1.7 + (random() - .5) * .17,
      y: (r / (ROWS - 1) - .5) * 1.5 + (random() - .5) * .2,
      z: (random() - .5) * 1.1,
      phase: random() * 6.28, down: false, sx: 0, sy: 0, s: 1
    });
  }
  const at = (c, r) => c * ROWS + r;
  const start = at(0, 2), end = at(COLS - 1, 2);
  const link = (a, b) => {
    const A = nodes[a], B = nodes[b];
    edges.push({ a, b, heat: 0, length: Math.hypot(A.x - B.x, A.y - B.y, A.z - B.z) });
  };
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    if (c < COLS - 1) link(at(c, r), at(c + 1, r));
    if (r < ROWS - 1) link(at(c, r), at(c, r + 1));
    if (c < COLS - 1 && r < ROWS - 1 && random() > .55) link(at(c, r), at(c + 1, r + 1));
  }

  let route = [], packets = [];
  let width = 0, height = 0, turn = 0, tilt = 0, wantTurn = 0, wantTilt = 0;
  let hover = -1, paused = calm, visible = true, frame = 0, last = 0, clock = 0, nextPacket = 0;

  function findRoute() {
    const cost = nodes.map(() => Infinity), from = [], left = new Set(nodes.keys());
    cost[start] = 0;
    while (left.size) {
      let n = -1;
      for (const i of left) if (n < 0 || cost[i] < cost[n]) n = i;
      if (cost[n] === Infinity || n === end) break;
      left.delete(n);
      for (const e of edges) {
        const other = e.a === n ? e.b : e.b === n ? e.a : -1;
        if (other < 0 || nodes[other].down) continue;
        if (cost[n] + e.length < cost[other]) { cost[other] = cost[n] + e.length; from[other] = n; }
      }
    }
    route = [];
    if (cost[end] < Infinity) for (let n = end; n !== undefined; n = from[n]) route.unshift(n);
  }

  const onRoute = e => route.some((n, i) => i && ((route[i - 1] === e.a && n === e.b) || (route[i - 1] === e.b && n === e.a)));

  function changed() {
    findRoute();
    edges.forEach(e => e.on = onRoute(e));
    const broken = nodes.filter(n => n.down).length;
    status.textContent =
      !broken ? "Everything is working. Click any point to break it." :
      !route.length ? "No way through. Repair a point to restore traffic." :
      `${broken} broken. Traffic still gets through in ${route.length - 1} steps.`;
    // Traffic already heading for a broken point is lost, as in a real network
    for (const p of packets) if (p.route.slice(p.leg).some(n => nodes[n].down)) p.lost = true;
    if (paused) { edges.forEach(e => e.heat = e.on ? 1 : 0); draw(); }
  }

  function toggle(i) {
    if (i < 0 || i === start || i === end) return;
    nodes[i].down = !nodes[i].down;
    changed();
  }

  function project() {
    const cy = Math.cos(turn), sy = Math.sin(turn), cx = Math.cos(tilt), sx = Math.sin(tilt);
    for (const n of nodes) {
      const y0 = n.y + Math.sin(clock * .6 + n.phase) * .025;
      const x = n.x * cy - n.z * sy, z1 = n.x * sy + n.z * cy;
      const y = y0 * cx - z1 * sx, z = y0 * sx + z1 * cx;
      n.s = 1 / (1 + z * .28);
      n.sx = width / 2 + x * n.s * width * .47;
      n.sy = height / 2 + y * n.s * height * .5;
    }
  }

  function dot(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fillStyle = fill; ctx.fill(); }

  function draw() {
    project();
    ctx.clearRect(0, 0, width, height);
    for (const e of edges) {
      const A = nodes[e.a], B = nodes[e.b], dead = A.down || B.down;
      ctx.beginPath(); ctx.moveTo(A.sx, A.sy); ctx.lineTo(B.sx, B.sy);
      ctx.setLineDash(dead ? [3, 6] : []);
      ctx.lineWidth = 1; ctx.strokeStyle = `rgba(${C.line},${dead ? .5 : .85})`; ctx.stroke();
      if (e.heat > .02) { ctx.lineWidth = 2; ctx.strokeStyle = `rgba(${C.accent},${e.heat * .75})`; ctx.stroke(); }
    }
    ctx.setLineDash([]);
    for (const p of packets) {
      const A = nodes[p.route[p.leg]], B = nodes[p.route[p.leg + 1]];
      const x = A.sx + (B.sx - A.sx) * p.t, y = A.sy + (B.sy - A.sy) * p.t;
      ctx.fillStyle = `rgba(${p.lost ? C.bad : C.warm},${p.life})`;
      ctx.fillRect(x - 4, y - 4, 8, 8);
    }
    nodes.forEach((n, i) => {
      const used = route.includes(i), r = (used ? 5.5 : 4) * n.s;
      if (n.down) {
        dot(n.sx, n.sy, 9, "#f4f4f3");
        ctx.beginPath();
        ctx.moveTo(n.sx - 5, n.sy - 5); ctx.lineTo(n.sx + 5, n.sy + 5);
        ctx.moveTo(n.sx + 5, n.sy - 5); ctx.lineTo(n.sx - 5, n.sy + 5);
        ctx.lineWidth = 2; ctx.strokeStyle = `rgb(${C.bad})`; ctx.stroke();
      } else if (i === start || i === end) {
        dot(n.sx, n.sy, 10, "#f4f4f3");
        dot(n.sx, n.sy, 8, `rgb(${C.warm})`);
      } else dot(n.sx, n.sy, r, used ? `rgb(${C.accent})` : `rgba(${C.soft},.6)`);
      if (i === hover) {
        ctx.beginPath(); ctx.arc(n.sx, n.sy, 14, 0, 6.29);
        ctx.lineWidth = 1.5; ctx.strokeStyle = `rgb(${C.soft})`; ctx.stroke();
      }
    });
    ctx.font = '16px "Instrument Sans", "Segoe UI", sans-serif';
    for (const [i, text, align] of [[start, "Visitor", "left"], [end, "Website", "right"]]) {
      const n = nodes[i], x = n.sx + (align === "left" ? -10 : 10);
      ctx.textAlign = align;
      // A thin background outline keeps the word readable over lines
      ctx.lineWidth = 6; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--sheet"); ctx.strokeText(text, x, n.sy + 31);
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text"); ctx.fillText(text, x, n.sy + 31);
    }
  }

  function step(now) {
    const dt = Math.min((now - last) / 1000, .05);
    last = now; clock += dt;
    turn += (wantTurn + Math.sin(clock * .25) * .1 - turn) * dt * 3;
    tilt += (wantTilt - tilt) * dt * 3;
    for (const e of edges) e.heat += ((e.on ? 1 : 0) - e.heat) * dt * 5;
    if (route.length && clock > nextPacket) {
      packets.push({ route: [...route], leg: 0, t: 0, life: 1, lost: false });
      nextPacket = clock + .75;
    }
    for (const p of packets) {
      if (p.lost) { p.life -= dt * 1.6; continue; }
      p.t += dt * 1.25;
      if (p.t >= 1) {
        if (p.leg + 2 >= p.route.length) { p.t = 1; p.life = 0; } else { p.leg++; p.t = 0; }
      }
    }
    packets = packets.filter(p => p.life > 0);
    draw();
    frame = requestAnimationFrame(step);
  }

  function run() {
    cancelAnimationFrame(frame);
    pauseButton.textContent = paused ? "Play" : "Pause";
    if (!paused && visible) { last = performance.now(); frame = requestAnimationFrame(step); }
  }

  function resize() {
    const box = canvas.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
    width = box.width; height = box.height;
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }

  function nearest(event) {
    const box = canvas.getBoundingClientRect();
    let best = -1, distance = 30;
    nodes.forEach((n, i) => {
      const d = Math.hypot(n.sx - (event.clientX - box.left), n.sy - (event.clientY - box.top));
      if (d < distance && i !== start && i !== end) { best = i; distance = d; }
    });
    return best;
  }

  canvas.addEventListener("pointermove", event => {
    const box = canvas.getBoundingClientRect();
    if (event.pointerType === "mouse") {
      wantTurn = ((event.clientX - box.left) / box.width - .5) * .6;
      wantTilt = ((event.clientY - box.top) / box.height - .5) * -.4;
      hover = nearest(event);
      canvas.style.cursor = hover < 0 ? "" : "pointer";
      if (paused) draw();
    }
  });
  canvas.addEventListener("pointerleave", () => { hover = -1; wantTurn = wantTilt = 0; if (paused) draw(); });
  canvas.addEventListener("click", event => toggle(nearest(event)));
  document.getElementById("net-break").addEventListener("click", () => {
    // Break a point the traffic is using, so there is something to see
    const choices = route.slice(1, -1);
    if (choices.length) toggle(choices[Math.floor(Math.random() * choices.length)]);
  });
  document.getElementById("net-repair").addEventListener("click", () => { nodes.forEach(n => n.down = false); changed(); });
  pauseButton.addEventListener("click", () => { paused = !paused; run(); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);

  const hint = status.textContent;
  changed();
  status.textContent = hint;
  run();
})();
