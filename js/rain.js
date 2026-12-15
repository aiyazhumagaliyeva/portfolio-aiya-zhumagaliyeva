/* Laptop "apple mode": the switch makes apples fall from the top and fill the screen next to the side menu.
   The cursor pushes them away (so you can dig through to the work), the switch again lets them fall out.
   Drawn on one canvas (100+ apples), same apple + almond eyes as the sky card. */
(function () {
  const ALMOND = new Path2D("M0 32.8626C17.8955 8.06371 66.5824 -26.6548 118.166 32.8626C96.9495 54.3862 43.6134 84.5191 0 32.8626Z");
  const EYES = [{ x: 65.15, y: 158.03, cx: 56.78 }, { x: 253.91, y: 158.03, cx: 58.32 }];
  const CY = 32.23, S = 431;                    // apple artwork is 431 × 431
  const BODY = 0.36;                            // collision radius as a share of the artwork size (the visible apple)
  const img = new Image(); img.src = "assets/apple.webp";
  let sprite = null;                            // apple + white eyes, drawn once
  const makeSprite = () => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d"); g.scale(256 / S, 256 / S);
    g.drawImage(img, 0, 0, S, S);
    g.fillStyle = "#fff"; for (const e of EYES) { g.save(); g.translate(e.x, e.y); g.fill(ALMOND); g.restore(); }
    sprite = c;
  };
  if (img.complete) makeSprite(); else img.onload = makeSprite;

  let cv = null, ctx = null, on = false, raf = 0, apples = [], toSpawn = 0, spawnT = 0, last = 0;
  let W = 0, H = 0, L = 0, R = 40, dpr = 1;
  const mouse = { x: -9999, y: -9999 };
  const mv = { x: 0, y: 0, px: null, py: null };   // cursor speed (px/s), so a fast swipe knocks apples away
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

  let spr = null, sprSz = 0;                    // apple sprite pre-scaled to its on-screen size (fast to draw)
  function size() {
    L = 0; W = innerWidth; H = innerHeight; dpr = Math.min(1.5, devicePixelRatio || 1);
    cv.style.left = "0px"; cv.style.width = W + "px"; cv.style.height = H + "px";
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    // same on-screen size as the apples in the sky card (431-unit artwork in a 3620.6 / APPLE_SIZE-unit wide card)
    const hero = document.querySelector(".hb-hero"), hw = hero ? hero.getBoundingClientRect().width : 0;
    R = hw ? hw * (window.APPLE_SIZE || 1) / 3620.6 * 431 * BODY : Math.max(30, Math.min(50, W * 0.034));
    spr = null;
  }
  function sizedSprite() {
    if (!sprite) return null;
    const sz = Math.ceil((R / BODY) * dpr);
    if (spr && sprSz === sz) return spr;
    const c = document.createElement("canvas"); c.width = c.height = sz;
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(sprite, 0, 0, sz, sz);
    spr = c; sprSz = sz; return spr;
  }
  function start() {
    if (!cv) {
      cv = document.createElement("canvas"); cv.className = "apple-rain";
      ctx = cv.getContext("2d");

      // window resized while apples are on: new apple size + keep the same "full screen" amount (no extra spawning)
      let rsT = 0;
      addEventListener("resize", () => {
        if (!cv || cv.hidden) return;
        size();
        for (const p of apples) { p.x = Math.max(R, Math.min(W - R, p.x)); if (!p.out && p.y > H - R) p.y = H - R; }
        clearTimeout(rsT); rsT = setTimeout(() => { if (on) fill(); }, 150);
      });
    }
    const host = document.querySelector("main.hb") || document.body;
    host.appendChild(cv);   // apples cover the side menu too…
    // …but a copy of the switch floats above them, in the same spot, so you can always turn them off
    const tog = document.querySelector(".hb-side .theme-tog");
    if (tog && !document.querySelector(".theme-tog.float")) {
      const r = tog.getBoundingClientRect(), f = tog.cloneNode(true);
      f.classList.add("float"); f.setAttribute("aria-checked", "true");
      Object.assign(f.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", margin: 0, zIndex: 8 });
      host.appendChild(f);
    }
    cv.hidden = false; size(); document.documentElement.classList.add("apples-on");
    apples.forEach((a) => (a.out = false));
    fill();
    on = true; last = 0;
    if (!raf) raf = requestAnimationFrame(step);
  }
  // enough apples to fill the screen (packed circles cover ~85% of the area); too many (window got smaller) → the top ones go
  function fill() {
    const target = Math.ceil((W * H) / (Math.PI * R * R) * 0.8), live = apples.filter((p) => !p.out);
    if (live.length > target) {
      const extra = new Set(live.sort((p, q) => p.y - q.y).slice(0, live.length - target));
      apples = apples.filter((p) => !extra.has(p));
      toSpawn = 0;
    } else toSpawn = target - live.length;
    spawnT = 0;
  }
  function stop() { document.documentElement.classList.remove("apples-on"); document.querySelectorAll(".theme-tog.float").forEach((f) => f.remove()); on = false; toSpawn = 0; apples.forEach((a) => { a.out = true; a.vy -= 200 + Math.random() * 300; }); }

  function step(t) {
    raf = 0;
    const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016); last = t;
    // drop new apples in from above, a few at a time
    spawnT -= dt;
    while (toSpawn > 0 && spawnT <= 0) {
      apples.push({ x: R + Math.random() * (W - 2 * R), y: -R - Math.random() * 120, vx: (Math.random() - 0.5) * 40, vy: 300 + Math.random() * 200,
        a: (Math.random() - 0.5) * 0.5, s: 0.95 + Math.random() * 0.1, look: { x: 0, y: 0 } });
      toSpawn--; spawnT += 0.014;
    }
    if (mv.px !== null && mouse.x > -9000) { const ix = (mouse.x - mv.px) / dt, iy = (mouse.y - mv.py) / dt; mv.x = mv.x * 0.5 + ix * 0.5; mv.y = mv.y * 0.5 + iy * 0.5; }
    const ms = Math.hypot(mv.x, mv.y); if (ms > 4000) { mv.x *= 4000 / ms; mv.y *= 4000 / ms; }
    mv.px = mouse.x; mv.py = mouse.y;
    const G = 1700, MR = 115;                   // gravity (px/s²), cursor push radius
    for (const p of apples) {
      p.vy += G * dt;
      // the cursor pushes apples away
      const dx = p.x - (mouse.x - L), dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (on && d < MR && d > 0.1) { const f = (1 - d / MR) * 6000 * dt; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      p.vx *= 0.992; p.vy *= 0.998; p.x += p.vx * dt; p.y += p.vy * dt;
    }
    // apples push each other apart (a few passes = stable piles)
    const r = R, cell = 2 * r, cols = Math.ceil(W / cell) + 2;
    for (let it = 0; it < 3; it++) {
      const grid = new Map();
      apples.forEach((p, i) => { if (p.out && p.y > H + r) return; const k = (Math.floor(p.y / cell) + 2) * cols + Math.floor(p.x / cell) + 1; (grid.get(k) || grid.set(k, []).get(k)).push(i); });
      for (let i = 0; i < apples.length; i++) {
        const p = apples[i]; const gx = Math.floor(p.x / cell) + 1, gy = Math.floor(p.y / cell) + 2;
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
          const list = grid.get((gy + oy) * cols + gx + ox); if (!list) continue;
          for (const j of list) {
            if (j <= i) continue;
            const q = apples[j]; const rr = r * (p.s + q.s);
            let dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
            if (d2 >= rr * rr) continue;
            const d = Math.sqrt(d2) || 0.01, push = (rr - d) / 2, nx = dx / d, ny = dy / d;
            p.x -= nx * push; p.y -= ny * push; q.x += nx * push; q.y += ny * push;
            const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
            if (rv < 0) { const j2 = -rv * 0.85; p.vx -= nx * j2; p.vy -= ny * j2; q.vx += nx * j2; q.vy += ny * j2; }
          }
        }
      }
      // walls + floor (no floor once switched off: they fall out)
      for (const p of apples) {
        const pr = r * p.s;
        if (on) {   // the cursor is a round "paddle": apples bounce off it, harder when it moves fast
          const hx = p.x - (mouse.x - L), hy = p.y - mouse.y, hd = Math.hypot(hx, hy), hr = MR * 0.65 + pr;
          if (hd < hr && hd > 0.1) {
            const nx = hx / hd, ny = hy / hd;
            p.x += nx * (hr - hd) * 0.5; p.y += ny * (hr - hd) * 0.5;
            const rv = (p.vx - mv.x) * nx + (p.vy - mv.y) * ny;
            if (rv < 0) { p.vx -= 1.8 * rv * nx; p.vy -= 1.8 * rv * ny; }
          }
        }
        if (p.x < pr) { p.x = pr; p.vx = Math.abs(p.vx) * 0.7; }
        if (p.x > W - pr) { p.x = W - pr; p.vx = -Math.abs(p.vx) * 0.7; }
        if (!p.out && p.y < pr - 400) { p.y = pr - 400; p.vy = Math.abs(p.vy) * 0.5; }
        if (!p.out && p.y > H - pr) { p.y = H - pr; p.vy = p.vy > 160 ? -p.vy * 0.55 : Math.min(p.vy, 0); p.vx *= 0.97; }
      }
    }
    // roll: spin follows sideways speed, then settles back upright
    // a small tilt with sideways speed, otherwise calm (no spinning)
    for (const p of apples) { if (Math.hypot(p.vx, p.vy) < 8) { p.vx *= 0.8; } p.a += ((Math.max(-0.35, Math.min(0.35, p.vx * 0.0012))) - p.a) * 0.1; }
    apples = apples.filter((p) => !(p.out && p.y - R * 2 > H));

    // draw
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const sp = sizedSprite();
    if (sp) for (const p of apples) {
      const sz = (R * p.s) / BODY;              // artwork size that gives this collision radius
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.drawImage(sp, -sz / 2, -sz * 0.52, sz, sz);
      // pupils look at the cursor
      const k = sz / S, ex = mouse.x - L - p.x, ey = mouse.y - p.y, el = Math.hypot(ex, ey) || 1;
      p.look.x += ((ex / el) * 22 - p.look.x) * 0.2; p.look.y += ((ey / el) * 10 - p.look.y) * 0.2;
      ctx.fillStyle = "#000";
      for (const e of EYES) { ctx.beginPath(); ctx.arc((e.x + e.cx + p.look.x - S / 2) * k, (e.y + CY + p.look.y - S * 0.52) * k, 27 * k, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    if (on || apples.length) raf = requestAnimationFrame(step);
    else if (cv) cv.hidden = true;
  }

  window.APPLE_RAIN = { toggle() { on ? stop() : start(); return on; }, get on() { return on; }, get count() { return apples.length; }, stop };
})();
