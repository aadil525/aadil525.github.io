// Text for each stop on the network path, in the same order as the buttons.
const stops = [
  ["Pages load slowly, or the connection drops for some people and not for others.",
   "Capture the traffic, test the route step by step, and find where the delay or packet loss begins."],
  ["The website name does not open, or it sends people to the wrong place.",
   "Check the DNS records and how they are answered, then correct the setup in Route 53."],
  ["Attackers try to slip harmful code through forms and links, or real visitors get blocked by mistake.",
   "Write and tune AWS WAF rules that stop the attack and let genuine visitors through."],
  ["A rule blocks something it should allow, or lets through something it should stop.",
   "Trace which rule made the decision, then correct it on AWS Network Firewall or Cisco firewalls."],
  ["Systems inside the cloud cannot reach each other, the office or the internet.",
   "Review the subnets, route tables and VPN links, then fix the path and keep sensitive systems separate."]
];

// Requests a visitor can send. "stopsAt" is the stop that blocks it, if any.
const requests = {
  visitor: { stopsAt: null, result: "Delivered. A genuine visitor passes every check and reaches the website." },
  attack: { stopsAt: 2, result: "Blocked at the web firewall. The form contained database commands, so a rule stopped it." },
  port: { stopsAt: 3, result: "Blocked at the network firewall. No rule allows traffic on that port, so it goes no further." }
};

const path = document.getElementById("path");
const packet = path.querySelector(".packet");
const trace = document.getElementById("trace");
const buttons = [...path.querySelectorAll(".stop")];
let packetAt = 0;
let journey = 0; // a new click cancels the journey in progress

const wait = ms => new Promise(done => setTimeout(done, ms));

function movePacket(to = packetAt) {
  packetAt = to;
  const area = path.getBoundingClientRect();
  const node = buttons[to].querySelector(".node").getBoundingClientRect();
  packet.style.left = node.left - area.left + node.width / 2 + "px";
  packet.style.top = node.top - area.top + node.height / 2 + "px";
}

function clearJourney() {
  journey++;
  trace.textContent = "";
  packet.classList.remove("gone");
  buttons.forEach(b => b.classList.remove("passed", "blocked"));
}

function showStop(i) {
  buttons.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
  document.getElementById("wrong").textContent = stops[i][0];
  document.getElementById("fix").textContent = stops[i][1];
}

buttons.forEach((button, i) => button.addEventListener("click", () => {
  clearJourney();
  showStop(i);
  movePacket(i);
}));

async function send(request) {
  clearJourney();
  const mine = journey;
  buttons.forEach(b => b.setAttribute("aria-pressed", "false"));
  // Jump back to the start without sliding
  packet.style.transition = "none";
  movePacket(0);
  packet.offsetWidth;
  packet.style.transition = "";
  buttons[0].classList.add("passed");
  trace.textContent = "On its way…";

  const lastStop = request.stopsAt ?? buttons.length - 1;
  for (let i = 1; i <= lastStop; i++) {
    movePacket(i);
    await wait(950);
    if (mine !== journey) return;
    buttons[i].classList.add(i === request.stopsAt ? "blocked" : "passed");
  }
  if (request.stopsAt !== null) packet.classList.add("gone");
  showStop(lastStop);
  trace.textContent = request.result;
}

document.querySelectorAll("[data-send]").forEach(button =>
  button.addEventListener("click", () => send(requests[button.dataset.send])));

// Fill the line beside the jobs as the reader scrolls
const jobs = document.querySelector(".jobs");
const jobItems = [...jobs.children];
function markProgress() {
  const box = jobs.getBoundingClientRect(), eye = innerHeight * .6;
  jobs.style.setProperty("--read", Math.min(1, Math.max(0, (eye - box.top - 50) / (box.height - 50))));
  jobItems.forEach(li => li.classList.toggle("reached", li.getBoundingClientRect().top + 45 < eye));
}

addEventListener("scroll", markProgress, { passive: true });
addEventListener("resize", () => { movePacket(); markProgress(); });
markProgress();
