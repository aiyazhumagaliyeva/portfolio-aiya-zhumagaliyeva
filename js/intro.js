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
      const B = { W: 3620.6, H: 975.3, minX: 205, maxX: 3620.6 - 205, minY: 205, G: 2000, bounce: 0.6, vmax: 9500, throwK: 2.2, restit: 0.95, friction: 0.93, group, R: 165, flee: true, fleeR: 400, fleeV: 4200, fleeK: 11, fleeHop: 1.35 };   // they run away from the cursor instead of being dragged   // no rest: they drop in
      const spots = [[3331, 30], [3171, -14], [3011, 12], [2851, -22], [2691, 18]];   // [x, tilt]: five apples fall close together, land and bump apart
      const apples = slots.map((el, i) => {
        const ap = new Apple(el, { follow: true, blink: true });
        const ph = new ApplePhysics(ap, frame, Object.assign({}, B, { x: spots[i][0], y: 975.3 - 215, a: spots[i][1] }));
        el.style.animationDelay = el.querySelector(".apple-face").style.animationDelay = (i * 0.45) + "s";
        return { ap, ph };
      });
      var apple = apples[0].ap, phys = { start() { apples.forEach((a, i) => setTimeout(() => a.ph.start(), 250 + i * 380)); } };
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
