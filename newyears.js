/* XFD New Year look. revamp.js loads it only from December 26 to January 4 (visitor's clock), so it
   switches itself off. Preview any time with ?newyears=on, hide it with ?newyears=off. With
   ?newyears=on&nytest=10 the clock has 10 seconds left; nytest=0 shows the day itself.
   Tribute and homage stories are left plain. Confetti, fireworks and lights stop with the
   "Stop the party" button, and never move for people whose device asks for less motion. */
(function(){
  const PLAIN = /roberta-flack|michelle-trachtenberg|kick-the-sun|tagawa-mortal-kombat|bronson|lawrence/;
  const body = document.body, page = body.dataset.page || "";
  if(PLAIN.test((body.dataset.id || "") + location.pathname + location.search)) return;
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const q = new URLSearchParams(location.search), n0 = new Date();
  const test = q.get("newyears") === "on" && q.has("nytest") ? Math.max(0, +q.get("nytest") || 0) : null;
  const YEAR = n0.getFullYear() + (n0.getMonth() === 0 && n0.getDate() <= 4 ? 0 : 1);   // Jan 1 to 4: already here
  const target = test === null ? new Date(YEAR, 0, 1).getTime() : Date.now() + test * 1000;
  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "newyears.css?v=1";
  css.onload = start; document.head.append(css);
  const el = (cls, html, tag="div") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html || ""; return e; };
  const LOGO = '<img src="assets/revamp/xfd_logo_trimmed.png" alt="XFD">';
  const COLORS = ["#ffd15a","#fff3c4","#e8ecf7","#ffd15a","#39d5ff","#b06bff","#ff8a2b"];
  const HAT = '<svg viewBox="0 0 80 96" aria-hidden="true"><path d="M40 12 70 84Q40 96 10 84z" fill="#8a35ff"/><path d="M32 31 48 31 54 46 26 46zM20 60 60 60 66 75 14 75z" fill="#39d5ff"/><path d="M10 84Q40 96 70 84" fill="none" stroke="#ffd15a" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="11" r="10" fill="#ffd15a"/><path d="M40 1v20M30 11h20M33 4l14 14M47 4 33 18" stroke="#fff3c4" stroke-width="2"/></svg>';

  /* Footer scene: a city at midnight, the ball on its pole, the year sign, the logo on a billboard. */
  const tower = (x, w, h, c, lit) => { let s = `<rect x="${x}" y="${210-h}" width="${w}" height="${h}" fill="${c}"/>`;
    for(let y = 218 - h, r = 0; y < 196; y += 13, r++) for(let wx = x + 6, k = 0; wx < x + w - 8; wx += 11, k++)
      if((x + r*7 + k*5) % (lit ? 3 : 5) === 0) s += `<rect x="${wx}" y="${y}" width="5" height="7" fill="${(r + k) % 4 ? "#ffd98a" : "#9fe8ff"}" opacity="${lit ? .85 : .4}"/>`;
    return s; };
  const burst = (x, y, r, c, b) => `<g class="ny-tw${b ? " b" : ""}" stroke="${c}" stroke-width="2.4" stroke-linecap="round">${Array.from({length:14}, (_, i) => { const a = i * Math.PI / 7, k = i % 2 ? .62 : 1;
    return `<path d="M${(x + Math.cos(a)*r*.3).toFixed(1)} ${(y + Math.sin(a)*r*.3).toFixed(1)}L${(x + Math.cos(a)*r*k).toFixed(1)} ${(y + Math.sin(a)*r*k).toFixed(1)}"/>`; }).join("")}<circle cx="${x}" cy="${y}" r="3" fill="${c}" stroke="none"/></g>`;
  const SCENE = `<svg viewBox="0 0 1200 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><radialGradient id="ny-gold" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffd15a"/><stop offset="1" stop-color="#a86a00"/></radialGradient></defs>
    ${burst(452,44,34,"#ffd15a")}${burst(748,52,30,"#39d5ff",1)}${burst(210,60,30,"#b06bff",1)}${burst(990,46,34,"#ffd15a")}${burst(870,84,20,"#e8ecf7")}${burst(336,92,18,"#ff8a2b",1)}
    ${[[0,70,92],[62,54,128],[150,78,84],[250,60,140],[322,84,100],[420,56,150],[690,60,146],[764,80,96],[858,58,132],[930,84,88],[1030,62,120],[1104,96,98]].map(b => tower(b[0], b[1], b[2], "#1a1c44")).join("")}
    ${[[-10,96,60],[98,70,96],[196,64,72],[380,74,84],[476,66,112],[654,70,108],[736,72,78],[826,90,62],[960,66,100],[1050,80,70],[1150,60,90]].map(b => tower(b[0], b[1], b[2], "#0b0c22", 1)).join("")}
    <g transform="translate(398 84)"><path d="M14 42v14M68 42v14" stroke="#4a4f7a" stroke-width="3"/><rect width="82" height="42" rx="5" fill="#07060d" stroke="#ffd15a" stroke-width="2.5"/><image href="assets/revamp/xfd_logo_trimmed.png" x="9" y="6" width="64" height="30" preserveAspectRatio="xMidYMid meet"/></g>
    <g transform="translate(700 150)"><path d="M26-18 34 0 46-20" fill="none" stroke="#8d93ad" stroke-width="2.5"/><rect width="70" height="48" rx="8" fill="#2a2140"/><rect x="7" y="7" width="44" height="34" rx="6" fill="#ffd15a"/><path d="M23 15v18l15-9z" fill="#07060d"/><circle cx="60" cy="16" r="3.5" fill="#39d5ff"/><circle cx="60" cy="28" r="3.5" fill="#b06bff"/></g>
    <path d="M556 210V112l14-12h60l14 12v98z" fill="#131538"/><path d="M600 100V22" stroke="#8d93ad" stroke-width="4"/>
    <rect x="566" y="110" width="68" height="28" rx="4" fill="#07060d" stroke="#ffd15a" stroke-width="2"/><text class="ny-year" x="600" y="131" text-anchor="middle">${YEAR}</text>
    ${tower(566,68,62,"none",1)}
    <g class="ny-ball"><circle cx="600" cy="36" r="15" fill="url(#ny-gold)"/><path d="M586 31h28M586 41h28M595 22v28M605 22v28" stroke="#a86a00" stroke-width="1.2" opacity=".7"/><circle cx="595" cy="31" r="3" fill="#fff"/></g>
    <path d="M0 204h1200v6H0z" fill="#0b0c22"/></svg>`;

  const unit = (u, name) => `<div class="ny-u" data-u="${u}"><span class="ny-fs"></span><small>${name}</small></div>`;
  const board = big => el("ny-board " + (big ? "ny-big" : "ny-slim"),
    `<div class="ny-head"><span class="ny-from">from</span>${LOGO}<b><span class="ny-k">Live · your local time</span><span class="ny-t">Countdown to <em>${YEAR}</em></span></b></div>
     <div class="ny-clock" aria-hidden="true">${unit("d","Days")}<i></i>${unit("h","Hours")}<i></i>${unit("m","Mins")}<i></i>${unit("s","Secs")}</div>
     <p class="ny-happy" aria-hidden="true">Happy New Year <em>${YEAR}!</em></p>
     <span class="sr-only" role="status">Countdown to New Year ${YEAR}, midnight on January 1 in your local time.</span>
     ${still ? "" : '<button type="button"></button>'}`, "section");

  let on = !still; try { if(localStorage.getItem("xfd-party") === "off") on = false; } catch(e){}
  let sky, done = false, boards = [];
  function start(){
    root.classList.add("newyear");
    const bar = document.querySelector(".channels") || document.querySelector(".top");
    if(bar) bar.append(el("ny-lights", "<i></i>".repeat(Math.ceil(Math.max(innerWidth, screen.width, 1400) / 44))));
    document.querySelectorAll("#screen").forEach(s => { s.parentElement.classList.add("ny-hold"); s.before(el("ny-frame", "")); });
    const play = document.querySelector("#hero-play"); if(play) play.append(el("ny-hat", HAT, "span"));
    const foot = document.querySelector("footer"), main = document.querySelector("main");
    const b = board(page === "home"); b.setAttribute("aria-label", "New Year countdown");
    if(main) main.prepend(b); else if(foot) foot.before(b);
    if(foot) foot.before(el("ny-scene", SCENE));
    boards = [b];
    const btn = b.querySelector("button");
    const show = () => { root.classList.toggle("ny-move", on); if(btn) btn.textContent = on ? "Stop the party" : "Start the party";
      if(on) (sky = sky || party()).go(); else if(sky) sky.stop(); };
    if(btn) btn.onclick = () => { on = !on; try { localStorage.setItem("xfd-party", on ? "on" : "off"); } catch(e){} show(); };
    show(); tick(true);
  }
  /* One update a second, timed to the second of the target. Only digits that changed are touched. */
  function tick(first){
    const ms = target - Date.now();
    if(ms <= 0) return finish(first !== true);
    const s = Math.ceil(ms / 1000), v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for(const b of boards) b.querySelectorAll(".ny-u").forEach(u => { const txt = String(v[u.dataset.u]).padStart(2, "0"), box = u.firstChild;
      while(box.children.length < txt.length) box.append(el("ny-f", "", "span"));
      while(box.children.length > txt.length) box.lastChild.remove();
      [...txt].forEach((c, i) => { const f = box.children[i]; if(f.textContent === c) return; f.textContent = c;
        if(on && first !== true){ f.classList.remove("flip"); void f.offsetWidth; f.classList.add("flip"); } }); });
    if(on) root.style.setProperty("--ny-drop", Math.min(1, Math.max(0, 1 - s / 60)).toFixed(3));   // the ball comes down over the last minute
    setTimeout(tick, ms % 1000 + 25);
  }
  function finish(live){
    if(done) return; done = true; root.classList.add("ny-done"); root.style.setProperty("--ny-drop", 1);
    for(const b of boards){ b.querySelector(".ny-happy").removeAttribute("aria-hidden"); b.querySelector("[role=status]").textContent = live ? `Happy New Year ${YEAR}!` : ""; b.setAttribute("aria-label", "Happy New Year"); }
    if(live && on && sky) sky.finale();
  }
  /* Slow confetti and a firework every few seconds, drawn behind the page. At midnight: nine seconds of fireworks in front. */
  function party(){
    const c = el("ny-sky", "", "canvas"), g = c.getContext("2d"); c.setAttribute("aria-hidden", "true"); body.prepend(c);
    let w, h, bits = [], sparks = [], id = 0, last = 0, next = 1200, big = 0;
    const pick = () => COLORS[Math.random() * COLORS.length | 0];
    const size = () => { const r = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * r; c.height = h * r; g.setTransform(r,0,0,r,0,0);
      bits = Array.from({length: w < 700 ? 38 : 96}, () => ({x: Math.random()*w, y: Math.random()*h, s: 6 + Math.random()*6, v: 16 + Math.random()*26, p: Math.random()*6.3, c: pick()})); };
    const boom = () => { const x = w * (.08 + Math.random()*.84), y = h * (.1 + Math.random()*.42), col = pick(), n = (w < 700 ? 34 : 60) * (big ? 1.8 : 1) | 0, pow = (w < 700 ? 120 : 230) * (.7 + Math.random()*.6) * (big ? 1.7 : 1);
      for(let i = 0; i < n; i++){ const a = i / n * 6.283 + Math.random()*.2, sp = pow * (i % 3 ? .9 + Math.random()*.1 : .45 + Math.random()*.2);
        sparks.push({x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, life: 1, c: i % 5 ? col : "#fff3c4"}); } };
    const step = t => { id = requestAnimationFrame(step); const dt = Math.min(t - last, 60) / 1000; if(dt < .03) return; last = t; g.clearRect(0,0,w,h);
      for(const f of bits){ f.y += f.v*dt; f.x += Math.sin(t/1500 + f.p)*12*dt; if(f.y > h + 8){ f.y = -8; f.x = Math.random()*w; }
        const k = Math.cos(t/520 + f.p); g.globalAlpha = big ? .9 : .5; g.fillStyle = f.c; g.fillRect(f.x, f.y, f.s, Math.max(1.2, f.s * .62 * Math.abs(k))); }
      next -= dt * 1000; if(next <= 0){ boom(); if(big) boom(); next = big ? 380 : 2600 + Math.random()*2600; }
      if(big && t > big){ big = 0; c.classList.remove("front"); }
      g.lineCap = "round";
      sparks = sparks.filter(s => { s.life -= dt / 1.7; if(s.life <= 0) return false; const px = s.x, py = s.y;
        s.vx *= 1 - 1.5*dt; s.vy = s.vy * (1 - 1.5*dt) + 46*dt; s.x += s.vx*dt; s.y += s.vy*dt;
        g.globalAlpha = Math.min(1, s.life * 1.3) * (big ? .95 : .6); g.strokeStyle = s.c; g.beginPath(); g.moveTo(px - s.vx*.09, py - s.vy*.09); g.lineTo(s.x, s.y); g.lineWidth = big ? 3.6 : 2.4; g.stroke();
        g.globalAlpha *= .3; g.lineWidth = big ? 11 : 7; g.stroke(); return true; }); };
    const go = () => { if(!id && on && !document.hidden){ last = performance.now(); id = requestAnimationFrame(step); } };
    const halt = () => { cancelAnimationFrame(id); id = 0; };
    size(); let ow = innerWidth; addEventListener("resize", () => { if(innerWidth !== ow){ ow = innerWidth; size(); } });
    document.addEventListener("visibilitychange", () => document.hidden ? halt() : go());
    return { go, stop(){ halt(); big = 0; sparks = []; c.classList.remove("front"); g.clearRect(0,0,w,h); },
      finale(){ big = performance.now() + 9000; next = 0; c.classList.add("front"); } };
  }
})();
