// Menu highlight, the pop-up demos.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const labs = [...document.querySelectorAll(".lab")];
  const demo = document.getElementById("demo");

  // ---- Demos open on a sheet over the page. The address (#latency) says which one. ----
  // The engineer dives into the card, stands under the demo, and fixes it when asked.
  const el = id => document.getElementById(id);
  const press = what => (typeof what === "string" ? demo.querySelector(what) : what)?.click();
  const set = (field, value, event = "input") => { field.value = value; field.dispatchEvent(new Event(event, { bubbles: true })); };
  const ends = name => el("tunnel").elements[name];
  // hello, then [tool, words, seconds, what really happens in the demo], then the last words
  const FIX = {
    latency: { hello: "Something on this road is slow. I can find it and fix it.", ready: () => { const late = demo.querySelector('.hop[aria-pressed="true"]'); if (!late) press(demo.querySelectorAll(".hop")[3]); },
      steps: [["laptop", "I run mtr. It times every stop on the way.", 2.4], ["lens", "The time jumps at one stop and stays high. That is the fault.", 2.6], ["driver", "I replace the overloaded link there.", 2, () => press('.hop[aria-pressed="true"]')]], done: "Back to 43 ms. The road is smooth again." },
    "packet-loss": { hello: "Letters are falling out on the way. I can find out why.", ready: () => { if (+el("loss").value < 15) set(el("loss"), 25); },
      steps: [["laptop", "I ping the other end. Some replies never come back.", 2.4], ["tester", "The cable tester shows a broken wire.", 2.2], ["crimper", "I fit a new cable and send the message again.", 2.2, () => { set(el("loss"), 0); el("loss-form").requestSubmit(); }]], done: "Watch: every letter arrives now." },
    routing: { hello: "When a point fails, traffic needs another way. Let me show you.", ready: () => press("#net-break"),
      steps: [["laptop", "One point is down. I read the route table to see who lost their path.", 2.8], ["driver", "I repair the failed point.", 2.2, () => press("#net-repair")]], done: "All points are up, and traffic takes the best road again." },
    dns: { hello: "The address book may be out of date.", ready: () => press('[data-dns="wrong"]'),
      steps: [["laptop", "I ask with dig. It answers with the old address.", 2.8], ["laptop", "I correct the record in Route 53.", 2.2, () => press('[data-dns="good"]')]], done: "The name leads to the right shop again." },
    vpn: { hello: "Both ends must agree, or the tunnel stays down.", ready: () => { if (demo.querySelector("#tunnel.up")) { ends("enc")[0].value = "AES-256"; set(ends("enc")[1], "AES-128", "change"); } },
      steps: [["lens", "I compare both ends, line by line.", 2.2], ["laptop", "They disagree. I make the cloud match the office.", 2.4, () => { for (const name of ["enc", "group", "key"]) set(ends(name)[1], ends(name)[0].value, "change"); }]], done: "Both ends match. The tunnel is up." },
    "firewall-rules": { hello: "Email is stuck at the wall. I know where to look.",
      steps: [["laptop", "I run packet-tracer. Email hits Block everything first.", 2.8], ["press", "I move the email rule above it.", 1.8, () => { for (const rule of ["Allow web, port 443", "Allow email, port 25"]) for (const _ of [1, 2]) if (/Block/.test(el("rules").children[0].textContent) || el("rules").children[2].textContent.includes(rule)) { const up = demo.querySelector(`[aria-label="Move up: ${rule}"]`); if (up && !up.disabled) up.click(); } }]], done: "Email gets in, and the attacker still does not." },
    "web-attacks": { hello: "Someone is typing code into a form. Let me check it.", ready: () => press("[data-waf*=OR]"),
      steps: [["lens", "This is not a search. It tries to open the database.", 2.6], ["laptop", "The AWS WAF rule blocks it. Now I test a real customer.", 2.6, () => press('[data-waf^="blue"]')]], done: "The attack is stopped and the shopper gets through." },
    monitoring: { hello: "This alarm cries wolf. Shall I tune it?", ready: () => set(el("alarm"), 50),
      steps: [["laptop", "I study a normal morning. It stays under 80 ms.", 2.6], ["driver", "I raise the alarm to 105 ms.", 2, () => set(el("alarm"), 105)]], done: "Now it rings for the real incident only." },
    journey: { hello: "I can walk one request through all five places.",
      steps: [["laptop", "First a normal visitor.", 4.6, null, () => press('[data-send="visitor"]')], ["lens", "Now an attack hidden in a form.", 3.6, null, () => press('[data-send="attack"]')]], done: "Good traffic gets through, bad traffic does not." }
  };
  const helper = document.createElement("div");
  helper.className = "helper";
  helper.innerHTML = '<div class="spot"></div><p class="bubble" role="status"></p><p class="next"><button type="button" class="small go">Show me the fix</button><a></a></p>';
  demo.append(helper);
  // On a phone the demo comes first, and this button swaps it for the explanation
  for (const lab of labs) {
    const about = lab.querySelector(".about");
    if (!about) continue;
    const swap = document.createElement("button");
    swap.type = "button"; swap.className = "small swap"; swap.textContent = "How I find it";
    swap.addEventListener("click", () => tell(lab, !lab.classList.contains("telling")));
    about.querySelector("h3").after(swap);
  }
  function tell(lab, on) {
    lab.classList.toggle("telling", on);
    const swap = lab.querySelector(".swap");
    if (swap) swap.textContent = on ? "Back to demo" : "How I find it";
    if (!on) dispatchEvent(new Event("resize"));
  }
  const [spot, words, more] = helper.children, [fixButton, nextLink] = more.children;
  const mate = () => window.engineer, card = lab => document.querySelector(`.index a[href="#${lab.id}"]`);
  const pause = seconds => new Promise(done => setTimeout(done, seconds * 1000));
  let turn = 0, current = null;
  async function fix() {
    const mine = ++turn, { ready, steps, done } = FIX[current.id];
    fixButton.disabled = true; window.sound?.play("fault");
    tell(current, false);
    if (innerWidth <= 800) (current.querySelector(".demo") || current.querySelector(".send")).scrollIntoView({ block: "start" });
    ready?.();
    for (const [tool, text, seconds, after, before] of steps) {
      words.textContent = text; mate()?.job(tool); before?.();
      await pause(seconds);
      if (mine !== turn) return;
      after?.();
    }
    words.textContent = done; mate()?.job(null, "cheer"); window.sound?.play("fixed");
    fixButton.disabled = false; fixButton.textContent = "Show me again";
    await pause(1.6);
    if (mine === turn) mate()?.job(null);
  }
  fixButton.addEventListener("click", fix);

  // Phones and touch screens: a pop-up stays until its X or the Back button is used
  const handheld = matchMedia("(max-width: 800px), (hover: none)");
  let mouse = { x: -1, y: -1 }, hoverCard = null, opening = 0, closing = 0, byMouse = false, entered = false, quiet = null;
  const under = node => { const b = node.getBoundingClientRect(); return mouse.x >= b.left && mouse.x <= b.right && mouse.y >= b.top && mouse.y <= b.bottom; };
  function check() {
    if (under(demo)) entered = true;
    const stay = !demo.open || handheld.matches || !byMouse || under(demo) || (!entered && current && under(card(current)));
    if (stay) { clearTimeout(closing); closing = 0; }
    else closing ||= setTimeout(() => { closing = 0; demo.close(); }, 350);
  }
  let place = 0; // where the page was when a card opened
  async function follow() {
    const lab = labs.find(l => "#" + l.id === location.hash), mine = ++turn;
    if (!lab) { if (current && (demo.open || !location.hash)) scrollTo({ top: place, behavior: "instant" }); if (demo.open) demo.close(); else if (current) { mate()?.leave(card(current)); current = null; } return; }
    if (!current) place = scrollY;
    current = lab;
    if (!demo.open) window.sound?.play("dive");
    if (!demo.open && mate()) { await mate().dive(card(lab)); if (mine !== turn) return; }
    labs.forEach(l => l.hidden = l !== lab);
    tell(lab, false);
    const next = labs[(labs.indexOf(lab) + 1) % labs.length];
    nextLink.href = "#" + next.id; nextLink.textContent = "Next: " + next.dataset.title;
    words.textContent = FIX[lab.id].hello; fixButton.disabled = false; fixButton.textContent = "Show me the fix";
    demo.setAttribute("aria-label", lab.dataset.title);
    mate()?.job(null);
    if (!demo.open) { demo.showModal(); window.sound?.play("pop"); demo.focus({ preventScroll: true }); if (mate()) setTimeout(() => { if (demo.open) mate().stand(spot, demo); }, 300); check(); }
    demo.scrollTop = 0;
    dispatchEvent(new Event("resize"));
    // Play the opening move again for whoever just arrived
    if (lab.id === "latency") el("ping").click();
    if (lab.id === "dns") lab.querySelector('[data-dns][aria-pressed="true"]').click();
  }
  addEventListener("hashchange", follow);
  // Back and Forward between sections; closing a card with Back leaves the page where it was
  addEventListener("popstate", () => {
    if (current) return;
    if (!location.hash) scrollTo(0, 0);
    else document.querySelector("[data-view]" + location.hash)?.scrollIntoView();
  });
  function putBack() {
    turn++; hoverCard = null; entered = false; clearTimeout(closing); closing = 0;
    if (labs.some(l => "#" + l.id === location.hash)) history.replaceState(null, "", location.pathname);
    if (current) mate()?.leave(card(current));
    current = null;
  }
  demo.addEventListener("close", putBack);
  demo.addEventListener("cancel", () => { quiet = { ...mouse }; });
  demo.addEventListener("click", event => { if ((event.target === demo && !handheld.matches) || event.target.closest(".close")) { quiet = { ...mouse }; demo.close(); } });

  // With a mouse: rest on a card and it opens, move off the pop-up and it closes. Touch and keyboard open and close it themselves.
  document.querySelector(".index").addEventListener("click", event => { byMouse = event.pointerType === "mouse"; clearTimeout(opening); });
  addEventListener("pointermove", event => {
    if (handheld.matches || event.pointerType !== "mouse" || (event.clientX === mouse.x && event.clientY === mouse.y)) return;
    mouse = { x: event.clientX, y: event.clientY };
    if (event.buttons) return; // dragging a slider may leave the pop-up
    if (demo.open) return check();
    const a = event.target.closest?.(".index a") || null;
    if (current && byMouse && a !== card(current)) putBack(); // left before it opened
    if (quiet && Math.hypot(mouse.x - quiet.x, mouse.y - quiet.y) < 40) return; // just closed by hand
    quiet = null;
    if (a === hoverCard) return;
    hoverCard = a; clearTimeout(opening);
    if (a) opening = setTimeout(() => {
      if (demo.open || current || hoverCard !== a) return;
      byMouse = true; history.replaceState(null, "", a.hash); follow();
    }, 800);
  }, { passive: true });
  const forget = () => { clearTimeout(opening); hoverCard = null; };
  addEventListener("scroll", forget, { passive: true });
  document.documentElement.addEventListener("pointerleave", forget);

  // ---- Menu shows where you are ----
  const links = [...document.querySelectorAll(".top nav a")];
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a => { if (a.hash === "#" + entry.target.dataset.view) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }), { rootMargin: "-40% 0px -58% 0px" });
  document.querySelectorAll("[data-view]").forEach(s => seen.observe(s));

  follow();
})();
