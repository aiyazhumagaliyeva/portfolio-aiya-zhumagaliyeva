/* Home top section (Figma "new" page, Homepage):
   - a full-width NYC sky (the Figma shader) that fades into the white page and scrolls with it
   - intro text + live NYC weather and time
   - the 2D apple: falls from the sky, blinks, eyes follow the mouse, and hops away from the mouse */
(function () {
  window.SKY_HTML = `<div class="hero-sky" aria-hidden="true"><canvas class="sky"></canvas><canvas class="wx-layer"></canvas></div>`;
  window.INTRO_HTML = `
    <p class="intro-wx" aria-live="off"></p>
    <div class="hero-text">
      <p class="intro-text">Aiya is a Product Designer from <a href="https://en.wikipedia.org/wiki/Kazakhstan" target="_blank" rel="noopener">Kazakhstan</a> 🇰🇿, now in NYC. I like to start from research and build my designs!</p>
      <p class="intro-now"><span class="live-dot" aria-hidden="true"></span>Right now exploring how people interact with each other and AI.</p>
    </div>
    <div class="apple-slot" aria-hidden="true"></div>
    <p class="apple-hint" aria-hidden="true">drag me</p>`;

  /* frame units: desktop 1634.8 = the Figma intro container; phone 839.7 units = 354 phone px */
  window.FRAME_UNITS = (phone) => (phone ? 839.7 : 1590);
  window.HERO_UNITS = (phone) => (phone ? 839.7 : 1634.8);
  const PK = 839.7 / 354;   // phone px → frame units

  /* mountIntro(hero, skyEl, {phone}) → controller. Live NYC time + weather unless overridden:
     c.set({ minutes, kind, temp, word }) — null = live again */
  window.mountIntro = function (frame, skyEl, opts) {
    opts = opts || {};
    const S = window.SKY, phone = !!opts.phone;
    const sky = new S.Sky(skyEl.querySelector("canvas.sky"), { weights: [1, 0, 0] });
    const layer = new WeatherLayer(skyEl.querySelector(".wx-layer"));
    const wx = frame.querySelector(".intro-wx");
    // TRY layout: five apples, 20% smaller (0.352 scale → the 1147 × 309 sky card is 3258.5 × 877.8 units), lighter gravity
    if (opts.b) {
      const slots = [...frame.querySelectorAll(".apple-slot")];
      const group = [];   // all three share one floor and bump into each other
      // 10% smaller again (sky card = 3620.6 × 975.3 units); bouncier hits, slides further, flicks go further
      // AS = apple size: 1.35 = apples 35% bigger (the card gets fewer units; speeds scale down so they feel the same)
      const AS = window.APPLE_SIZE || 1, BW = 3620.6 / AS;
      const B = { W: BW, H: 975.3 / AS, minX: 205, maxX: BW - 205, minY: 205, G: 4000 / AS, bounce: 0.35, vmax: 6000 / AS, throwK: 2.2, restit: 0.3, friction: 0.9, group, R: 165, flee: true, fleeR: 400 / AS * 1.15, fleeV: 2600 / AS, fleeK: 7 / AS, fleeHop: 0.8 / AS };   // they run away from the cursor instead of being dragged   // no rest: they drop in
      const spots = [[3331, 30], [3171, -14], [3011, 12], [2851, -22], [2691, 18]].map(([x, a]) => [BW - (3620.6 - x) / AS, a]);   // same spots, measured from the right edge   // [x, tilt]: five apples fall close together, land and bump apart
      // the card's height in units follows its real size (it is as tall as the project windows), so the floor sits at its bottom
      const hU = () => { const r = frame.getBoundingClientRect(); return r.width ? r.height * B.W / r.width : 975.3; };
      B.H = hU();
      const opts5 = [];
      const apples = slots.map((el, i) => {
        const ap = new Apple(el, { follow: true, blink: true });
        const oi = Object.assign({}, B, { x: spots[i][0], y: B.H - 215, a: spots[i][1] }); opts5.push(oi);
        const ph = new ApplePhysics(ap, frame, oi);
        el.style.animationDelay = el.querySelector(".apple-face").style.animationDelay = (i * 0.45) + "s";
        return { ap, ph };
      });
      if (window.ResizeObserver) new ResizeObserver(() => { const H = hU(); opts5.forEach((oi, i) => { oi.H = H; oi.y = H - 215; apples[i].ph.floor = oi.y; if (apples[i].ph.st.y > oi.y) apples[i].ph.st.y = oi.y; }); }).observe(frame);
      var apple = apples[0].ap, phys = { start() { apples.forEach((a, i) => setTimeout(() => a.ph.start(), 250 + i * 380)); } };
      // wiggle only as a first hint: starts if nobody has touched them for a while after they land, stops for good at the first touch
      const t0 = performance.now(), wig = setInterval(() => {
        if (!frame.isConnected || group.lastFlee) { frame.classList.remove("wiggle"); clearInterval(wig); return; }
        if (performance.now() - t0 > 7000) frame.classList.add("wiggle");
      }, 300);
    } else {
    var apple = new Apple(frame.querySelector(".apple-slot"), { follow: true, blink: true });
    // Figma: apple centre (1340.4, 294.4) in the 1634.8 × 588.8 container, turned 30°.
    // Drag and throw it from edge to edge; it passes behind the text.
    // TRY layout: apple centre (1045.5, 210.5) in the 1147 × 309 sky card at 0.44 scale (2607.4 units wide); it rests there, no fall
    const o = opts.b ? { W: 2607.4, H: 702.4, x: 2376.7, y: 450, a: 30, minX: 215, maxX: 2376.7, minY: 215, rest: true }
      : phone
      ? { W: 839.7, H: 250 * PK, x: 177 * PK, y: 250 * PK - 196, a: 30, minX: 215, maxX: 839.7 - 215 }
      : { W: 1634.8, H: 588.8, x: 1340.4, y: 294.4, a: 30, minX: 215, maxX: 1634.8 - 215 };
    if (!opts.b) { o.hint = frame.querySelector(".apple-hint"); o.hintDx = 170; o.hintDy = -235; }   // shows on every visit until the apple is grabbed
    var phys = new ApplePhysics(apple, frame, o);
    }
    new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { phys.start(); ob.disconnect(); } }, { threshold: 0.2 }).observe(frame);

    const over = {};
    function update() {
      const L = S.NYC.live || {};
      const min = over.minutes ?? S.nycMinutes();
      const w = S.weightsAt(min, L.sunrise, L.sunset);
      const isDay = over.minutes != null ? w[0] + w[1] * 0.5 > 0.5 : (L.isDay ?? w[2] < 0.5);
      const [kind, word] = over.kind != null ? [over.kind, over.word] : WeatherLayer.kindOf(L.code, isDay);
      sky.params.weights = w;
      sky.params.weatherPreset = 0;
      layer.set(kind);
      const temp = over.temp ?? L.temp;
      const t = over.minutes != null
        ? new Date(2000, 0, 1, Math.floor(min / 60), min % 60).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(" ", "").toLowerCase()
        : S.nycTime();
      // Figma: "In NYC it’s rainy (12°C), 6:30pm."
      const w0 = word ? word.charAt(0).toLowerCase() + word.slice(1) : "";
      wx.textContent = "In NYC it’s " + (w0 ? w0 + " " : "") + (temp != null ? `(${temp}°C)` : "") + (w0 || temp != null ? ", " : "") + t + ".";
    }
    S.NYC.on(update); S.NYC.start();
    update(); setInterval(update, 15000);
    return { sky, apple, phys, update, layer,
      set(v) { Object.assign(over, v); Object.keys(over).forEach((k) => over[k] == null && delete over[k]); update(); } };
  };
})();
