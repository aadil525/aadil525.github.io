// The drawn figure: a pencil portrait with drawn shoulders. It breathes, sways, blinks and has ideas.
(() => {
  const body = `
    <g class="breath">
      <path class="shirt" d="M0 590C-50 612 -78 690 -88 800C-98 900 -114 990 -114 1080C-116 1190 -110 1290 -106 1376C-84 1388 -56 1388 -32 1376C-28 1280 -20 1180 -8 1090C4 990 30 910 46 830C54 1000 58 1190 52 1336C190 1376 366 1376 506 1336C500 1190 502 1000 512 830C520 900 548 960 580 1010C600 1040 660 1080 668 1050C672 950 654 880 644 800C634 690 606 612 556 590L470 560H86z"/>
      <path class="hatch" d="M46 830C54 1000 58 1190 52 1336L112 1350C104 1180 92 980 46 830zM512 830C502 1000 500 1190 506 1336L456 1348C462 1180 474 980 512 830zM-88 800C-98 900 -114 990 -114 1080C-116 1190 -110 1290 -106 1376L-78 1382C-84 1200 -78 980 -88 800z"/>
      <path class="fold" d="M279 668C284 900 284 1120 280 1366M46 830C40 780 44 740 58 704M512 830C518 780 514 740 500 704M120 1230c30 20 60 26 96 22M420 1180c-24 22 -46 30 -76 32M-108 1330c24 10 50 10 74 0"/>
      <image href="adil-sketch.png" y="100" width="556" height="572" mask="url(#fade)"/>
      <g class="lids"><path class="lid" d="M204 304C214 281 262 281 275 306C258 324 222 324 204 304z"/><path class="lid" d="M308 312C318 288 368 288 379 312C362 330 326 330 308 312z"/><path class="fold" d="M209 306C224 318 254 319 270 307M313 313C328 325 358 325 374 313"/></g>
    </g>`;
  const defs = `<defs><linearGradient id="fall" x2="0" y2="1"><stop offset=".84" stop-color="#fff"/><stop offset=".97" stop-color="#000"/></linearGradient><mask id="fade" maskUnits="userSpaceOnUse" x="0" y="100" width="556" height="572"><rect y="100" width="556" height="572" fill="url(#fall)"/></mask>
    <pattern id="pencil" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 6h13" stroke="#2b2d2f" stroke-width="3.4" opacity=".42"/></pattern></defs>`;
  const bulb = `<svg viewBox="0 0 64 64"><path class="lit" d="M32 10c-11 0-18 8-18 17 0 7 4 10 7 15 1 2 1 4 1 6h20c0-2 0-4 1-6 3-5 7-8 7-15 0-9-7-17-18-17z"/><path d="M23 53h18M26 58h12M27 46l-3-15 8 5 8-5-3 15"/><path class="rays" d="M32 1v4M7 9l4 4M57 9l-4 4M2 29h5M57 29h5"/></svg>`;
  // Around the portrait, in step with the thought bubble: a laptop with a fault, and once the idea lands, the fix flies out and the shield locks
  const scene = `<svg class="orbit" viewBox="0 0 500 190" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
    <g class="bench">
      <path class="wire" d="M46-7C70-20 78 6 96-6S128-12 160-4"/><circle class="bit" r="3.4"/><circle class="bit late" r="3.4"/>
      <path class="glass" d="M-39-70C-12-73 14-72 39-70C41-50 41-30 39-11H-39C-41-30-41-50-39-70z"/>
      <path class="code" d="M-29-58h26"/><path class="code two" d="M-29-46h40"/><path class="code three" d="M-29-34h30"/>
      <path class="bad" d="M13-38l12 13M25-38l-12 13"/><path class="good" d="M11-31l6 7 12-15"/>
      <path class="base" d="M-52-10C-20-12 20-12 52-10C52-4 49-1 44 0H-44C-49-1-52-4-52-10z"/>
    </g>
    <g class="plane"><path class="trail" d="M-15 1H-52"/><path class="paper" d="M-14-9L17 0L-14 9L-8 0z"/><path d="M-8 0H15"/></g>
    <path class="sparks" d="M378 14l9-10M387 32l14-7M391 52l15-1M388 72l13 6"/>
    <g class="guard"><path class="paper" d="M0-42C6-37 12-35 18-35C19-19 13-8 0-1C-13-8-19-19-18-35C-12-35-6-37 0-42z"/><path class="tick" pathLength="1" d="M-8-22l6 7 11-14"/></g></svg>`;
  document.querySelectorAll("[data-figure]").forEach(spot => {
    spot.innerHTML = `${scene}<svg class="figure" viewBox="-130 105 816 640" role="img" aria-label="Drawing of Adil Mir">${defs}<g class="sway">${body}</g></svg>
      <div class="ideas" aria-hidden="true"><svg class="cloud" viewBox="0 0 150 124"><path d="M38 84C16 86 6 66 18 54C6 38 22 20 40 24C48 6 78 4 88 18C106 8 130 20 128 40C146 50 142 78 122 80C114 96 90 98 80 88C68 98 46 98 38 84z"/><circle cx="116" cy="102" r="7"/><circle cx="134" cy="114" r="4.500"/></svg>
      <span class="ask">?</span>${["broken", "magnifier", "route"].map(n => `<span>${icon(n)}</span>`).join("")}<span>${bulb}</span></div>`;
  });
})();
