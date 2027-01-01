// The clickable drawing. Each device opens an SSH window, and the engineer logs in and types.
// All addresses are reserved example addresses, not real systems.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = id => document.getElementById(id);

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
        out: "BGP router identifier 10.0.1.1, local AS number 65001\n\nNeighbor        V    AS     Up/Down   State/PfxRcd\n203.0.113.9     4    65002  1d04h     1" }] },
    switch: { name: "Switch", picture: "switch", ip: "10.0.1.3", prompt: "switch# ", commands: [
      { run: "show interfaces status", say: "Two cables are working. The third port has nothing plugged in.",
        out: "Port      Name       Status       Vlan   Duplex  Speed\nGi1/0/1   office     connected    10     a-full  a-1000\nGi1/0/2   firewall   connected    trunk  a-full  a-1000\nGi1/0/3              notconnect   1      auto    auto" },
      { run: "show vlan brief", say: "VLANs keep groups apart on one switch. The office has its own.",
        out: "VLAN Name         Status    Ports\n---- ------------ --------- ----------\n1    default      active    Gi1/0/3\n10   OFFICE       active    Gi1/0/1" }] },
    dns: { name: "DNS", picture: "book", ip: "10.0.1.53", prompt: "admin@dns:~$ ", commands: [
      { run: "dig shop.example.com +short", args: true, say: "DNS turned the website name into this address.", out: "192.0.2.10" },
      { run: "systemctl is-active named", say: "The DNS service is running.", out: "active" }] },
    vpn: { name: "VPN", picture: "tunnel", ip: "10.0.1.2", prompt: "vpn# ", commands: [
      { run: "show crypto ikev2 sa", say: "READY means the private tunnel is up.",
        out: "Session-id:1, Status:UP-ACTIVE, IKE count:1, CHILD count:1\n\nTunnel-id  Local            Remote            Status  Role\n48291037   203.0.113.2/500  198.51.100.8/500  READY   INITIATOR\n  Encr: AES-CBC, keysize: 256, Hash: SHA256, DH Grp:14" },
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

  // ---- The SSH window ----
  const ssh = $("ssh"), screen = $("screen"), input = $("command"), bubble = $("bubble"), tries = $("tries"), tabs = $("tabs"), buttons = {};
  const wait = ms => new Promise(done => setTimeout(done, calm ? 0 : ms));
  const typist = $("typist"), away = () => window.engineer, sfx = name => window.sound?.play(name);
  let turn = 0, now = null, here = null, seated = null;
  $("typist").innerHTML = `<svg viewBox="0 0 190 178" aria-hidden="true"><g transform="translate(190 0) scale(-1 1)">
    <path d="M4 170c60-2 120 2 182-1M48 141h30M63 142v26M50 168l13-9 13 9"/>
    <path class="leg" d="M64 130L94 131L93 163"/><path class="shoe" d="M93 164l9 0"/>
    <path class="arm-edge arm b" d="M68 99L88 113L121 112"/><path class="arm-fill arm b" d="M68 99L88 113L121 112"/>
    <path class="body-edge" d="M64 126L68 100"/><path class="body-fill" d="M64 126L68 100"/><path class="belt" d="M54 130l20 1"/>
    <g class="head"><g transform="translate(70 91) rotate(6) translate(-96 -60)"><path class="paper" d="M97 26c11 0 18 7 18 17s-7 17-18 17-17-7-17-17 6-17 17-17z"/><path class="solid" d="M78 36c0-14 8-23 20-23 11 0 18 8 19 19l10 3c1 2 0 3-2 3z"/><path d="M101 44c0-6 9-6 9 0s-9 6-9 0zM101 43l-13-2M106 53c3 1 5 0 6-2"/></g></g>
    <path class="paper" d="M104 122l76-1 0 6-76 1z"/><path d="M172 128l3 41"/><path class="solid" d="M112 117l40-1 0 5-40 1z"/><path class="paper" d="M150 116l10-31 5 1-9 31z"/>
    <path class="arm-edge arm a" d="M68 99L90 116L126 113"/><path class="arm-fill arm a" d="M68 99L90 116L126 113"/>
    <g class="sip"><path class="arm-edge" d="M68 99L86 111L99 93"/><path class="arm-fill" d="M68 99L86 111L99 93"/><path class="paper" d="M93 80h15l-1 14c-4 2-9 2-13 0zM108 83c7-1 7 8 0 8"/><path class="steam" d="M97 74c-3-4 3-5 0-10M104 74c-3-4 3-5 0-10"/></g>
    <path class="keys" d="M120 102l-3-7M129 101l1-8M137 103l5-6"/></g></svg>`;

  // Colours, as a terminal would show them: addresses, good news, bad news
  const words = /(\b\d{1,3}(?:\.\d{1,3}){3}(?:\/\d+)?\b)|\b(READY|UP-ACTIVE|active|connected|permit|Welcome|ok)\b|(% .*|\bincident\b|\b(?:drop|acl-drop|denied|deny|notconnect)\b)/g;
  function paint(el, text) {
    let at = 0;
    for (const m of text.matchAll(words)) {
      const bit = document.createElement("i");
      bit.className = m[1] ? "ip" : m[2] ? "ok" : "bad"; bit.textContent = m[0];
      el.append(text.slice(at, m.index), bit); at = m.index + m[0].length;
    }
    el.append(text.slice(at));
  }
  const line = (text = "", kind = "") => { const el = document.createElement("span"); el.className = kind; if (kind) el.textContent = text; else paint(el, text); screen.append(el, "\n"); screen.scrollTop = screen.scrollHeight; return el; };
  async function type(prompt, text, mine, kind = "prompt") {
    const row = line(prompt, kind), words = document.createElement("b");
    row.append(words);
    ssh.classList.add("typing");
    if (calm) words.textContent = text;
    else for (let i = 1; i <= text.length; i++) {
      words.textContent = text.slice(0, i);
      if (text[i - 1] !== " " && (text.length <= 40 ? i % 2 : i % 4 === 1)) sfx("key");
      await wait(text.length > 40 ? 16 : 42);
      if (mine !== turn) return false;
    }
    ssh.classList.remove("typing");
    await wait(260);
    return mine === turn;
  }
  async function answer(out, say, mine) {
    // A long answer stays at its first line, so it can be read from the top
    const asked = screen.lastElementChild;
    for (const text of out.split("\n")) {
      line(text);
      screen.scrollTop += Math.min(0, asked.getBoundingClientRect().top - screen.getBoundingClientRect().top);
      await wait(50); if (mine !== turn) return;
    }
    const top = screen.scrollTop; line(); if (asked.getBoundingClientRect().top < screen.getBoundingClientRect().top) screen.scrollTop = top;
    bubble.textContent = say; bubble.hidden = !say;
  }
  const stop = () => { ssh.classList.remove("typing", "coffee", "dark"); return ++turn; };
  async function reboot(say, mine) {
    bubble.hidden = true; sfx("fault"); line("Restarting " + now.name + "..."); await wait(900); if (mine !== turn) return;
    ssh.classList.add("dark"); await wait(1100); if (mine !== turn) return;
    ssh.classList.remove("dark"); screen.replaceChildren(); sfx("pop");
    for (const text of ["Power .................... ok", "Memory ................... ok", "Saved settings ........... ok", "Network ports ............ ok", "Engineer at the desk ..... ok"]) { line(text); sfx("key"); await wait(420); if (mine !== turn) return; }
    line(); line(now.name + " is back."); line(); sfx("fixed");
    bubble.textContent = say; bubble.hidden = false;
  }
  function play([, out, say, coffee], mine) {
    if (!out) return reboot(say, mine);
    if (coffee) { ssh.classList.add("coffee"); setTimeout(() => { if (mine === turn) ssh.classList.remove("coffee"); }, 9000); }
    return answer(out, say, mine);
  }
  async function surprise() {
    const mine = stop(), text = fun[nextFun++ % fun.length];
    bubble.hidden = true;
    if (await type(now.prompt, text, mine)) await play(secrets.find(s => s[0].test(text)), mine);
  }
  async function run(command) {
    const mine = stop();
    bubble.hidden = true;
    if (await type(now.prompt, command.run, mine)) await answer(command.out, command.say, mine);
  }
  async function connect(id) {
    const mine = stop();
    now = devices[here = id];
    for (const key in devices) { buttons[key].map.classList.toggle("active", key === id); buttons[key].tab.setAttribute("aria-pressed", key === id); }
    ssh.setAttribute("aria-label", now.ip ? "SSH session on the " + now.name : "Command line");
    ssh.classList.toggle("story", !now.ip);
    $("prompt").textContent = now.prompt.trim();
    $("ssh-title").textContent = now.ip ? now.ip + " - SSH" : "adil-mir - Terminal";
    tries.replaceChildren(...now.commands.map(c => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = c.run.length > 34 ? c.run.split(" ")[0] : c.run;
      b.addEventListener("click", () => run(c));
      return b;
    }), Object.assign(document.createElement("button"), { type: "button", className: "fun", textContent: "surprise me", onclick: surprise }));
    screen.replaceChildren(); bubble.hidden = true;
    if (!ssh.open) {
      // The engineer from the top of the page runs down, lands on the device and dives in
      typist.classList.toggle("empty", !!away());
      sfx("dive");
      if (away() && (!await away().visit(buttons[id].map, now.name) || mine !== turn)) return;
      ssh.showModal(); sfx("pop");
      // The window grows out of the device that was clicked
      const from = buttons[id].map.getBoundingClientRect(), box = ssh.getBoundingClientRect();
      if (!calm) ssh.animate([{ transform: `translate(${from.x + from.width / 2 - box.x - box.width / 2}px, ${from.y + from.height / 2 - box.y - box.height / 2}px) scale(.08)`, opacity: .3 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2, .9, .3, 1.1)" });
      await wait(400);
      if (!ssh.open) return;
      if (away()) seated = away().sit(buttons[here].tab, typist, ssh).then(ok => { if (ok) typist.classList.remove("empty"); seated = null; });
    }
    if (seated) await seated;
    if (mine !== turn) return;
    if (now.ip) {
      if (!await type("login as: ", "admin", mine, "plain")) return;
      line("Authenticating with public key \"adil-laptop\"", "plain"); await wait(480); if (mine !== turn) return;
      line("Connected to " + now.name + ". Welcome, Adil.", "faint"); line(); await wait(350); if (mine !== turn) return;
    }
    run(now.commands[0]);
  }
  $("tty").addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim(), command = find(now.commands, text);
    input.value = "";
    if (!text) return;
    if (/^(exit|quit|logout)$/i.test(text)) { ssh.close(); return; }
    const mine = stop();
    if (/^cl/i.test(text)) { screen.replaceChildren(); return; }
    line(now.prompt, "prompt").append(Object.assign(document.createElement("b"), { textContent: text }));
    const secret = !command && secrets.find(s => s[0].test(text));
    if (secret) play(secret, mine);
    else if (command) answer(command.out, command.say, mine);
    else if (/^(help|\?)$/i.test(text)) answer(now.commands.map(c => c.run).join("\n") + "\nclear\nexit\n\nJust for fun:\n" + fun.join(", "), "Short forms work too, like sh ip ro.", mine);
    else {
      sfx("wrong");
      const other = Object.values(devices).find(d => d !== now && find(d.commands, text));
      answer(/^sh?o?w?$/i.test(text) ? "% Incomplete command." : "% Invalid input detected.", other ? "That one works on: " + other.name + "." : "Type help to see what works here.", mine);
    }
  });
  ssh.addEventListener("close", () => { stop(); if (away()) { typist.classList.add("empty"); away().home(buttons[here].map); } for (const key in buttons) buttons[key].map.classList.remove("active"); });
  ssh.addEventListener("click", event => { if (event.target === ssh || event.target.closest(".close")) ssh.close(); });

  // ---- Drawing ----
  const map = $("map");
  const cables = [
    ["M62 75C110 60 150 100 205 150", true], ["M62 240C115 250 150 210 205 150"], ["M205 150C250 130 300 170 350 150"],
    ["M350 150C400 150 440 110 495 75"], ["M350 150C410 165 440 215 495 235"], ["M350 150C355 210 330 250 340 300"], ["M185 305C240 325 290 290 340 300"]];
  map.innerHTML = `<svg viewBox="0 0 560 370" preserveAspectRatio="none" aria-hidden="true">${cables.map(([d, bad], i) =>
    `<path d="${d}"${bad ? ' class="bad-line"' : ""}/>` + (bad ? "" : `<circle class="dot" r="5" style="offset-path:path('${d}');animation-delay:-${i * .7}s"/>`)).join("")}</svg><p class="hint">Click a device to&nbsp;log&nbsp;in</p>`;
  for (const [id, x, y, picture, name] of [
    [null, 62, 75, "attacker", "Attacker"], [null, 62, 240, "globe", "Internet"], ["firewall", 205, 150], ["router", 350, 150], ["switch", 495, 75], ["dns", 495, 235], ["vpn", 340, 300], ["laptop", 185, 305]]) {
    const device = devices[id], el = document.createElement(id ? "button" : "div"), label = document.createElement("span");
    el.className = "device";
    el.style.left = x / 5.6 + "%"; el.style.top = y / 3.7 + "%";
    el.innerHTML = icon(id ? device.picture : picture);
    label.textContent = id ? device.name : name;
    el.append(label);
    if (id) {
      el.type = "button";
      const tab = document.createElement("button");
      tab.type = "button"; tab.innerHTML = icon(device.picture) + `<span>${device.name}</span>`; tab.setAttribute("aria-label", device.name);
      tabs.append(tab);
      for (const b of [el, tab]) b.addEventListener("click", () => connect(id));
      buttons[id] = { map: el, tab };
    }
    map.append(el);
  }
})();
