// One engineer in a small frame, and everything keeps landing on them.
// A flip-book at 24 pictures a second. It only plays while it is on the screen.
(() => {
  const box = document.querySelector(".busy");
  if (!box) return;
  const W = 330, FLOOR = 184, SIZE = .78, MID = 160, TINY = .62;
  const ink = (id, seed) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="210"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="2.8" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const star = `<path class="star" d="M0-7l2 5 5 0-4 3 2 5-5-3-5 3 2-5-4-3 5 0z"/>`;
  box.innerHTML = `<svg viewBox="0 0 ${W} 210" aria-hidden="true"><defs>${ink("ink-0", 2)}${ink("ink-1", 7)}${ink("ink-2", 13)}</defs>
    
    <g class="stage">
      <path d="M10 ${FLOOR + 1}c90-2 200 2 310 0"/><ellipse class="shadow" cy="${FLOOR + 5}" ry="4"/>
      <g class="guy">
        <path class="rush" d="M-34 -96h-18M-38 -72h-26M-32 -46h-16"/>
        <path class="leg far"/><path class="shoe far"/><path class="arm-edge far-arm"/><path class="arm-fill far-arm"/>
        <path class="leg near"/><path class="shoe near"/><path class="body-edge"/><path class="body-fill"/><path class="belt"/>
        <g class="head"><path class="paper" d="M97 26c11 0 18 7 18 17s-7 17-18 17-17-7-17-17 6-17 17-17z"/><path class="solid" d="M78 36c0-14 8-23 20-23 11 0 18 8 19 19l10 3c1 2 0 3-2 3z"/>
          <path class="calm" d="M101 44c0-6 9-6 9 0s-9 6-9 0zM101 43l-13-2M106 53c3 1 5 0 6-2"/><path class="dizzy" d="M92 40l7 7M99 40l-7 7M105 40l7 7M112 40l-7 7M99 54c3-3 5 2 9-1"/></g>
        <g class="tool" data-t="wrench"><path class="thick" d="M-4 0h17"/><path class="solid" d="M12-4c4-6 11-6 14-2l-8 3 0 6 8 3c-3 4-10 4-14-2z"/></g>
        <g class="tool" data-t="driver"><path class="fat" d="M-5 0h11"/><path d="M8 0h18"/></g>
        <g class="tool" data-t="crimper"><path class="thick" d="M-5-4l18 4M-5 7l18-6"/><path class="solid" d="M12-7l13 1 0 4-6 2 6 2 0 5-13 0z"/></g>
        <g class="tool" data-t="torch"><path class="solid" d="M-5-4l14 0 7-5 0 18-7-5-14 0z"/></g>
        <g class="tool" data-t="net"><path class="thick" d="M-6 0h26"/><path class="paper" d="M20-13c12-2 22 4 22 13s-10 15-22 13z"/><path d="M27-12v24M34-9v18M21-5h19M21 5h19"/></g>
        <g class="tool level" data-t="laptop"><path class="paper" d="M-3-18l27-1 0 19-27 1z"/><path class="solid" d="M-7 1l35-1 0 5-35 1z"/><path d="M3-13l5 4-5 4M12-5h6"/></g>
        <g class="tool level" data-t="tester"><path class="paper" d="M-4-16l18 0 0 28-18 0z"/><g class="pins"><circle cx="1" cy="-10" r="2"/><circle cx="9" cy="-10" r="2"/><circle cx="1" cy="-3" r="2"/><circle cx="9" cy="-3" r="2"/><circle cx="1" cy="4" r="2"/><circle cx="9" cy="4" r="2"/></g><path d="M14 8c12 2 8 10 22 8"/></g>
        <g class="tool level" data-t="meter"><path class="paper" d="M-5-16l20 0 0 28-20 0z"/><path class="solid" d="M-1-12l12 0 0 7-12 0z"/><path d="M5 1l4 5M15 2c10-6 10 4 22-1M15 8c12 0 10 8 22 5"/></g>
        <g class="tool level" data-t="lens"><path class="thick" d="M-2 2l8-6"/><circle class="paper" cx="16" cy="-11" r="11"/><path d="M11-13c1-3 3-4 5-4"/></g>
        <g class="tool level" data-t="spray"><path class="solid" d="M-8-2l14-1 0 27-14 1z"/><path class="thick" d="M-2-4v-5"/><path d="M0-9c8-3 10 7 22 6M22-7v8"/></g>
        <path class="near-arm arm-edge"/><path class="near-arm arm-fill"/>
      </g>
      <g class="ladder"><path d="M-13 0L-9 -78M13 0L9 -78M-12 -12h24M-11 -27h22M-11 -42h22M-10 -57h20M-9 -70h18"/></g>
      <path class="lead"/><g class="devices"></g>
      <g class="flame"><path d="M-24 0c-14-20 4-28-4-46 12 4 14 12 14 18 6-8 4-22 14-32 0 14 12 18 10 32 6-4 6-10 6-14 12 14 14 32 4 42z"/><path d="M-9 0c-6-10 2-14 4-22 8 6 14 14 8 22z"/></g>
      <path class="gas"/><path class="waves"/><path class="bolt hot"/>
      <path class="sparks hot"/><g class="stars">${star.repeat(4)}</g>
      <g class="scuffle"><path class="paper" d="M-52 6c-20-8-16-34 4-34-4-24 24-34 36-18 10-20 40-14 38 8 22-6 36 18 20 32 14 14-2 36-20 28-6 20-34 20-40 4-14 14-40 4-38-20z"/><path d="M-26-8c12-16 34-8 28 6s-26 6-18-4M14 10c10-12 26-2 18 8M-62-24l-12-8M58-28l12-9M64 14l14 4M-58 22l-14 6"/></g>
      <g class="puffs"></g><path class="dark" fill-rule="evenodd"/>
    </g>
    <text class="say" x="28" y="28"></text><g class="term"><rect x="24" y="10" width="282" height="42" rx="6"/><text x="33" y="27"></text><text class="answer" x="33" y="44"></text></g>
    <text class="alert">!</text></svg>`;

  const $ = s => box.querySelector(s), svg = $("svg"), stage = $(".stage"), guyEl = $(".guy"), say = $(".say");
  const show = (s, on) => $(s).style.display = on ? "" : "none";

  // ---- What breaks, and what an engineer really does about it ----
  // Each step: [tool, what is happening, seconds] or, on the laptop, ["laptop", command, seconds, answer, good?]
  const GEAR = {
    power: '<path class="o" d="M26 26V11M38 26V11M32 51c0 9 12 1 13 9"/><path d="M19 26l26 0 0 13c0 8-6 12-13 12s-13-4-13-12z" class="k"/>',
    ups: '<path d="M9 19l46-1 0 39-46 1z"/><path d="M16 11l10 0 0 8-10 0zM38 11l10 0 0 7-10 0zM35 25l-13 15 9 0-3 13 14-17-9 0 4-11z" class="k"/>',
    panel: '<path d="M4 22l56-1 0 25-56 1z"/><path d="M10 29l7 0 0 8-7 0zM22 29l7 0 0 8-7 0zM34 29l7 0 0 8-7 0zM46 29l7 0 0 8-7 0z" class="k"/><path class="o" d="M13 37c0 12 13 8 12 21M37 37c0 10-8 10-8 21M50 37c1 11-11 9-11 21"/>',
    rack: '<path d="M13 3l38-1 0 55-38 1z"/><path d="M13 3l38-1 0 8-38 1z" class="k"/><path d="M19 17h26v8H19zM19 30h26v8H19zM19 43h26v8H19zM24 21h9M24 34h9M24 47h9"/><circle cx="40" cy="21" r="1.500" class="k"/><circle cx="40" cy="34" r="1.500" class="k"/><circle cx="40" cy="47" r="1.500" class="k"/>',
    ap: '<path d="M8 36c1-13 47-13 48 0l-3 9-42 0z"/><circle cx="32" cy="35" r="4" class="k"/><path class="o" d="M20 52c7 6 17 6 24 0M13 58c11 9 27 9 38 0"/>',
    modem: '<path d="M7 36l50-1 0 21-50 1z"/><path class="o" d="M15 35l-3-22M49 35l3-22M36 46h13"/><circle cx="16" cy="46" r="2.500" class="k"/><circle cx="25" cy="46" r="2.500" class="k"/>'
  };
  const KIT = {
    router: ["Router", [["laptop", "show ip bgp summary", 2.1, "10.0.0.2   Idle"], ["laptop", "neighbor 10.0.0.2 remote-as 65002", 2.4, "10.0.0.2   Established", true]]],
    firewall: ["Firewall", [["laptop", "packet-tracer input outside tcp ...", 2.3, "Action: drop, rule 2"], ["laptop", "access-list OUT permit tcp ... eq 443", 2.4, "Action: allow", true]]],
    server: ["Server", [["driver", "Swapping the burnt power supply", 1.7], ["laptop", "ping 10.0.0.20", 1.7, "Reply in 1 ms", true]]],
    rj45: ["RJ45 plug", [["tester", "Cable tester: pin 3 is open", 1.6], ["crimper", "Crimping on a new plug", 1.7], ["tester", "Cable tester: all 8 pins pass", 1.5]]],
    switch: ["Switch", [["laptop", "show interfaces Gi0/1", 2, "CRC errors: 4182"], ["driver", "Swapping the bad transceiver", 1.5], ["laptop", "show interfaces Gi0/1", 1.9, "CRC errors: 0", true]]],
    tunnel: ["VPN tunnel", [["laptop", "show crypto ikev2 sa", 2, "no proposal chosen"], ["laptop", "encryption aes-256", 2, "Both ends match. Tunnel up", true]]],
    cloud: ["Cloud route", [["laptop", "aws ec2 describe-route-tables", 2.2, "0.0.0.0/0 is missing"], ["laptop", "aws ec2 create-route ...", 2.1, "Return: true", true]]],
    book: ["DNS", [["laptop", "dig example.com", 1.9, "status: SERVFAIL"], ["laptop", "systemctl restart named", 2, "status: NOERROR", true]]],
    cable: ["Fibre", [["meter", "Light meter: -31 dBm, too weak", 1.6], ["lens", "Dirt on the tip. Cleaning it", 1.7], ["meter", "Light meter: -8 dBm, good", 1.4]]],
    panel: ["Patch panel", [["tester", "Tracing the cable to port 12", 1.7], ["driver", "Punching the wires back in", 1.6], ["tester", "Port 12: link is up", 1.3]]],
    rack: ["Rack server", [["laptop", "show environment", 1.9, "Fan 2: failed"], ["driver", "Sliding in a new fan", 1.6], ["laptop", "show environment", 1.8, "Fan 2: OK, 24 C", true]]],
    database: ["Storage", [["laptop", "cat /proc/mdstat", 1.9, "disk 2 failed  [U_]"], ["driver", "Swapping the failed disk", 1.6], ["laptop", "cat /proc/mdstat", 1.8, "rebuilt  [UU]", true]]],
    modem: ["Modem", [["press", "Turning it off...", 1.2], ["press", "...and on again", 1.2]]]
  };

  // ---- Poses. Angles are from straight down; positive swings forward. ----
  const run = p => {
    const leg = q => { const t = 6 + 46 * Math.sin(q); return [t, t - 18 - 62 * Math.max(0, Math.cos(q))]; };
    const [t1, s1] = leg(p), [t2, s2] = leg(p + Math.PI), swing = 46 * Math.sin(p);
    return { lean: 15, head: 0, t1, s1, t2, s2, u1: -swing, f1: -swing + 85, u2: swing, f2: swing + 85, hop: 5 * Math.abs(Math.cos(p)) };
  };
  const stand = { lean: 2, head: 0, t1: 10, s1: 0, t2: -10, s2: -14, u1: 12, f1: 30, u2: -10, f2: 8, hop: 0 };
  const up = { ...stand, u1: 150, f1: 176, u2: 200, f2: 186 };
  const poses = {
    idle: t => ({ ...stand, u1: 30, f1: 150 + 8 * Math.sin(t * 9), head: 3 * Math.sin(t * 4) }),
    look: () => ({ ...stand, lean: -7, head: -24, u1: 40, f1: 125, u2: -40, f2: -10 }),
    kneel: t => ({ ...stand, lean: 8, head: 6, t1: 86, s1: 2, t2: -4, s2: -86, u1: 62, f1: 90 + 20 * Math.sin(t * 17), u2: 28, f2: 70 }),
    bend: t => ({ ...stand, lean: 20, head: 6, u1: 40, f1: 78 + 22 * Math.sin(t * 17), u2: 34, f2: 74 }),
    cheer: t => ({ ...up, lean: -4, head: -10, hop: 9 * Math.abs(Math.sin(t * 10)) }),
    dazed: t => ({ ...stand, lean: 7 * Math.sin(t * 6), head: 12 * Math.sin(t * 6 + 1), t1: 18, s1: -4, t2: -18, s2: -8, u1: 20, f1: 10, u2: -20, f2: -10 }),
    hold: t => ({ ...up, lean: 5 * Math.sin(t * 7), t1: 20, s1: -6, t2: -20, s2: -4 }),
    skid: () => ({ ...stand, lean: -22, head: 8, t1: 34, s1: 28, t2: 14, s2: 10, u1: 80, f1: 100, u2: 60, f2: 110 }),
    push: t => ({ ...run(t * 12), lean: 30, u1: 78, f1: 88, u2: 72, f2: 84 }),
    wind: () => ({ ...stand, lean: 10, t1: -45, s1: -80, t2: 0, s2: 0, u1: 50, f1: 80, u2: -50, f2: -20 }),
    kick: () => ({ ...stand, lean: -14, t1: 82, s1: 86, t2: -4, s2: -4, u1: -50, f1: -20, u2: 60, f2: 90 }),
    juggle: t => ({ ...stand, lean: 0, head: -14, u1: 48, f1: 100 + 24 * Math.sin(t * 11), u2: -48, f2: -100 + 24 * Math.sin(t * 11) }),
    type: t => ({ ...stand, lean: 7, head: 12, u1: 38, f1: 84, u2: 34, f2: 88 + 9 * Math.sin(t * 24) }),
    check: t => ({ ...stand, lean: 8, head: 8, u1: 42 + 3 * Math.sin(t * 5), f1: 84, u2: 20, f2: 74 }),
    press: t => ({ ...stand, lean: 16, head: 4, u1: 62 + 10 * Math.sin(t * 6), f1: 84 + 8 * Math.sin(t * 6) }),
    aim: t => ({ ...stand, lean: -5, t1: 22, s1: 4, t2: -24, s2: -20, u1: 58, f1: 82 + 5 * Math.sin(t * 9), u2: 34, f2: 70 }),
    torch: t => ({ ...stand, lean: 6, u1: 48, f1: 88 + 9 * Math.sin(t * 5) }),
    creep: t => ({ ...run(t * 6), lean: 8, hop: 0, u1: 48, f1: 88 + 5 * Math.sin(t * 5), u2: -10, f2: 20 }),
    panic: t => ({ ...run(t * 15), lean: 0, u1: 150 + 25 * Math.sin(t * 22), f1: 175 + 25 * Math.sin(t * 22), u2: 210 + 25 * Math.sin(t * 19), f2: 185 + 25 * Math.sin(t * 19) }),
    climb: t => ({ ...stand, lean: 4, t1: 40 + 25 * Math.sin(t * 11), s1: -10, t2: 40 - 25 * Math.sin(t * 11), s2: -10, u1: 110 + 30 * Math.sin(t * 11), f1: 150, u2: 110 - 30 * Math.sin(t * 11), f2: 150 }),
    sit: t => ({ ...stand, lean: -14, head: 8 * Math.sin(t * 6), t1: 86, s1: 84, t2: 78, s2: 86, u1: -30, f1: -12, u2: -36, f2: -20 }),
    zapped: () => ({ ...stand, lean: 0, t1: 38, s1: 20, t2: -38, s2: -20, u1: 118, f1: 100, u2: 242, f2: 260, hop: 8 }),
    swat: () => ({ ...stand, lean: 26, head: 6, t1: 34, s1: -4, t2: -26, s2: -34, u1: 52, f1: 44 }),
    guard: () => ({ ...stand, lean: 12, t1: 30, s1: 0, t2: -28, s2: -32, u1: 66, f1: 92, u2: 58, f2: 90 }),
    tug: t => ({ ...stand, lean: -26 + 6 * Math.sin(t * 12), t1: 40, s1: 30, t2: 4, s2: -6, u1: 70, f1: 88, u2: 62, f2: 86 }),
    leap: () => ({ ...stand, lean: 12, head: -4, t1: 74, s1: 12, t2: -34, s2: -72, u1: 148, f1: 165, u2: 215, f2: 200 }),
    crouch: () => ({ ...stand, lean: 30, head: -14, t1: 76, s1: -34, t2: 52, s2: -52, u1: -40, f1: -20, u2: -55, f2: -35 }),
    perch: t => ({ ...stand, lean: -5, head: 6 * Math.sin(t * .9), t1: 84, s1: 6 + 16 * Math.sin(t * 2.6), t2: 78, s2: 4 - 16 * Math.sin(t * 2.6), u1: -26, f1: -8, u2: -34, f2: -14 }),
    tapping: t => ({ ...stand, head: 7, t1: 16, s1: 4 - 26 * Math.max(0, Math.sin(t * 13)), u1: 62, f1: 112, u2: -48, f2: 40 }),
    reading: t => ({ ...stand, lean: 4, head: 16 * Math.sin(t * 2.2), u1: 42, f1: 100, u2: 30, f2: 92 }),
    knock: t => ({ ...stand, lean: 9, u1: 66, f1: 100 + (t % 1.3 < .8 ? 24 * Math.sin(t * 23) : 30), u2: 0, f2: 20 }),
    dash: t => run(t * 15),
    fed: () => ({ ...stand, lean: 14, head: 20, u1: 4, f1: 2, u2: -4, f2: 0 })
  };

  // ---- The stage ----
  const guy = { x: MID, dir: 1, q: 0, v: 0, pose: poses.idle(0), want: "idle", t: 0, dizzy: 0, top: [MID, 80], hand: [0, 0], lift: 0, tool: null, since: 0 };
  let devices = [], puffs = [], frame = 0, now = 0, jolt = 0, alarm = 0, shade = null, scuffle = false, sparks = null, running = false;
  const fx = { flame: null, spray: false, dark: 0, shown: 0, zap: false, ladder: null, rope: null, waves: null, term: null, plug: null };
  const hold = tool => { if (guy.tool !== tool) { guy.tool = tool; guy.since = 0; } if (tool !== "laptop") fx.term = fx.plug = null; };
  const act = name => { if (guy.want !== name) { guy.want = name; guy.t = 0; } };

  function make(name, label, size = .95) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
    el.innerHTML = (GEAR[name] || ICONS[name]) + '<path class="hot flick" d="M3 10l-7-6M61 10l7-6M32-1v-8"/><path class="tick" d="M23-9l7 7 13-15"/>';
    $(".devices").append(el);
    const d = { el, label, size, x: MID, y: -20, r: 0, q: 0, v: 0, vx: 0, vy: 0, spin: 0, bad: true, free: false, ride: null };
    devices.push(d);
    return d;
  }
  const remove = d => { d.el.remove(); devices = devices.filter(o => o !== d); };
  const tell = (text, bad) => { say.textContent = text; say.classList.toggle("red", !!bad); };
  function dust(x, y = FLOOR) {
    for (const side of [-1, 1]) {
      const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
      el.setAttribute("d", "M0 0c-7-9-17-1-9 4M-16 1c-6-6-13 0-7 3"); el.setAttribute("class", "dust");
      $(".puffs").append(el); puffs.push({ el, x: x + side * 16, y, side, t: 0 });
    }
  }
  const hit = (thing, force) => { thing.q = -force; thing.v = 0; };

  // ---- Small moves the gags are made of. Each "yield" is one picture; it returns the time passed. ----
  function* wait(time, pose) { if (pose) act(pose); for (let t = 0; t < time;) t += yield; }
  function* go(x) {
    if (Math.abs(x - guy.x) < 2) return;
    guy.dir = Math.sign(x - guy.x); running = true; act("run");
    while (guy.x !== x) { const dt = yield; guy.x += guy.dir * Math.min(230 * dt, Math.abs(x - guy.x)); }
    running = false;
  }
  function* drop(d, x, target) {
    d.x = x; d.y = -4; let speed = 60;
    for (;;) {
      const dt = yield, end = target ? target() : FLOOR;
      speed += 1150 * dt; d.y += speed * dt; d.q = Math.min(.32, speed / 1500);
      if (d.y >= end) { d.y = end; break; }
    }
    hit(d, .42); jolt = 5; shade = null;
    if (!target) dust(x);
  }
  function* arc(d, x, y, height, time) {
    const sx = d.x, sy = d.y, turn = Math.sign(x - sx) * 360;
    d.ride = null;
    for (let t = 0; t < 1;) { t = Math.min(1, t + (yield) / time); d.x = sx + (x - sx) * t; d.y = sy + (y - sy) * t - height * 4 * t * (1 - t); d.r = turn * t; }
    d.r = 0; hit(d, .35); dust(x);
  }
  const MOVES = { laptop: "type", tester: "check", meter: "check", lens: "check", press: "press" };
  function* use([tool, words, time, answer, ok], d) {
    hold(tool === "press" ? null : tool); act(MOVES[tool] || (guy.t % .2 < .1 ? "kneel" : "bend"));
    if (tool === "laptop") {
      tell(""); fx.plug = d || null; fx.term = { text: words, answer, ok, t: 0, time };
      yield* wait(time);
      fx.term = null;
    } else {
      tell(words, !/pass|good|up$|safe|out$/.test(words)); sparks = d && !MOVES[tool] ? d : null;
      yield* wait(time); sparks = null;
    }
  }
  function* fix(d, steps) {
    const side = d.x > guy.x ? 1 : -1, spot = d.x - side * 68;
    yield* go(Math.max(26, Math.min(W - 26, spot)));
    guy.dir = side;
    for (const s of steps) yield* use(s, d);
    fx.plug = null; good(d); yield* wait(.5, "cheer");
  }
  function good(d) { d.bad = false; d.q = .3; tell(d.label + " fixed"); }
  const fling = (d, vx, vy) => Object.assign(d, { free: true, ride: null, vx, vy, spin: vx * 1.6 });
  function* kick(d) {
    guy.dir = Math.sign(d.x - guy.x) || 1;
    hold(null); yield* wait(.28, "wind"); act("kick"); yield* wait(.08);
    fling(d, guy.dir * 330, -330); d.q = -.3; jolt = 3; yield* wait(.4);
  }
  // The shadow grows, they look up, everything holds still for a moment... then it lands
  function* onHead(d, force = .5) {
    for (let t = 0; t < .5;) { t += yield; shade = [guy.x, 8 + t * 40]; }
    act("look"); alarm = .5; yield* wait(.5);
    yield* drop(d, guy.x + 3, () => guy.top[1] + 5);
    d.ride = () => [guy.top[0], guy.top[1] + 5];
    hit(guy, force); jolt = 8; dust(guy.x);
  }

  // ---- The gags ----
  function* landing(name) {
    const d = make(name, KIT[name][0]);
    yield* wait(.4, "idle");
    guy.dir = 1; yield* drop(d, 262); tell(d.label + " down", true);
    guy.q = .28; alarm = .45; yield* wait(.45, "look");
    yield* fix(d, KIT[name][1]); yield* kick(d); yield* go(MID);
  }
  function* bonk(name) {
    const d = make(name, KIT[name][0]);
    yield* wait(.3, "idle"); yield* onHead(d); tell(d.label + " down", true);
    guy.dizzy = 1.3; yield* wait(1.3, "dazed");
    act("hold"); yield* wait(.25); hit(guy, -.2);
    const side = guy.x > W / 2 ? -1 : 1; guy.dir = side;
    yield* arc(d, guy.x + side * 74, FLOOR, 26, .45); yield* fix(d, KIT[name][1]);
    d.q = -.4; hold(null); yield* wait(.15); fling(d, 0, -800); d.spin = 0; dust(d.x); yield* wait(.4, "look"); yield* go(MID);
  }
  function* shove(name) {
    const d = make(name, KIT[name][0]);
    guy.dir = 1; d.y = FLOOR; d.x = -30; act("idle"); yield* wait(.4);
    while (d.x < guy.x - 40) d.x += 420 * (yield);
    tell(d.label + " down", true); jolt = 6; d.q = .2; hit(guy, .2); guy.dir = -1; act("skid");
    for (let v = 260; v > 10;) { const dt = yield; guy.x = Math.min(W - 40, guy.x + v * dt); d.x = guy.x - 42; v *= .87; if (frame % 4 === 0) dust(guy.x + 8); }
    yield* wait(.25); act("push");
    for (let t = 0; t < .9;) { const dt = yield; t += dt; guy.x -= 85 * dt; d.x = guy.x - 50; }
    yield* fix(d, KIT[name][1]); hold(null); guy.dir = -1; act("push");
    while (d.x > -34) { const dt = yield; const goal = d.x + 50; guy.x += (goal - guy.x) * .5; d.x -= 210 * dt; }
    remove(d); yield* go(MID);
  }

  // Packet loss: watch letters fall out of the stream, ping, trace, change the cable, ping again
  function* packets() {
    let n = 0, next = 0, losing = true;
    const stream = [], flow = dt => {
      if ((next -= dt) < 0) { next = .42; const d = make("envelope", "", .42); d.x = -16; d.y = 82; d.lost = losing && n % 4 === 1; d.bad = false; d.quiet = d.plain = true; n++; stream.push(d); }
      for (const d of [...stream]) {
        if (!d.free) { d.x += 175 * dt; d.y = 80 + 3 * Math.sin(now * 9 + d.x / 20); }
        if (d.lost && d.x > 96 && !d.free) { d.bad = true; d.quiet = d.plain = false; fling(d, 40, -60); }
        if (!d.free && d.x > W + 20) remove(d);
        if (!devices.includes(d)) stream.splice(stream.indexOf(d), 1);
      }
    };
    const during = function* (move) { for (let r = move.next(); !r.done;) { const dt = yield; flow(dt); r = move.next(dt); } };
    guy.dir = -1; tell("Packets are going missing", true); alarm = .5;
    yield* during(wait(2.2, "look")); guy.dir = 1;
    yield* during(use(["laptop", "ping 10.0.0.9", 2.2, "25% packet loss"]));
    yield* during(use(["laptop", "mtr 10.0.0.9", 2.3, "hop 3: 25% loss starts here"]));
    hold(null); const d = make("broken", "Hop 3 cable");
    yield* during(drop(d, 262)); yield* during(fix(d, [["tester", "Cable tester: hop 3 cable is broken", 1.4], ["crimper", "Fitting a new cable", 1.6]]));
    losing = false; hold(null);
    yield* during(kick(d)); yield* during(use(["laptop", "ping 10.0.0.9", 2.6, "0% packet loss", true]));
    tell("Every packet arrives"); hold(null); yield* during(wait(1, "cheer"));
    stream.forEach(o => { if (!o.free) fling(o, 340, -80); }); yield* go(MID);
  }
  // The one that was fixed first comes back
  function* boomerang() {
    const d = make("router", "Router");
    tell("All quiet..."); guy.dir = -1; yield* wait(1, "idle");
    d.x = W + 30; d.y = 122;
    while (d.x > guy.x + 24) { const dt = yield; d.x -= 480 * dt; d.r -= 900 * dt; }
    tell("Router down, again", true); jolt = 8; hit(guy, .35); guy.dizzy = .9; act("dazed");
    yield* arc(d, 262, FLOOR, 50, .5); yield* wait(.5); guy.dir = 1; yield* wait(.7, "fed");
    yield* fix(d, [["laptop", "show version", 2, "Restarted by: bug in 15.2"], ["laptop", "copy tftp: flash:   (new version)", 2.3, "Upgrade done. Uptime: 1 minute", true]]); yield* kick(d); yield* go(MID);
  }
  function* fire() {
    const d = make("server", "Server");
    guy.dir = 1; yield* wait(.3, "idle"); yield* drop(d, 262); tell("Server on fire!", true); alarm = .5; guy.q = .3;
    fx.flame = { d, s: .1 }; act("panic");
    for (let t = 0; t < 1.1;) { const dt = yield; t += dt; fx.flame.s = Math.min(1, fx.flame.s + dt * 1.3); guy.x = MID + 16 * Math.sin(t * 9); guy.dir = Math.cos(t * 9) > 0 ? 1 : -1; }
    guy.dir = 1; tell("Power off, then the gas extinguisher", true); hold("spray"); yield* wait(.5, "aim"); fx.spray = true;
    while (fx.flame.s > .05) fx.flame.s -= .55 * (yield);
    fx.flame = null; yield* wait(.3); fx.spray = false;
    yield* fix(d, KIT.server[1]); yield* kick(d); yield* go(MID);
  }
  // Up the ladder to an access point, until the ladder goes
  function* ladder() {
    const d = make("ap", "Wi-Fi", .8); d.x = 232; d.y = -20; d.quiet = true;
    guy.dir = 1; while (d.y < 104) { const dt = yield; d.y += 190 * dt; }
    tell("Wi-Fi is slow", true); alarm = .5; yield* wait(.5, "look");
    yield* use(["meter", "Wi-Fi scanner: channel 6 is crowded", 1.8]); hold(null);
    fx.ladder = { x: 178, y: -80, r: 0, v: 0 }; while (fx.ladder.y < 0) fx.ladder.y = Math.min(0, fx.ladder.y + 420 * (yield)); jolt = 3; dust(178);
    yield* go(178); guy.dir = 1; act("climb"); while (guy.lift < 30) guy.lift += 42 * (yield);
    yield* use(["laptop", "channel 11", 2, "signal: -52 dBm, strong", true]); good(d); hold(null);
    act("panic"); fx.ladder.v = 60; alarm = .5; tell("Wi-Fi fixed. Wait, the ladder..."); yield* wait(.55);
    act("panic"); for (let v = 0; guy.lift > 0;) { const dt = yield; v += 900 * dt; guy.lift = Math.max(0, guy.lift - v * dt); }
    hit(guy, .55); jolt = 8; dust(guy.x); guy.dizzy = 1; yield* wait(1, "sit"); fx.ladder = null;
    while (d.y > -20) d.y -= 260 * (yield); remove(d); yield* go(MID);
  }
  function* zap() {
    const d = make("ups", "Battery backup");
    guy.dir = 1; yield* wait(.3, "idle"); yield* drop(d, 262); tell("Battery backup down", true); yield* wait(.4, "look");
    yield* go(204); guy.dir = 1; yield* use(["meter", "Measuring the voltage", 1]);
    tell("Still live!", true); fx.zap = true; act("zapped"); jolt = 9;
    for (let t = 0; t < .8;) { t += yield; jolt = 4; }
    fx.zap = false; dust(guy.x, FLOOR - 92); guy.dizzy = 1; yield* wait(1, "dazed");
    yield* fix(d, [["press", "Isolating the power first", 1.2], ["meter", "Multimeter: 0 volts, safe now", 1.3], ["driver", "Fitting a new battery", 1.5], ["meter", "Multimeter: 230 volts out", 1.2]]);
    yield* kick(d); yield* go(MID);
  }
  function* bug() {
    const d = make("bug", "Bug", .6); d.y = FLOOR; d.x = -20; d.quiet = true;
    tell("There is a bug in the config", true); guy.dir = -1; alarm = .5; yield* wait(.4, "look"); hold("net");
    for (const goal of [292, 40, 250]) {
      const way = Math.sign(goal - d.x); d.r = way * 80; running = true; act("run");
      while ((goal - d.x) * way > 0) { const dt = yield; d.x += way * 270 * dt; const gap = d.x - way * 70 - guy.x; guy.dir = Math.sign(gap) || 1; guy.x = Math.max(24, Math.min(W - 24, guy.x + guy.dir * Math.min(Math.abs(gap), 235 * dt))); }
    }
    running = false; guy.dir = Math.sign(d.x - guy.x); yield* go(d.x - guy.dir * 44); guy.dir = Math.sign(d.x - guy.x);
    yield* wait(.2, "wind"); act("swat"); yield* wait(.15); jolt = 5; dust(d.x); d.q = -.4; d.bad = false; tell("Bug caught"); yield* wait(.6);
    yield* use(["laptop", "show run | compare", 2, "1 typo found, line 42"]); yield* use(["laptop", "commit", 1.6, "commit complete", true]);
    hold(null); yield* kick(d); yield* go(MID);
  }
  // Hold up the shield, read the log, then block the address
  function* attack() {
    const foe = make("attacker", "Attacker"); foe.y = FLOOR; foe.x = W + 40; foe.quiet = true;
    yield* go(96); guy.dir = 1; act("idle"); while (foe.x > 276) foe.x -= 190 * (yield); tell("Attacker!", true); alarm = .5; yield* wait(.4, "look");
    let shield = null;
    for (let i = 0; i < 4; i++) {
      const shot = make("bug", "", .36); shot.quiet = true; foe.q = .2;
      if (i === 1) { shield = make("shield", "", .8); shield.bad = false; shield.quiet = shield.plain = true; shield.ride = () => [guy.x + 34, FLOOR - 22]; act("guard"); }
      const end = guy.x + (shield ? 52 : 6);
      for (let t = 0; t < 1;) { t = Math.min(1, t + (yield) / .42); shot.x = 250 + (end - 250) * t; shot.y = 142 - 30 * 4 * t * (1 - t) - 16 * t; shot.r -= 40; }
      jolt = 4; if (shield) { shield.q = .15; fling(shot, 260, -260); } else { hit(guy, .3); guy.dizzy = .6; fling(shot, -80, -200); yield* wait(.6, "dazed"); }
    }
    remove(shield); yield* use(["laptop", "show log", 1.9, "900 bad logins from 203.0.113.9"]);
    yield* use(["laptop", "deny ip host 203.0.113.9 any", 2.1, "rule added", true]);
    const lock = make("lock", "", .7); lock.bad = false; lock.plain = true; yield* drop(lock, 276, () => FLOOR - 40); hit(foe, .5); dust(276); foe.bad = false; tell("Attacker blocked"); hold(null);
    lock.ride = () => [foe.x, foe.y - 40]; yield* wait(.8, "cheer"); while (foe.x < W + 40) foe.x += 260 * (yield); remove(lock); remove(foe); yield* go(MID);
  }
  function* blackout() {
    tell("Power cut!", true); jolt = 4; fx.dark = .78; act("look"); yield* wait(.7);
    const d = make("power", "Power"); d.x = 278; d.y = FLOOR; d.quiet = true;
    hold("torch"); act("torch"); tell("Following the power cable...", true);
    for (const goal of [84, 218]) { guy.dir = Math.sign(goal - guy.x); while (Math.abs(goal - guy.x) > 2) { const dt = yield; act("creep"); guy.x += guy.dir * Math.min(95 * dt, Math.abs(goal - guy.x)); } act("torch"); yield* wait(.4); }
    tell("Found it. Someone unplugged it", true); alarm = .4; yield* wait(1); hold(null); act("press"); tell("Plugging it back in", true); yield* wait(.8);
    fx.dark = 0; good(d); jolt = 4; tell("Power is back"); yield* wait(.9, "cheer"); yield* kick(d); yield* go(MID);
  }
  // Pull a stuck cable until it lets go
  function* tug() {
    guy.dir = 1; yield* go(196); guy.dir = 1; act("tug"); tell("Pulling a new cable through", true); fx.rope = "wall";
    for (let i = 0; i < 4; i++) { for (let t = 0; t < .5;) { const dt = yield; t += dt; guy.x += (t < .25 ? -92 : 40) * dt; if (t < .1) dust(guy.x - 6); } }
    yield* wait(.3); fx.rope = null; const d = make("rj45", "RJ45 plug", .8); d.x = W + 20; d.y = 140; tell("Too hard!", true);
    while (d.x > guy.x + 14) { const dt = yield; d.x -= 620 * dt; d.r -= 700 * dt; }
    hit(guy, .5); jolt = 9; guy.dizzy = 1; act("sit"); yield* arc(d, guy.x + 74, FLOOR, 44, .5); yield* wait(.8);
    yield* fix(d, KIT.rj45[1]); yield* kick(d); yield* go(MID);
  }
  function* aim() {
    const d = make("dish", "Dish"); guy.dir = 1; yield* wait(.3, "idle"); yield* drop(d, 258); tell("No signal", true); yield* wait(.4, "look");
    yield* go(196); guy.dir = 1; hold("wrench"); act("bend"); sparks = d; d.quiet = true;
    for (let t = 0; t < 2.6;) { t += yield; const k = Math.min(1, t / 2.4); d.r = -48 * (1 - k) + 7 * Math.sin(t * 8) * (1 - k); fx.waves = [d, Math.floor(k * 3.99)]; tell(`Turning the dish: signal ${Math.round(k * 9) * 11}%`, k < .7); }
    sparks = null; d.r = 0; good(d); yield* wait(.7, "cheer"); fx.waves = null; yield* kick(d); yield* go(MID);
  }
  function* pile() {
    const a = make("switch", "Switch", TINY), b = make("cloud", "Cloud", TINY);
    yield* onHead(a, .25); tell("Switch down", true); yield* wait(.5, "hold");
    yield* drop(b, guy.x, () => a.y - 33); b.ride = () => [a.x + 4 * Math.sin(now * 7), a.y - 33]; hit(guy, .3);
    tell("Cloud down too", true); yield* wait(.9, "hold");
    const c = make("database", "Storage");
    alarm = .4; shade = [guy.x, 34]; yield* wait(.4); yield* drop(c, guy.x, () => b.y - 30);
    tell("Everything down!", true); jolt = 12; hit(guy, .6); scuffle = true;
    [a, b, c].forEach(d => { d.el.style.display = "none"; d.ride = null; });
    for (let t = 0; t < 1.9;) { t += yield; if (frame % 5 === 0) { jolt = 3; dust(guy.x + (Math.random() - .5) * 90); } }
    scuffle = false; dust(guy.x); jolt = 5; tell("All fixed. Time for tea");
    [a, b, c].forEach((d, i) => { Object.assign(d, { size: .78, x: [64, 232, 284][i], y: FLOOR, r: 0, bad: false, q: .4 }); d.el.style.display = ""; });
    guy.q = .3; yield* wait(1.5, "cheer");
    fling(a, -360, -260); yield* wait(.15); fling(b, 360, -260); yield* wait(.15); fling(c, 360, -300); yield* wait(.5, "idle");
  }
  function* story() {
    const extra = [["tunnel", "cloud"], ["cable", "switch"], ["book", "database"]];
    for (let round = 0; ; round++) {
      const [falls, lands] = extra[round % extra.length];
      yield* landing("router"); yield* fire(); yield* packets(); yield* ladder(); yield* bonk("firewall"); yield* zap();
      yield* bug(); yield* attack(); yield* boomerang(); yield* tug(); yield* blackout(); yield* landing("modem");
      yield* shove("rack"); yield* aim(); yield* bonk(lands); yield* landing("panel"); yield* landing(falls); yield* pile();
    }
  }

  // ---- One picture ----
  const spring = (o, dt) => { for (let i = 0; i < 3; i++) { o.v += (-420 * o.q - 15 * o.v) * dt / 3; o.q += o.v * dt / 3; } };
  function step(dt) {
    now += dt; guy.t += dt; guy.since += dt; if (fx.term) fx.term.t += dt; fx.shown += (fx.dark - fx.shown) * .4; if (fx.ladder && fx.ladder.v) { fx.ladder.v += 260 * dt; fx.ladder.r -= fx.ladder.v * dt; } alarm -= dt; guy.dizzy -= dt; jolt *= .72;
    if (trip) { if (trip.next(dt).done) arrived(); } else tale.next(dt);
    spring(guy, dt);
    if (!saved) for (const d of [...devices]) {
      spring(d, dt);
      if (d.ride) [d.x, d.y] = d.ride();
      if (!d.free) continue;
      d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.r += d.spin * dt;
      if (d.x < -50 || d.x > W + 50 || d.y < -30 || d.y > 290) remove(d);
    }
    for (const p of puffs) { p.t += dt; p.x += p.side * 60 * dt; p.y -= 14 * dt; }
    puffs = puffs.filter(p => p.t < .4 || (p.el.remove(), false));
    const want = running ? run(now * 13.5) : poses[guy.want] ? poses[guy.want](guy.t) : poses.idle(guy.t);
    for (const key in want) guy.pose[key] += (want[key] - guy.pose[key]) * (running ? .7 : .5);
  }

  const reach = ([px, py], angle, length) => { const a = angle * Math.PI / 180; return [px + length * Math.sin(a), py + length * Math.cos(a)]; };
  const line = (...points) => "M" + points.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L");
  const put = (s, d) => box.querySelectorAll(s).forEach(el => el.setAttribute("d", d));

  function draw() {
    const p = guy.pose, legs = [[p.t1, p.s1], [p.t2, p.s2]].map(([t, s]) => { const knee = reach([0, 0], t, 20); return { knee, foot: reach(knee, s, 20), s }; });
    const hipY = -Math.max(...legs.flatMap(l => [l.knee[1] + 1, l.foot[1]])) - 3 - p.hop, hip = [0, hipY], lift = ([a, b]) => [a, b + hipY];
    legs.forEach((l, i) => {
      const side = i ? ".far" : ".near", foot = lift(l.foot);
      put(".leg" + side, line(hip, lift(l.knee), foot)); put(".shoe" + side, line(foot, reach(foot, l.s + 82, 8)));
    });
    const spine = length => reach(hip, 180 - p.lean, length), neck = spine(36), shoulder = spine(29);
    put(".body-edge", line(spine(5), spine(27))); put(".body-fill", line(spine(5), spine(27)));
    put(".belt", line(reach(spine(3), 90 - p.lean, 10), reach(spine(3), 270 - p.lean, 10)));
    const hands = [[p.u1, p.f1, ".near-arm"], [p.u2, p.f2, ".far-arm"]].map(([u, f, name]) => { const elbow = reach(shoulder, u, 17), hand = reach(elbow, f, 17); put(name, line(shoulder, elbow, hand)); return hand; });
    $(".head").setAttribute("transform", `translate(${neck[0]} ${neck[1]}) rotate(${p.head + p.lean * .4}) translate(-96 -60)`);

    const sy = SIZE * Math.max(.35, 1 + guy.q), sx = SIZE * (1 - guy.q * .7);
    guyEl.setAttribute("transform", `translate(${(guy.x + (fx.zap ? (frame % 2 ? 3 : -3) : 0)).toFixed(1)} ${(FLOOR - guy.lift).toFixed(1)}) scale(${(guy.dir * sx).toFixed(3)} ${sy.toFixed(3)})`);
    const crown = reach(neck, 180 - p.head - p.lean * .4, 47);
    guy.top = [guy.x + guy.dir * crown[0] * sx, FLOOR - guy.lift + crown[1] * sy];
    guy.hand = [guy.x + guy.dir * hands[0][0] * sx, FLOOR - guy.lift + hands[0][1] * sy];

    const working = !!sparks;
    box.querySelectorAll(".tool").forEach(el => {
      const on = el.dataset.t === guy.tool;
      el.style.display = on ? "" : "none";
      if (!on) return;
      // Out of the pocket: it starts at the belt, small, and jumps into the hand
      const k = Math.min(1, guy.since / .3), grow = .2 + .8 * k + .35 * Math.sin(k * Math.PI), from = spine(4), arch = -26 * Math.sin(k * Math.PI);
      const px = from[0] + (hands[0][0] - from[0]) * k, py = from[1] + (hands[0][1] - from[1]) * k + arch;
      el.setAttribute("transform", `translate(${px} ${py}) rotate(${(el.classList.contains("level") ? 0 : 90 - p.f1) + (1 - k) * -200}) scale(${grow})`);
    });
    if (guy.tool === "tester") [...$(".pins").children].forEach((el, i) => el.classList.toggle("lit", i <= Math.floor(guy.t * 6) % 8));
    show(".ladder", !!fx.ladder); if (fx.ladder) $(".ladder").setAttribute("transform", `translate(${fx.ladder.x} ${FLOOR + fx.ladder.y}) rotate(${Math.max(-88, fx.ladder.r)})`);
    const [hx, hy] = guy.hand, lead = fx.rope ? `M${hx} ${hy}Q${(hx + W) / 2} ${hy + 5 * Math.sin(now * 30)} ${W + 20} 128` : fx.plug && guy.since > .3 ? `M${hx + guy.dir * 20} ${hy + 3}q${guy.dir * 8} 22 ${fx.plug.x - guy.dir * 16 - hx - guy.dir * 20} ${FLOOR - 16 - hy}` : "";
    put(".lead", lead);
    show(".flame", !!fx.flame); if (fx.flame) $(".flame").setAttribute("transform", `translate(${fx.flame.d.x} ${FLOOR - 26}) scale(${(frame % 6 < 3 ? 1 : -1) * fx.flame.s * 1.1} ${fx.flame.s * (1.05 + .15 * Math.sin(now * 25))})`);
    let gas = "";
    if (fx.spray) for (let i = 0; i < 9; i++) { const k = (i / 9 + now * 2.2) % 1, gx = hx + 20 + (250 - hx) * k, gy = hy - 2 + 22 * k + (i % 3 - 1) * 20 * k, s = 2 + 7 * k; gas += `M${gx - s} ${gy}a${s} ${s} 0 1 0 ${2 * s} 0a${s} ${s} 0 1 0 ${-2 * s} 0`; }
    put(".gas", gas);
    let waves = "";
    if (fx.waves) for (let i = 0; i < fx.waves[1]; i++) waves += `M${fx.waves[0].x + 16 + i * 9} ${118 - i * 9}q${11 + i * 3} ${3 + i} ${13 + i * 4} ${15 + i * 5}`;
    put(".waves", waves);
    put(".bolt", fx.zap ? [-1, 1].map(s => `M${guy.x + s * 34} ${72 + frame % 3 * 6}l${s * 10} 10 ${s * -6} 5 ${s * 13} 13M${guy.x + s * 30} ${128 - frame % 3 * 5}l${s * 12} 5 ${s * -4} 7 ${s * 14} 8`).join("") + `M${hx + 16} ${hy}l10-7 2 10 14-8` : "");
    show(".dark", fx.shown > .02); say.classList.toggle("night", fx.shown > .4);
    if (fx.shown > .02) { const s = guy.dir, a = (p.f1 - 88) * .9; $(".dark").style.fillOpacity = fx.shown; put(".dark", `M-10-10H${W + 10}V220H-10z` + (guy.tool === "torch" ? `M${hx + s * 12} ${hy - 6}L${hx + s * 170} ${hy - 44 - a}V${hy + 62 - a}L${hx + s * 12} ${hy + 6}z` : "")); }
    const term = fx.term && guy.since > .25 ? fx.term : null;
    show(".term", !!term);
    if (term) {
      const typed = Math.floor(term.t / (term.time * .45) * term.text.length), [cmd, out] = box.querySelectorAll(".term text"), done = typed >= term.text.length + 2;
      cmd.textContent = "> " + term.text.slice(0, typed) + (!done && typed ? "_" : "");
      out.textContent = done ? term.answer : ""; out.classList.toggle("red", !term.ok);
    }
    show(".rush", running && frame % 6 < 4);
    show(".calm", guy.dizzy <= 0); show(".dizzy", guy.dizzy > 0); show(".stars", guy.dizzy > 0);
    [...$(".stars").children].forEach((el, i) => { const a = now * 6 + i * Math.PI / 2, high = devices.some(d => d.ride) ? 26 : -4; el.setAttribute("transform", `translate(${guy.top[0] + 34 * Math.cos(a)} ${guy.top[1] + high + 8 * Math.sin(a)}) scale(${.8 + .25 * Math.sin(a)})`); });
    show(".sparks", working && frame % 6 < 3);
    if (working) { const s = guy.x + guy.dir * 48, h = FLOOR - 40; put(".sparks", `M${s} ${h - 12}l${guy.dir * -3} -9M${s + guy.dir * 8} ${h - 10}l${guy.dir * 5} -8M${s} ${h + 12}l${guy.dir * -4} 8`); }

    for (const d of devices) {
      const shake = d.bad && !d.quiet && !d.free && !d.ride && d.y === FLOOR ? (frame % 4 < 2 ? 3 : -3) : 0;
      d.el.setAttribute("transform", `translate(${d.x.toFixed(1)} ${d.y.toFixed(1)}) scale(${(d.size * (1 - d.q * .7)).toFixed(3)} ${(d.size * (1 + d.q)).toFixed(3)}) translate(0 -26) rotate(${(d.r + shake).toFixed(1)}) translate(-32 -32)`);
      d.el.setAttribute("class", (d.bad ? "bad" : "fine") + (d.plain ? " plain" : ""));
    }
    for (const q of puffs) q.el.setAttribute("transform", `translate(${q.x} ${q.y}) scale(${-q.side * (1 + q.t)} ${1 + q.t})`);
    show(".shadow", !!shade);
    if (shade) { $(".shadow").setAttribute("cx", shade[0]); $(".shadow").setAttribute("rx", shade[1]); }
    show(".scuffle", scuffle); guyEl.style.visibility = scuffle ? "hidden" : "";
    if (scuffle) $(".scuffle").setAttribute("transform", `translate(${guy.x} ${FLOOR - 50}) rotate(${Math.floor(frame / 3) * 67}) scale(${1.05 + .1 * Math.sin(now * 20)})`);
    show(".alert", alarm > 0);
    $(".alert").setAttribute("x", guy.x - guy.dir * 34); $(".alert").setAttribute("y", 104 - guy.lift);
    if (frame % 5 === 0) stage.setAttribute("filter", `url(#ink-${frame / 5 % 3})`);
    svg.style.transform = jolt > .4 ? `translate(${((Math.random() - .5) * jolt).toFixed(1)}px, ${((Math.random() - .3) * jolt).toFixed(1)}px)` : "";
    if (trip) carry();
    frame++;
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const d = make("router", "Router"); hold("wrench"); guy.since = 1; d.x = 218; d.y = FLOOR; d.bad = false; guy.pose = poses.kneel(0); sparks = d; tell("Router fixed"); frame = 5; draw();
    return;
  }
  // ---- Leaving the frame: the same engineer goes to a device, to the problem cards, or into a pop-up, and comes back ----
  const layer = document.createElement("div"), runner = document.createElement("div");
  layer.className = "roam"; runner.className = "typist runner"; runner.hidden = true;
  runner.innerHTML = '<svg width="330" height="210" aria-hidden="true"><g><g></g><g class="prop"></g></g></svg>';
  layer.append(runner); document.body.append(layer);
  const R = { x: 0, y: 0, k: 1, s: 1 }; // where the engineer is on the screen, and how big
  let trip = null, finish = null, saved = null, host = layer, snappy = true, prop = "";
  let place = "home"; // home, device, cards, demo, or returning
  const middle = el => { const b = el.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; };
  const ground = () => { const b = svg.getBoundingClientRect(), k = b.width / W; return { x: b.x, y: b.y + FLOOR * k, k }; };
  function* leap(to, height, time, change = {}) {
    const from = { ...R }, [aim] = to();
    if (Math.abs(aim - R.x) > 4) guy.dir = Math.sign(aim - R.x);
    act("leap"); snappy = true; prop = "";
    for (let t = 0; t < 1;) {
      t = Math.min(1, t + (yield) / time);
      const [tx, ty] = to();
      R.x = from.x + (tx - from.x) * t; R.y = from.y + (ty - from.y) * t - height * 4 * t * (1 - t);
      for (const key in change) R[key] = from[key] + (change[key] - from[key]) * t;
    }
  }
  function depart(label) {
    if (!saved) {
      const g = ground();
      saved = { ...guy, pose: { ...guy.pose }, running, say: say.textContent, red: say.classList.contains("red") };
      Object.assign(R, { x: g.x + guy.x * g.k, y: g.y - guy.lift * g.k, k: g.k, s: 1 });
      Object.assign(guy, { tool: null, dizzy: 0, q: 0, v: 0, lift: 0 }); running = false;
      box.classList.add("gone");
    }
    say.textContent = "Back soon. Gone to: " + label; say.classList.remove("red");
  }
  function board(where) { host = where; where.append(runner); layer.classList.toggle("under", place === "cards"); }
  // Only one trip at a time: a new one takes over from wherever the engineer is now
  function start(moves) {
    if (finish) finish(false);
    running = false; runner.hidden = false; snappy = true; prop = ""; guy.dizzy = 0; hold(null);
    trip = moves; trip.next(); wake();
    return new Promise(done => { finish = done; });
  }
  function arrived() { const done = finish; trip = finish = null; runner.hidden = true; done(true); }
  function goHome() {
    place = "returning"; board(layer);
    start(function* () {
      yield* leap(() => { const f = ground(); return [f.x + saved.x * f.k, f.y - saved.lift * f.k]; }, 60, .7, { s: 1, k: ground().k });
    }()).then(back => {
      if (!back) return;
      const { say: words, red, running: ran, ...rest } = saved;
      Object.assign(guy, rest); running = ran; tell(words, red); saved = null; place = "home";
      box.classList.remove("gone"); hit(guy, .3); draw(); watch();
    });
  }

  // ---- The problem cards: pin them up, sit on them, act out the one that is pointed at ----
  const section = document.getElementById("problems"), cards = [...section.querySelectorAll(".index a")];
  let hovered = null, inView = false, perchedOn = cards[1], beat = "";
  const size = () => innerWidth < 800 ? .7 : .9;
  const onScreen = el => { const b = el.getBoundingClientRect(); return b.bottom > 40 && b.top > 30 && b.top < innerHeight - 60; };
  const perch = card => { const b = card.getBoundingClientRect(); return [b.x + b.width * .78, b.y + 20 * R.k]; };
  const inside = card => { const b = card.getBoundingClientRect(); return [b.x + b.width * .87, b.y + b.height - 14]; };
  const pick = () => cards.filter(onScreen).sort((a, b) => Math.abs(middle(a)[1] - innerHeight * .55) - Math.abs(middle(b)[1] - innerHeight * .55))[0] || perchedOn;
  const once = key => beat !== key && (beat = key, true);
  const thing = (name, x, y, scale, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale}) translate(-32 -32)">${ICONS[name]}</g>`;
  const ACTS = {
    // Tapping a foot, watching the clock
    latency: t => ({ pose: "tapping", prop: thing("stopwatch", -36, -66, .56) + (t % .5 < .25 ? '<path d="M-60 -78l-7-4M-62 -66h-8M-60 -54l-7 4"/>' : "") }),
    // Catching packets, and missing
    "packet-loss": t => ({ pose: "juggle", x: 9 * Math.sin(t * 4), prop: [0, 1, 2].map(i => { const f = (t * .75 + i * .37) % 1; return thing("envelope", -26 - i * 25, -128 + 122 * f, .42, f * 120) + (f > .9 ? `<path class="hot" d="M${-36 - i * 25} -14l-5-6M${-16 - i * 25} -14l5-6"/>` : ""); }).join("") }),
    // Turning the map round and round
    routing: t => ({ pose: "reading", prop: `<g transform="translate(-35 -52) rotate(${90 * Math.floor(t / .9) + Math.min(1, t % .9 / .2) * 90})"><path class="paper" d="M-22-16l14 4 15-4 14 4v29l-14-4-15 4-14-4z"/><path d="M-8-12v29M7-16v29"/><path class="hot" d="M-16 8c8-14 14 6 30-12"/></g><text x="16" y="-98">?</text>` }),
    // Looking a name up in a very big book
    dns: t => { const k = t * 1.6 % 1, a = Math.PI * k; return { pose: "check", tool: "lens", prop: thing("book", -56, -28, .98) + `<path class="paper" d="M-56 -43Q${-56 + 14 * Math.cos(a)} ${-50 - 14 * Math.sin(a)} ${-56 + 23 * Math.cos(a)} ${-46 - 18 * Math.sin(a)}V${-10 - 18 * Math.sin(a)}L-56 -7z"/>` }; },
    // Knocking on the tunnel
    vpn: t => ({ pose: "knock", prop: thing("tunnel", -58, -28, .98) + (t % 1.3 < .8 && t % .27 < .13 ? '<path class="hot" d="M-30 -68l5-8M-38 -72l0-9M-22 -60l9-4"/>' : "") }),
    // Running into the wall
    "firewall-rules": t => {
      const lap = Math.floor(t / 2.1), k = t % 2.1, wall = thing("firewall", -66, -28, .98);
      if (k < .4) return { pose: "dash", x: 12 - 34 * k / .4, prop: wall };
      if (once("bump" + lap)) { hit(guy, .4); guy.dizzy = 1.1; }
      return { pose: "dazed", x: -22 + 34 * Math.min(1, (k - .4) / .3), prop: wall + (k < .65 ? '<path class="hot" d="M-36 -62l8-8M-34 -52h11M-36 -42l8 7"/>' : "") };
    },
    // Behind the shield while bugs bounce off
    "web-attacks": t => ({ pose: "guard", prop: [0, 1].map(i => { const f = (t * 1.1 + i / 2) % 1, back = Math.max(0, f - .55); return thing("bug", f < .55 ? -116 + 68 * f / .55 : -48 - 110 * back, -46 - 70 * back - i * 10, .36, f < .55 ? 80 : 500 * back); }).join("") + thing("shield", -31, -40, .82, t * 1.1 % .5 > .05 && t * 1.1 % .5 < .15 ? 6 : 0) }),
    // The alarm makes them jump
    monitoring: t => { const lap = Math.floor(t / 1.5), ringing = t % 1.5 < .75; if (ringing && once("ring" + lap)) guy.q = .35; return { pose: ringing ? "panic" : "idle", prop: thing("bell", -56, -72, .8, ringing ? 24 * Math.sin(t * 30) : 0) + (ringing ? '<path class="hot" d="M-88 -88l-8-5M-90 -72h-9M-24 -88l8-5"/>' : "") }; },
    // Walking one packet all the way
    journey: t => { const k = t * .55 % 2, away = k < 1; return { pose: "creep", dir: away ? -1 : 1, x: 6 - 52 * (away ? k : 2 - k), prop: thing("envelope", away ? -32 : 32, -54 + 2 * Math.sin(t * 9), .46) }; }
  };
  function* perform(card) {
    const show = ACTS[card.hash.slice(1)];
    beat = ""; snappy = false;
    for (let t = 0; hovered === card;) {
      const now = show(t), [x, y] = inside(card);
      act(now.pose); hold(now.tool || null); guy.dir = now.dir || -1; prop = now.prop;
      R.x = x + (now.x || 0) * R.k; R.y = y;
      t += yield;
    }
    prop = ""; hold(null); guy.dizzy = 0;
  }
  const reveal = card => { if (!card.classList.contains("loose")) return; card.classList.remove("loose"); card.animate([{ transform: "translateY(-80px) rotate(-9deg) scale(1.12)", opacity: 0 }, { transform: "translateY(6px) rotate(2deg)", opacity: 1, offset: .7 }, { transform: "none", opacity: 1 }], { duration: 330, easing: "ease-out" }); };
  function* duty(fresh = []) {
    for (const i of [0, 1, 2, 5, 4, 3, 6, 7, 8]) {
      const card = cards[i];
      if (!fresh.includes(card)) continue;
      reveal(card);
      if (onScreen(card)) { yield* leap(() => perch(card), 24, .2, { s: 1, k: size() }); hit(guy, .25); }
    }
    perchedOn = pick();
    yield* leap(() => perch(perchedOn), 34, .4, { s: 1, k: size() });
    for (let lost = 0; ;) {
      if (hovered) {
        const card = perchedOn = hovered;
        yield* leap(() => inside(card), 26, .32, { s: 1, k: size() * 1.25 }); hit(guy, .2);
        yield* perform(card);
        act("idle");
        for (let t = 0; t < 1 && !hovered;) { [R.x, R.y] = inside(card); t += yield; }
        if (!hovered) yield* leap(() => perch(card), 24, .32, { k: size() });
        continue;
      }
      act("perch"); snappy = false; [R.x, R.y] = perch(perchedOn);
      lost = onScreen(perchedOn) ? 0 : lost + (yield);
      if (lost > .5 && pick() !== perchedOn) { perchedOn = pick(); lost = 0; yield* leap(() => perch(perchedOn), 40, .45); }
      else if (!lost) yield;
    }
  }
  function toCards() {
    depart("the problem cards"); place = "cards"; board(layer);
    if (R.y < -30) R.y = -30;
    const fresh = cards.filter(card => card.classList.contains("loose")); // he hops across these, on the first visit only
    start(duty(fresh));
    cards.forEach((card, i) => setTimeout(reveal, i * 45, card)); // quick deal, while the engineer hops across them
  }
  function watch() {
    const b = section.getBoundingClientRect(), h = innerHeight;
    if (place === "home" && b.top < h * .55 && b.bottom > h * .3) toCards();
    else if (place === "cards" && b.top > h * .8) { [R.x, R.y] = perch(perchedOn); goHome(); }
  }
  if (section.getBoundingClientRect().top > innerHeight * .55) cards.forEach(card => card.classList.add("loose"));
  for (const card of cards) {
    const point = () => { reveal(card); hovered = card; }, leave = () => { if (hovered === card) hovered = null; };
    card.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") point(); });
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focus", () => { reveal(card); if (card.matches(":focus-visible")) point(); });
    card.addEventListener("blur", leave);
  }
  addEventListener("scroll", watch, { passive: true });

  let job = { tool: null, pose: "idle" };
  window.engineer = {
    // ---- To a device in the drawing, and into its SSH window ----
    visit(device, label) {
      const fresh = !saved;
      depart(label); place = "device"; board(layer);
      const picture = device.querySelector("svg"), top = () => { const b = picture.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height * .12]; };
      return start(function* () {
        if (fresh) {
          yield* wait(.22, "look");
          const g = ground(), goal = Math.max(g.x + 40 * g.k, Math.min(g.x + (W - 40) * g.k, top()[0]));
          if (g.y > 0 && Math.abs(goal - R.x) > 8) {
            guy.dir = Math.sign(goal - R.x); running = true;
            while (R.x !== goal) { const dt = yield; R.x += guy.dir * Math.min(430 * dt, Math.abs(goal - R.x)); }
            running = false;
          }
          yield* wait(.13, "crouch");
        }
        R.s = 1; yield* leap(top, 48, .55);
        hit(guy, .4); act("crouch");
        if (device.animate) device.animate([{ scale: "1.16 .72" }, { scale: ".95 1.2" }, { scale: "1" }], { duration: 420, easing: "ease-out" });
        yield* wait(.24);
        yield* leap(() => middle(picture), 34, .3, { s: 0 });
      }());
    },
    sit(tab, desk, dialog) {
      board(dialog);
      const [x, y] = middle(tab), chair = () => { const b = desk.getBoundingClientRect(); return [b.x + b.width * .64, b.y + b.height * .95]; };
      Object.assign(R, { x, y, s: 0 });
      return start(function* () { yield* leap(chair, 40, .6, { s: 1, k: desk.getBoundingClientRect().width / 190 / SIZE }); }());
    },
    home(device) {
      if (!saved) return;
      const [x, y] = middle(device);
      Object.assign(R, { x, y, s: 0 }); goHome();
    },
    // ---- Into a problem card, and out again ----
    dive(card) {
      const near = place === "cards" && inView;
      depart("the problem cards"); place = "demo"; board(layer);
      if (!near) return Promise.resolve();
      return Promise.race([start(function* () { yield* leap(() => middle(card), 26, .3, { s: 0 }); }()), new Promise(done => setTimeout(done, 550))]);
    },
    stand(spot, dialog) {
      if (place !== "demo") return;
      board(dialog);
      const floor = () => { const b = spot.getBoundingClientRect(); return [b.x + b.width * .4, b.bottom - 3]; }, [x, y] = floor();
      Object.assign(R, { x: x + 90, y: y - 210, s: 0 });
      start(function* () {
        yield* leap(floor, 40, .5, { s: 1, k: .82 }); hit(guy, .3);
        for (;;) { snappy = false; guy.dir = 1; act(job.pose); hold(job.tool); [R.x, R.y] = floor(); yield; }
      }());
    },
    job(tool, pose) { job = { tool: tool === "press" ? null : tool, pose: pose || MOVES[tool] || (tool ? "bend" : "idle") }; if (pose === "cheer") guy.q = .2; },
    leave(card) {
      if (place !== "demo") return;
      const [x, y] = middle(card);
      Object.assign(R, { x, y, s: 0 }); perchedOn = card; hovered = null;
      const b = section.getBoundingClientRect();
      if (b.top < innerHeight * .8) { place = "cards"; board(layer); start(duty()); } else goHome();
    }
  };
  function carry() {
    const sy = SIZE * Math.max(.35, 1 + guy.q) * R.k * R.s, sx = SIZE * (1 - guy.q * .7) * R.k * R.s, [outer] = runner.firstChild.children, [inner, extra] = outer.children;
    inner.innerHTML = guyEl.innerHTML;
    inner.setAttribute("transform", `translate(165 150) scale(${(guy.dir * sx).toFixed(3)} ${sy.toFixed(3)})`);
    extra.innerHTML = prop; extra.setAttribute("transform", `translate(165 150) scale(${(R.k * R.s).toFixed(3)})`);
    if (frame % (snappy ? 7 : 4) === 0) outer.setAttribute("filter", `url(#ink-${Math.floor(frame / 4) % 3})`);
    const from = host === layer ? layer.getBoundingClientRect() : { x: 0, y: 0 };
    runner.style.transform = `translate(${(R.x - from.x - 165).toFixed(1)}px, ${(R.y - from.y - 150).toFixed(1)}px)`;
  }

  const tale = story();
  tale.next();
  let last = 0, ticket = 0, visible = false;
  const moving = () => trip && (place !== "cards" || inView);
  const tick = time => {
    ticket = visible || moving() ? requestAnimationFrame(tick) : 0;
    if (saved && !moving()) return;
    if (time - last < (trip && snappy ? 14 : 38)) return;
    step(Math.min(.05, (time - last) / 1000)); draw();
    last = time;
  };
  function wake() { if (!ticket) ticket = requestAnimationFrame(tick); }
  draw();
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }).observe(box);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) { watch(); wake(); } }).observe(section);
})();
