// One hand-drawn family, made for this site: wobbly rounded line, one solid part each ("k").
// The first shape is the body and is filled like paper; "o" marks an open shape with no fill.
const ICONS = {
  whatsapp: '<path d="M33 6c15 0 25 11 25 25 0 15-11 26-26 26-5 0-9-1-13-3L6 58l4-13C8 41 7 36 7 32 7 17 18 6 33 6z"/><path d="M23 18l4 0c1 0 2 1 2 2l2 6c0 1 0 2-1 3l-3 3c2 4 5 7 9 9l3-3c1-1 2-2 3-1l6 3c1 1 2 2 1 3-1 5-4 7-8 7-11-1-22-12-23-23 0-5 2-8 5-9z" class="k"/>',
  linkedin: '<path d="M13 8l38-1c4 0 6 2 6 6l1 37c0 5-2 7-6 7l-39 1c-4 0-6-2-6-6L6 15c0-5 2-7 7-7z"/><path d="M16 27l7 0 1 21-8 0zM29 27l7-1 0 3c5-6 14-3 14 6l0 13-7 0 0-11c0-6-7-6-7 0l0 11-7 0z" class="k"/><circle cx="19.500" cy="19" r="3.500" class="k"/>',
  call: '<path d="M14 8l8-1c2 0 3 1 3 3l3 10c0 2 0 3-2 4l-5 4c3 7 8 12 15 16l4-5c1-2 3-2 4-1l10 4c2 1 2 2 2 4l-2 8c-1 2-2 3-4 3C27 57 8 38 8 14c0-3 3-6 6-6z" class="k"/><path class="o" d="M37 8c11 1 18 8 19 19M36 17c6 1 10 5 11 11"/>',
  laptop: '<path d="M13 15c0-3 1-4 4-4l31 1c3 0 4 1 4 4l-1 24-38 1z"/><path d="M5 46l54-1c0 6-2 8-6 8l-41 1c-4 0-7-3-7-8z" class="k"/><path d="M22 21l7 6-7 6M33 34l9-1"/>',
  server: '<path d="M17 9l31-1 1 47-33 1z"/><path d="M16 10c0-3 1-4 4-4l25-1c3 0 4 2 4 4l0 9-33 1z" class="k"/><path d="M22 27l20-1 1 8-21 1zM22 41h11"/><circle cx="41" cy="45" r="2.500" class="k"/>',
  router: '<path d="M32 7c15 0 25 10 25 25S47 57 31 57 7 46 7 31 18 7 32 7z"/><path d="M32 28V15M27 20l5-6 5 6M32 36v13M27 45l5 5 5-5M10 32h13M19 27l5 5-5 5M54 32H41M45 27l-5 5 5 5"/>',
  switch: '<path d="M7 24l49-2c2 0 3 1 3 3l-1 18c0 2-1 3-3 3L9 47c-2 0-3-1-3-3z"/><path d="M13 30l7-1 0 8-7 0zM24 29h7l1 8h-8zM36 29l7-1v8h-7zM47 28l6 0v8h-6z" class="k"/><path d="M16 47c0 7-6 4-6 11M28 47l1 11M40 46c0 7 6 5 7 11"/>',
  firewall: '<path d="M7 27l50-1 0 30-49 1z"/><path d="M8 36l49-1M8 46l49-1M24 27v9M42 26v9M16 36v10M33 36v10M49 35v10M24 46v10M41 46v10"/><path d="M33 3c8 7 10 12 6 17-4 4-12 3-14-2-1-4 1-6 3-9 1 3 2 4 4 4 1-3 0-6 1-10z" class="k"/>',
  cloud: '<path d="M17 50C8 50 4 44 5 37c1-6 5-9 10-9 0-10 7-17 16-17 8 0 14 5 16 13 7 0 12 5 12 13 0 8-5 12-12 12z"/><path d="M22 27c1-5 4-8 9-9M32 42V31M27 35l5-5 5 5"/>',
  rj45: '<path d="M16 10l31-1 1 28-32 1z"/><path d="M23 10v9M28 10v9M33 10v9M38 9v9M43 9v9"/><path d="M25 38l14-1 0 9-13 1z" class="k"/><path d="M32 47c-1 11 13 3 15 13"/>',
  cable: '<path d="M27 12c12-1 20 7 20 18S38 49 27 49 8 41 8 30 16 12 27 12z"/><path d="M27 19c7 0 12 5 13 11 0 7-6 12-13 12s-12-5-12-12 5-11 12-11zM47 29c5 4 3 9 3 15"/><path d="M44 44l12-1 0 12-11 1z" class="k"/><path d="M47 56v4M53 55v5"/>',
  attacker: '<path d="M8 58C9 25 17 6 32 6s23 18 24 51z"/><path d="M19 36c0-11 5-18 13-18s13 7 13 17-5 14-13 14-13-4-13-13z" class="k"/><path d="M25 32l5 3M39 32l-5 3M28 42c3-2 6-2 8 0" class="w"/>',
  shield: '<path d="M32 6c7 5 14 7 21 7 1 23-5 36-21 45C16 49 10 36 11 14c8 0 15-3 21-8z"/><path d="M32 13c5 3 9 5 15 5 0 17-4 26-15 33z" class="k"/><path d="M18 31l7 7"/>',
  lock: '<path d="M14 29l36-1 1 27-37 1z"/><path d="M21 28c-2-14 3-21 11-21s13 7 12 21"/><path d="M32 36c3 0 5 2 5 4s-1 3-2 4l1 6h-7l1-6c-2-1-3-2-3-4 0-3 2-4 5-4z" class="k"/>',
  key: '<path d="M19 20c8-1 13 5 13 12s-5 13-12 13S7 39 7 32s5-12 12-12z"/><path d="M32 32l26-1 0 11M47 32v8"/><circle cx="18" cy="32" r="4.500" class="k"/>',
  globe: '<path d="M31 8c14 0 24 9 25 23 0 15-10 25-24 25S8 46 8 32 17 8 31 8z"/><path d="M9 27c15-2 31-2 46-1M10 40c14 1 28 1 44 0M32 8c-13 13-13 34 0 48M32 8c12 13 12 34 0 48"/><path d="M39 35l19 9-8 3 5 9-5 2-5-8-6 5z" class="k"/>',
  envelope: '<path d="M7 17l49-2 1 34-49 1z"/><path d="M7 17l49-2-23 22c-1 1-2 1-3 0z" class="k"/><path d="M9 49l16-15M56 48L39 33"/>',
  wifi: '<path class="o" d="M7 27c14-14 36-14 50-1M16 37c9-9 23-9 32 0M24 46c5-5 11-5 16 0"/><circle cx="32" cy="54" r="4" class="k"/>',
  tower: '<path class="o" d="M32 22L16 58M32 22l16 35M23 43l18-1M27 33l14 9-20 9M19 6c-6 6-6 15 0 21M45 6c6 6 6 15 0 21"/><circle cx="32" cy="17" r="5" class="k"/>',
  bug: '<path d="M32 22c9 0 14 7 14 16s-6 18-14 18-14-8-14-17 5-17 14-17z"/><path d="M22 23c0-14 20-15 21 0-6 5-15 5-21 0z" class="k"/><path d="M32 27v28M18 38L7 37M46 37l11-1M20 29l-9-8M44 29l9-8M21 48l-9 9M43 48l9 8"/>',
  book: '<path d="M8 12c9-2 18-1 24 4 6-5 15-6 24-4l0 38c-9-1-18 0-24 5-6-5-15-6-24-5z"/><path d="M32 16v38M14 22c4-1 8 0 11 1M14 30c4-1 8 0 11 1M14 38c4-1 8 0 11 1"/><path d="M39 13l11-2 0 22-6-5-5 6z" class="k"/>',
  magnifier: '<path d="M26 8c11 0 18 8 18 18s-8 18-18 18S8 37 8 26 16 8 26 8z"/><path d="M41 37l16 15c2 3-2 7-5 5L37 41z" class="k"/><path d="M17 26c0-5 4-9 9-9"/>',
  bell: '<path d="M10 47c6-5 7-11 7-20 0-8 6-14 15-14 8 0 14 6 14 14 0 9 2 15 8 19z"/><path d="M25 47l14-1c0 7-2 10-7 10s-7-3-7-9z" class="k"/><path d="M32 13V6M24 27c0-4 2-6 5-7"/>',
  chart: '<path d="M8 9l48-2 1 47-48 2z"/><path d="M15 38l5 0 0 11-5 0zM26 29l5 0 0 20-5 0zM37 33l5 0 0 15-5 0zM47 21l5 0 0 27-5 0z" class="k"/><path d="M15 29l12-9 11 4 13-11"/>',
  terminal: '<path d="M6 13l51-2 1 41-51 1z"/><path d="M6 12l51-2 0 10-51 1z" class="k"/><path d="M14 29l8 6-8 7M29 42l13-1"/>',
  dish: '<path d="M11 15c-3 21 13 38 35 35z"/><path d="M28 33l14-13M20 45l-7 13 25 0-6-8"/><circle cx="45" cy="17" r="5" class="k"/>',
  database: '<path d="M11 14c0-5 41-6 42 0l0 36c-1 9-42 9-42 0z"/><path d="M11 14c0-9 42-9 42 0 0 8-42 8-42 0z" class="k"/><path d="M11 27c2 7 40 7 42 0M11 39c2 7 40 7 42 0"/>',
  phone: '<path d="M20 6l25-1c2 0 2 1 2 3l-1 48c0 2-1 3-3 3l-23 0c-2 0-3-1-3-3l1-47c0-2 1-3 2-3z"/><path d="M18 13l28-1-1 32-27 1z" class="k"/><path d="M29 52l6 0"/>',
  tunnel: '<path d="M6 57V33C6 17 17 7 32 7s26 11 26 26l0 23z"/><path d="M18 57V35c0-9 6-15 14-15s14 6 14 15l0 21z" class="k"/><path d="M32 53v-6M32 41v-6" class="w"/><path d="M9 27l9 3M18 13l6 8M46 13l-6 8M55 27l-9 3"/>',
  stopwatch: '<path d="M32 16c12 0 21 9 21 21s-9 21-21 21-21-9-21-21 8-21 21-21z"/><path d="M32 37V22c9 0 15 6 15 15z" class="k"/><path d="M25 6l14 0M32 7v9M49 20l5-5"/>',
  route: '<path class="o" d="M17 32c18 0 11-19 28-19M17 32c18 0 11 19 28 19"/><circle cx="12" cy="32" r="6" class="k"/><path d="M51 7c4 0 6 3 6 6s-3 6-6 6-6-3-6-6 2-6 6-6zM51 45c4 0 6 3 6 6s-3 6-6 6-6-3-6-6 2-6 6-6z"/>',
  broken: '<path class="o" d="M3 36h13M48 32h13M28 9l3 9M41 9l-4 9M22 13l5 7"/><path d="M16 26l11-1 0 21-11 1zM37 23l11-1 0 20-11 1z" class="k"/><path d="M27 31h5M27 40h5"/>',
  chip: '<path d="M17 18l30-1 0 30-30 0z"/><path d="M25 26l14-1 0 14-14 0z" class="k"/><path d="M24 17V7M32 17V7M40 17V7M24 57V47M32 57V47M40 57V47M17 25H7M17 32H7M17 40H7M57 25H47M57 32H47M57 40H47"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[name]}</svg>`;
document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
