// The demos in "Problems". The figures are examples, not real customer data.
(() => {
  const $ = id => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = ms => new Promise(done => setTimeout(done, calm ? 0 : ms));
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const report = (id, text, bad) => { $(id).textContent = text; $(id).classList.toggle("fault", bad); };
  // Slide an element through points given in percent of its scene
  const travel = (el, points, ms, offsets) => el.animate(
    points.map(([x, y], i) => ({ left: x + "%", top: y + "%", ...(offsets ? { offset: offsets[i] } : {}) })),
    { duration: calm ? 0 : ms, fill: "forwards", easing: "linear" });

  // ---- Latency: a hill the ping has to climb ----
  const hops = [["Home", 2, "laptop"], ["Provider", 9, "tower"], ["City", 14, "switch"], ["Long link", 38, "cable"], ["Cloud", 41, "cloud"], ["Website", 43, "server"]];
  let slow = -1;
  const hill = $("hill"), ball = $("ping-ball");
  const times = () => hops.map(([, ms], i) => ms + (slow >= 0 && i >= slow ? 120 : 0));
  const spot = (ms, i) => [8 + i * 16.8, 72 - ms * .34];
  const hopButtons = hops.map(([name, , picture], i) => {
    const b = make("button", "hop");
    b.type = "button";
    b.innerHTML = icon(picture);
    b.append(make("span", "", name), make("strong"));
    b.addEventListener("click", () => { slow = slow === i ? -1 : i; showHops(); });
    hill.append(b);
    return b;
  });
  function showHops() {
    const ms = times(), points = ms.map(spot);
    hopButtons.forEach((b, i) => {
      b.style.left = points[i][0] + "%"; b.style.top = points[i][1] + "%";
      b.querySelector("strong").textContent = ms[i] + " ms";
      b.classList.toggle("late", slow >= 0 && i >= slow);
      b.setAttribute("aria-pressed", String(i === slow));
    });
    const line = points.map(p => p.join(" ")).join("L");
    $("hill-line").setAttribute("d", "M" + line);
    $("hill-fill").setAttribute("d", `M${line}L${points[5][0]} 100L8 100Z`);
    report("hops-result", slow < 0 ? "Smooth road. The website answers in 43 ms."
      : `The hill starts at "${hops[slow][0]}", so that is where I look. The website now takes 163 ms.`, slow >= 0);
    ping();
  }
  function ping() {
    const ms = times(), total = ms[5];
    travel(ball, ms.map(spot), 500 + total * 17, ms.map((t, i) => i ? t / total : 0));
  }
  $("ping").addEventListener("click", ping);
  showHops();

  // ---- Packet loss: a message that arrives with holes ----
  const lane = $("lane"), got = $("got"), loss = $("loss");
  let sending = 0;
  const showRate = () => $("loss-value").textContent = loss.value + "%";
  async function sendMessage() {
    const mine = ++sending, text = [...($("message").value.trim() || "Hello")];
    lane.querySelectorAll(".letter").forEach(l => l.remove());
    got.replaceChildren(...text.map(ch => make("span", ch === " " ? "space" : "slot")));
    got.setAttribute("aria-label", "Message being received");
    report("loss-result", "Sending, one letter in each packet…", false);
    const rate = +loss.value / 100, again = $("resend").checked;
    let queue = text.map((ch, i) => ({ ch, i })).filter(p => p.ch !== " ");
    const count = queue.length, holes = new Set();
    let dropped = 0, round = 0;
    while (queue.length && round < 12) {
      const missing = [];
      for (const p of queue) {
        const lost = Math.random() < rate;
        const tile = make("span", "letter", p.ch), y = 14 + Math.random() * 60;
        lane.append(tile);
        const end = lost ? 32 + Math.random() * 34 : 84;
        const flight = lost ? 1500 * (end - 14) / 70 : 1500;
        travel(tile, [[14, y], [end, y]], flight);
        setTimeout(() => {
          if (mine !== sending) return;
          const slot = got.children[p.i];
          if (lost) { tile.classList.add("dropped"); slot.classList.add("hole"); holes.add(p.i); }
          else { tile.remove(); slot.textContent = p.ch; slot.classList.remove("hole"); slot.classList.add("full"); holes.delete(p.i); }
        }, calm ? 0 : flight);
        if (lost) { dropped++; missing.push(p); }
        await wait(95);
        if (mine !== sending) return;
      }
      await wait(1700);
      if (mine !== sending) return;
      lane.querySelectorAll(".letter").forEach(l => l.remove());
      round++;
      if (!again || !missing.length) break;
      report("loss-result", `${missing.length} missing. Sending ${missing.length > 1 ? "them" : "it"} again…`, true);
      queue = missing;
    }
    if (calm) await new Promise(done => setTimeout(done, 20));
    got.setAttribute("aria-label", "Received: " + text.map((ch, i) => holes.has(i) ? "_" : ch).join(""));
    report("loss-result",
      !dropped ? "Every letter arrived. This is a healthy network."
      : again ? `${dropped} packet${dropped > 1 ? "s" : ""} got lost and had to be sent again. The message is complete, but it arrived late. That is why pages feel slow.`
      : `${dropped} of ${count} packets never arrived. The message has holes, just like a call that keeps breaking up.`, dropped > 0);
  }
  $("loss-form").addEventListener("submit", event => { event.preventDefault(); sendMessage(); });
  loss.addEventListener("input", showRate);
  $("resend").addEventListener("change", sendMessage);
  showRate();
  new IntersectionObserver(([entry], watcher) => { if (entry.isIntersecting) { watcher.disconnect(); sendMessage(); } }).observe(lane);

  // ---- DNS: an address book that sends you to a door ----
  const ask = "> dig shop.example.com +noall +answer\n";
  const doors = { you: [10, 44], book: [44, 44], shop: [86, 24], old: [86, 72] };
  const answers = {
    good: [ask + "shop.example.com.  300  IN  A  203.0.113.10", "The book has the right address. The visitor walks straight into the shop.", false, "shop"],
    wrong: [ask + "shop.example.com.  300  IN  A  198.51.100.7", "The book still lists the old address, so visitors knock on an empty building.", true, "old"],
    missing: ["> dig shop.example.com\nstatus: NXDOMAIN", "The shop is not in the book at all. The visitor turns around and goes home.", true, "you"]
  };
  const dnsButtons = document.querySelectorAll("[data-dns]");
  function showDns(kind) {
    const [text, meaning, bad, door] = answers[kind];
    dnsButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dns === kind)));
    $("dns-answer").textContent = text;
    $("dns-scene").dataset.door = door;
    report("dns-result", meaning, bad);
    travel($("dns-visitor"), [doors.you, doors.book, doors.book, doors[door]], 2600, [0, .4, .55, 1]);
  }
  dnsButtons.forEach(b => b.addEventListener("click", () => showDns(b.dataset.dns)));
  showDns("wrong");

  // ---- VPN ----
  const tunnel = $("tunnel");
  function showTunnel() {
    const problem = [["enc", "the encryption is different"], ["group", "the key group is different"], ["key", "the shared keys do not match"]]
      .filter(([name]) => {
        const [a, b] = tunnel.elements[name], differs = a.value !== b.value;
        [a, b].forEach(s => s.classList.toggle("differs", differs));
        return differs;
      });
    tunnel.classList.toggle("up", !problem.length);
    report("tunnel-result", problem.length ? `Tunnel down: ${problem.map(p => p[1]).join(", and ")}.`
      : "Tunnel up. Traffic between the office and the cloud is encrypted.", problem.length > 0);
  }
  tunnel.addEventListener("change", showTunnel);
  tunnel.addEventListener("submit", e => e.preventDefault());
  showTunnel();

  // ---- Firewall rules ----
  let rules = [
    { text: "Allow web, port 443", allow: true, port: 443 },
    { text: "Block everything", allow: false, port: null },
    { text: "Allow email, port 25", allow: true, port: 25 }
  ];
  const tests = [["Web visitor", 443, true, "laptop"], ["Email", 25, true, "envelope"], ["Attacker", 3389, false, "attacker"]];
  const guests = tests.map(([name, , , picture]) => {
    const row = make("div", "guest"), who = make("div", "who", name);
    who.append(make("small"));
    row.innerHTML = icon(picture);
    row.prepend(who);
    $("gate").append(row);
    return row;
  });
  function showRules(focusOn) {
    $("rules").replaceChildren(...rules.map((rule, i) => {
      const li = make("li"), up = make("button", "small", "Move up");
      up.type = "button";
      up.disabled = i === 0;
      up.setAttribute("aria-label", `Move up: ${rule.text}`);
      up.addEventListener("click", () => {
        [rules[i - 1], rules[i]] = [rules[i], rules[i - 1]];
        showRules(rule);
      });
      li.append(make("span", "", rule.text), up);
      return li;
    }));
    if (focusOn) {
      const at = rules.indexOf(focusOn), row = $("rules").children;
      row[at || 1].querySelector("button").focus({ preventScroll: true });
    }
    let wrong = 0;
    tests.forEach(([, port, shouldPass], i) => {
      const hit = rules.findIndex(r => r.port === null || r.port === port), passes = rules[hit].allow, bad = passes !== shouldPass;
      if (bad) wrong++;
      guests[i].classList.toggle("stopped", !passes);
      const note = guests[i].querySelector("small");
      note.textContent = `${passes ? "Allowed" : "Blocked"} by rule ${hit + 1}`;
      note.classList.toggle("fault", bad);
    });
    report("rules-result", wrong ? `${wrong} ${wrong > 1 ? "results are" : "result is"} wrong. "Block everything" is too high in the list.`
      : "Fixed. Web and email get in, and the attacker trying remote desktop is stopped at the wall.", wrong > 0);
  }
  showRules();

  // ---- Web attacks ----
  const patterns = [
    ["SQL injection", /['"]\s*(or|and)\s+\S+\s*=\s*\S+|union\s+(all\s+)?select|drop\s+table|;\s*--/i],
    ["cross-site scripting", /<\s*script[^>]*>?|javascript\s*:|<[^>]+\son\w+\s*=/i]
  ];
  const box = $("waf-text");
  function inspect() {
    const text = box.value, seen = $("waf-seen");
    const found = patterns.map(([name, rule]) => [name, text.match(rule)]).find(([, match]) => match);
    const stamp = $("waf-stamp"), word = found ? "Blocked" : "Allowed";
    if (stamp.textContent !== word) {
      stamp.textContent = word;
      stamp.classList.toggle("fault", !!found);
      stamp.classList.remove("hit"); stamp.offsetWidth; stamp.classList.add("hit");
    }
    if (!found) {
      seen.textContent = text || "Nothing typed yet";
      report("waf-result", "Allowed. Nothing in this text looks like an attack.", false);
      return;
    }
    const [name, match] = found;
    seen.replaceChildren(text.slice(0, match.index), make("mark", "", match[0]), text.slice(match.index + match[0].length));
    report("waf-result", `Blocked. The marked part looks like ${name}.`, true);
  }
  box.addEventListener("input", inspect);
  document.querySelectorAll("[data-waf]").forEach(b => b.addEventListener("click", () => { box.value = b.dataset.waf; inspect(); }));
  inspect();

  // ---- Monitoring ----
  const data = [58, 62, 55, 60, 66, 59, 57, 118, 61, 56, 63, 60, 72, 75, 78, 70, 58, 55, 61, 57, 64, 92, 148, 176, 184, 179, 188, 171, 120, 74, 60, 57, 62, 59, 56, 61, 58];
  const incident = i => i >= 21 && i <= 28;
  const px = i => i / (data.length - 1) * 600, py = v => 215 - v;
  const svg = (name, attributes) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const key in attributes) el.setAttribute(key, attributes[key]);
    return el;
  };
  const points = list => list.map(i => `${px(i).toFixed(1)},${py(data[i])}`).join(" ");
  function showAlarm() {
    const limit = +$("alarm").value;
    $("alarm-value").textContent = limit + " ms";
    // The alarm needs three high readings in a row, so one short blip is ignored
    const runs = [];
    let run = [];
    for (let i = 0; i <= data.length; i++) {
      if (data[i] > limit) run.push(i);
      else { if (run.length >= 3) runs.push(run); run = []; }
    }
    const caught = runs.some(r => r.some(incident));
    const extra = runs.some(r => r.some(i => !incident(i)));
    $("chart").replaceChildren(
      svg("polyline", { points: points([...data.keys()]), class: "series" }),
      svg("line", { x1: 0, x2: 600, y1: py(limit), y2: py(limit), class: "limit" }),
      ...runs.map(r => svg("polyline", { points: points(r), class: "alarmed" }))
    );
    const mood = !caught ? "asleep" : extra ? "ringing fault" : "ringing";
    if ($("bell").className !== mood) $("bell").className = mood;
    $("bell-word").textContent = !caught ? "Silent" : extra ? "Too noisy" : "Useful";
    report("alarm-result",
      !caught ? "Too high. The real incident passes and nobody is told."
      : extra ? "Too low. The alarm also rings when nothing is wrong."
      : "Well set. It catches the real incident and ignores normal ups and downs.", !caught || extra);
  }
  $("alarm").addEventListener("input", showAlarm);
  showAlarm();

})();
