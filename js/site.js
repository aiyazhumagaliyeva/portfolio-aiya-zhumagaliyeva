/* Portfolio — pages: home (#), about (#about), case studies (#orderly, #commonground, #powerpoints, #afterimage, #open). */
window.APPLE_SIZE = 0.85;   // sky-card apples: 15% smaller than the original artwork size (Dec 15)
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  // phone or desktop, read fresh every time (a stored MediaQueryList can go stale inside embedded views)
  const PHONE_Q = "(max-width: 760px)", PHONE_MQ = matchMedia(PHONE_Q);
  const PHONE = { get matches() { return matchMedia(PHONE_Q).matches; }, addEventListener: (t, f) => PHONE_MQ.addEventListener(t, f) };
  // sizes follow the window: desktop = Figma 1728 frame scaled to the window; phone = 393 frame scaled
  let U = 1;
  function setUnits() {
    const w = document.documentElement.clientWidth || innerWidth;
    U = Math.min(w, 1728) / 1728;
    document.documentElement.style.setProperty("--u", U + "px");
    document.documentElement.style.setProperty("--p", Math.min(w / 393, 1.1) + "px");   // phone layout never grows past 110%
    document.documentElement.style.setProperty("--q", Math.min(w / 402, 1.1) + "px");   // TRY phone layout (Figma 402 frame)
    document.documentElement.style.setProperty("--k", Math.min(w, 1728) / 1512 + "px");
    // text never shrinks below 85% (normal layout) / 90% (side-menu layout), even in a narrow window
    document.documentElement.style.setProperty("--tu", Math.max(U, 0.85) + "px");
    document.documentElement.style.setProperty("--tk", Math.max(Math.min(w, 1728) / 1512, 0.9) + "px");   // TRY layout: Figma "MacBook Pro 14" frame (1512 wide)
  }
  setUnits();
  const px = (n) => `calc(${n} * var(--u))`, mx = (n) => `calc(${n} * var(--m))`;

  const RESUME = "https://drive.google.com/file/d/1MWNHI_hF2iFlGssFl_Fzegf-QyAklVxn/view?usp=sharing";
  const LINKS = {
    linkedin: "https://www.linkedin.com/in/aiya-zhumagaliyeva",
    github: "https://github.com/aiyazhumagaliyeva",
    email: "mailto:reachaiya@gmail.com",
    instagram: "https://www.instagram.com/aiya_zhuma/"
  };

  // On the real site (aiyazhumagaliyeva.com) keep the old About page and hide unfinished experiments.
  // The preview / local copies show everything.
  const LIVE_SITE = /(^|\.)aiyazhumagaliyeva\.(com|github\.io)$/.test(location.hostname); window.LIVE_SITE = LIVE_SITE;
  const HIDE_ON_LIVE = ["x-apples"];
  /* ---------- Home cards (Figma px inside an 819×740 card; default → hover) ---------- */
  const CARDS = [
    { id: "commonground", title: "Common Ground", src: "assets/cg-card.mp4", poster: "assets/cg-card-poster.webp", video: true,
      rest: [44, 149, 731, 442], hover: [11, 129, 797, 482] },   // Figma "Component/common ground/portfolio project card" (default → hover)
    { id: "orderly", title: "Orderly", src: "assets/orderly-card.mp4", poster: "assets/orderly-card-poster.webp", video: true,
      rest: [183.7, 30.1, 451.6, 694], hover: [159.8, 19, 499.5, 765.3] },
    { id: "powerpoints", title: "PowerPoints", src: "assets/pp-card.png", mul: true, wide: true, size: [1668, 740],   // Figma home: one wide card under the first row
      rest: [544.5, 97.5, 579, 545], hover: [516.5, 71.1, 635, 597.7] },
    { id: "afterimage", title: "After the Image", src: "assets/ati-card.webp", mul: true,
      rest: [-1, -19, 762, 718], hover: [-20, 4, 800, 753.8] },
    { id: "open", title: "Open 10AM - 8PM", src: "assets/open-cover.webp", light: true, noStroke: true,
      rest: [-63, -5.2, 926, 810.5], hover: [-177, -89.6, 1118.9, 979.3] }
  ];
  const pc = (v, of) => (v / of * 100).toFixed(3) + "%";
  const CW = 819, CH = 740;   // card size (Figma)
  const rect = (r, W = CW, H = CH) => `left:${pc(r[0], W)};top:${pc(r[1], H)};width:${pc(r[2], W)};height:${pc(r[3], H)}`;
  // hover = the Figma "Project Title" size, done with a smooth transform (scale + move)
  const hv = (r, h) => `translate(${((h[0] - r[0]) / r[2] * 100).toFixed(3)}%, ${((h[1] - r[1]) / r[3] * 100).toFixed(3)}%) scale(${(h[2] / r[2]).toFixed(4)})`;
  function cardHTML(c) {
    const [W, H] = c.size || [CW, CH];
    const media = c.video
      ? `<video class="m" src="${c.src}"poster="${c.poster || c.src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto style="${rect(c.rest, W, H)};--hv:${hv(c.rest, c.hover)}"></video>`
      : `<img class="m${c.mul ? " mul" : ""}" src="${c.src}" alt="" loading="lazy" style="${rect(c.rest, W, H)};--hv:${hv(c.rest, c.hover)}">`;
    return `<a class="card${c.wide ? " wide" : ""}${c.light ? " light" : ""}${c.noStroke ? " nostroke" : ""}" href="#${c.id}" data-card="${c.id}" aria-label="${c.title}"${c.titleTop ? ` style="--tt:${pc(c.titleTop, H)}"` : ""}>
      ${media}<span class="t">${c.title}</span></a>`;
  }

  /* ---------- Shared blocks ---------- */
  window.FOOT_ON = false;   // TRY: no "Get in Touch" footer anywhere (set true to bring it back)
  function footHTML() {
    if (!window.FOOT_ON) return "";
    return `<div class="foot-row"><footer class="frame foot" data-sky="foot" data-units="foot">
      <canvas class="sky"></canvas>
      <div class="apple-slot"></div>
      <h2>Get in Touch!</h2>
      <nav class="foot-links">
        <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${LINKS.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="${LINKS.email}">Email</a>
        <a href="${LINKS.instagram}" target="_blank" rel="noopener">Instagram</a>
      </nav></footer></div>`;
  }
  const BACK = `<a class="back" href="#" aria-label="Back to home"><img class="b-desk" src="assets/back.svg" alt=""><img class="b-ph" src="assets/back-phone.svg" alt=""></a>`;

  /* ---------- Case studies (Figma px) ----------
     item: [src, w, h, opts]  opts: v = video, c = crop [w%, h%, x%, y%] (else cover), r = corner radius */
  const TOP20 = "20px 20px 0 0";
  const PH_A = [127.81, 127.22, -13.9, -13.4], PH_B = [133, 125.28, -16.5, -12.64], PH_C = [132.06, 131.45, -16.03, -15.51];
  const CASES = {
    // new layout (Figma "new" page): 762 text column, wide 1174 media, Helvetica
    orderly: { title: "Orderly", when: "September - December 2025", v2: { head: 762, col: 762, gap: 40, cls: "or" }, end: false, blocks: [
      { items: [["assets/or-quotes.webp", 1174, 574, {}]] },
      { t: "<h2>The app</h2><p>Orderly lets you change the theme and set your first language, so the app feels more personal. It was made to test the hypothesis that apps feel unfriendly because of visual complexity and language barriers.</p>" },
      { items: [["assets/or-themes.webp", 1174, 734, {}]] },
      { t: "<p>The app allows you to put in multiple time zones, so you can at a glance see when to call your loved ones.</p>" },
      { items: [["assets/or-zones.mp4", 1174, 530, { v: 1, poster: "assets/or-zones-poster.webp", fit: "fill" }]] },
      { t: "<p>You can connect Orderly to your Google Calendar, and the app will show your weekly workload and daily schedule, so young professionals can stress less about their responsibilities.</p>" },
      { items: [["assets/or-gcal.webp", 1174, 871, {}]] },
      { t: "<p>Orderly also suggests when to meet up. Because it can see your and your friend’s calendars, it knows when you’re both free and where your events are. When you’re both free and nearby, the app suggests a time and place to meet, and writes the message for you.</p>" },
      { items: [["assets/or-suggest.mp4", 1174, 871, { v: 1, poster: "assets/or-suggest-poster.webp", fit: "fill" }]] },
      { t: "<h2>Process</h2><p>I started with time management: how might we help students organize their time and manage personal and school life in one place?</p>" },
      { items: [["assets/or-motion.mp4", 1174, 465.2, { v: 1, poster: "assets/or-motion-poster.webp" }]] },
      { t: "<h2>Research</h2><p>I interviewed 4 international students studying in New York, ages 18–21, about daily life, family back home, and the tools they use to stay in touch with family and friends.</p>" },
      { items: [["assets/or-wire.webp", 1174, 509.7, {}]] },
      { t: "<p>A few things kept coming up across the interviews:</p><p>Staying close takes a lot of effort. In New York you don’t see the same people every day, so friendships only last if you actively keep them going.<br>Time zones restrict when international students can call home. One student calls her family only in a small window because of a 13–14 hour difference, another said her mom’s most common text is “Are you asleep?”</p><p>The tools they use right now don’t help much. Notion feels too complex to set up, and Apple Calendar shows too little to connect with someone. As one student put it, there should be a “golden middle.”</p>" },
      { items: [["assets/or-affinity.webp", 1174, 815.5, { r: "20px" }]] },
      { t: "<h2>The shift</h2><p>The interviews showed the bigger problem wasn’t time management, it was staying in touch with friends nearby and family far away.</p>" },
      { caps: ["Solo event creation", "Group event creation"], gap: 321, items: [
        ["assets/orderly-weekly.mp4", 486, 709, { v: 1, c: PH_C, r: TOP20 }], ["assets/orderly-group-event.mp4", 454, 709, { v: 1, c: [140.39, 131.2, -22.63, -15.6], r: TOP20 }]] },
      { t: "<h2>Testing</h2><p>In user testing, the old blocky layout was confusing. People had a hard time with the hierarchy of the today schedule and said it was a lot. So I reduced the amount of info on sight.</p>" },
      { mgap: 0, items: [["assets/or-old1.webp", 603.3, 474, {}], ["assets/or-old2.webp", 624.8, 474, { ml: -54.1 }]] },
      { t: "<h2>What I learned</h2><p>This project was my first end-to-end app design. I learned how much real users shape the product. My first idea seemed more like time management, but talking to the target audience turned it into an app about staying connected.</p>" }
    ]},
    // Common Ground (Figma "common ground open"): same layout as Orderly — 762 text column, wide pictures
    commonground: { title: "Common Ground", when: "November 2026", v2: { head: 762, col: 762, gap: 40, cls: "or" }, end: false, blocks: [
      { items: [["assets/cg-hero.mp4", 1218, 666.9, { v: 1, poster: "assets/cg-hero-poster.webp", ml: -36 }]] },
      { t: "<h2>How it works</h2><p>In Common Ground, people can leave a note, respond to a note, or browse through the submitted responses and maybe relate to them.</p>" },
      { items: [["assets/cg-notes.mp4", 1236, 437.2, { v: 1, poster: "assets/cg-notes-poster.webp" }]] },
      { t: "<p>“I wish I could” is a prompt that is simple enough to have something to say but also relatable enough for very different people to find something for themselves there.</p>" },
      { items: [["assets/cg-bag.mp4", 1256, 635.9, { v: 1, poster: "assets/cg-bag-poster.webp" }]] },
      { t: "<p>Notes are grouped and placed by meaning. An AI reads the handwriting and turns its meaning into a long list of numbers. Notes with similar numbers end up close together on the x, y and z axes, the same logic as the TensorFlow Projector.</p>" },
      { items: [["assets/cg-map.mp4", 1276, 783.2, { v: 1, poster: "assets/cg-map-poster.webp" }]] },
      { t: "<p>A group only appears once 3 or more notes on the same topic exist. The map re-centers as new groups form, so older notes do not get priority.</p>" },
      { items: [["assets/cg-sending.mp4", 1236, 695, { v: 1, poster: "assets/cg-sending-poster.webp" }]] },
      { t: "<p>Notes are submitted through a QR code and appear in my Google Sheets document. There I can browse through them and check if any notes need to be deleted because they are inappropriate or reveal personal information.</p>" },
      { items: [["assets/cg-flying.mp4", 1236, 695, { v: 1, poster: "assets/cg-flying-poster.webp" }]] },
      { t: "<p>When you scan the QR code next to a laptop, that laptop knows it was you and waits for your note. When you submit it, you can see it fly onto the map live.</p>" },
      { mgap: 10, items: [["assets/cg-sheet.webp", 613, 434, {}], ["assets/cg-email.webp", 613, 434, {}]] },
      { t: "<p>Every 10 notes, I get an email reminding me to check the document, so I can see if the notes are appropriate and if anything needs changing. This way notes can be posted without me, but there is still some order. Notes with people in them, self-harm, or other personal information are flagged and not posted on the website, and I get an email.</p>" },
      { items: [["assets/cg-responses.mp4", 1276, 789.5, { v: 1, poster: "assets/cg-responses-poster.webp" }]] },
      { t: "<p>You can also respond to a note through a QR code. The responses appear on the edge of the note you responded to, and you can click between them or move around to clearly see each one.</p>" },
      { items: [["assets/cg-scan.mp4", 1256, 632.7, { v: 1, poster: "assets/cg-scan-poster.webp" }]] },
      { t: "<h2>Process</h2><p>I started this project curious about how people interact with digital media. After a lot of ideation, my question went from how people interact with the web to how they interact with each other through it. Could I build a platform that doesn't just study people, but also gives them a space to express themselves?</p>" },
      { items: [["assets/cg-process.webp", 1256, 647, {}]] },
      { t: "<p>I decided that writing notes on physical paper would bring back the human aspect to the digital. I bought 2,400 sticky notes and asked people around me to finish the sentence “I wish I could…”. After writing, they were asked to flip the note over and put it in a closed bag, so the answers were anonymous. These notes became the first ones on the map.</p>" },
      { items: [["assets/cg-paper.webp", 1256, 647, {}]] },
      { t: "<p>My hypothesis was that most people have thoughts and worries they don't feel comfortable sharing, even with loved ones. To test it, I ran a survey and got 37 responses.</p>" },
      { items: [["assets/cg-survey.webp", 1173, 565, {}]] },
      { t: "<p>After the survey, I concluded that people carry the same worries but don't share them, so each person ends up feeling alone.</p>" },
      { t: "<h2>Testing</h2><p>I watched 10 people add a note on their own and used Clarity heatmaps to see where they got stuck. 3 problems kept coming up.</p>" },
      { items: [["assets/cg-test-camera.webp", 1174, 650, { r: "20px" }]] },
      { t: "<h3>1. Taking a photo of the note</h3><p>A frame on the camera made it more confusing. I removed it and kept only the pre-filled “I wish I could…”.</p>" },
      
      { items: [["assets/cg-test-scan.mp4", 1174, 430, { v: 1, poster: "assets/cg-test-scan-poster.webp", r: "20px" }]] },
      { t: "<h3>2. Nothing happened after scanning</h3><p>Now the page closes on its own, says “Phone connected”, and you watch your note fly in.</p>" },
      
      { items: [["assets/cg-test-map.mp4", 1174, 430, { v: 1, poster: "assets/cg-test-map-poster.webp", r: "20px" }]] },
      { t: "<h3>3. Getting lost on the map</h3><p>The map moved 5 times faster than your hand. Now it follows your hand.</p>" },
      
      { items: [["assets/cg-stats.webp", 1221, 357, {}]] },
      { t: "<h2>Results</h2><p>So far there are 96 notes on the map. 81 of them I collected around school, and 15 were sent online through the website. 11 groups formed on their own, and 61 of the 96 notes (64%) are in a group.</p>" },
      { items: [["assets/cg-opening.mp4", 1253, 704.8, { v: 1, poster: "assets/cg-opening-poster.webp" }]] },
      { t: "<h2>What I learned</h2><p>I learned a lot about working with people and code. It was very interesting to understand how things are built and how all the parts connect, from the phone to the map. I also learned to look closely at how people read and understand things. What I thought was clear, like taking a photo of a note, was not clear to someone seeing it for the first time.</p>" }
    ]},
    powerpoints: { title: "PowerPoints", when: "April 2025", v2: { head: 872, col: 872, gap: 53, cls: "pp" }, blocks: [
      { t: "<p>Long hours of studying and working can leave students physically exhausted and mentally drained. Between all-nighters, demanding deadlines, and hours spent at a desk, pain and fatigue often build up in different parts of the body. But what if we could move that discomfort somewhere else, or share it with someone else? PowerPoints explores this possibility through a speculative app that allows users to track, redistribute, and transfer physical energy and pain within their bodies and between other people.</p>" },
      { items: [["assets/pp-brand.webp", 985, 648, {}]] },
      { t: "<p>PowerPoints imagines the body as a system of energy points. Each body part has a capacity of 0 to 10, allowing users to move points from one area to another when something becomes exhausted. The same ability extends to other people, making it possible to send or request energy from friends.</p>" },
      { caps: ["Selecting a body part", "Point transmission"], gap: 330, items: [
        ["assets/pp-body.webp", 489, 712, { c: [127.81, 127.22, -13.85, -13.55], r: TOP20 }], ["assets/pp-transmit.webp", 459, 712, { c: [134.83, 126.23, -17.42, -13.12], r: TOP20 }]] },
      { t: "<p>The interactive body dashboard lets users select individual body parts, check their energy levels, and reallocate points where needed. Through the contacts screen, users can also search for friends, choose a type of discomfort, and send or request points. Both interactions are designed to make an imaginary superpower feel simple and familiar.</p>" },
      { caps: ["Contact list", "Sending points"], gap: 416, rowH: 770, items: [
        ["assets/pp-contacts.webp", 461, 716, { c: [133.27, 124.77, -13.41, -12.38], r: TOP20 }], ["assets/pp-sending.webp", 490, 716, { c: [126.33, 125.74, -9.75, -12.66], r: TOP20 }]] }
    ]},
    afterimage: { title: "After the Image", when: "September - December 2025", blocks: [
      { t: "<p>After the Image is a print and digital exploration of grief. How it lives in memory, and in the empty spaces memory leaves behind. The project pairs a printed book with an interactive website, each offering a different way to sit with loss.</p><p>When someone passes, their memories don't disappear, they become harder to hold. After the Image is a two-part project that explores grief through image, absence, and the spaces a reader is forced to face on their own.</p>" },
      { items: [["assets/ati-mockups.webp", 995, 381, { c: [100, 100.62, 0, -0.54], r: TOP20 }]] },
      { items: [["assets/ati-fade-1.mp4", 995, 627, { v: 1, r: TOP20 }]] },
      { items: [["assets/ati-fade-2.mp4", 995, 741, { v: 1, r: "30px" }]] },
      { t: "<p>Each chapter is separated by an interactive puzzle that encourages visitors to pause and reflect before moving forward. By asking them to reconstruct fragments of memories, these interactions turn grief into something to actively engage with rather than passively observe.</p>" },
      { mgap: 10, items: [["assets/ati-puzzle-1.mp4", 518, 362.79, { v: 1 }], ["assets/ati-puzzle-2.mp4", 517, 362.09, { v: 1 }]], rowH: 362 },
      { mgap: 10, items: [["assets/ati-puzzle-3.mp4", 518, 362.79, { v: 1 }], ["assets/ati-puzzle-4.mp4", 517, 362.09, { v: 1 }]], rowH: 362 },
      { t: "<p>The final chapter reverses this progression, bringing the images back into focus. Just as a photograph or familiar detail can bring back a fading memory, the return of these images serves as a reminder that forgetting is not always permanent. Both the book and website end on a more hopeful note, emphasizing the memories that remain.</p>" },
      { mgap: 10, items: [["assets/ati-restore-1.mp4", 525.5, 368.04, { v: 1, r: "30px", inner: 495 }], ["assets/ati-restore-2.mp4", 525.5, 368.04, { v: 1 }]], rowH: 362 }
    ]},
    open: { title: "Open 10AM - 8PM", when: "August - September 2026", start: true, blocks: [
      { t: "<p>Open 10AM - 8PM is a photographic archive exploring the relationship between people and the objects they choose. Through 256 photographs taken across Manhattan stores, the project documents everyday purchasing decisions, questioning what draws our attention to certain products and what those choices might reveal about us.</p>" },
      { mgap: 20, rowW: 995, items: [["assets/open-front.jpg", 400, 443, { c: [175.85, 124.70, -36.67, -10.99], r: "30px" }], ["assets/open-back.webp", 602, 443, { c: [119.54, 142.40, -11.78, -23.72], r: "30px" }]] },
      { t: "<p>Each spread pairs a person with an object they selected. The person appears smaller on the left, while the product occupies the entire right page. This contrast shifts attention toward the object, encouraging readers to observe the relationship between the buyer and their choice without being given an explanation.</p>" },
      { items: [["assets/open-walkthrough.mp4", 995, 627, { v: 1 }]] },
      { t: "<p>The photographs are arranged chronologically, following a day of shopping from 10 AM to 8 PM. A detachable cover index records the objects and their timestamps, allowing readers to navigate the collection as both a visual archive and a timeline of everyday consumption.</p>" },
      { items: [["assets/open-index.webp", 978, 467, { c: [103.23, 162.32, 0.07, -24.43], r: "30px" }]] },
      { items: [["assets/open-timestamp.webp", 979, 708, { c: [99.9, 103.57, 0.05, -1.79], r: "30px" }]] },
      { grid: 30, rows: [   // 2 × 2, the same 30 px gap across and down
        [["assets/open-backspread.webp", 474.5, 332.32, { r: "30px" }], ["assets/open-spiral.webp", 474.5, 332.32, { r: "30px" }]],
        [["assets/open-canned.webp", 474.5, 332.32, { c: [102.17, 109.65, -1.18, -3.63], r: "30px" }], ["assets/open-bag.webp", 474.5, 332.32, { r: "30px" }]]] }
    ]},
    // Oki (Aleem): built from the old Cargo case study + resume (Dec 15 draft)
    aleem: { title: "Oki (Aleem)", when: "August 2025 - May 2026", v2: { head: 762, col: 762, gap: 40, cls: "or" }, end: false, blocks: [
      { items: [["assets/oki-hero.webp", 1174, 509.2, {}]] },
      { t: `<h2>Joining before launch</h2><p>I joined Oki before launch as the first designer on a small startup team. I worked straight with the Founder and Co-Founder: I proposed directions, took their feedback, and changed things fast until we locked the character.</p>` },
      { items: [["assets/oki-compA.webp", 1174, 440.1, {}]] },
      { t: `<h2>Shipping it in the product</h2><p>The mascot grew into the app's whole visual system: UI elements, the lesson maps, an animated daily statistics screen and the app icon. I rebuilt him as vectors in Illustrator so he worked at every screen size.</p>` },
      { mgap: 120, items: [["assets/oki-ph-map.webp", 374.1, 820, {}], ["assets/oki-ph-daily.webp", 390.8, 820, {}]] },
      { t: `<h2>Handing off to developers</h2><p>I organized 150+ elements and 60 poses on a shared Figma page and wrote a character bible, so the UI team and developers could extend assets on their own.</p>` },
      { mgap: 10, items: [["assets/oki-poses60.webp", 728.4, 305.5, {}], ["assets/oki-bible.webp", 435.6, 305.5, {}]] },
      { t: `<h2>Results</h2><p>The app hit #1 in the App Store Education category across five Central Asian countries and ranked above Duolingo within three days. It had 300,000+ downloads by December 2025.</p>` },
      { items: [["assets/oki-quote.webp", 1174, 266.4, {}]] },
      { t: `<p class="press">In the press: <a href="https://www.aa.com.tr/en/asia-pacific/kazakhstan-s-aleem-language-app-tops-duolingo-in-central-asia-days-after-launch/3741612" target="_blank" rel="noopener">Anadolu Agency</a>, <a href="https://kz.kursiv.media/en/2025-11-10/engk-nknk-kazakhstan-developed-language-learning-app-on-its-way-to-outrank-duolingo/" target="_blank" rel="noopener">Kursiv</a>, <a href="https://www.zakon.kz/stati/6497382-90-tysyach-polzovateley-za-tri-dnya-kak-kazakhstanskiy-startap-pokoryaet-EdTechindustriyu.html" target="_blank" rel="noopener">Zakon.kz</a>, <a href="https://digitalbusiness.kz/en/2025-12-17/kazakh-entrepreneurs-launch-aipowered-englishlearning-app-thats-hit-300-000-downloads/" target="_blank" rel="noopener">Digital Business</a></p>` },
      { t: `<h2>What I learned</h2><p>It was my first job, on a small startup team. I learned to work on my own, find problems and fix them without waiting to be asked, and move through feedback fast. Next time I would set up the brand guide much earlier.</p>` }
    ]},
    lovesigns: { title: "LoveSigns", when: "February - August 2026", v2: { head: 762, col: 762, gap: 40, cls: "or" }, end: false, blocks: [
      { items: [["assets/ls-comp1.webp", 1174, 684.8, { r: "20px" }]] },
      { t: `<h2>What I owned</h2><p>I led wireframing, visual direction and user research, designed the full visual system and every image on the site, and handed it off to the developers. I also ran extended research with AI agents to inform product decisions.</p>` },
      { items: [["assets/ls-comp2.webp", 1174, 508.7, { r: "20px" }]] },
      { t: `<h2>What I learned</h2><p>I learned to work fast, iterate fast, and pivot to a new direction when something doesn't work instead of holding on to the old one. I worked straight with the founder and the developer and communicated across different teams. I also learned a lot about AI research and how to use it at work, and got comfortable with the many different tools we used.</p>` }
    ]}
  };

  /* ---------- First screen of a case study: what it is, the problem, my role, key numbers, a link to try it.
     <span class="todo">…</span> = a draft or a guess for Aiya to check / replace (yellow on the page). ---------- */
  const TD = (s) => `<span class="todo">${s}</span>`;
  const INTROS = {
    commonground: {
      hook: `Most people carry the same worries, but don’t share them.`,
      lead: `Common Ground is a participatory map where people going through hard times share anonymous “I wish I could…” notes.`,
      problem: `Most people carry the same worries but don't share them, even with loved ones, so each person ends up feeling alone.`,
      meta: [["Role", "Solo: research, design, code"], ["Context", "Senior thesis, Parsons"], ["Tools", "Figma, Sheets, Clarity"]],
      stats: [["37", "survey responses"], ["10", "people tested"], ["3", "problems fixed"], ["96", "notes on the map"]],
      cta: ["Try it live", "https://aiyazhumagaliyeva.github.io/common-ground/"]
    },
    orderly: {
      hook: `Time zones decide when international students can call home.`,
      lead: `Orderly helps international students stay in touch with family and friends across time zones.`,
      problem: `Time zones and busy schedules make it hard to stay close to family far away and friends nearby.`,
      meta: [["Role", "Solo: UX research, design"], ["Context", "UX class, Parsons"], ["Tools", "Figma, Google Docs, Granola"]],
      // numbers removed (Dec 15): were 4 students interviewed / 14 hrs time difference with home / 3 key insights
      cta: null
    },
    aleem: {
      hook: ``,
      lead: `Oki is a Kazakh AI app for learning English. I joined as its first designer, before launch.`,
      meta: [["Role", "Founding designer"], ["Team", "2 founders, UI team, developers"], ["Tools", "Procreate, Illustrator, Figma"]],
      stats: [["#1", "Education, 5 countries"], ["3 days", "to pass Duolingo"], ["300K+", "downloads"], ["150+", "assets shipped"]],
      statsImg: ["assets/oki-stats.png", 1174, 195],
      cta: ["See Oki", "https://oki.team"]
    },
    lovesigns: {
      hook: `Sole designer, from concept to developer handoff.`,
      lead: `LoveSigns is an astrology site about love. I was its only designer, from concept to developer handoff.`,
      label: "Under NDA",
      problem: `I can't share the process or files, so this page only shows what's public on the live site.`,
      meta: [["Role", "Product design intern"], ["Company", "Maxworld Inc. (NDA)"], ["What I did", "Wireframes, research, visuals"]],
      stats: [],
      cta: ["Visit lovesigns.com", "https://lovesigns.com"]
    }
  };
  const EXT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // v6: short intro → themed number picture → role / context / tools in 3 columns underneath
  function introParts(id) {
    const c = INTROS[id]; if (!c) return null;
    const link = c.cta && c.cta[1] ? `<a class="cs-link" href="${c.cta[1]}" target="_blank" rel="noopener">${c.cta[0]} ↗</a>` : "";
    const nums = c.stats && c.stats.length ? `<ul>${c.stats.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join("")}</ul>` : "";
    const panel = nums ? `<figure class="cs-panel t-${id}" style="--n:${c.stats.length}">${nums}</figure>` : "";
    const meta = `<dl class="cs-meta3">${c.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    // desktop: the numbers as a picture, as wide as the other pictures (phone keeps the 2 × 2 numbers)
    const img = c.statsImg ? `<div class="mi cs-statimg" style="width:calc(762 * var(--m));height:calc(${(c.statsImg[2] * 762 / c.statsImg[1]).toFixed(1)} * var(--m))"><img class="fill" src="${c.statsImg[0]}" alt="${c.stats.map(([n, l]) => n + " " + l).join(", ")}"></div>` : "";
    return { lead: `<p class="cs-lead">${c.lead}</p>`, panel, img, cap: meta, link };
  }
  function introHTML(id) {   // phone: everything in one column
    const p = introParts(id); if (!p) return "";
    return `<section class="cs-intro">${p.lead}${p.panel}${p.cap}</section>`;
  }
  window.CS_INTRO = introHTML;
  // the live-site link sits right under the title and date, like most product portfolios
  window.CS_LINK = (id) => { const p = introParts(id); return p ? p.link : ""; };
  // phone: build a page from the desktop blocks (used for the new pages that have no phone version yet)
  window.PH_FROM_DESK = (id) => {
    const c = CASES[id]; if (!c) return null;
    const parts = c.blocks.map((b) => b.ph ? `<div class="ph-box">${b.ph}</div>` : b.t ? `<div class="ph-txt">${b.t}</div>`
      : b.items ? (b.items.length > 1 ? (() => { const g = b.mgap ?? 10, k = 354 / (b.items.reduce((t, x) => t + x[1], 0) + g * (b.items.length - 1));
        return `<div class="mrow" style="gap:calc(${g * k} * var(--p))">${b.items.map(([src, w, h, o]) => window.PH_ITEM([src, w * k, h * k, o])).join("")}</div>`; })()
        : b.items.map(([src, w, h, o]) => window.PH_ITEM([src, 354, h * 354 / w, o])).join("")) : "");
    return { title: c.title, when: c.when, body: [`<div class="ph-stack" style="gap:calc(40 * var(--p))">${parts.join("")}</div>`] };
  };

  function itemHTML([src, w, h, o]) {
    const v = o.v, crop = o.c;
    const pos = crop ? `style="width:${crop[0]}%;height:${crop[1]}%;left:${crop[2]}%;top:${crop[3]}%"` : `class="fill"${o.fit ? ` style="object-fit:${o.fit}"` : ""}`;
    const tag = v ? `<video src="${src}"poster="${o.poster || src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto ${pos}></video>` : `<img src="${src}" alt="" loading="lazy" ${pos}>`;
    if (o.inner) {   // a smaller rounded box centred in its slot
      return `<div style="flex:none;width:${mx(w)};height:${mx(h)};display:flex;justify-content:center"><div class="mi" style="width:${mx(o.inner)};height:100%;border-radius:${o.r ? `calc(${parseFloat(o.r)} * var(--m))` : 0}">${tag}</div></div>`;
    }
    const r = o.r ? o.r.split(" ").map((x) => `calc(${parseFloat(x)} * var(--m))`).join(" ") : "0";
    return `<div class="mi" style="width:${mx(w)};height:${mx(h)};border-radius:${r}${o.ml ? `;margin-left:${mx(o.ml)}` : ""}">${tag}</div>`;
  }
  function blockHTML(b) {
    if (b.ph) return `<div class="show"><div class="ph-box">${b.ph}</div></div>`;   // TRY: where a picture still has to go
    if (b.t) return `<div class="txt"${b.pad ? ` style="padding-bottom:${px(b.pad)}"` : ""}>${b.t}</div>`;
    if (b.rows) return `<div class="show" style="gap:${mx(b.grid)}">${b.rows.map((r) => `<div class="mrow" style="gap:${mx(b.grid)}">${r.map(itemHTML).join("")}</div>`).join("")}</div>`;
    const caps = b.caps ? `<div class="caps" style="gap:${mx(b.gap)}"><span>${b.caps[0]}</span><span>${b.caps[1]}</span></div>` : "";
    const row = `<div class="mrow" style="gap:${mx(b.mgap ?? 36)};${b.rowW ? `width:${mx(b.rowW)};` : ""}${b.rowH ? `height:${mx(b.rowH)};` : ""}">${b.items.map(itemHTML).join("")}</div>`;
    return `<div class="show">${caps}${row}</div>`;
  }
  function caseHTML(id) {
    const c = CASES[id];
    const v = c.v2 ? ` v2 ${c.v2.cls}" style="--hw:${c.v2.head};--cw:${c.v2.col};--hg:${c.v2.gap}` : "";
    return `<main class="cs${v}" data-page="${id}">${BACK}
      <header class="cs-head"><h1>${c.title}</h1><p>${c.when}</p>${window.CS_LINK(id)}</header>
      <div class="col${c.start ? " start" : ""}">${INTROS[id] ? (() => { const p = introParts(id); return `<div class="txt cs-intro">${p.lead}</div>${p.panel ? `<div class="show">${p.panel}</div>` : ""}<div class="txt cs-intro">${p.cap}</div>`; })() : ""}${c.blocks.map(blockHTML).join("")}${c.end === false ? "" : `<div class="cs-end"></div>`}${window.ALSO(id)}</div>
      ${footHTML()}</main>`;
  }

  const BIO = `<p>My name is Aiya.<br>I'm a product designer and a senior at Parsons in NYC. I was born and raised in <a href="https://www.google.com/search?q=almaty%2C+kazakhstan" target="_blank" rel="noopener">Almaty, Kazakhstan,</a> where I grew up painting and exploring the world through art, from still lifes and portraits to sculptures and <a href="https://aiyapaints.cargo.site/" target="_blank" rel="noopener">human-size oil paintings</a>.</p>
        <p>When I came to <a href="https://www.newschool.edu/parsons/" target="_blank" rel="noopener">Parsons</a>, design changed the way I think about creativity and became my way to contribute to the world around me. I've painted for loved ones, designed brand assets for local companies, and worked on UX projects. Now I start with research, build what I design, and focus on how people interact with each other and AI.</p>`;
  const JOBS = [
    ["Product Design Intern at Maxworld Inc.", "February - August 2026", `At Maxworld Inc., I was the sole designer on a web project. I led wireframing, visual direction, and user research for <a href="#lovesigns">Lovesigns.com</a>, from concept to developer handoff, and designed the full visual system and all site imagery. While working, I conducted extended research using AI agents to inform product decisions.`],
    ["Illustrator & Brand Designer at Oki (Aleem)", "August 2025 - May 2026", `I designed <a href="#aleem">“Aleem,”</a> the mascot of an AI English-learning app that hit #1 in the App Store Education category across five Central Asian countries, surpassing Duolingo in ranking within three days; 300,000+ downloads by December 2025.`],
    ["Brand Designer at Energo University", "December 2024", "I designed a merchandise collection for a 5,000+ student campus, drawing on Kazakh ornamental patterns, nomadic architecture, and traditional musical instruments. The collection now regularly appears in student-generated social media content and is worn by students on campus."]
  ].map(([t, d, x]) => `<div class="job"><div class="jh"><h3>${t}</h3><p class="when">${d}</p></div><p>${x}</p></div>`).join("");
  // TRY: "Outside of work" — Aiya fills these in (gray = placeholder)
  const MORE = [
    ["On repeat", ["[song] – [artist]", "[song] – [artist]", "[song] – [artist]"]],
    ["Eating", ["[favorite food or a place in NYC]"]],
    ["Where I am", ["[city right now / last trip / next trip]"]],
    ["Making", ["[a craft or painting I’m working on]"]],
    ["Styles & inspo", ["[a style, artist or designer I love]", "[another one]"]]
  ];
  const MORE_HTML = `<section class="more"><h2>Outside of work</h2><div class="more-list">${MORE.map(([t, xs]) =>
    `<div class="more-row"><h3>${t}</h3><ul>${xs.map((x) => `<li${x[0] === "[" ? ' class="todo"' : ""}>${x}</li>`).join("")}</ul></div>`).join("")}</div></section>`;
  const MORE_ON = false;   // "Outside of work" — hidden until it is filled in
  window.ABOUT_MORE = MORE_ON ? MORE_HTML : "";
  const RESUME_LINK = RESUME ? `<a href="${RESUME}" target="_blank" rel="noopener">Resume</a>` : `<span class="todo">Resume (add the PDF)</span>`; window.RESUME_LINK = RESUME_LINK;
  const ABOUT_LINKS = `<p class="ab-links"><a href="${LINKS.email}">reachaiya@gmail.com</a>${RESUME_LINK}<a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${LINKS.github}" target="_blank" rel="noopener">GitHub</a><a href="${LINKS.instagram}" target="_blank" rel="noopener">Instagram</a></p>`;
  window.ABOUT_LINKS = ABOUT_LINKS;
  /* About (Dec 19, after liumichelle.com): a small side menu, then short sections — Hi!, Experience, Elsewhere.
     Same words as before; only the layout changed. */
  const XP = [   // [company, role, dates, logo letter, logo colour, text]
    ["Maxworld Inc.", "Product Design Intern", "Feb – Aug 2026", "M", "#1d1d1f", `I was the sole designer on a web project. I led wireframing, visual direction, and user research for <a href="#lovesigns">Lovesigns.com</a>, from concept to developer handoff, and designed the full visual system and all site imagery. While working, I conducted extended research using AI agents to inform product decisions.`],
    ["Oki (Aleem)", "Illustrator & Brand Designer", "Aug 2025 – May 2026", "O", "#f26b0f", `I designed <a href="#aleem">“Aleem,”</a> the mascot of an AI English-learning app that hit #1 in the App Store Education category across five Central Asian countries, surpassing Duolingo in ranking within three days; 300,000+ downloads by December 2025.`],
    ["Energo University", "Brand Designer", "Dec 2024", "E", "#2b3a5c", "I designed a merchandise collection for a 5,000+ student campus, drawing on Kazakh ornamental patterns, nomadic architecture, and traditional musical instruments. The collection now regularly appears in student-generated social media content and is worn by students on campus."]
  ];
  const ELSE = [["Email", "reachaiya@gmail.com", LINKS.email], ["Resume", "Google Drive", RESUME], ["LinkedIn", "aiya-zhumagaliyeva", LINKS.linkedin], ["GitHub", "aiyazhumagaliyeva", LINKS.github], ["Instagram", "", LINKS.instagram], ["Paintings", "aiyapaints.cargo.site", "https://aiyapaints.cargo.site/"]];
  window.ABOUT2 = () => `<div class="ab2">
      <div class="ab2-main">
        <section class="ab2-hi" id="ab-hi">
          <figure class="ab2-pola"><img src="assets/about.webp" alt="Aiya Zhumagaliyeva"></figure>
          <div class="ab2-intro"><h1>Hi, I'm Aiya!</h1>
            <p class="ab2-facts"><span>NYC</span><span>BFA Communication Design, Parsons ’27</span></p>
            <div class="ab2-bio">${BIO.replace("My name is Aiya.<br>", "")}</div></div>
        </section>
        <section class="ab2-sec" id="ab-xp"><h2>Experience</h2>
          <div class="ab2-xp">${XP.map(([co, role, when, l, c, x]) => `<div class="ab2-job"><span class="ab2-logo" style="background:${c}">${l}</span>
            <div class="ab2-jt"><div class="ab2-row"><span class="ab2-co">${co}</span><span class="ab2-when">${when}</span></div><span class="ab2-role">${role}</span><p>${x}</p></div></div>`).join("")}</div>
        </section>
        <section class="ab2-sec" id="ab-else"><h2>Elsewhere</h2>
          <div class="ab2-else">${ELSE.filter((e) => e[2]).map(([t, v, href]) => `<a href="${href}"${href.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}><span>${t}</span><span>${v}</span></a>`).join("")}</div>
        </section>
      </div></div>`;
  // side menu: scroll to the section, and light up the one you're reading
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ab]"); if (!a) return; e.preventDefault();
    const t = document.getElementById(a.dataset.ab); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 110, behavior: "smooth" });
  });
  addEventListener("scroll", () => {
    const nav = [...document.querySelectorAll(".ab2-nav")].find((n) => n.offsetParent); if (!nav) return;
    let cur = "ab-hi";
    nav.querySelectorAll("[data-ab]").forEach((a) => { const t = document.getElementById(a.dataset.ab); if (t && t.getBoundingClientRect().top < innerHeight * 0.4) cur = a.dataset.ab; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "ab-else";
    nav.querySelectorAll("[data-ab]").forEach((a) => a.classList.toggle("on", a.dataset.ab === cur));
  }, { passive: true });
  const ABOUT_OLD = `<main class="ab" data-page="about">${BACK}
    <div class="ab-top"></div>
    <div class="col">
      <div class="ab-photo"><img src="assets/about.webp" alt="Aiya Zhumagaliyeva"></div>
      <div class="txt">${BIO}</div>
      <section class="exp"><h2>Experience</h2><div class="exp-list">${JOBS}</div></section>
      <div class="txt">${ABOUT_LINKS}</div>
      ${MORE_ON ? MORE_HTML : ""}
    </div>
    ${footHTML()}</main>`;
  const THEME_TOG = `<button class="theme-tog" type="button" role="switch" aria-checked="false" aria-label="Dark mode"><span class="tt-knob"></span></button>`; window.THEME_TOG = THEME_TOG;
  // About uses the same side menu as home: Aiya + dark-mode switch on top, About / Contact / Resume at the bottom
  const SIDE_MENU = () => `<aside class="hb-side">
      <div class="hb-row"><a class="hb-name" href="#">Aiya</a>${THEME_TOG}</div>
      <p class="hb-intro">Aiya is a Product Designer from <a href="https://en.wikipedia.org/wiki/Kazakhstan" target="_blank" rel="noopener">Kazakhstan</a> 🇰🇿, now in NYC. I like to start from research and build my designs!</p>
      <p class="hb-now">Right now exploring how people interact with each other and AI.</p>
      ${window.REACH_HTML}
      <nav class="hb-nav"><a href="#about">About</a><a href="${LINKS.email}">Contact</a><a href="${RESUME}" target="_blank" rel="noopener">Resume</a></nav>
    </aside>`;
  const ABOUT = () => `<main class="ab ab2-page hb ab-hb" data-page="about">${SIDE_MENU()}<div class="hb-col">${window.ABOUT2()}${footHTML()}</div></main>`;

  /* ---------- Playground (Figma "new" page → playground): 3 columns, picture + caption ---------- */
  const PLAY = [   // [src, Figma height at 533.3 wide, column, caption, link, poster] — Figma 26:282 (Dec 5, new order)
    ["assets/arch-allwater.mp4", 374.2, 0, "AllWaterLLC, Parsons, Fall 2026", "https://aiyazhumagaliyeva.github.io/all-water-llc/", "assets/arch-allwater-poster.jpg"],
    ["assets/jello-card.mp4", 482, 2, "Jello, Side Project, 2026", "https://github.com/aiyazhumagaliyeva/jello", "assets/jello-card-poster.webp"],
    ["assets/exp-pomme.mp4", 374.2, 1, "Pomme, Side Project, 2026", "https://aiyazhumagaliyeva.github.io/POMME/", "assets/exp-pomme-poster.jpg"],
    ["assets/exp-ati1.mp4", 374.2, 0, "After the Image, Parsons, Fall 2025", null, "assets/exp-ati1-poster.jpg"],
    ["assets/ati-fade-2.mp4", 396.9, 1, "After the Image, Parsons, Fall 2025", null],
    ["assets/arch-apples.mp4", 370.6, 1, "Apples are from Almaty, Side Project, 2026", "https://aiyazhumagaliyeva.github.io/apple-is-from-almaty/", "assets/arch-apples.jpg"],
    ["assets/arch-change.mp4", 305, 2, "Change, Parsons, Spring 2024", "https://aiyazhumagaliyeva.github.io/change/index.html", "assets/arch-change.jpg"],
    ["assets/pp-card.png", 502.5, 0, "PowerPoints, Parsons, Spring 2025"],
    ["assets/arch-teatime.mp4", 533, 1, "Tea Time, Parsons, Fall 2026", null, "assets/arch-teatime.webp"],
    ["assets/open-book.mp4", 404, 2, "Open 10AM-8PM, Parsons, Fall 2026", null, "assets/open-book-poster.webp"],
    ["assets/arch-jalgas.webp", 400, 0, "Jalgas, Parsons, Fall 2026"]
  ];
  function playItem([src, h, , cap, href, poster]) {
    const video = /\.mp4$/.test(src);
    const m = video ? `<video class="fill" src="${src}"poster="${poster || src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto></video>`
                    : `<img class="fill" src="${src}" alt="${cap}" loading="lazy">`;
    const arrow = `<span class="pg-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
    // links get an arrow in the corner; everything else opens bigger on click
    const box = href ? `<div class="pg-m" style="aspect-ratio:533.3 / ${h}">${m}${arrow}</div>` : `<div class="mi pg-m pg-zoom" style="aspect-ratio:533.3 / ${h}">${m}</div>`;
    const inner = `${box}<span class="pg-cap">${cap}</span>`;
    const ext = href && href[0] !== "#" ? ' target="_blank" rel="noopener"' : "";   // case studies open here, other sites in a new tab
    return href ? `<a class="pg-item" href="${href}"${ext}>${inner}</a>` : `<div class="pg-item">${inner}</div>`;
  }
  const PLAYGROUND = `<main data-page="playground" class="pg">${BACK}
    <div class="ab-top"></div>
    <div class="pg-cols">${[0, 1, 2].map((c) => `<div class="pg-col">${PLAY.filter((x) => x[2] === c).map(playItem).join("")}</div>`).join("")}</div>
    ${footHTML()}</main>`;
  window.PLAY_LIST = () => PLAY.map(playItem).join("");

  /* ---------- TRY: new Playground (Figma 505:238) — one centred 727 column: media, then title · date, then a short text ---------- */
  const PG2 = [   // [title, date, text, [[src, h(at 727 wide), poster], …]]
    ["Tea Time", "October 2026", "A brand that aims to give a community to those who don’t like drinking coffee but still want to go on coffee dates and enjoy time with their friends over a cup of a hot drink.",
      [["assets/arch-teatime.mp4", 550, "assets/arch-teatime.webp", 550]]],
    ["Open 10AM - 8PM", "September 2026", "A photographic archive exploring the relationship between people and the objects they choose. Through 256 photographs taken across Manhattan stores, the project documents everyday purchasing decisions, questioning what draws our attention to certain products and what those choices might reveal about us.",
      [["assets/open-book.mp4", 550, "assets/open-book-poster.webp"]]],
    ["Apples are from Almaty", "August 2026", "A self-initiated project made to explore 3D media and creative coding. You can bounce the apple around the screen and read the phrase “Central Asia is considered the center of origin for apples due to the genetic variability in specimens there.”",
      [["assets/arch-apples.mp4", 370.6, "assets/arch-apples.jpg"]], "https://aiyazhumagaliyeva.github.io/apple-is-from-almaty/"],
    ["After the Image", "Fall 2025", "After the Image is an exploration of grief. How it lives in memory, and in the empty spaces memory leaves behind. The project pairs a printed book with an interactive website, each offering a different way to sit with loss.",
      [["assets/ati-fade-1.mp4", 456], ["assets/ati-fade-2.mp4", 479]]],
    ["Oki (Aleem)", "August 2025 - May 2026", "Mascot & product design for an app that hit #1 in App Store across 5 Central Asian countries.",
      [["assets/pg-oki.webp", 550, "", 596]]]
  ];
  const pg2Media = ([src, h, poster, w = 727]) => {   // w < 727: narrower picture, centred (Figma)
    const m = /\.mp4$/.test(src) ? `<video src="${src}"poster="${poster || src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto></video>` : `<img src="${src}" alt="" loading="lazy">`;
    return `<div class="pg2-m" style="aspect-ratio:${w} / ${h};width:${(w / 727 * 100).toFixed(3)}%">${m}</div>`;
  };
  window.PG2_LIST = () => PG2.map(([t, d, x, media, href]) => `<article class="pg2-item">
      <div class="pg2-media">${media.map(pg2Media).join("")}</div>
      <div class="pg2-meta"><div class="pg2-row"><h2>${href ? `<a href="${href}" target="_blank" rel="noopener">${t}</a><svg class="pg2-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` : t}</h2><span>${d}</span></div><p>${x}</p></div></article>`).join("");
  const PLAYGROUND2 = `<main data-page="playground" class="pg2">${BACK}
    <div class="pg2-col">${window.PG2_LIST()}</div>
    ${footHTML()}</main>`;

  /* ---------- TRY: home with a left side menu (Figma "MacBook Pro 14 - 1", 505:125). Same content.
     The apple sits in the sky card, doesn't fall, and wiggles every 3 s as a hint you can throw it. ---------- */
  /* dark / light switch: remembered per visitor, starts light */
  const setTheme = (t) => {
    document.documentElement.dataset.siteTheme = t;
    document.querySelectorAll(".theme-tog").forEach((b) => b.setAttribute("aria-checked", String(t === "dark")));
    try { localStorage.setItem("theme", t); } catch (_) {}
  };
  const theme0 = "light";   // no night mode: always light (and forget any old saved choice)
  try { localStorage.removeItem("theme"); } catch (_) {}
  document.documentElement.dataset.siteTheme = theme0;
  const togState = (v) => document.querySelectorAll(".theme-tog").forEach((b) => b.setAttribute("aria-checked", String(v)));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme-tog")) return;
    if (window.APPLE_RAIN) togState(window.APPLE_RAIN.toggle());   // the switch only drops apples (no night mode)
  });
  addEventListener("hashchange", () => { if (window.APPLE_RAIN && window.APPLE_RAIN.on) { window.APPLE_RAIN.stop(); togState(false); } });
  const HOME_B_ON = true; window.HOME_B_ON = HOME_B_ON;
  window.PG2_ON = false;   // Experiments page: false = the grid (columns), true = the one-column list
  /* new home grid (Figma 505:125): four cards, all 556.5 × 503. Laptops share one size, phones share one size.
     The device videos keep their original white background and are cut out with a mask, so the card colour shows
     behind them and the screens stay untouched. */
  const BS = [678, 460];   // Dec 23: wide windows like liumichelle.com (678 × 367.6)
  const B_CARDS = [
    { id: "commonground", title: "Common Ground", scope: "2026", hm: "Senior thesis · Parsons", hook: "A live map of anonymous “I wish I could…” notes.", src: "assets/cg-card.mp4", poster: "assets/cg-card-poster.webp", mask: "assets/cg-card-mask.png", video: true,
      rest: [59, 62, 560, 339], hover: [59, 62, 560, 339] },
    { id: "orderly", title: "Orderly", scope: "2025", hm: "UX class · Parsons", hook: "Helping international students keep in touch across time zones.", src: "assets/orderly-card.mp4", poster: "assets/orderly-card-poster.webp", mask: "assets/orderly-card-mask.png", video: true,
      rest: [143, -56, 393, 571], hover: [143, -56, 393, 571] },
    { id: "aleem", title: "Oki (Aleem)", scope: "2025–26", hm: "Founding designer · Oki", src: "assets/aleem-card.webp", cover: "covers/oki.html?v=3", hook: "Founding designer of an AI English app that hit #1 in Central Asia.",
      rest: [137, 44, 404, 372.4], hover: [137, 44, 404, 372.4] },
    { id: "lovesigns", title: "LoveSigns", scope: "2026", hm: "Product design intern · Maxworld", src: "assets/lovesigns-card.webp", hook: "Sole designer on a live astrology site, from research to visual system.",
      rest: [99, 80, 480, 298.5], hover: [99, 80, 480, 298.5] }
  ];
  function bCardHTML(c) {
    const [W, H] = BS, mk = c.mask ? `;-webkit-mask:url(${c.mask}) 0 0/100% 100% no-repeat;mask:url(${c.mask}) 0 0/100% 100% no-repeat;object-fit:fill` : "";
    // hover with the text at the top: the picture fits fully in the space under the text (never bigger than at rest)
    // c.fit = the part of the picture that must stay visible [top, bottom] in px of the rest rect (default: all of it)
    const [ft, fb] = c.fit || [0, c.rest[3]], zt = 124, zb = 20;
    const sc = Math.min(1, (H - zt - zb) / (fb - ft), (W - 40) / c.rest[2]);
    const h2 = [(W - c.rest[2] * sc) / 2, zt + (H - zt - zb - (fb - ft) * sc) / 2 - ft * sc, c.rest[2] * sc];
    const st = `${rect(c.rest, W, H)};--hv:${hv(c.rest, c.hover)};--hv2:${hv(c.rest, h2)}${mk}`;
    const media = c.video ? `<video class="m" src="${c.src}" poster="${c.poster}" muted loop playsinline preload="none" data-auto style="${st}"></video>`
                          : `<img class="m${c.mul ? " mul" : ""}" src="${c.src}" alt="" loading="lazy" style="${st}">`;
    // tile = grey stage (device + soft shadow) + title and one-line hook underneath, always visible
    const tag = c.noLink ? "div" : "a";
    const href = c.noLink ? "" : c.href ? ` href="${c.href}" target="_blank" rel="noopener"` : ` href="#${c.id}"`;
    const arrow = c.href ? `<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` : "";
    const fitData = ` data-rest="${c.rest.join(",")}" data-fit="${(c.fit || [0, c.rest[3]]).join(",")}"`;
    return `<${tag} class="tile${c.href ? " out" : ""}"${href} data-card="${c.id}"${fitData} aria-label="${c.title}${c.href ? " (opens in a new tab)" : ""}">
      <div class="card stage">${c.cover ? `<iframe class="cvr" src="${c.cover}" loading="lazy" tabindex="-1" aria-hidden="true" title=""></iframe>` : `<span class="sh">${media}</span>`}${arrow}<span class="pill"><b>${c.title}</b> • ${c.scope || ""}</span></div>
      <div class="cap"><div class="cap-row"><span class="cap-t">${c.title}</span><span class="cap-s">${c.scope || ""}</span></div>${c.hook ? `<span class="cap-h">${c.hook}</span>` : ""}</div></${tag}>`;
  }
  /* ---------- Experiments live on the home page, under the case studies (like liumichelle.com).
     Click → a window over the home page with the live prototype (or the video / case study). ---------- */
  // [id, title, year, tile media, poster, opens: {live: URL} | {video: src} | {img: src} | {case: id}, info (her words), tile fit]
  const EXPS = [
    ["x-garden", "Aiya’s Spring Garden", "2026", "assets/exp-garden.mp4", "assets/exp-garden-poster.jpg", { live: "https://aiyazhumagaliyeva.github.io/aiyas-spring-garden/", out: true, sound: true },
      "Touch and pick flowers, or type a name to grow one.", "inset", "Touch and pick flowers, or type a name to grow one."],
    ["x-allwater", "All Water LLC", "2026", "assets/arch-allwater.mp4", "assets/arch-allwater-poster.jpg", { live: "https://aiyazhumagaliyeva.github.io/all-water-llc/", out: true },
      "Hydration, delivered. Pick who you want to be. 22 brands, one source, one ingredient. A satirical water shop about how branding makes meaning. Parsons, Fall 2026.", "inset", "A satirical water shop: 22 brands, one ingredient. How branding makes meaning."],
    ["x-pomme", "Pomme", "2026", "assets/exp-pomme.mp4", "assets/exp-pomme-poster.jpg", { live: "pomme/index.html", link: "https://aiyazhumagaliyeva.github.io/POMME/" },
      "Pomme is a productivity buddy that sits on your screen while you work. Log your tasks, check them off, and get things done with the little pomme! Pomme is French for apple.", "inset", "A focus timer and to-do list with a little apple that keeps you company. Try it here."],
    ["x-jello", "Jello", "2026", "assets/jello-card.mp4", "assets/jello-card-poster.webp", { live: "jello/index.html", link: "https://github.com/aiyazhumagaliyeva/jello" },
      "A what if: what if digital things had a physical form you could feel? An exploration of interaction, bringing weight, touch and tactility into the digital. A frosted jelly on your phone that stretches when you pull it and changes with tilt and the light around you.", "", "A jelly on your phone that stretches, and changes with tilt and light. Built in Swift. Try it here."],
    ["x-apples", "Apples are from Almaty", "2026", "assets/arch-apples.mp4", "assets/arch-apples.jpg", { live: "apples/index.html", link: "https://aiyazhumagaliyeva.github.io/apple-is-from-almaty/" },
      "A self-initiated project made to explore 3D media and creative coding. You can bounce the apple around the screen and read the phrase “Central Asia is considered the center of origin for apples due to the genetic variability in specimens there.”", "", "A 3D apple you can throw around the screen. Apples come from Central Asia. Try it here."]
    // kept out of the home page (Dec 19): PowerPoints (case study, page still exists), After the Image, Open 10AM-8PM, Change, Tea Time, Jalgas
  ];
  if (LIVE_SITE) for (let k = EXPS.length - 1; k >= 0; k--) if (HIDE_ON_LIVE.includes(EXPS[k][0])) EXPS.splice(k, 1);
  const EXP_BY = Object.fromEntries(EXPS.filter((x) => !x[5].case).map((x) => [x[0], x]));
  window.EXP_BY = EXP_BY; window.EXPS = EXPS;
  const ICON_I = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 11v5M12 8v.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const ICON_FULL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 19H5v-5M19 5l-6 6M5 19l6-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_X = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  window.SHEET_X = `<button class="sheet-x" type="button" aria-label="Close">${ICON_X}</button>`;
  const ICON_OUT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // one bar for every window: expand + name on the left, buttons + close on the right
  window.SHEET_BAR = (t, year, right = "") => `<div class="xs-bar"><div class="xs-l"><button class="xs-btn xs-max" type="button" aria-label="Expand" aria-pressed="false">${ICON_FULL}</button><span class="xs-t">${t}${year ? `<span>${year}</span>` : ""}</span></div>
        <div class="xs-btns">${right}${window.SHEET_X}</div></div>`;
  // home tile: same grey window as the case studies, the media fills it; only the name and year underneath
  window.EXP_TILE = ([id, t, year, src, poster, opens, , fit, hook], cls = "tile exp") => {
    const fc = fit ? ` ${fit}` : "";
    const m = /\.mp4$/.test(src) ? `<video class="xm${fc}" src="${src}" poster="${poster}" muted loop playsinline preload="none" data-auto${opens.sound ? " data-sound" : ""}></video>` : `<img class="xm${fc}" src="${src}" alt="" loading="lazy">`;
    // thin arrow in the top-right corner = you can try it live
    const tag = opens.live ? `<svg class="x-arrow" viewBox="0 0 24 24" aria-label="Live"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` : "";
    const ink = { "x-allwater": "light", "x-jello": "light" }[id] || "dark";   // white text on dark/colour covers, black on light ones
    const href = opens.out ? `${opens.live}" target="_blank" rel="noopener` : `#${id}`;
    return `<a class="${cls}" href="${href}" data-card="${id}" aria-label="${t}">
      <div class="card stage xstage x-${ink}">${m}${tag}<span class="x-name">${t} <span>${year}</span></span></div></a>`;
  };
  // the window that opens over the home page
  window.EXP_SHEET = (id) => {
    const [, t, year, , poster, o, info] = EXP_BY[id];
    const full = o.link || o.live;
    const stage = o.live ? `<iframe class="xs-frame" data-src="${o.live}" title="${t}" allow="autoplay; fullscreen; accelerometer; gyroscope"></iframe>`
                : o.video ? `<video class="xs-media" src="${o.video}" poster="${poster}" muted loop playsinline autoplay controls></video>`
                : `<img class="xs-media" src="${o.img}" alt="${t}">`;
    return `<main class="xs" data-page="${id}">
      ${window.SHEET_BAR(t, year, `${info ? `<span class="xs-tip"><button class="xs-btn xs-info" type="button" aria-label="About this project">${ICON_I}</button><span class="tip" role="tooltip">${info}</span></span>` : ""}${full ? `<a class="xs-btn" href="${full}" target="_blank" rel="noopener" aria-label="Open it in a new tab" title="Try it in a new tab">${ICON_OUT}</a>` : ""}`)}
      <div class="xs-stage${o.live ? " live" : ""}">${stage}</div></main>`;
  };
  // the live app is drawn at a laptop size (1280×800) and scaled down to fit the window, so it is never cut off
  // every live window is the same size (the full window); the app inside is scaled so at least 1280×780 of it shows, never cut off
  window.FIT_FRAMES = () => {
    document.querySelectorAll(".xs-stage.live").forEach((st) => {
      const f = st.querySelector("iframe"); if (!f) return;
      if (innerWidth <= 760) { f.style.cssText = ""; return; }
      const r = st.getBoundingClientRect(), k = Math.min(1, r.width / 1280, r.height / 780);
      f.style.cssText = `position:absolute;left:0;top:0;width:${r.width / k}px;height:${r.height / k}px;transform:scale(${k});transform-origin:0 0`;
    });
  };
  addEventListener("resize", () => window.FIT_FRAMES());
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".xs-info"); if (!b) return;
    const p = b.closest("main").querySelector(".xs-about"); if (!p) return; p.hidden = !p.hidden; b.setAttribute("aria-expanded", String(!p.hidden));
  });
  // "Also check out…" at the end of every case study: the next two case studies
  window.ALSO = (id) => {
    const ids = B_CARDS.map((c) => c.id), i = ids.indexOf(id);
    const pick = (i < 0 ? [0, 1] : [i + 1, i + 2]).map((k) => B_CARDS[k % B_CARDS.length]);
    return `<section class="also"><h2>Also check out…</h2><div class="also-row">${pick.map((c) =>
      `<a class="also-card" href="#${c.id}"><span class="also-img"><img src="${c.poster || c.src}" alt="" loading="lazy"></span><span class="also-t">${c.title}<span>${c.scope}</span></span><span class="also-h">${c.hook}</span></a>`).join("")}</div></section>`;
  };

  // "I am also on ___": a place to type; on focus, plain hints appear below (no box). Typing filters them,
  // click a hint or press Enter to open it.
  const X_URL = "https://x.com/aiya_zhuma";
  const REACH = [["X", X_URL], ["GitHub", LINKS.github], ["Instagram", LINKS.instagram], ["LinkedIn", LINKS.linkedin]];
  const CHEV = `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const GO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  window.REACH_HTML = `<div class="reach">I am also on <span class="reach-b"><input class="reach-in" type="text" autocomplete="off" spellcheck="false" aria-label="Where else to find me" placeholder="______" size="6"><button type="button" class="reach-chev" aria-label="Show options" tabindex="-1">${CHEV}</button><a class="reach-go" href="#" target="_blank" rel="noopener" aria-label="Open" hidden><span class="rg-knob">${GO}</span></a><span class="reach-hints" role="listbox">${REACH.map(([n, h]) => `<button type="button" role="option" data-h="${h}" data-n="${n.toLowerCase()}">${n}</button>`).join("")}</span></span></div>`;
  // phone: no typing — "I am also on ______ ⌄", tap opens a small black pop-up, tap a name to go there
  window.REACH_PH_HTML = `<div class="reach reach-ph">I am also on <span class="rp-b"><button type="button" class="rp-btn" aria-haspopup="true" aria-expanded="false"><span class="rp-blank">_________</span>${CHEV}</button><span class="rp-pop">${REACH.map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join("")}</span></span></div>`;
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".rp-btn");
    document.querySelectorAll(".rp-b.open").forEach((b) => { if (!b.contains(e.target) || e.target.closest(".rp-pop a")) { b.classList.remove("open"); b.querySelector(".rp-btn").setAttribute("aria-expanded", "false"); } });
    if (btn) { const b = btn.parentElement, on = b.classList.toggle("open"); btn.setAttribute("aria-expanded", String(on)); }
  });
  const reachCtx = document.createElement("canvas").getContext("2d");
  const reachFit = (i) => { const cs = getComputedStyle(i); reachCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if (i.value) { i.style.width = Math.ceil(reachCtx.measureText(i.value).width + 2) + "px"; return; }
    // empty: the blank is as long as "Instagram", filled with underscores
    const w = reachCtx.measureText("Instagram").width, u = reachCtx.measureText("_").width + .5;
    i.placeholder = "_".repeat(Math.max(3, Math.round(w / u))); i.style.width = Math.ceil(w + 2) + "px"; };
  const reachFitAll = () => document.querySelectorAll(".reach-in").forEach(reachFit);
  new MutationObserver(reachFitAll).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("resize", reachFitAll); document.fonts && document.fonts.ready.then(reachFitAll);
  const reachMatch = (i) => { const q = i.value.trim().toLowerCase(); return q ? REACH.find(([n]) => n.toLowerCase() === q) || null : null; };
  const reachSync = (i) => { const m = reachMatch(i), go = i.parentElement.querySelector(".reach-go");
    if (m) { if (go.hidden) { go.hidden = false; go.classList.remove("pop"); void go.offsetWidth; go.classList.add("pop"); } go.href = m[1]; } else go.hidden = true; };
  const reachFilter = (i, all) => { const q = all ? "" : i.value.trim().toLowerCase(); let first = null;
    i.parentElement.querySelectorAll(".reach-hints [role=option]").forEach((o) => { const on = !q || o.dataset.n.startsWith(q) || o.textContent.toLowerCase().includes(q); o.hidden = !on; o.classList.remove("hit"); if (on && !first) first = o; });
    if (q && first) first.classList.add("hit"); };
  const reachOpen = (b, on) => b.classList.toggle("open", on);
  const reachPick = (i, name) => { i.value = name; reachFit(i); reachSync(i); reachOpen(i.parentElement, false); };
  document.addEventListener("focusin", (e) => { const i = e.target.closest?.(".reach-in"); if (!i) return; reachFilter(i, !!reachMatch(i)); reachOpen(i.parentElement, true); });
  document.addEventListener("focusout", (e) => { const i = e.target.closest?.(".reach-in"); if (!i) return; setTimeout(() => { if (!i.parentElement.contains(document.activeElement)) reachOpen(i.parentElement, false); }, 150); });
  document.addEventListener("input", (e) => { const i = e.target.closest?.(".reach-in"); if (!i) return; reachFit(i); reachFilter(i); reachSync(i); reachOpen(i.parentElement, true); });
  document.addEventListener("keydown", (e) => { const i = e.target.closest?.(".reach-in"); if (!i) return;
    if (e.key === "Enter") { const m = reachMatch(i); if (m) { window.open(m[1], "_blank", "noopener"); return; }
      const o = i.parentElement.querySelector(".reach-hints .hit") || i.parentElement.querySelector(".reach-hints [role=option]:not([hidden])"); if (o) reachPick(i, o.textContent); }
    if (e.key === "Escape") i.blur(); });
  document.addEventListener("mousedown", (e) => { if (e.target.closest(".reach-hints [role=option], .reach-chev")) e.preventDefault(); });
  document.addEventListener("click", (e) => {
    const o = e.target.closest(".reach-hints [role=option]"), c = e.target.closest(".reach-chev");
    if (o) reachPick(o.closest(".reach-b").querySelector(".reach-in"), o.textContent);
    if (c) { const b = c.closest(".reach-b"), i = b.querySelector(".reach-in"); if (b.classList.contains("open")) reachOpen(b, false); else { i.focus(); reachFilter(i, true); reachOpen(b, true); } }
  });
  const HOME_B = `<main data-page="home" class="home hb">
    <aside class="hb-side">
      <div class="hb-row"><a class="hb-name" href="#">Aiya</a>${THEME_TOG}</div>
      <p class="hb-intro">Aiya is a Product Designer from <a href="https://en.wikipedia.org/wiki/Kazakhstan" target="_blank" rel="noopener">Kazakhstan</a> 🇰🇿, now in NYC. I like to start from research and build my designs!</p>
      <p class="hb-now">Right now exploring how people interact with each other and AI.</p>
      ${window.REACH_HTML}
      <nav class="hb-nav"><a href="#about">About</a><a href="${LINKS.email}">Contact</a><a href="${RESUME}" target="_blank" rel="noopener">Resume</a></nav>
    </aside>
    <div class="hb-col">
      <section class="hb-hero" id="intro" data-units="herob" aria-label="Introduction">
        <div class="hb-sky">${window.SKY_HTML}</div>
        <p class="intro-wx" aria-live="off"></p>
        <div class="apple-slot" aria-hidden="true"></div><div class="apple-slot" aria-hidden="true"></div><div class="apple-slot" aria-hidden="true"></div><div class="apple-slot" aria-hidden="true"></div><div class="apple-slot" aria-hidden="true"></div>
      </section>
      <div class="cards">${B_CARDS.map(bCardHTML).join("")}</div>
      <section class="exp-head" id="experiments"><h2>Experiments</h2></section><div class="cards exp-cards">${EXPS.map((x) => window.EXP_TILE(x)).join("")}</div>
      ${footHTML()}
    </div></main>`;

  const HOME = `<main data-page="home" class="home">${window.SKY_HTML}
    <header class="top"><a class="logo" href="#" aria-label="Home"><span>🍎</span><span>🍎</span><span>🍎</span><span>🍎</span></a><nav class="nav"><a href="#about">About</a><a href="#experiments">Experiments</a></nav></header>
    <section class="hero" id="intro" data-units="hero" aria-label="Introduction">${window.INTRO_HTML}</section>
    <div class="cards">${cardHTML(CARDS[0])}${cardHTML(CARDS[1])}${cardHTML(CARDS[2])}</div>
    ${footHTML()}<div class="trail"></div></main>`;

  /* ---------- Videos start when you scroll to them (40% on screen), from the beginning ---------- */
  const vidIO = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.intersectionRatio >= 0.4) { v.dataset.want = 1; tryPlay(v); }
    else { delete v.dataset.want; v.pause(); if (!e.isIntersecting) v.currentTime = 0; }   // fully off screen → rewind, so it starts fresh next time
  }), { threshold: [0, 0.4] });
  /* Safari can refuse play() on page load (for example in Low Power Mode) or call it before the video is ready.
     So: retry when the video can play, and again on the first tap / key / scroll-wheel on the page. */
  /* Pictures first, videos after: a video only starts once the pictures on screen have loaded (or after 2.5 s),
     so on a slow connection the page doesn't sit empty while videos download. */
  let vidGate = Promise.resolve();
  const makeGate = (root) => {
    const vis = [...root.querySelectorAll("img")].filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight * 1.2 && !i.complete; });
    vidGate = Promise.race([Promise.all(vis.map((i) => new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); }))),
                            new Promise((r) => setTimeout(r, 2500))]);
  };
  function tryPlay(v) {
    if (document.documentElement.classList.contains("sheet-open") && !v.closest(".sheet")) return;
    if (!v.dataset.gated) { v.dataset.gated = 1; vidGate.then(() => v.dataset.want && tryPlay(v)); return; }
    v.muted = true;
    const p = v.play();
    if (p) p.catch(() => { if (v.readyState < 3) v.addEventListener("canplay", () => v.dataset.want && v.play().catch(() => {}), { once: true }); });
  }
  const kick = () => document.querySelectorAll("video[data-want]").forEach((v) => { if (v.paused) tryPlay(v); });
  ["pointerdown", "keydown", "touchstart", "wheel"].forEach((t) => addEventListener(t, kick, { passive: true }));
  const watchVideos = (root) => { makeGate(root); root.querySelectorAll("video[data-auto]").forEach((v) => { v.muted = true; vidIO.observe(v); }); };

  /* ---------- Frame units + skies + apples ---------- */
  function setFrameUnits(root) {
    root.querySelectorAll(".frame, [data-units]").forEach((f) => {
      const w = f.getBoundingClientRect().width || 1590 * U;   // (phone: 354 phone px wide)
      f.style.setProperty("--fu", w / (f.dataset.units === "herob" ? 3620.6 / (window.APPLE_SIZE || 1) : f.dataset.units === "hero" ? HERO_UNITS(PHONE.matches) : (f.dataset.units === "foot" && !PHONE.matches) ? 1668 : FRAME_UNITS(PHONE.matches)) + "px");
    });
    const colW = innerWidth - 32;
    document.documentElement.style.setProperty("--m", PHONE.matches ? colW / 1000 + "px" : "var(--u)");
  }
  function mountFooter(root) {
    root.querySelectorAll("[data-sky=foot]").forEach((f) => {
      if (f.dataset.on) return; f.dataset.on = 1;
      new SKY.Sky(f.querySelector("canvas"), { weights: [1, 0, 0] });   // the footer keeps the Figma look
      new Apple(f.querySelector(".apple-slot"), { follow: false, blink: true, every: [3000, 2000], closed: 250 });   // footer: quick blink every 3–5 s
    });
  }

  // phone: the menu button opens a full-page menu; the X or any link in it closes it
  document.addEventListener("click", (e) => {
    const m = e.target.closest("main"), full = m && m.querySelector(".phb-full"); if (!full) return;
    const open = (on) => { full.hidden = !on; document.documentElement.classList.toggle("menu-open", on); const b = m.querySelector(".phb-menu"); if (b) b.setAttribute("aria-expanded", String(on)); };
    if (e.target.closest(".phb-menu")) return open(true);
    if (e.target.closest(".phb-close") || e.target.closest(".phb-full-items a")) open(false);
  });
  // "Contact" in the side menu scrolls down to the Get in Touch footer
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-to-foot]"); if (!a) return;
    e.preventDefault();
    const f = a.closest("main").querySelector(".foot, .phb-foot"); if (f) f.scrollIntoView({ behavior: "smooth", block: "end" });
    else location.href = LINKS.email;   // no footer: Contact opens an email
  });

  /* ---------- Router ---------- */
  const app = $("#app");
  const pages = {};
  function page(name) {
    if (!pages[name]) {
      const P = PHONE.matches && window.PHONE_PAGES;
      const pf = HOME_B_ON ? `<div class="phb-foot-row">${window.PHONE_FOOT_B(LINKS)}</div>` : footHTML();   // phone: same footer as the home page
      let html = EXP_BY[name] ? window.EXP_SHEET(name) : P ? (name === "home" ? (HOME_B_ON ? window.PHONE_HOME_B(LINKS) : P.home(window.INTRO_HTML, footHTML())) : name === "about" ? (LIVE_SITE ? P.about_old(BACK, pf, BIO, JOBS) : P.about(BACK, pf, BIO, JOBS)) : name === "playground" ? P.playground(pf, BACK) : P.case(name, BACK, pf))
                     : (name === "home" ? (HOME_B_ON ? HOME_B : HOME) : name === "about" ? (LIVE_SITE ? ABOUT_OLD : ABOUT()) : name === "playground" ? (window.PG2_ON ? PLAYGROUND2 : PLAYGROUND) : caseHTML(name));
      app.insertAdjacentHTML("beforeend", html);
      const el = app.lastElementChild; pages[name] = el;
      el.querySelectorAll(".theme-tog").forEach((b) => b.setAttribute("aria-checked", String(PHONE.matches ? document.documentElement.dataset.siteTheme === "dark" : !!(window.APPLE_RAIN && window.APPLE_RAIN.on))));
      setFrameUnits(el); watchVideos(el); mountFooter(el);
      if (name === "home" && !(PHONE.matches && HOME_B_ON)) window.mountIntro($("#intro"), el.querySelector(".hero-sky"), { phone: PHONE.matches, b: !PHONE.matches && HOME_B_ON });
    }
    return pages[name];
  }
  /* Case studies and experiments open as a window over the page you're on (home or About), like liumichelle.com.
     Close: the X, a click outside, or Esc. The page underneath keeps its place. */
  const bg = document.createElement("div"); bg.className = "sheet-bg"; bg.hidden = true; document.body.appendChild(bg);
  const isSheet = (n) => !!EXP_BY[n];   // only experiments open as a window; case studies are full pages
  function openSheet(s) {
    document.documentElement.classList.add("sheet-open"); bg.hidden = false;
    s.classList.add("sheet"); s.scrollTop = 0;
    s.querySelectorAll("iframe[data-src]").forEach((f) => { if (f.getAttribute("src") !== f.dataset.src) f.src = f.dataset.src; });
    window.FIT_FRAMES && requestAnimationFrame(window.FIT_FRAMES);
    s.querySelectorAll("video.xs-media").forEach((v) => { v.currentTime = 0; v.play().catch(() => {}); });
    document.querySelectorAll("main:not(.sheet) video").forEach((v) => v.pause());   // the page underneath stops playing
  }
  function closeSheets(keep) {
    Object.entries(pages).forEach(([k, el]) => {
      if (k === keep || !isSheet(k)) return;
      el.querySelectorAll("iframe[data-src]").forEach((f) => f.removeAttribute("src"));   // stop the live prototype
      el.querySelectorAll("video").forEach((v) => v.pause());
      el.classList.remove("max");
    });
    if (!keep) { document.documentElement.classList.remove("sheet-open"); bg.hidden = true; kick(); }
  }
  const closeNav = () => { if (route.backOK) history.back(); else location.hash = route.base === "about" ? "#about" : "#"; };
  bg.addEventListener("click", closeNav);
  document.addEventListener("click", (e) => { if (e.target.closest(".sheet-x")) { e.preventDefault(); closeNav(); } });
  document.addEventListener("click", (e) => { const b = e.target.closest(".xs-max"); if (!b) return;
    const m = b.closest("main"), on = m.classList.toggle("max"); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "Make smaller" : "Expand");
    setTimeout(() => window.FIT_FRAMES && window.FIT_FRAMES(), 380); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && document.documentElement.classList.contains("sheet-open")) closeNav(); });
  function route() {
    let h = location.hash.slice(1), toExp = false;
    if (h === "experiments" || h === "playground") { h = ""; toExp = true; }   // Experiments now live on the home page
    const sheet = isSheet(h) ? h : null;
    const base = sheet ? (route.base || "home") : (h === "about" || CASES[h] ? h : "home");
    const baseEl = page(base);
    Object.entries(pages).forEach(([k, el]) => (el.hidden = !(k === base || k === sheet)));
    baseEl.hidden = false; setFrameUnits(baseEl);
    route.backOK = !!sheet && !route.sheet && route.base === base && route.started;   // opened from the page underneath → Back closes it
    if (sheet) { const s = page(sheet); s.hidden = false; setFrameUnits(s); closeSheets(sheet); openSheet(s); }
    else closeSheets(null);
    document.title = (sheet ? EXP_BY[sheet][1] + " — " : CASES[base] ? CASES[base].title + " — " : base === "about" ? "About — " : "") + "Aiya Zhumagaliyeva";
    if (!sheet && route.base && route.base !== base) scrollTo(0, base === "home" ? route.homeY || 0 : 0);
    if (toExp) setTimeout(() => { const x = baseEl.querySelector("#experiments, .phb-exp"); if (x) x.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    route.base = base; route.sheet = sheet; route.prev = sheet || base; route.started = true;
  }
  addEventListener("scroll", () => { if (route.prev === "home") route.homeY = scrollY; }, { passive: true });
  addEventListener("hashchange", route);
  addEventListener("resize", () => { setUnits(); Object.values(pages).forEach((el) => !el.hidden && setFrameUnits(el)); });
  // switching between phone and desktop size (resizing the window): rebuild the pages for the new size.
  // (a page reload isn't always allowed inside embedded previews, so the pages are rebuilt in place)
  // Rebuild when the layout (phone / desktop) no longer matches the window. Embedded views (like the Claude app's
  // side panel) don't always send the media-query "change" event, so this also checks on every resize and size change.
  let builtPhone = PHONE.matches;
  function checkMode() {
    const now = PHONE.matches;
    if (now === builtPhone) return;
    builtPhone = now;
    try { setUnits(); } catch (_) {}
    Object.keys(pages).forEach((k) => { pages[k].remove(); delete pages[k]; });
    route.prev = null; route.base = null; route.sheet = null; route();
  }
  PHONE.addEventListener("change", checkMode);
  addEventListener("resize", checkMode);
  if (window.ResizeObserver) new ResizeObserver(checkMode).observe(document.documentElement);
  addEventListener("pageshow", checkMode); document.addEventListener("visibilitychange", checkMode);
  setInterval(checkMode, 1000);
  app.addEventListener("click", (e) => {   // the back arrow / logo go home without leaving a "#" in the address
    const a = e.target.closest('a[href="#"]'); if (!a || a.hasAttribute("data-to-foot")) return;
    if (a.matches(".logo, .ph-logo, .hb-name, .phb-name")) { e.preventDefault(); location.assign(location.pathname + location.search); return; }   // the apples reload the whole page
    e.preventDefault(); history.pushState(null, "", location.pathname + location.search); route();
  });
  route();

  /* ---------- Picture viewer (case study pictures + videos) ---------- */
  const zoom = $("#zoom"), zimgEl = $("#zoom-img"), zvid = $("#zoom-vid");
  let zimg = zimgEl;
  const natW = () => zimg.naturalWidth || zimg.videoWidth || 1, natH = () => zimg.naturalHeight || zimg.videoHeight || 1;
  let Z = { s: 1, x: 0, y: 0, fit: 1 }, ptrs = new Map(), pinch = null, dragFrom = null, moved = false;
  function zApply() { zimg.style.transform = `translate(${Z.x}px, ${Z.y}px) scale(${Z.s})`; zoom.classList.toggle("zoomed", Z.s > Z.fit * 1.01); }
  function zFit() { const W = innerWidth, H = innerHeight, pad = PHONE.matches ? 20 : 70, iw = natW(), ih = natH();
    Z.fit = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih, 1.5); Z.s = Z.fit; Z.x = (W - iw * Z.s) / 2; Z.y = (H - ih * Z.s) / 2; zApply(); }
  function zClamp() { const W = innerWidth, H = innerHeight, w = natW() * Z.s, h = natH() * Z.s;
    Z.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, Z.x)); Z.y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, Z.y)); }
  function zZoomAt(cx, cy, f) { const s = Math.min(Z.fit * 8, Math.max(Z.fit, Z.s * f)), k = s / Z.s; Z.x = cx - (cx - Z.x) * k; Z.y = cy - (cy - Z.y) * k; Z.s = s; zClamp(); zApply(); }
  function openZoom(src, isVideo) {
    zimg = isVideo ? zvid : zimgEl; zvid.hidden = !isVideo; zimgEl.hidden = !!isVideo;
    if (isVideo) { zvid.onloadedmetadata = zFit; zvid.src = src; zvid.muted = true; const p = zvid.play(); if (p) p.catch(() => {}); }
    else { zimgEl.onload = zFit; zimgEl.src = src; }
    zoom.hidden = false; document.body.classList.add("locked");
    if (isVideo ? zvid.readyState >= 1 : zimgEl.complete) zFit();
    requestAnimationFrame(() => zoom.classList.add("open"));
  }
  function closeZoom() { zoom.classList.remove("open"); document.body.classList.remove("locked");
    setTimeout(() => { zoom.hidden = true; zimgEl.removeAttribute("src"); zvid.pause(); zvid.removeAttribute("src"); zvid.load(); }, 250); }
  zoom.addEventListener("wheel", (e) => { e.preventDefault(); const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; zZoomAt(e.clientX, e.clientY, Math.exp(-d * (e.ctrlKey ? 0.01 : 0.0022))); }, { passive: false });
  zoom.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".zoom-close")) return;
    zoom.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; }
    else dragFrom = { x: e.clientX - Z.x, y: e.clientY - Z.y, sx: e.clientX, sy: e.clientY };
  });
  zoom.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); zZoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch.d); pinch.d = d; moved = true; return; }
    if (dragFrom) { if (Math.hypot(e.clientX - dragFrom.sx, e.clientY - dragFrom.sy) > 4) moved = true;
      if (Z.s > Z.fit * 1.01) { Z.x = e.clientX - dragFrom.x; Z.y = e.clientY - dragFrom.y; zClamp(); zApply(); zoom.classList.add("dragging"); } }
  });
  const zUp = (e) => {
    ptrs.delete(e.pointerId); zoom.classList.remove("dragging"); if (ptrs.size < 2) pinch = null;
    if (!ptrs.size) {
      if (!moved && e.type === "pointerup") {
        const r = zimg.getBoundingClientRect(), inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) closeZoom(); else if (Z.s > Z.fit * 1.01) zFit(); else zZoomAt(e.clientX, e.clientY, 2.5);
      }
      dragFrom = null;
    } else { const [p] = [...ptrs.values()]; dragFrom = { x: p.x - Z.x, y: p.y - Z.y, sx: p.x, sy: p.y }; }
  };
  zoom.addEventListener("pointerup", zUp); zoom.addEventListener("pointercancel", zUp);
  $("#zoom-close").addEventListener("click", closeZoom);
  addEventListener("resize", () => { if (!zoom.hidden) zFit(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !zoom.hidden) closeZoom(); });
  // click-to-zoom: only on Experiments items that are not links (case study pictures don't zoom)
  app.addEventListener("click", (e) => {
    const el = e.target.closest(".pg-zoom img, .pg-zoom video"); if (!el) return;
    openZoom(el.currentSrc || el.src, el.tagName === "VIDEO");
  });
  // home cards: on hover, fit the picture fully in the space under the hover text (measured live, so it never overlaps at any width)
  const fitHover = (t) => {
    const card = t.querySelector(".card"), d = t.querySelector(".hv-desc"), m = t.querySelector(".m");
    if (!card || !d || !m || !t.dataset.rest) return;
    const [W, H] = BS, U = card.clientWidth / W, r = t.dataset.rest.split(",").map(Number), [ft, fb] = t.dataset.fit.split(",").map(Number);
    const zt = (d.offsetTop + d.offsetHeight) / U + 8, zb = 8;
    // never shrink below 88% of the resting size; if it still doesn't fit (narrow windows, long text), it starts under the text and the bottom tucks under the card edge
    const sc = Math.max(0.88, Math.min(1, (H - zt - zb) / (fb - ft), (W - 40) / r[2]));
    const top = Math.max(zt, zt + (H - zt - zb - (fb - ft) * sc) / 2);
    m.style.setProperty("--hv2", hv(r, [(W - r[2] * sc) / 2, top - ft * sc, r[2] * sc]));
  };
  app.addEventListener("pointerover", (e) => { const t = e.target.closest(".hb .tile"); if (t) fitHover(t); });
  app.addEventListener("focusin", (e) => { const t = e.target.closest(".hb .tile"); if (t) fitHover(t); });
})();

// Rule: no orphans. Glue the last two words of every description together (backup for browsers without text-wrap: pretty).
(() => {
  const SEL = "p, li, figcaption, .cap-h, .phb-cap-h, .also-h, .tip";
  const glue = (el) => {
    if (el.dataset.noOrphan || el.closest(".reach")) return;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let last = null, n;
    while ((n = walk.nextNode())) if (n.nodeValue.trim()) last = n;
    if (!last) return;
    const t = last.nodeValue.replace(/\s+$/, ""), i = t.lastIndexOf(" ");
    if (i > 0 && t.slice(i + 1).length < 16) last.nodeValue = t.slice(0, i) + "\u00a0" + t.slice(i + 1) + last.nodeValue.slice(t.length);
    el.dataset.noOrphan = "1";
  };
  const run = (root) => root.querySelectorAll && root.querySelectorAll(SEL).forEach(glue);
  const start = () => { run(document); new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((a) => { if (a.nodeType === 1) { if (a.matches(SEL)) glue(a); run(a); } }))).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();

// Experiment names stay readable: every half second, look at how bright the video is behind the name (bottom-left)
// and switch the name + arrow between white and dark. (Jello turns almost white when the phone fills the frame.)
(() => {
  const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true }); cv.width = 32; cv.height = 18;
  setInterval(() => {
    document.querySelectorAll('.xstage[class*="x-"] video.xm').forEach((v) => {
      if (v.paused || v.readyState < 2 || !v.videoWidth) return;
      const st = v.closest(".xstage"), r = st.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      try {
        // the part of the frame behind the name: left 45%, bottom 22% of what the window shows (video is cover-fitted)
        const vw = v.videoWidth, vh = v.videoHeight, s = Math.max(r.width / vw, r.height / vh), sw = r.width / s, sh = r.height / s, sx = (vw - sw) / 2, sy = (vh - sh) / 2;
        cx.drawImage(v, sx, sy + sh * .78, sw * .45, sh * .22, 0, 0, 32, 18);
        const d = cx.getImageData(0, 0, 32, 18).data; let L = 0; for (let i = 0; i < d.length; i += 4) L += .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2];
        L /= d.length / 4;
        const dark = L >= 115 || (st.classList.contains("x-dark") && L >= 100);
        st.classList.toggle("x-dark", dark); st.classList.toggle("x-light", !dark);
      } catch (e) {}
    });
  }, 500);
})();

// Spring Garden window: the garden song plays while the pointer is on it. Browsers only allow sound after the visitor
// has clicked or tapped somewhere on the page once; before that the video stays silent.
(() => {
  const fade = (v, to) => { clearInterval(v._fade); v._fade = setInterval(() => {
    const d = to - v.volume; if (Math.abs(d) < 0.05) { v.volume = to; if (!to) v.muted = true; clearInterval(v._fade); return; }
    v.volume = Math.min(1, Math.max(0, v.volume + Math.sign(d) * 0.08)); }, 30); };
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const v = e.target.closest?.(".tile")?.querySelector("video[data-sound]"); if (!v || v._on) return;
    v._on = true; if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    v.volume = 0; v.muted = false; v.play().catch(() => { v.muted = true; }); fade(v, 0.8);
  });
  document.addEventListener("pointerout", (e) => {
    const t = e.target.closest?.(".tile"); const v = t?.querySelector("video[data-sound]"); if (!v || t.contains(e.relatedTarget)) return;
    v._on = false; if (!v.muted) fade(v, 0);
  });
})();

