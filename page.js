// The menu, the moving line, the problem pop-ups, WhatsApp and the local time.
(() => {
  const $ = id => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, wait = ms => new Promise(done => setTimeout(done, ms));
  document.querySelectorAll("a.brand").forEach(a => a.insertAdjacentHTML("afterbegin", a.closest(".foot") ? LOGO("#e4e6e6", "#dc9a8e") : LOGO()));

  // Menu: the thick line shows which section you are in
  const menu = $("menu"), sheet = $("sheet"), links = [...document.querySelectorAll(".top nav a, .top .contact")];
  sheet.innerHTML = links.map(a => `<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("");
  const openMenu = yes => { sheet.hidden = !yes; menu.textContent = yes ? "Close" : "Menu"; menu.setAttribute("aria-expanded", yes); };
  menu.onclick = () => openMenu(sheet.hidden); sheet.onclick = e => { if (e.target.closest("a")) openMenu(false); };
  addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) { openMenu(false); menu.focus(); } });
  const all = [...links, ...sheet.children], parts = links.map(a => document.querySelector(a.getAttribute("href")));
  const where = () => { let on = parts[0]; for (const p of parts) if (p.getBoundingClientRect().top < innerHeight * .4) on = p; if (scrollY + innerHeight > document.documentElement.scrollHeight - 4) on = parts.at(-1); all.forEach(a => { const yes = a.getAttribute("href") === "#" + on.id; a.classList.toggle("on", yes); yes ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); };
  addEventListener("scroll", where, { passive: true }); addEventListener("resize", where); where();

  // The one brand movement, only when someone presses play
  const wire = $("wire"), play = $("play"), w = () => Math.max(260, wire.clientWidth), line = state => LINE({ w: w(), at: .68, s: innerWidth < 860 ? 5 : 6, state }), path = broken => PATH([["laptop", ""], ["router", ""], ["server", ""]], broken, { w: w(), size: 68, labels: false });
  let busy = false, width = innerWidth;
  async function show(html) { const next = document.createElement("div"); next.innerHTML = html; wire.append(next); if (!calm) { next.animate({ opacity: [0, 1] }, { duration: 250, fill: "backwards" }); [...wire.children].slice(0, -1).forEach(e => e.animate({ opacity: [1, 0] }, { duration: 250, fill: "forwards" })); await wait(260); } wire.replaceChildren(next); }
  wire.innerHTML = `<div>${line("break")}</div>`;
  play.onclick = async () => { if (busy) return; busy = true; for (const [html, ms] of [[line("whole"), 500], [line("break"), 800], [path(1), 1300], [path(-1), 900], [line("whole"), 0]]) { await show(html); await wait(ms); } play.textContent = "Play again"; busy = false; };
  addEventListener("resize", () => { if (!busy && width !== innerWidth) { width = innerWidth; wire.innerHTML = `<div>${line("break")}</div>`; } });

  // Problems: what it is, how I find it, tools, and which demo to run
  const PROBLEMS = {
    latency: ["Latency", "Everything works, but it feels slow. The delay often starts at one place on the route, and every step after it is slow too.", "How I find it", "Measure each step of the route, then look for the first one where the time jumps and stays high.", "Tools: MTR, traceroute, Wireshark, CloudWatch"],
    loss: ["Packet loss", "Data travels in small pieces called packets. When some go missing, calls break up and pages stall while the pieces are sent again.", "How I find it", "Capture traffic at both ends and compare. Whatever left one side but never reached the other shows where it was lost.", "Tools: tcpdump, Wireshark, MTR"],
    routing: ["Routing", "Routing decides which way traffic goes. When a point fails, a healthy network finds another way. A badly planned one simply stops.", "How I find it", "Follow the route tables from one end to the other and find where the path is missing or points the wrong way.", "Works with: VPC route tables, BGP, OSPF, EIGRP"],
    dns: ["DNS", "DNS turns a website name into an address. If the record is wrong or missing, the site looks down even when it is running well.", "How I find it", "Ask the DNS servers directly, compare their answer with the real address, then correct the record.", "Tools: dig, Route 53"],
    vpn: ["VPN", "A VPN is a private tunnel between two networks. Both ends must agree on the same settings, or the tunnel never comes up.", "How I find it", "Compare the settings on both ends, read the negotiation logs, and find the first thing they disagree on.", "Works with: IPsec, AWS VPN, Cisco ASA and Firepower"],
    rules: ["Firewall rules", "Many firewalls read rules from the top and stop at the first match. One rule in the wrong place can block the whole business.", "How I find it", "Trace a test packet, see which rule catches it, then correct the order or the rule.", "Works with: Cisco ASA, Firepower, AWS Network Firewall"],
    waf: ["Web attacks", "Attackers type code into search boxes and forms, hoping the website will run it. A web firewall reads the text first.", "What I do", "Write rules that catch SQL injection and cross-site scripting, then tune them so real customers are not blocked.", "Works with: AWS WAF"],
    alarm: ["Monitoring", "A good alarm tells you about real trouble before customers do. Set it too low and it cries wolf. Set it too high and it stays silent.", "What I do", "Study normal behaviour, then set alarms and dashboards that point to real problems.", "Tools: CloudWatch, SNMP, NetFlow"],
    journey: ["The whole journey", "Every visit passes through these five places. Send a request to see how far it gets.", "What I do", "Capture the traffic, test the route step by step, and find where the delay or packet loss begins.", ""]
  };
  const pop = $("problem");
  document.querySelectorAll("[data-problem]").forEach(b => b.onclick = () => {
    const id = b.dataset.problem, [name, what, how, steps, tools] = PROBLEMS[id];
    $("p-name").textContent = name; $("p-what").textContent = what; $("p-how").textContent = how; $("p-steps").textContent = steps; $("p-tools").textContent = tools;
    const box = document.createElement("div"); box.className = "try"; box.dataset.demo = id; $("p-demo").replaceChildren(box);
    pop.showModal(); pop.scrollTop = 0; runDemo(box); history.pushState({ pop: 1 }, "");
  });
  // The phone's Back button closes the pop-up too
  addEventListener("popstate", () => { if (pop.open) pop.close(); });
  pop.addEventListener("close", () => { $("p-demo").replaceChildren(); if (history.state?.pop) history.back(); });
  pop.onclick = e => { if (e.target === pop) pop.close(); }; $("p-shut").onclick = () => pop.close();

  // WhatsApp link with the typed message, and the visitor's own time
  const text = $("wa-text"), link = () => { $("wa-send").href = "https://wa.me/916005780239?text=" + encodeURIComponent(text.value.trim()); }; text.oninput = link; link();
  const clock = new Intl.DateTimeFormat("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" }), tick = () => { const p = Object.fromEntries(clock.formatToParts(new Date()).map(x => [x.type, x.value])); $("time").textContent = `${p.hour}:${p.minute} ${p.dayPeriod}, ${p.weekday}`; }; tick(); setInterval(tick, 5000);

  // Visitor counter: only on the real website, never while testing on the laptop
  if (/(^|\.)adilmir\.com$/.test(location.hostname)) { const c = document.createElement("script"); c.async = true; c.dataset.goatcounter = "https://adilmir.goatcounter.com/count"; c.src = "https://gc.zgo.at/count.js"; document.head.append(c); }
})();
