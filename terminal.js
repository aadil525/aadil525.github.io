// The command line. Nothing runs until the visitor chooses a device or types.
// All addresses are reserved example addresses, not real systems.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, $ = id => document.getElementById(id);

  // ---- Reading the page, for the laptop's answers ----
  const tidy = el => el.textContent.replace(/\s+/g, " ").trim();
  const rows = section => [...document.querySelectorAll(section + " .rows > div")].map(row => [...row.children].map(tidy));
  const jobs = () => [...document.querySelectorAll("#experience .jobs > li")].map(job => ({
    title: tidy(job.querySelector("h3")), where: tidy(job.querySelector(".where")), when: tidy(job.querySelector(".when")),
    points: [...job.querySelectorAll("ul li")].map(tidy), awards: (job.querySelector(".award")?.innerHTML.split(/<br\s*\/?>/) || []).map(text => text.trim()) }));

  // ---- Devices, and what each one answers. The first command is the one the engineer types. ----
  const devices = {
    firewall: { name: "Firewall", picture: "firewall", ip: "10.0.1.254", prompt: "firewall# ", commands: [
      { run: "packet-tracer input outside tcp 198.51.100.7 51234 192.0.2.10 3389", args: true, say: "A stranger tried to open remote desktop. The firewall said no.",
        out: "Result:\ninput-interface: outside\noutput-interface: inside\nAction: drop\nDrop-reason: (acl-drop) Flow is denied by configured rule" },
      { run: "show access-list", say: "Web visitors may come in. Everyone else hits the last rule, 4,182 times so far.",
        out: "access-list OUTSIDE_IN; 2 elements\naccess-list OUTSIDE_IN line 1 extended permit tcp any host 192.0.2.10 eq https (hitcnt=90211)\naccess-list OUTSIDE_IN line 2 extended deny ip any any (hitcnt=4182)" }] },
    router: { name: "Router", picture: "router", ip: "10.0.1.1", prompt: "router# ", commands: [
      { run: "show ip route", say: "The router knows four ways out, and picks the most exact match for each packet.",
        out: "Gateway of last resort is 203.0.113.1 to network 0.0.0.0\n\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\nC     10.0.1.0/24 is directly connected, GigabitEthernet0/1\nO     10.0.2.0/24 [110/2] via 10.0.1.2, 00:12:41, GigabitEthernet0/1\nB     172.16.0.0/16 [20/0] via 203.0.113.9, 1d04h" },
      { run: "show ip bgp summary", say: "A number in the last column is good news. The neighbour is up and sharing routes.",
        out: "BGP router identifier 10.0.1.1, local AS number 65001\n\nNeighbor     V  AS     Up/Down  State/PfxRcd\n203.0.113.9  4  65002  1d04h    1" }] },
    switch: { name: "Switch", picture: "switch", ip: "10.0.1.3", prompt: "switch# ", commands: [
      { run: "show interfaces status", say: "Two cables are working. The third port has nothing plugged in.",
        out: "Port    Name     Status     Vlan  Duplex Speed\nGi1/0/1 office   connected  10    a-full a-1000\nGi1/0/2 firewall connected  trunk a-full a-1000\nGi1/0/3          notconnect 1     auto   auto" },
      { run: "show vlan brief", say: "VLANs keep groups apart on one switch. The office has its own.",
        out: "VLAN Name         Status    Ports\n---- ------------ --------- ----------\n1    default      active    Gi1/0/3\n10   OFFICE       active    Gi1/0/1" }] },
    dns: { name: "DNS", picture: "book", ip: "10.0.1.53", prompt: "admin@dns:~$ ", commands: [
      { run: "dig shop.example.com +short", args: true, say: "DNS turned the website name into this address.", out: "192.0.2.10" },
      { run: "systemctl is-active named", say: "The DNS service is running.", out: "active" }] },
    vpn: { name: "VPN", picture: "tunnel", ip: "10.0.1.2", prompt: "vpn# ", commands: [
      { run: "show crypto ikev2 sa", say: "READY means the private tunnel is up.",
        out: "Session-id:1, Status:UP-ACTIVE, IKE count:1, CHILD count:1\n\nTunnel-id Local           Remote           Status\n48291037  203.0.113.2/500 198.51.100.8/500 READY\n  Encr: AES-CBC, keysize: 256, Hash: SHA256, DH Grp:14" },
      { run: "show crypto ipsec sa", say: "Packets are going both ways, locked and unlocked. A healthy tunnel.",
        out: "interface: outside\n    current_peer: 198.51.100.8\n    #pkts encaps: 88120, #pkts encrypt: 88120\n    #pkts decaps: 87954, #pkts decrypt: 87954" }] },
    // The laptop reads its answers from the page itself, so they always match the Experience, Skills and Certificates sections
    laptop: { name: "Laptop", picture: "laptop", prompt: "adil-mir# ", commands: [
      { run: "show version", say: "That is me. Pick another command to see more.",
        get out() {
          const [first, ...before] = jobs(), job = j => `${j.title}, ${j.where.split(",")[0]}`, certs = rows("#certificates");
          return ["Adil Mir, Network and Cloud Security Engineer", "Uptime:    6 years", "Location:  Bengaluru, India", "Running:   " + job(first), ...before.map(j => "Previous:  " + job(j)),
            ...first.awards.map(a => "Award:     " + a), ...certs.filter(c => !/^Held|University/.test(c[1])).map(c => "Licence:   " + c[0]),
            ...certs.filter(c => /University/.test(c[1])).map(c => `Education: ${c[0]}, ${c[1]}`)].join("\n");
        } },
      { run: "show experience", say: "That is all of it, newest job first. Scroll inside the window to read on.",
        get out() { return jobs().map(j => [`${j.title}`, j.where, j.when, ...j.points.map(p => "- " + p), ...j.awards.map(a => "* " + a)].join("\n")).join("\n\n"); } },
      { run: "show skills", say: "Everything I work with. Scroll inside the window to read on.",
        get out() { return rows("#skills").map(([name, list]) => `${name}:\n${list}`).join("\n\n"); } },
      { run: "show certificates", say: "My certificates and my degree, with dates.",
        get out() { return rows("#certificates").map(([name, when]) => `${name}\n  ${when}`).join("\n"); } },
      { run: "show contact", say: "I would be glad to hear from you.", out: "Email      aadilmeer62@gmail.com\nPhone      +91 6005780239\nLinkedIn   linkedin.com/in/adilayubmir" }] }
  };

  // Short forms work, like on a real device: sh ip ro
  function find(list, text) {
    const words = text.toLowerCase().split(/\s+/);
    return list.find(c => {
      const parts = c.run.split(" ");
      if (c.args) return words[0].length > 2 && parts[0].startsWith(words[0]);
      return parts.length === words.length && parts.every((p, i) => p.startsWith(words[i]));
    });
  }

  // ---- Fun commands, on every device. The "surprise me" button types them one after another. ----
  const fun = ["coffee", "hire adil", "reboot", "ping adil", "sudo let me in", "whoami", "hello"];
  let nextFun = 0;
  const secrets = [
    [/^(make )?(coffee|tea|chai)$/i, "      ) )\n     ( (\n   ........\n   |      |]\n   \\      /\n    `----'\nCoffee is ready. Uptime extended.", "Five minutes. Then back to the packets.", "coffee"],
    [/^(reboot|reload|restart)( now)?$/i, null, "Did you try turning it off and on again? It really does work."],
    [/^whoami$/i, "admin", "On paper. You can call me Adil."],
    [/^sudo\b/i, "[sudo] password for visitor: ********\nvisitor is not in the sudoers file.\nThis incident will be reported.", "Nice try."],
    [/^(hi|hello|hey|namaste|salaam)$/i, "Hello, visitor. Thank you for looking around.", "Good to meet you."],
    [/^ping( adil| adil-mir)?$/i, "PING adil-mir\n64 bytes from adil-mir: seq=1 time=1 ms\n64 bytes from adil-mir: seq=2 time=1 ms\n64 bytes from adil-mir: seq=3 time=1 ms\n3 sent, 3 received, 0% packet loss", "Awake and listening."],
    [/^hire( adil)?( mir)?$/i, "Checking experience ...... ok\nChecking skills .......... ok\nChecking sense of humour . ok", "Good choice. My email is in the Contact section."]
  ];

  const tty = $("tty"), screen = $("screen"), input = $("command"), say = $("say"), tries = $("tries"), buttons = {};
  const wait = ms => new Promise(done => setTimeout(done, calm ? 0 : ms)); let turn = 0, now = null;
  // Each terminal has its own sound switch. It is on at first, and the choice lasts until the page is closed
  const volume = $("d-sound"), sfx = name => { if (!now.quiet) window.sound?.play(name); };
  const showSound = () => { volume.setAttribute("aria-pressed", String(!now.quiet)); volume.title = now.quiet ? "Sound is off" : "Sound is on"; };
  if (!window.sound) volume.remove();
  volume.onclick = () => { now.quiet = !now.quiet; showSound(); now.quiet ? window.sound.stop() : sfx("pop"); };
  // Only bad news gets a colour: red means a fault
  const line = (text = "", tag = "span") => { const el = document.createElement(tag); let at = 0; for (const m of text.matchAll(/% .*|\bincident\b|\b(?:drop|acl-drop|denied|deny|notconnect)\b/g)) { const bad = document.createElement("em"); bad.textContent = m[0]; el.append(text.slice(at, m.index), bad); at = m.index + m[0].length; } el.append(text.slice(at)); screen.append(el, "\n"); return el; };
  const asked = text => { const el = line(now.prompt, "b"), s = document.createElement("span"); s.textContent = text; el.append(s); screen.scrollTop = screen.scrollHeight; return [el, s]; };
  // A long answer stays at its first line, so it can be read from the top
  function answer(out, words, from) { out.split("\n").forEach(t => line(t)); line(); tty.classList.remove("busy"); screen.scrollTop = from.offsetTop - 12; say.textContent = words; }
  async function type(text) { const mine = ++turn; tty.classList.add("busy"); const [el, s] = asked(""); for (let i = 1; i <= text.length; i++) { s.textContent = text.slice(0, i); if (!calm && text[i - 1] !== " " && (text.length <= 40 ? i % 2 : i % 4 === 1)) sfx("key"); await wait(text.length > 40 ? 10 : 30); if (mine !== turn) { s.textContent = text; line(); return null; } } return el; }
  async function restart(words) { const mine = ++turn; tty.classList.remove("busy"); sfx("fault"); for (const t of ["Restarting " + now.name + "...", "Power .................... ok", "Memory ................... ok", "Saved settings ........... ok", "Network ports ............ ok", "", now.name + " is back.", ""]) { line(t); if (t.endsWith(" ok") && !calm) sfx("key"); if (t.endsWith("is back.")) sfx("fixed"); screen.scrollTop = screen.scrollHeight; await wait(350); if (mine !== turn) return; } say.textContent = words; }
  const secret = (text, el) => { const s = secrets.find(x => x[0].test(text)); if (!s) return false; s[1] ? answer(s[1], s[2], el) : restart(s[2]); return true; };
  const run = async c => { const el = await type(c.run); if (el) answer(c.out, c.say, el); };
  const surprise = async () => { const text = fun[nextFun++ % fun.length], el = await type(text); if (el) secret(text, el); };
  const chip = (text, f) => { const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = text; b.onclick = f; return b; };
  // On a phone the command line opens in a pop-up that fits the screen, so nobody has to scroll to find it
  const phone = matchMedia("(max-width: 860px), (max-height: 500px)"), pop = $("device-pop"), desk = $("desk"), home = desk.parentNode, view = window.visualViewport;
  // Keeps the pop-up inside the part of the screen the phone's keyboard leaves free
  function fit() {
    if (!pop.open || (view && view.scale > 1.05)) return;
    const high = view ? view.height : innerHeight;
    pop.style.setProperty("--top", (view ? view.offsetTop : 0) + "px"); pop.style.setProperty("--high", high + "px");
    pop.classList.toggle("short", high < 540);
  }
  function openPop() {
    if (pop.open) return;
    pop.append(desk); pop.showModal(); fit(); history.pushState({ pop: 1 }, "");
  }
  function shut() { turn++; window.sound?.stop(); desk.hidden = true; for (const k in buttons) buttons[k].setAttribute("aria-pressed", "false"); }
  pop.addEventListener("close", () => {
    home.append(desk); shut();
    if (history.state?.pop) history.back();
  });
  addEventListener("popstate", () => { if (pop.open) pop.close(); });
  phone.addEventListener("change", () => { if (pop.open && !phone.matches) pop.close(); });
  for (const change of ["resize", "scroll"]) view?.addEventListener(change, fit);
  $("d-shut").onclick = () => { if (pop.open) return pop.close(); const open = Object.keys(buttons).find(k => devices[k] === now); shut(); buttons[open].focus(); };
  // Like a real terminal, a tap anywhere on the black part starts typing
  $("tty").onclick = e => { if (!e.target.closest(".tty-bar") && !String(getSelection())) input.focus(); };
  pop.onclick = e => { if (e.target === pop) pop.close(); };
  async function connect(id) {
    now = devices[id]; showSound(); sfx("dive"); for (const k in buttons) buttons[k].setAttribute("aria-pressed", k === id);
    $("prompt").textContent = now.prompt.trim(); input.disabled = false; desk.hidden = false; screen.replaceChildren(); say.textContent = "";
    tries.replaceChildren(...now.commands.map(c => chip(c.run.length > 34 ? c.run.split(" ")[0] : c.run, () => run(c))), chip("surprise me", surprise)); tries.scrollLeft = 0;
    $("d-name").textContent = now.ip ? now.ip + " - SSH" : "adil-mir - Terminal"; tty.classList.add("busy");
    if (phone.matches) openPop();
    // Log in first, as on a real device
    const mine = ++turn;
    if (now.ip) for (const text of ["login as: admin", `admin@${now.ip}'s password:`, ""]) { line(text, text ? "b" : "span"); await wait(450); if (mine !== turn) return; }
    if (now.ip && !calm) sfx("pop");
    run(now.commands[0]);
  }
  $("tty").onsubmit = e => {
    e.preventDefault(); const text = input.value.trim(), c = find(now.commands, text); input.value = ""; if (!text) return; turn++;
    if (/^cl/i.test(text)) return screen.replaceChildren();
    const [el] = asked(text);
    if (c) return answer(c.out, c.say, el); if (secret(text, el)) return;
    if (/^(help|\?)$/i.test(text)) return answer(now.commands.map(x => x.run).join("\n") + "\nclear\n\nJust for fun:\n" + fun.join(", "), "Short forms work too, like sh ip ro.", el);
    sfx("wrong"); const other = Object.values(devices).find(d => d !== now && find(d.commands, text));
    answer(/^sh?o?w?$/i.test(text) ? "% Incomplete command." : "% Invalid input detected.", other ? `That one works on: ${other.name}.` : "Type help to see what works here.", el);
  };
  for (const id of ["laptop", "firewall", "router", "switch", "dns", "vpn"]) { const b = document.createElement("button"); b.type = "button"; b.className = "device"; b.setAttribute("aria-pressed", "false"); b.innerHTML = icon(devices[id].picture) + `<span>${devices[id].name}</span>`; b.onclick = () => connect(id); $("devices").append(b); buttons[id] = b; }
  $("helper").innerHTML = ENGINEER("point");
})();
