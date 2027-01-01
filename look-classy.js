// The classy wallpaper: sharp rack equipment, straight cabling and real configuration code.
(() => {
  const wall = looks.layer("classy", () => build());
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = (x, y, w, h, kind = "", r = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${kind}"/>`;
  const row = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
  const port = (x, y) => box(x, y, 9, 8, "hole") + box(x + 2.5, y + 5.500, 4, 2.500, "lip", 0);
  const led = (x, y) => `<circle cx="${x}" cy="${y}" r="1.700" class="led"/>`;
  const bolts = (w, h) => row(4, i => `<circle cx="${i % 2 ? w - 5 : 5}" cy="${i < 2 ? 7 : h - 7}" r="1.800" class="hole"/>`);
  // Lid seen slightly from above, then the front face
  const body = (w, h) => `<path class="lid" d="M0 0L14-13H${w - 14}L${w} 0z"/>` + box(0, 0, w, h, "face", 2) + `<path class="thin" d="M10 0V${h}M${w - 10} 0V${h}"/>` + bolts(w, h);
  const vents = (x, y, w, rows) => row(rows, i => `<path class="thin" d="M${x} ${y + i * 4}h${w}"/>`);

  const KIT = [
    { w: 240, h: 44, draw: () => body(240, 44) + led(18, 13) + led(18, 22) + led(18, 31)
      + row(24, i => port(28 + (i % 12) * 11 + (i % 12 > 5 ? 5 : 0), i < 12 ? 11 : 24)) + row(4, i => box(176 + (i % 2) * 24, i < 2 ? 11 : 24, 20, 8, "hole")) },
    { w: 240, h: 66, draw: () => body(240, 66) + box(18, 9, 98, 22, "panel") + box(124, 9, 98, 22, "panel") + row(4, i => port(26 + i * 13, 16)) + led(88, 20) + led(96, 20) + led(104, 20)
      + row(3, i => box(132 + i * 25, 16, 20, 8, "hole")) + led(213, 20) + vents(18, 40, 110, 5) + row(4, i => port(144 + i * 13, 44)) + box(202, 42, 20, 12, "hole") },
    { w: 240, h: 54, draw: () => body(240, 54) + row(27, i => { const x = 23 + (i % 9) * 9 + (Math.floor(i / 9) % 2) * 4.5, y = 15 + Math.floor(i / 9) * 11; return `<path class="thin" d="M${x} ${y - 4}l4 2.200v4.400l-4 2.200-4-2.200v-4.400z"/>`; })
      + box(114, 11, 44, 32, "screen") + `<path class="glow" d="M136 16l9 3c0 9-2 14-9 18-7-4-9-9-9-18z"/>` + row(8, i => port(168 + (i % 4) * 13, i < 4 ? 14 : 30)) },
    { w: 240, h: 76, draw: () => body(240, 76) + row(12, i => { const x = 17 + (i % 4) * 46, y = 9 + Math.floor(i / 4) * 20; return box(x, y, 42, 17, "panel") + `<path class="thin" d="M${x + 5} ${y + 5}h20M${x + 5} ${y + 9}h20"/>` + led(x + 36, y + 8.500); }) + box(204, 9, 19, 57, "screen") + led(213, 18) + led(213, 27) },
    { w: 168, h: 140, draw: () => body(168, 140) + row(8, i => { const x = 17 + i * 17; return box(x, 9, 14, 96, "panel") + led(x + 7, 16) + row(6, k => box(x + 3, 24 + k * 12, 8, 8, "hole")); }) + box(17, 111, 134, 20, "hole") + vents(24, 115, 120, 4) },
    { w: 150, h: 142, draw: () => body(150, 142) + row(5, i => { const y = 8 + i * 26; return box(15, y, 120, 22, "panel") + vents(21, y + 7, 46, 3) + row(3, k => box(75 + k * 14, y + 6, 11, 10, "hole")) + led(123, y + 8) + led(123, y + 15); }) }
  ];
  const CODE = [
    "interface GigabitEthernet0/1\n description uplink-core\n ip address 10.0.1.1 255.255.255.0\n ip ospf 1 area 0\n no shutdown",
    "resource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n  enable_dns_support   = true\n  enable_dns_hostnames = true\n}",
    "router bgp 65010\n neighbor 192.0.2.1 remote-as 65020\n address-family ipv4\n  network 10.0.0.0 mask 255.255.0.0\n  neighbor 192.0.2.1 activate",
    "for subnet in vpc.subnets.all():\n    free = subnet.available_ip_address_count\n    if free < 20:\n        alert(subnet.id, free)",
    "access-list OUTSIDE permit tcp\n  any host 10.0.2.10 eq https\naccess-list OUTSIDE deny ip any any\naccess-group OUTSIDE in\n  interface outside",
    "$ dig +short app.example.com\n192.0.2.44\n$ mtr -rwc 10 app.example.com\n$ curl -I https://app.example.com\nHTTP/2 200",
    "crypto ikev2 proposal AWS\n encryption aes-cbc-256\n integrity sha256\n group 14",
    "{\n  \"Effect\": \"Allow\",\n  \"Action\": \"ec2:DescribeVpcs\",\n  \"Resource\": \"*\"\n}",
    "vlan 10\n name office\ninterface range Gi1/0/1 - 24\n switchport mode access\n switchport access vlan 10\n spanning-tree portfast"
  ];
  const safe = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const code = (text, x, y, size) => `<text class="code" font-size="${size}">` + text.split("\n").map((line, i) => {
    const [, gap, first, rest] = line.match(/^(\s*)(\S*)(.*)$/);
    return `<tspan x="${(x + gap.length * size * .6).toFixed(1)}" y="${(y + i * size * 1.6).toFixed(1)}"><tspan class="key">${safe(first)}</tspan>${safe(rest)}</tspan>`;
  }).join("") + "</text>";

  let kit = [], wires = [], width = 0, height = 0;
  function build() {
    // A phone's address bar changes the height while scrolling, so only redraw when it really matters
    if (innerWidth === width && innerHeight <= height) return;
    width = innerWidth; height = innerHeight + 120;
    const small = width < 760, W = small ? 205 : 310, H = small ? 148 : 204, scale = small ? .7 : 1, size = small ? 8.5 : 11.5;
    const columns = Math.ceil(width / W) + 1, rows = Math.ceil(height / H), left = (width - columns * W) / 2;
    const grid = [], text = [];
    const used = [];
    // Pick whichever drawing or code was last used furthest away, so repeats never sit together
    const pick = (list, x, y) => {
      const far = item => Math.min(1e6, ...used.filter(u => u.item === item).map(u => Math.hypot(u.x - x, u.y - y)));
      const item = list.reduce((best, next) => far(next) > far(best) ? next : best);
      used.push({ item, x, y }); return item;
    };
    kit = []; wires = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
      const x = left + (c + .5) * W, y = (r + .5) * H;
      if ((r + c) % 2) {
        const words = pick(CODE, x, y), lines = words.split("\n"), long = Math.max(...lines.map(l => l.length)) * size * .6;
        text.push(code(words, x - long / 2, y - (lines.length - 1) * size * .8 + size * .35, size));
      } else {
        const k = pick(KIT, x, y), w = k.w * scale, h = k.h * scale;
        const item = { x, y, top: y - h / 2 - 13 * scale, bottom: y + h / 2, r, c };
        item.svg = `<g class="kit" transform="translate(${(x - w / 2).toFixed(1)} ${(y - h / 2).toFixed(1)}) scale(${scale})">${k.draw()}</g>`;
        kit.push(item); grid[r * columns + c] = item;
      }
    }
    // Straight cabling with cut corners, run through the gaps between the rows
    for (const a of kit) for (const side of [-1, 1]) {
      const b = a.c + side >= 0 && a.c + side < columns && grid[(a.r + 1) * columns + a.c + side];
      if (!b) continue;
      const x1 = a.x + side * 12, x2 = b.x - side * 12, lane = (a.r + 1) * H + side * 4, cut = 9;
      wires.push({ to: b, d: `M${x1} ${a.bottom}V${lane - cut}L${x1 + side * cut} ${lane}H${x2 - side * cut}L${x2} ${lane + cut}V${b.top}` });
    }
    wall.innerHTML = `<svg class="rack" width="${width}" height="${height}"><defs>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dddf"/><stop offset="1" stop-color="#c0c6c9"/></linearGradient></defs>
      <g class="wires">${wires.map(w => `<path d="${w.d}"/>`).join("")}</g><g class="pulses"></g>${text.join("")}${kit.map(k => k.svg).join("")}</svg>`;
    wall.querySelectorAll(".kit").forEach((el, i) => kit[i].el = el);
  }
  // Now and then a signal runs down one cable and the lights on the device it reaches come on
  function signal() {
    if (wall.hidden || document.hidden || document.querySelector("dialog[open]") || !wires.length) return;
    const wire = wires[Math.floor(Math.random() * wires.length)], line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", wire.d);
    wall.querySelector(".pulses").append(line);
    const length = line.getTotalLength();
    line.style.strokeDasharray = `26 ${length + 60}`;
    line.animate([{ strokeDashoffset: 26 }, { strokeDashoffset: -length }], { duration: length * 7, easing: "ease-in-out", fill: "both" }).finished.then(() => {
      line.remove(); wire.to.el.classList.add("awake"); setTimeout(() => wire.to.el.classList.remove("awake"), 1400);
    }, () => line.remove());
  }
  if (!calm) setInterval(signal, 1800);
  let pointer = null;
  addEventListener("pointermove", event => {
    if (wall.hidden || event.pointerType !== "mouse") return;
    if (!pointer) requestAnimationFrame(() => {
      for (const k of kit) k.el.classList.toggle("near", Math.abs(k.x - pointer.x) < 150 && Math.abs(k.y - pointer.y) < 95);
      pointer = null;
    });
    pointer = { x: event.clientX, y: event.clientY };
  }, { passive: true });
  addEventListener("resize", () => { if (!wall.hidden) build(); });

})();
