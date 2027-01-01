// The nine demos, shown inside the pop-up. The figures are examples, not real customer data.
// Nothing moves until the reader presses something.
window.runDemo = box => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = ms => new Promise(done => setTimeout(done, calm ? 0 : ms)), pick = (list, not) => { let x; do x = list[Math.floor(Math.random() * list.length)]; while (x === not && list.length > 1); return x; };
  const add = html => box.insertAdjacentHTML("beforeend", html), q = s => box.querySelector(s), all = s => [...box.querySelectorAll(s)];
  const STATUS = '<p class="status" id="status" role="status"></p>', say = t => { q("#status").innerHTML = t; };
  const button = (text, kind, f) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn " + kind; b.textContent = text; b.onclick = f; return b; };
  const controls = (...list) => { const had = q(".ctl")?.contains(document.activeElement); q(".ctl").replaceChildren(...list); if (had) list[0]?.focus({ preventScroll: true }); };
  const path = (el, stops, broken) => { const narrow = el.clientWidth < 420; el.innerHTML = PATH(stops, broken, { w: Math.max(250, Math.min(620, el.clientWidth)), size: narrow ? 46 : 74, text: narrow ? 16 : 18 }); el.firstChild.style.maxWidth = "620px"; el.firstChild.style.margin = "auto"; };
  const redraw = f => { let w = innerWidth; addEventListener("resize", () => { if (box.isConnected && w !== innerWidth) { w = innerWidth; f(); } }); };

  // A network drawing with stops that can be pressed. N: {key: [icon, label, x, y]}, E: [[from, to], ...]
  function net(host, N, E, w, h, { side = false, size = 74, press } = {}) {
    const r = size / 2;
    host.innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="${side ? "tall" : ""}" style="display:block;width:100%">${E.map(([a, b]) => {
      const [, , x1, y1] = N[a], [, , x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, s = r + 8 + (!side && uy > .3 ? 26 : 0), e = r + 8 + (!side && uy < -.3 ? 26 : 0), p = [x1 + ux * s, y1 + uy * s], t = [x2 - ux * e, y2 - uy * e], m = [(p[0] + t[0]) / 2, (p[1] + t[1]) / 2];
      return `<g data-link="${a}-${b}"><path class="whole" d="M${p}L${t}" stroke="#2b2d2f" stroke-width="4"/><path class="cut" hidden d="M${p}L${m[0] - ux * 9} ${m[1] - uy * 9}M${m[0] + ux * 9} ${m[1] + uy * 9}L${t}" stroke="#8c9194" stroke-width="4"/></g>`; }).join("")}
      ${Object.entries(N).map(([k, [pic, label, x, y, can]]) => `<g class="stop" data-stop="${k}"${can ? ` role="button" tabindex="0" aria-pressed="false" aria-label="${label}"` : ""}><circle class="ring" cx="${x}" cy="${y}" r="${r + 5}"/><svg x="${x - r}" y="${y - r}" width="${size}" height="${size}" viewBox="0 0 64 64" class="icon" style="display:inline">${ICONS[pic]}</svg><text x="${side ? x + r + 12 : x}" y="${side ? y + 6 : y + r + 22}" text-anchor="${side ? "start" : "middle"}">${label}</text></g>`).join("")}
      <rect class="parcel" x="-11" y="-8" width="22" height="16" rx="3" fill="#2b2d2f" stroke="#f4f4f3" stroke-width="2.5" style="opacity:0"/></svg>`;
    if (press) host.querySelectorAll("[role=button]").forEach(g => { g.onclick = () => press(g.dataset.stop); g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(g.dataset.stop); } }; });
    const parcel = host.querySelector(".parcel"); let turn = 0;
    return {
      hide() { turn++; parcel.style.opacity = 0; },
      // Moves along the stops. Returns false if another trip started meanwhile.
      async go(stops, each = () => {}) {
        const mine = ++turn; parcel.style.opacity = 1; parcel.style.transition = "none";
        const to = k => { parcel.style.transform = `translate(${N[k][2]}px, ${N[k][3]}px)`; };
        to(stops[0]); parcel.getBoundingClientRect(); parcel.style.transition = "transform .6s ease-in-out";
        for (const k of stops.slice(1)) { to(k); await wait(650); if (mine !== turn) return false; each(k); await wait(150); if (mine !== turn) return false; }
        parcel.style.opacity = 0; return true;
      }
    };
  }

  const DEMOS = {
    latency() {
      const hops = [["Home", 2, "laptop"], ["Provider", 9, "tower"], ["City", 14, "switch"], ["Long link", 38, "cable"], ["Cloud", 41, "cloud"], ["Website", 43, "server"]]; let slow = -1, asking = false;
      add(`<p>Each row is one step on the way to a website. The bar shows how long a reply takes.</p><ol class="hops">${hops.map(([n, , pic]) => `<li><button type="button" disabled>${icon(pic)}<span>${n}</span><i></i><b></b></button></li>`).join("")}</ol>${STATUS}<div class="ctl"></div>`);
      const rows = all(".hops button");
      const show = cause => rows.forEach((b, i) => { const ms = hops[i][1] + (slow >= 0 && i >= slow ? 120 : 0); b.querySelector("i").style.width = ms / 165 * 100 + "%"; b.querySelector("b").textContent = ms + " ms"; b.disabled = !asking; b.classList.toggle("cause", cause === i); });
      const calmRoad = t => { slow = -1; asking = false; show(); say(t); controls(button("Slow down one step", "fault", () => { slow = pick([1, 2, 3, 4, 5], last); last = slow; asking = true; show(); say("The website now takes 163 ms. <b>Press the step where the delay starts.</b>"); controls(button("Start again", "line", () => calmRoad(fine))); })); };
      let last; const fine = "All quick. The website answers in 43 ms.";
      rows.forEach((b, i) => b.onclick = () => {
        if (i < slow) return say(`"${hops[i][0]}" still answers quickly. Look further along.`);
        if (i > slow) return say(`"${hops[i][0]}" is slow, but the step before it is slow too. Look earlier.`);
        asking = false; show(i); say(`<b>✓ Found it.</b> The time jumps at "${hops[i][0]}" and stays high after it. The fault is there, or on the link leading to it.`);
        controls(button("Fix it", "", () => calmRoad("<b>Fixed.</b> The website answers in 43 ms again.")));
      });
      calmRoad(fine);
    },

    loss() {
      add(`<form><div class="field"><label for="msg"><b>Your message</b></label><input class="input" id="msg" value="Can you hear me now" maxlength="24" autocomplete="off"></div><div class="field" style="margin-top:16px"><label for="rate"><b>Packets lost: <output id="rate-now">25%</output></b></label><input type="range" id="rate" min="0" max="60" step="5" value="25"></div><label class="tickline"><input type="checkbox" id="again"> Send lost ones again</label><div class="ctl"><button class="btn">Send message</button></div></form>
        <div class="lane" aria-hidden="true"><div>${icon("laptop")}You</div><div>${icon("phone")}Friend</div></div><div class="got" id="got" role="img" aria-label="Nothing received yet"></div>${STATUS}`);
      say("Each letter travels in its own packet. Press Send message.");
      const lane = q(".lane"), got = q("#got"); let turn = 0;
      q("#rate").oninput = e => { q("#rate-now").textContent = e.target.value + "%"; };
      q("form").onsubmit = async e => {
        e.preventDefault(); const mine = ++turn, text = [...(q("#msg").value.trim() || "Hello")], rate = +q("#rate").value / 100, again = q("#again").checked;
        lane.querySelectorAll(".letter").forEach(l => l.remove()); got.replaceChildren(...text.map(c => { const s = document.createElement("span"); if (c === " ") s.className = "gap"; return s; })); got.setAttribute("aria-label", "Receiving"); say("Sending...");
        let list = text.map((c, i) => [c, i]).filter(p => p[0] !== " "), lost = 0, round = 0; const count = list.length, holes = new Set();
        while (list.length && round++ < 12) {
          const missing = [];
          await Promise.all(list.map(async ([c, i], n) => {
            await wait(n * 90); if (mine !== turn) return;
            const gone = Math.random() < rate, t = document.createElement("span"), end = gone ? 35 + Math.random() * 30 : 88, ms = 1300 * (end - 12) / 76; t.className = "letter"; t.textContent = c; t.style.top = 12 + Math.random() * 80 + "px"; t.style.left = end + "%"; lane.append(t);
            if (gone) { lost++; missing.push([c, i]); }
            if (!calm) t.animate({ left: ["12%", end + "%"] }, { duration: ms, easing: "linear" }); await wait(ms); if (mine !== turn) return;
            const s = got.children[i]; if (gone) { t.classList.add("lost"); s.className = "hole"; s.textContent = "?"; holes.add(i); } else { t.remove(); s.className = "full"; s.textContent = c; holes.delete(i); }
          }));
          await wait(600); if (mine !== turn) return; lane.querySelectorAll(".letter").forEach(l => l.remove());
          if (!again || !missing.length) break; say(`${missing.length} missing. Sending ${missing.length > 1 ? "them" : "it"} again...`); list = missing.sort((a, b) => a[1] - b[1]);
        }
        got.setAttribute("aria-label", "Received: " + text.map((c, i) => holes.has(i) ? "blank" : c).join(" "));
        say(!lost ? "<b>✓ Every letter arrived.</b> This is a healthy link." : holes.size ? `${holes.size} of ${count} packets never arrived. The message has holes, like a call that keeps breaking up.` : `<b>✓ The message is complete.</b> But ${lost} ${lost > 1 ? "packets" : "packet"} had to be sent again, so it arrived late. That is why pages feel slow.`);
      };
    },

    alarm() {
      const data = [58, 62, 55, 60, 66, 59, 57, 118, 61, 56, 63, 60, 72, 75, 78, 70, 58, 55, 61, 57, 64, 92, 148, 176, 184, 179, 188, 171, 120, 74, 60, 57, 62, 59, 56, 61, 58], real = i => i >= 21 && i <= 28;
      const line = (list, c) => `<polyline class="${c}" points="${list.map(i => `${(i / (data.length - 1) * 600).toFixed(1)},${215 - data[i]}`).join(" ")}"/>`;
      add(`<div class="field"><label for="limit"><b>Ring when a page takes longer than <output id="limit-now"></output></b></label><input type="range" id="limit" min="30" max="210" step="5" value="50"></div><svg class="chart" viewBox="0 0 600 220" preserveAspectRatio="none" role="img" aria-label="Response time over three hours. It stays near 60 ms, with one short blip and one real incident near 190 ms."></svg><p class="axis"><span>9:00</span><span>10:30</span><span>12:00</span></p><p class="small">The thick red part is when the alarm rings. It needs three high readings in a row.</p>${STATUS}`);
      const show = () => {
        const limit = +q("#limit").value, runs = []; let run = []; q("#limit-now").textContent = limit + " ms";
        for (let i = 0; i <= data.length; i++) { if (data[i] > limit) run.push(i); else { if (run.length > 2) runs.push(run); run = []; } }
        const caught = runs.some(r => r.some(real)), extra = runs.some(r => r.some(i => !real(i)));
        q(".chart").innerHTML = line([...data.keys()], "series") + `<path class="limit" d="M0 ${215 - limit}H600"/>` + runs.map(r => line(r, "alarmed")).join("");
        say(!caught ? "<b>Too high.</b> The real incident passes, and nobody is told." : extra ? "<b>Too low.</b> The alarm also rings when nothing is wrong." : "<b>✓ Well set.</b> It catches the real incident and ignores normal ups and downs.");
      };
      q("#limit").oninput = show; show();
    },

    routing() {
      const E = [["you", "a"], ["a", "b"], ["b", "e"], ["a", "c"], ["c", "d"], ["d", "e"], ["e", "site"]], down = new Set(); let map, tall;
      add(`<p>Press a router to switch it off. Then send traffic.</p><div class="demo-net" id="map"></div>${STATUS}<div class="ctl"></div>`);
      const label = k => "Router " + k.toUpperCase();
      function route() { const from = { you: null }, line = ["you"]; while (line.length) { const n = line.shift(); for (const [a, b] of E) { const o = a === n ? b : b === n ? a : null; if (o && !(o in from) && !down.has(o)) { from[o] = n; line.push(o); } } } if (!("site" in from)) return null; const r = []; for (let n = "site"; n; n = from[n]) r.unshift(n); return r; }
      function marks() { all("[data-link]").forEach(g => { const cut = g.dataset.link.split("-").some(k => down.has(k)); g.querySelector(".whole").toggleAttribute("hidden", cut); g.querySelector(".cut").toggleAttribute("hidden", !cut); }); all("[data-stop]").forEach(g => { const k = g.dataset.stop, off = down.has(k); g.classList.toggle("down", off); if (g.hasAttribute("role")) { g.setAttribute("aria-pressed", off); g.setAttribute("aria-label", label(k) + (off ? ", switched off" : "")); g.querySelector("text").textContent = off ? (tall ? k.toUpperCase() : label(k)) + ", off" : label(k); } }); }
      function toggle(k) { map.hide(); down.has(k) ? down.delete(k) : down.add(k); marks(); say(down.has(k) ? `${label(k)} is off. Send traffic and see what happens.` : `${label(k)} is back.`); }
      function draw() { tall = q("#map").clientWidth < 560; const r = (k, x, y) => [k, ["router", label(k), x, y, 1]]; map = net(q("#map"), Object.fromEntries(tall ? [["you", ["laptop", "You", 120, 36]], r("a", 120, 138), r("b", 226, 262), r("c", 31, 212), r("d", 31, 312), r("e", 120, 394), ["site", ["server", "Website", 120, 496]]] : [["you", ["laptop", "You", 60, 145]], r("a", 220, 145), r("b", 400, 50), r("c", 320, 245), r("d", 480, 245), r("e", 580, 145), ["site", ["server", "Website", 740, 145]]]), E, tall ? 350 : 800, tall ? 535 : 315, { side: tall, size: tall ? 58 : 74, press: toggle }); marks(); }
      const send = async () => {
        const r = route();
        if (r) { say("On its way..."); if (await map.go(r)) say(`<b>✓ It arrived</b> through ${r.slice(1, -1).map(k => k.toUpperCase()).join(", ").replace(/, (\w)$/, " and $1")}.${down.size ? " The other routers found a way round." : " That is the shortest way."}`); return; }
        const ends = down.has("a") ? ["you"] : ["you", "a"]; say("On its way..."); if (ends.length > 1 && !await map.go(ends)) return; map.hide();
        say(down.has("a") || down.has("e") ? `<b>No way through.</b> Everything has to pass ${label(down.has("a") ? "a" : "e")}, and it has no backup. In a real network, I'd add one.` : "<b>No way through.</b> Both roads are cut. Switch a router back on.");
      };
      draw(); redraw(draw); say("Everything is working."); controls(button("Send traffic", "", send), button("Repair all", "line", () => { map.hide(); down.clear(); marks(); say("Everything is working."); }));
    },

    dns() {
      const ask = "<b>$</b> dig shop.example.com\n", CASES = {
        good: [ask + "status: NOERROR\nshop.example.com.  300  IN  A  203.0.113.10", "server:The shop", -1],
        wrong: [ask + "status: NOERROR\nshop.example.com.  300  IN  A  198.51.100.7", "server:The shop", 1, "DNS gives an old address", "DNS still has the shop's old address, so visitors are sent to the wrong place."],
        missing: [ask + "status: NXDOMAIN", "server:The shop", 1, "The name isn't in DNS at all", "NXDOMAIN means the name doesn't exist. Visitors never get an address to go to."]
      }; let now = "good", last;
      add(`<p>The shop's real address is <code>203.0.113.10</code>. Compare it with the answer from DNS.</p><div id="map" style="margin:22px 0"></div><div class="term" id="answer" tabindex="0" role="region" aria-label="Answer from DNS"></div>${STATUS}<div class="ctl"></div>`);
      const draw = () => { const [text, , cut] = CASES[now]; path(q("#map"), [["laptop", "Visitor"], ["book", "DNS"], ["server", "The shop"]], cut); q("#answer").innerHTML = text; };
      const good = t => { now = "good"; draw(); say(t); controls(button("Break the DNS record", "fault", () => { now = pick(["wrong", "missing"], last); last = now; draw(); say("Visitors can't reach the shop. <b>What is wrong?</b>"); controls(...["wrong", "missing"].map(k => button(CASES[k][3], "line", () => { if (k !== now) return say(k === "wrong" ? "Not quite. Look again: did DNS give any address?" : "Not quite. DNS did give an address. Compare it with the real one."); say(`<b>✓ Right.</b> ${CASES[k][4]}`); controls(button("Correct the record", "", () => good("<b>Fixed.</b> DNS gives the right address, and visitors reach the shop."))); }))); })); };
      good("The answer matches, so visitors reach the shop."); redraw(draw);
    },

    vpn() {
      const SET = [["enc", "Encryption", ["AES-256", "AES-128"]], ["group", "Key group", ["Group 14", "Group 20"]], ["key", "Shared key", ["Key A", "Key B"]]], side = n => `<fieldset><legend>${n}</legend>${SET.map(([k, l, o]) => `<label>${l}<select class="input" name="${k}">${o.map(x => `<option>${x}</option>`).join("")}</select></label>`).join("")}</fieldset>`; let last = "enc";
      add(`<div id="map" style="margin-bottom:24px"></div><form class="ends">${side("Office")}${side("Cloud")}</form>${STATUS}<div class="ctl"></div>`);
      const form = q("form"), differ = () => SET.filter(([k]) => form.elements[k][0].value !== form.elements[k][1].value);
      const show = () => { const bad = differ(); path(q("#map"), [["laptop", "Office"], ["tunnel", "VPN"], ["cloud", "Cloud"]], bad.length ? 1 : -1); say(bad.length ? "The tunnel is down. Compare the two ends, and make them match." : "<b>✓ The tunnel is up.</b> Traffic between the office and the cloud is encrypted."); controls(...(bad.length ? [] : [button("Change one setting", "fault", () => { const k = pick(SET.map(s => s[0]), last); last = k; const s = form.elements[k][Math.round(Math.random())]; s.selectedIndex = 1 - s.selectedIndex; show(); })])); };
      form.onsubmit = e => e.preventDefault(); form.onchange = show; form.elements.enc[1].selectedIndex = 1; show(); redraw(show);
    },

    rules() {
      const START = () => [["Allow web, port 443", true, 443], ["Block everything", false, null], ["Allow email, port 25", true, 25]], TESTS = [["Web visitor", 443, true], ["Email", 25, true], ["Attacker using remote desktop", 3389, false]]; let list = START();
      add(`<ol class="rules"></ol><div class="scroll"><table class="data"><thead><tr><th>Who arrives</th><th>What happens</th><th>Is that right?</th></tr></thead><tbody></tbody></table></div>${STATUS}<div class="ctl"></div>`);
      const show = moved => {
        q(".rules").replaceChildren(...list.map((r, i) => { const li = document.createElement("li"), b = button("Move up", "small line", () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; show(r); }); b.disabled = !i; b.classList.toggle("off", !i); b.setAttribute("aria-label", "Move up: " + r[0]); li.append(r[0], b); return li; }));
        if (moved) { const at = list.indexOf(moved); q(".rules").children[at || 1].querySelector("button").focus({ preventScroll: true }); }
        let wrong = 0;
        q("tbody").innerHTML = TESTS.map(([who, port, pass]) => { const hit = list.findIndex(r => r[2] === null || r[2] === port), yes = list[hit][1], ok = yes === pass; if (!ok) wrong++; return `<tr><td>${who}</td><td>${yes ? "Allowed" : "Blocked"} by rule ${hit + 1}</td><td class="${ok ? "" : "bad"}">${ok ? "✓ Yes" : "✗ No"}</td></tr>`; }).join("");
        say(wrong ? `${wrong === 1 ? "One result is" : wrong + " results are"} wrong. "Block everything" is too high in the list.` : "<b>✓ Fixed.</b> Web and email get in, and the attacker is stopped.");
        controls(...(wrong ? [] : [button("Start again", "line", () => { list = START(); show(); })]));
      };
      show();
    },

    waf() {
      const RULES = [["SQL injection, an attack on the database", /['"]\s*(or|and)\s+\S+\s*=\s*\S+|union\s+(all\s+)?select|drop\s+table|;\s*--/i], ["cross-site scripting, code meant to run in another visitor's browser", /<\s*script[^>]*>?|javascript\s*:|<[^>]+\son\w+\s*=/i]], EX = [["Normal search", "blue running shoes"], ["Database attack", "' OR 1=1 --"], ["Script attack", "<script>steal()</script>"]];
      add(`<div class="field"><label for="typed"><b>Search the shop</b></label><input class="input" id="typed" value="blue running shoes" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120"></div><div class="find" role="group" aria-label="Examples">${EX.map(([n], i) => `<button type="button" class="chip" data-i="${i}">${n}</button>`).join("")}</div><p style="margin:24px 0 0"><b>What the web firewall sees</b></p><div class="seen"></div>${STATUS}`);
      const show = () => {
        const text = q("#typed").value, seen = q(".seen"), hit = RULES.map(([n, r]) => [n, text.match(r)]).find(h => h[1]); all("[data-i]").forEach(b => b.setAttribute("aria-pressed", EX[b.dataset.i][1] === text));
        if (!hit) { seen.textContent = text || "Nothing typed yet"; return say(text ? "<b>✓ Allowed.</b> Nothing here looks like an attack." : "Type something, or choose an example."); }
        const [name, m] = hit, mark = document.createElement("mark"); mark.textContent = m[0]; seen.replaceChildren(text.slice(0, m.index), mark, text.slice(m.index + m[0].length)); say(`<b>Blocked.</b> The marked part looks like ${name}.`);
      };
      q("#typed").oninput = show; all("[data-i]").forEach(b => b.onclick = () => { q("#typed").value = EX[b.dataset.i][1]; show(); }); show();
    },

    journey() {
      const K = ["net", "dns", "fw", "waf", "vpc"], N = [["globe", "Internet"], ["book", "DNS"], ["firewall", "Firewall"], ["magnifier", "Web firewall"], ["cloud", "Private network"]], E = K.slice(1).map((k, i) => [K[i], k]); let map;
      const SEND = [["A normal visitor", 5, "<b>✓ It arrived.</b> A real visitor passes every check and reaches the website."], ["An attack hidden in a form", 3, "<b>Stopped at the web firewall.</b> The form held database commands, so a rule blocked it."], ["Traffic on a closed port", 2, "<b>Stopped at the firewall.</b> No rule allows that port, so it goes no further."]];
      add(`<div class="demo-net" id="map"></div>${STATUS}<div class="ctl"></div>`);
      const clear = () => all("[data-stop]").forEach(g => g.classList.remove("down"));
      const draw = () => { const tall = q("#map").clientWidth < 600; map = net(q("#map"), Object.fromEntries(K.map((k, i) => [k, [...N[i], tall ? 60 : 75 + i * 170, tall ? 38 + i * 98 : 46]])), E, tall ? 330 : 830, tall ? 470 : 125, { side: tall, size: tall ? 58 : 72 }); };
      draw(); redraw(draw); say("Choose what to send.");
      controls(...SEND.map(([t, end, result], i) => button(t, i ? "line" : "", async () => { clear(); say("On its way..."); if (!await map.go(K.slice(0, end + (end < 5 ? 1 : 0)))) return; if (end < 5) q(`[data-stop="${K[end]}"]`).classList.add("down"); say(result); })));
    }
  };
  DEMOS[box.dataset.demo]();
};
