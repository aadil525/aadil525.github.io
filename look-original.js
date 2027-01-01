// The original wallpaper of hand-drawn clip art
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // ---- Wallpaper ----
  const wall = looks.layer("original", () => scatter());
  let art = [], size = "";
  function scatter() {
    if (size === innerWidth + "x" + innerHeight) return;
    size = innerWidth + "x" + innerHeight;
    let seed = 23;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const cell = innerWidth < 760 ? 92 : 112;
    const columns = Math.ceil(innerWidth / cell), rows = Math.ceil(innerHeight / cell);
    // Dealt like a shuffled pack of cards, so repeats stay far apart
    let pack = [];
    const deal = () => {
      if (!pack.length) pack = Object.keys(ICONS).filter(n => !["linkedin", "call", "whatsapp", "send"].includes(n)).map(n => [random(), n]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
      return pack.pop();
    };
    wall.replaceChildren();
    art = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const el = document.createElement("span"), wide = cell * (.42 + random() * .24);
      const x = (c + .5 + (random() - .5) * .45) * cell, y = (r + .5 + (random() - .5) * .45) * cell;
      el.innerHTML = icon(deal());
      el.style.cssText = `left:${x - wide / 2}px;top:${y - wide / 2}px;width:${wide}px;rotate:${(random() - .5) * 50}deg`;
      if (innerWidth <= 800 && !r && !c) el.hidden = true; // only a sliver of it would show beside the cartoon
      wall.append(el);
      art.push({ el, x, y, near: false, links: [] });
    }
    // Faint cables from each drawing to some of its neighbours
    const cables = [];
    const join = (a, b) => {
      const dx = b.x - a.x, dy = b.y - a.y, far = Math.hypot(dx, dy), trim = cell * .36 / far, sag = (random() - .5) * .3;
      const mid = [(a.x + b.x) / 2 - dy * sag, (a.y + b.y) / 2 + dx * sag];
      const at = t => [0, 1].map(i => ((1 - t) ** 2 * [a.x, a.y][i] + 2 * t * (1 - t) * mid[i] + t * t * [b.x, b.y][i]).toFixed(1)).join(" ");
      cables.push("M" + [0, .25, .5, .75, 1].map(k => at(trim + (1 - 2 * trim) * k)).join("L"));
      a.links.push({ to: b, mid }); b.links.push({ to: a, mid });
    };
    art.forEach((a, i) => {
      if ((i + 1) % columns && random() < .62) join(a, art[i + 1]);
      if (art[i + columns] && random() < .5) join(a, art[i + columns]);
    });
    wall.insertAdjacentHTML("afterbegin", `<svg class="cables" width="100%" height="100%"><path d="${cables.join("")}"/></svg>`);
  }
  // Now and then a packet travels along a few cables, and wakes each drawing it reaches
  function send() {
    if (wall.hidden || document.hidden || document.querySelector("dialog[open]") || wall.querySelectorAll(".parcel").length > 2) return;
    // On a phone the top row sits behind the cartoon, where only specks of it would show
    const clear = innerWidth <= 800 ? art.filter(a => a.y > 184) : art;
    let at = clear[Math.floor(Math.random() * clear.length)];
    if (!at) return;
    const seen = new Set([at]), stops = [];
    const spots = [[at.x, at.y]];
    while (stops.length < 5) {
      const ways = at.links.filter(l => !seen.has(l.to) && clear.includes(l.to));
      if (!ways.length) break;
      const way = ways[Math.floor(Math.random() * ways.length)];
      for (let k = 1; k <= 8; k++) { const t = k / 8; spots.push([0, 1].map(i => (1 - t) ** 2 * [at.x, at.y][i] + 2 * t * (1 - t) * way.mid[i] + t * t * [way.to.x, way.to.y][i])); }
      at = way.to; seen.add(at); stops.push(at);
    }
    if (stops.length < 2) return;
    const parcel = document.createElement("b"), hop = 1700;
    parcel.className = "parcel";
    wall.firstElementChild.after(parcel);
    // Plain positions rather than offset-path, and invisible whenever it is not travelling, so no browser can leave it in the corner
    const last = spots.length - 1;
    parcel.animate(spots.map(([x, y], i) => {
      const [nx, ny] = spots[Math.min(i + 1, last)], [px, py] = i === last ? spots[i - 1] : [x, y];
      return { opacity: i === 0 || i === last ? 0 : 1, transform: `translate(${(x - 6.5).toFixed(1)}px, ${(y - 5).toFixed(1)}px) rotate(${Math.atan2(ny - py, nx - px).toFixed(2)}rad)` };
    }), { duration: hop * stops.length, easing: "linear", fill: "both" }).finished.then(() => parcel.remove(), () => parcel.remove());
    stops.forEach((stop, i) => setTimeout(() => { stop.el.classList.add("visited"); setTimeout(() => stop.el.classList.remove("visited"), 900); }, hop * (i + 1) - 250));
  }
  if (!calm) setInterval(send, 2400);
  // Drawings near the pointer wake up
  let pointer = null;
  addEventListener("pointermove", event => {
    if (wall.hidden || event.pointerType !== "mouse" || calm) return;
    if (!pointer) requestAnimationFrame(() => {
      for (const a of art) {
        const near = Math.hypot(a.x - pointer.x, a.y - pointer.y) < 120;
        if (near !== a.near) { a.near = near; a.el.classList.toggle("near", near); }
      }
      pointer = null;
    });
    pointer = { x: event.clientX, y: event.clientY };
  }, { passive: true });
  addEventListener("resize", () => { if (!wall.hidden) scatter(); });

})();
