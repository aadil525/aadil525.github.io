// The site has eight looks and changes between them by itself. Nothing is stored about the visitor.
(() => {
  const SECONDS = 30; // how long each look stays
  const NAMES = { original: "Original", classy: "Classy", futuristic: "Futuristic", "sci-fi": "Sci-fi", "tech-circuit": "Tech circuit", "code-terminal": "Code terminal", "data-centre": "Data centre", blueprint: "Blueprint" };
  const MELT = 2200; // the colours melt over this long; the same time is in looks.css
  const keys = Object.keys(NAMES), root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A shuffled pack: every look appears once before any comes back. The clock picks the card, so a laptop and a phone show the same one.
  function pack(round) {
    let seed = (round * 7919 + 17) % 2147483647; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) random();
    const cards = [...keys]; for (let i = cards.length - 1; i; i--) { const j = Math.floor(random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    return cards;
  }
  function due(ahead = 0) {
    const slot = Math.floor((Date.now() / 1000 + ahead) / SECONDS), round = Math.floor(slot / keys.length), cards = pack(round);
    if (cards[0] === pack(round - 1).at(-1)) cards.push(cards.shift()); // never the same look twice running
    return cards[slot % keys.length];
  }
  const layers = {}, shows = {}, moving = {}, drops = {};
  let now = null, wall = null;
  // The wallpapers fade over each other; the one that is gone is switched off
  function turn(el, on) {
    if (on !== el.hidden) return;
    el.hidden = false;
    const fade = el.animate({ opacity: on ? [0, 1] : [1, 0] }, { duration: calm ? 0 : MELT, easing: "ease-in-out", fill: "both" });
    fade.onfinish = () => { if (!on) { el.hidden = true; drops[Object.keys(layers).find(k => layers[k] === el)]?.(); } fade.cancel(); }
  }
  function dress(key) {
    now = key; root.dataset.look = key;
    document.querySelectorAll("link[data-look]").forEach(link => link.media = link.dataset.look.split(" ").includes(key) ? "all" : "not all");
    for (const name in layers) turn(layers[name], name === key);
    setTimeout(() => document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--page").trim(), root.classList.contains("melt") ? MELT + 100 : 0);
    shows[key]?.();
    dispatchEvent(new Event("look"));
    if (parent !== window) parent.postMessage({ look: NAMES[key] }, "*");
  }
  // Keep the line being read in the same place, because the lettering changes the height of the page
  function steady(change) {
    const spot = scrollY > 80 && document.elementsFromPoint(innerWidth / 2, innerHeight * .4).find(el => el.closest("main") && el.matches("p, li, h1, h2, h3, dt, dd, a, article, section, .rows > div")), before = spot && spot.getBoundingClientRect().top;
    change();
    if (spot) scrollBy({ top: spot.getBoundingClientRect().top - before, behavior: "instant" });
  }
  let fading = false;
  // Everything stays in view while the colours melt. Nothing moves or hides: every look keeps the same lettering and sizes.
  const wait = ms => new Promise(done => setTimeout(done, ms));
  async function change(key) {
    fading = true; root.classList.add("melt"); await wait(60);
    steady(() => dress(key)); await wait(MELT + 200); root.classList.remove("melt"); fading = false; dressed = performance.now();
  }
  // A look only changes while the visitor is resting on Home. It holds in the other sections, in the terminal and every
  // pop-up, while something is typed, while the engineer runs to a device, and when the page is not in front.
  const home = () => document.getElementById("home").getBoundingClientRect().bottom > innerHeight * .45;
  const away = () => !home() || document.hidden || document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select") || document.querySelector(".roam:not(.under) > .runner:not([hidden])");
  const REST = 3000, LEAST = 10000; // quiet time on Home before a change, and the shortest time any look stays
  let stirred = 0, dressed = performance.now(), ready = null;
  for (const kind of ["scroll", "pointerdown", "keydown", "touchmove"]) addEventListener(kind, () => stirred = performance.now(), { passive: true });
  function beat() {
    const time = performance.now();
    if (away()) stirred = time;
    if (fading || time - stirred < REST) return;
    // The next wallpaper is drawn a few seconds early, so the change itself has little to do
    const next = due(5);
    if (next !== now && next !== ready) { ready = next; (window.requestIdleCallback || setTimeout)(() => { if (!fading && next !== now) shows[next]?.(); }); return; }
    const key = due();
    if (key !== now && key === ready && time - dressed > LEAST) { ready = null; change(key); }
  }

  window.looks = {
    layer(name, show) {
      wall ||= document.getElementById("backdrop");
      const el = document.createElement("div"); el.className = "look"; el.hidden = name !== now; wall.append(el);
      layers[name] = el; shows[name] = show; return el;
    },
    start() { shows[now]?.(); if (!calm) setInterval(beat, 400); }
  };
  dress(due());

  // ---- For the canvas looks: one still picture, and a light moving layer above it ----
  window.stage = ({ name, still, tick, fps = 20 }) => {
    const key = keys.find(k => NAMES[k] === name);
    let w = 0, h = 0, state, pens, sheets;
    const box = looks.layer(key, build), css = getComputedStyle(root), colour = k => css.getPropertyValue("--" + k).trim();
    function build() {
      // A phone's address bar changes the height while scrolling; only redraw when it really matters
      if (innerWidth === w && innerHeight <= h && innerHeight > h - 320) return;
      w = innerWidth; h = innerHeight + (innerWidth < 800 ? 120 : 0);
      sheets ||= [0, 1].map(() => box.appendChild(document.createElement("canvas")));
      const sharp = Math.min(devicePixelRatio || 1, 2);
      pens = sheets.map(c => { c.width = w * sharp; c.height = h * sharp; c.style.width = w + "px"; c.style.height = h + "px"; const p = c.getContext("2d"); p.scale(sharp, sharp); p.lineCap = "round"; return p; });
      let seed = 41; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      state = still(pens[0], w, h, random, colour) || {};
      tick(pens[1], w, h, 3, state, colour);
    }
    // A hidden wallpaper gives its memory back
    drops[key] = () => { sheets?.forEach(c => c.width = c.height = 0); w = h = 0; pens = null; };
    addEventListener("resize", () => { if (!box.hidden) build(); });
    let last = 0;
    moving[key] = time => { if (!pens || time - last < 1000 / fps) return; last = time; pens[1].clearRect(0, 0, w, h); tick(pens[1], w, h, time / 1000, state, colour); };
  };
  if (!calm) requestAnimationFrame(function frame(time) { requestAnimationFrame(frame); if (!document.hidden && !document.querySelector("dialog[open]")) moving[now]?.(time); });
  // A point part of the way along a line of points
  window.pointAlong = (path, distance) => {
    for (let i = 1; i < path.length; i++) { const [a, b] = [path[i - 1], path[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (distance <= d) return [a[0] + (b[0] - a[0]) * distance / d, a[1] + (b[1] - a[1]) * distance / d]; distance -= d; }
    return path.at(-1);
  };
  window.inkLength = path => path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
  window.inkLine = (pen, path) => { pen.beginPath(); path.forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)); pen.stroke(); };
})();
