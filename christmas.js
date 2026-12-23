/* XFD Christmas look. revamp.js loads it only from December 1 to 31 (visitor's clock), so it
   switches itself off. Preview any time with ?christmas=on, hide it with ?christmas=off.
   Tribute and homage stories are left plain. Snow and lights stop with the "Stop the snow" button,
   and never move for people whose device asks for less motion. */
(function(){
  const PLAIN = /roberta-flack|michelle-trachtenberg|kick-the-sun|tagawa-mortal-kombat|bronson|lawrence/;
  const body = document.body, page = body.dataset.page || "";
  if(PLAIN.test((body.dataset.id || "") + location.pathname + location.search)) return;
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "christmas.css?v=1";
  css.onload = start; document.head.append(css);
  const el = (cls, html, tag="div") => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html || ""; return e; };
  const HAT = '<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M14 58C20 24 44 4 70 12c14 5 20 18 20 32-8-9-14-11-20-10 6 8 9 16 10 26z" fill="#d81f3a"/><path d="M58 20c8 4 14 9 18 16-4-2-8-3-12-2" fill="none" stroke="#9c1026" stroke-width="3" stroke-linecap="round"/><rect x="6" y="52" width="82" height="20" rx="10" fill="#fff"/><circle cx="90" cy="48" r="9" fill="#fff"/></svg>';
  const pine = (x,y,s,c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0h12v14H-6z" fill="#3a2418"/><path d="M0-92 24-54H12L34-26H18L42 2H-42L-18-26H-34L-12-54H-24z" fill="${c}"/><path d="M0-92 14-70Q6-74 0-68-6-74-14-70z" fill="#eef6ff"/></g>`;
  const SCENE = `<svg viewBox="0 0 1200 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 130Q200 70 430 120T860 104T1200 124V210H0z" fill="#1b2748"/>
    ${pine(70,136,.7,"#12402f")}${pine(130,130,.9,"#164d38")}${pine(300,118,.65,"#12402f")}${pine(890,116,.7,"#12402f")}${pine(1020,122,.95,"#164d38")}${pine(1130,130,.75,"#12402f")}
    <path d="M0 168Q260 118 560 156T1200 150V210H0z" fill="#dfeaff"/>
    ${pine(505,164,1.25,"#1c6a49")}
    <path d="M505 38l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="#ffd15a"/>
    <g class="xm-tw"><circle cx="492" cy="104" r="4.5" fill="#ff315f"/><circle cx="522" cy="124" r="4.5" fill="#39d5ff"/><circle cx="482" cy="152" r="4.5" fill="#ffd15a"/></g>
    <g class="xm-tw b"><circle cx="514" cy="92" r="4.5" fill="#72ff5e"/><circle cx="496" cy="130" r="4.5" fill="#ff8a2b"/><circle cx="534" cy="154" r="4.5" fill="#b06bff"/></g>
    <g transform="translate(610 112)"><path d="M30-22 40 0 54-24" fill="none" stroke="#8d93ad" stroke-width="3"/><rect width="84" height="58" rx="9" fill="#2a2140"/><rect x="8" y="8" width="54" height="42" rx="7" fill="#72ff5e"/><path d="M28 19v20l17-10z" fill="#07060d"/><circle cx="73" cy="18" r="4" fill="#ffd15a"/><circle cx="73" cy="32" r="4" fill="#ff315f"/><path d="M-2 4Q8-7 22-2 40-9 58-2 76-7 86 4 74 8 62 4 44 9 28 5 10 9-2 4z" fill="#fff"/></g>
    <g transform="translate(556 146)"><rect width="34" height="26" rx="2" fill="#d81f3a"/><path d="M14 0h6v26h-6zM0 10h34v5H0z" fill="#fff"/><path d="M17 0Q4-14 6-2zM17 0Q30-14 28-2z" fill="#fff"/></g>
    <g transform="translate(706 152)"><rect width="28" height="22" rx="2" fill="#8a35ff"/><path d="M11 0h5v22h-5z" fill="#72ff5e"/><path d="M14 0Q2-12 4-2zM14 0Q26-12 24-2z" fill="#72ff5e"/></g>
    <path d="M0 188Q300 160 640 180T1200 174V210H0z" fill="#fff"/></svg>`;
  function cheer(){
    const n = new Date(), d = 25 - n.getDate();
    if(n.getMonth() !== 11 || d < 0) return "Happy holidays";
    return d === 0 ? "It's Christmas Day!" : d === 1 ? "Christmas is tomorrow" : `${d} days to Christmas`;
  }
  let on = !still; try { if(localStorage.getItem("xfd-snow") === "off") on = false; } catch(e){}
  function start(){
    root.classList.add("xmas");
    const bar = document.querySelector(".channels") || document.querySelector(".top");
    if(bar) bar.append(el("xm-lights", "<i></i>".repeat(Math.ceil(Math.max(innerWidth, screen.width, 1400) / 44))));
    document.querySelectorAll("#screen").forEach(s => { s.parentElement.classList.add("xm-hold"); s.before(el("xm-frame", "")); s.after(el("xm-cap")); });
    const play = document.querySelector("#hero-play"); if(play) play.append(el("xm-hat", HAT, "span"));
    const strip = el("xm-strip", `<b>Merry Christmas from <img src="assets/revamp/xfd_logo_trimmed.png" alt="XFD"></b><span>${cheer()}</span>${still ? "" : '<button type="button"></button>'}`);
    const foot = document.querySelector("footer"), main = document.querySelector("main");
    if(page === "home" && main) main.prepend(strip); else if(foot) foot.before(strip);
    if(foot) foot.before(el("xm-scene", SCENE));
    const btn = strip.querySelector("button"); let snow;
    const show = () => { root.classList.toggle("xm-move", on); if(btn) btn.textContent = on ? "Stop the snow" : "Let it snow"; if(on) (snow = snow || flakes()).go(); else if(snow) snow.stop(); };
    if(btn) btn.onclick = () => { on = !on; try { localStorage.setItem("xfd-snow", on ? "on" : "off"); } catch(e){} show(); };
    show();
  }
  function flakes(){
    const c = el("xm-snow", "", "canvas"), g = c.getContext("2d"); c.setAttribute("aria-hidden", "true"); body.prepend(c);
    let w, h, list = [], id = 0, last = 0;
    const size = () => { const r = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * r; c.height = h * r; g.setTransform(r,0,0,r,0,0);
      list = Array.from({length: w < 700 ? 45 : 110}, () => ({x: Math.random()*w, y: Math.random()*h, r: 1 + Math.random()*2.6, p: Math.random()*6.3})); };
    const step = t => { id = requestAnimationFrame(step); const dt = Math.min(t - last, 60) / 1000; if(dt < .03) return; last = t; g.clearRect(0,0,w,h);
      for(const f of list){ f.y += (14 + f.r*13)*dt; f.x += Math.sin(t/1600 + f.p)*9*dt; if(f.y > h + 5){ f.y = -5; f.x = Math.random()*w; }
        g.globalAlpha = .16 + f.r*.12; g.fillStyle = "#fff"; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.3); g.fill(); } };
    const go = () => { if(!id && on && !document.hidden){ last = performance.now(); id = requestAnimationFrame(step); } };
    const halt = () => { cancelAnimationFrame(id); id = 0; };
    size(); let ow = innerWidth; addEventListener("resize", () => { if(innerWidth !== ow){ ow = innerWidth; size(); } });
    document.addEventListener("visibilitychange", () => document.hidden ? halt() : go());
    return { go, stop(){ halt(); g.clearRect(0,0,w,h); } };
  }
})();
