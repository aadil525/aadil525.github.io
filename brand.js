// Adil Mir brand: drawings that are used more than once.
const LOGO = (line = "#2b2d2f", dot = "#8f3b32", bar = true) => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 55 32 11l23 44" fill="none" stroke="${line}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>${bar ? `<path d="M19 41h6.5M38.500 41H45" stroke="${line}" stroke-width="5"/>` : ""}<circle cx="32" cy="41" r="${bar ? 4 : 5.5}" fill="${dot}"/></svg>`;

// The broken line. state: "break" or "whole". at: where the break is, 0 to 1.
const LINE = ({ w = 600, at = .68, state = "break", ink = "#2b2d2f", red = "#8f3b32", s = 5 } = {}) => { const x = w * at, h = s * 5; return `<svg viewBox="0 0 ${w} ${h}" style="display:block;width:100%" aria-hidden="true"><g stroke="${ink}" stroke-width="${s}">${state === "whole" ? `<path d="M0 ${h / 2}H${w}"/>` : `<path d="M0 ${h / 2}H${x - s * 3.4}M${x + s * 3.4} ${h / 2}H${w}"/>`}</g>${state === "whole" ? "" : `<circle cx="${x}" cy="${h / 2}" r="${s * 1.25}" fill="${red}"/>`}</svg>`; };

// A network path. stops: [[icon, label], ...]. broken: which gap is at fault, counting from 0; -1 for none.
const PATH = (stops, broken = -1, { w = 640, size = 62, ink = "#2b2d2f", red = "#8f3b32", paper = "#f4f4f3", text = 19, labels = true } = {}) => {
  const step = (w - size - 50) / (stops.length - 1), y = size / 2 + 4, X = i => size / 2 + 25 + i * step; let out = "";
  for (let i = 0; i < stops.length - 1; i++) { const a = X(i) + size / 2 + 9, b = X(i + 1) - size / 2 - 9, m = (a + b) / 2, g = Math.min(14, (b - a) * .28); out += i === broken ? `<path d="M${a} ${y}H${m - g}M${m + g} ${y}H${b}" stroke="${ink}" stroke-width="4"/><circle cx="${m}" cy="${y}" r="${Math.min(6, g * .62)}" fill="${red}"/>` : `<path d="M${a} ${y}H${b}" stroke="${ink}" stroke-width="4"/>`; }
  stops.forEach(([name, label], i) => { out += `<svg x="${X(i) - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" viewBox="0 0 64 64" class="icon" style="color:${ink};fill:${paper};--card:${paper}">${ICONS[name]}</svg>${labels ? `<text x="${X(i)}" y="${y + size / 2 + text * 1.35}" text-anchor="middle" fill="${ink}" font-family="Instrument Sans" font-weight="600" font-size="${text}">${label}</text>` : ""}`; });
  return `<svg viewBox="0 0 ${w} ${size + 10 + (labels ? text * 1.7 : 0)}" style="display:block;width:100%">${out}</svg>`;
};

// The engineer, standing still. Same body as the one on the website.
const STAND = { lean: 2, head: 0, t1: 10, s1: 0, t2: -10, s2: -14, u1: 12, f1: 30, u2: -10, f2: 8 };
const POSES = {
  hello: { ...STAND, lean: -2, u2: 255, f2: 200 }, look: { ...STAND, lean: 8, head: 8, u1: 44, f1: 84 }, type: { ...STAND, lean: 7, head: 12, u1: 38, f1: 84, u2: 34, f2: 92 },
  point: { ...STAND, lean: 3, u1: 84, f1: 92 }, fixed: { ...STAND, lean: -3, head: -6, u1: 80, f1: 140, u2: 255, f2: 200 }, kneel: { ...STAND, lean: 8, head: 6, t1: 86, s1: 2, t2: -4, s2: -86, u1: 62, f1: 96, u2: 28, f2: 70 }
};
const TOOLS = {
  lens: '<path d="M-2 2l8-6" stroke-width="5"/><circle cx="16" cy="-11" r="11" class="p"/><path d="M11-13c1-3 3-4 5-4"/>',
  laptop: '<path class="p" d="M-3-18l27-1 0 19-27 1z"/><path class="s" d="M-7 1l35-1 0 5-35 1z"/><path d="M3-13l5 4-5 4M12-5h6"/>',
  driver: '<path d="M-5 0h11" stroke-width="8"/><path d="M8 0h18"/>'
};
const ENGINEER = (name = "hello", tool = "", { ink = "#2b2d2f", paper = "#f4f4f3", far = "#6d7275" } = {}) => {
  const p = POSES[name], go = ([x, y], a, l) => [x + l * Math.sin(a * Math.PI / 180), y + l * Math.cos(a * Math.PI / 180)], L = (...q) => "M" + q.map(c => c.map(n => n.toFixed(1)).join(" ")).join("L");
  const legs = [[p.t1, p.s1], [p.t2, p.s2]].map(([t, s]) => { const k = go([0, 0], t, 20); return { k, f: go(k, s, 20), s }; });
  const hy = -Math.max(...legs.flatMap(l => [l.k[1] + 1, l.f[1]])) - 3, hip = [0, hy], up = ([a, b]) => [a, b + hy], spine = l => go(hip, 180 - p.lean, l), neck = spine(36), sh = spine(29);
  const arm = (u, f) => { const e = go(sh, u, 17), h = go(e, f, 17); return [L(sh, e, h), h]; }, [near, hand] = arm(p.u1, p.f1), [farArm] = arm(p.u2, p.f2);
  const leg = (l, c) => `<path d="${L(hip, up(l.k), up(l.f))}" stroke-width="9.5" stroke="${c}"/><path d="${L(up(l.f), go(up(l.f), l.s + 82, 8))}" stroke-width="6.5" stroke="${c}"/>`;
  return `<svg viewBox="-70 -150 140 162" class="eng" style="fill:none;stroke:${ink};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round" aria-hidden="true"><style>.eng .p{fill:${paper}}.eng .s{fill:${ink}}</style>
  ${leg(legs[1], far)}<path d="${farArm}" stroke-width="11"/><path d="${farArm}" stroke="${paper}" stroke-width="6"/>${leg(legs[0], ink)}
  <path d="${L(spine(5), spine(27))}" stroke-width="24"/><path d="${L(spine(5), spine(27))}" stroke="${paper}" stroke-width="18.5"/><path d="${L(spine(-7), spine(3))}" stroke-width="20" stroke-linecap="butt"/><path d="${L(go(spine(3), 90 - p.lean, 10), go(spine(3), 270 - p.lean, 10))}" stroke-width="5"/>
  <g transform="translate(${neck[0]} ${neck[1]}) rotate(${p.head + p.lean * .4}) translate(-96 -60)"><path class="p" d="M97 26c11 0 18 7 18 17s-7 17-18 17-17-7-17-17 6-17 17-17z"/><path class="s" d="M78 36c0-14 8-23 20-23 11 0 18 8 19 19l10 3c1 2 0 3-2 3z"/><path d="M101 44c0-6 9-6 9 0s-9 6-9 0zM101 43l-13-2M106 53c3 1 5 0 6-2"/></g>
  ${tool ? `<g transform="translate(${hand[0]} ${hand[1]})${tool === "driver" ? ` rotate(${90 - p.f1})` : ""}">${TOOLS[tool]}</g>` : ""}<path d="${near}" stroke-width="11"/><path d="${near}" stroke="${paper}" stroke-width="6"/></svg>`;
};
const BRAND = (ink, dot) => `<span class="brand">${LOGO(ink, dot)}Adil Mir</span>`;
