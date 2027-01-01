// The visitor's own local time at the bottom of the page, and the WhatsApp card with a ready-made message.
(() => {
  const number = "916005780239";
  const clocks = document.querySelectorAll(".local-time");
  const format = new Intl.DateTimeFormat("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" });
  const tick = () => {
    const p = Object.fromEntries(format.formatToParts(new Date()).map(x => [x.type, x.value]));
    const now = `${p.hour}:${p.minute} ${p.dayPeriod}, ${p.weekday}`;
    clocks.forEach(c => { if (c.textContent !== now) c.textContent = now; });
  };
  tick(); setInterval(tick, 1000);

  const card = document.getElementById("wa"), open = document.querySelector(".whatsapp.corner"), text = document.getElementById("wa-text"), send = document.getElementById("wa-send");
  const link = () => { send.href = `https://wa.me/${number}?text=${encodeURIComponent(text.value.trim())}`; };
  link(); text.addEventListener("input", link);
  // Older browsers without this kind of card go straight to WhatsApp, with the same message
  if (!card.showPopover) { card.hidden = true; open.href = send.href; return; }
  open.setAttribute("role", "button"); open.setAttribute("aria-haspopup", "dialog");
  card.addEventListener("toggle", event => open.setAttribute("aria-expanded", event.newState === "open"));
  let wasOpen = false;
  open.addEventListener("pointerdown", () => { wasOpen = card.matches(":popover-open"); });
  open.addEventListener("click", event => { event.preventDefault(); if (!wasOpen) card.showPopover(); wasOpen = false; });
  open.addEventListener("keydown", event => { if (event.key === " ") { event.preventDefault(); open.click(); } });
  card.querySelector(".shut").addEventListener("click", () => card.hidePopover());
  // The paper plane takes off, then the card closes
  send.addEventListener("click", () => { send.classList.add("gone"); setTimeout(() => { card.hidePopover(); send.classList.remove("gone"); }, 650); });
})();
