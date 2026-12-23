/* iPhone layout — built from the Figma "Phone-…" frames (393 wide). 1 Figma phone px = var(--p). */
(function () {
  const p = (n) => `calc(${n} * var(--p))`;
  const pct = (v, of) => (v / of * 100).toFixed(3) + "%";
  const TOP20 = [20, 20, 0, 0];

  /* item: [src, w, h, o]  o: v video, c crop [w%,h%,x%,y%], fit "contain" | "cover", r radius (n or [4]), cap caption */
  function item([src, w, h, o]) {
    o = o || {};
    const pos = o.c ? `style="width:${o.c[0]}%;height:${o.c[1]}%;left:${o.c[2]}%;top:${o.c[3]}%"` : `class="fill${o.fit === "contain" ? " contain" : ""}"${o.fit === "fill" ? ' style="object-fit:fill"' : ""}`;
    const tag = o.v ? `<video src="${src}"poster="${o.poster || src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto ${pos}></video>` : `<img src="${src}" alt="" loading="lazy" ${pos}>`;
    const r = o.r == null ? "0" : (Array.isArray(o.r) ? o.r : [o.r]).map(p).join(" ");
    const box = `<div class="mi" style="width:${p(w)};height:${p(h)};border-radius:${r}${o.ml ? `;margin-left:${p(o.ml)}` : ""}">${tag}</div>`;
    return o.cap ? `<div class="ph-fig">${box}<span class="ph-cap">${o.cap}</span></div>` : box;
  }
  window.PH_ITEM = item;
  const text = (html) => `<div class="ph-txt">${html}</div>`;
  const group = (gap, parts) => `<div class="ph-stack" style="gap:${p(gap)}">${parts.join("")}</div>`;

  const CASES = {
    commonground: { title: "Common Ground", when: "November 2026", body: [group(40, [
      item(["assets/cg-hero.mp4", 354, 193.8, { v: 1, poster: "assets/cg-hero-poster.webp" }]),
      text("<h2>How it works</h2><p>In Common Ground, people can leave a note, respond to a note, or browse through the submitted responses and maybe relate to them.</p>"),
      item(["assets/cg-notes.mp4", 354, 125.2, { v: 1, poster: "assets/cg-notes-poster.webp" }]),
      text("<p>“I wish I could” is a prompt that is simple enough to have something to say but also relatable enough for very different people to find something for themselves there.</p>"),
      item(["assets/cg-bag.mp4", 354, 179.2, { v: 1, poster: "assets/cg-bag-poster.webp" }]),
      text("<p>Notes are grouped and placed by meaning. An AI reads the handwriting and turns its meaning into a long list of numbers. Notes with similar numbers end up close together on the x, y and z axes, the same logic as the TensorFlow Projector.</p>"),
      item(["assets/cg-map.mp4", 354, 217.3, { v: 1, poster: "assets/cg-map-poster.webp" }]),
      text("<p>A group only appears once 3 or more notes on the same topic exist. The map re-centers as new groups form, so older notes do not get priority.</p>"),
      item(["assets/cg-sending.mp4", 354, 199.1, { v: 1, poster: "assets/cg-sending-poster.webp" }]),
      text("<p>Notes are submitted through a QR code and appear in my Google Sheets document. There I can browse through them and check if any notes need to be deleted because they are inappropriate or reveal personal information.</p>"),
      item(["assets/cg-flying.mp4", 354, 199.1, { v: 1, poster: "assets/cg-flying-poster.webp" }]),
      text("<p>When you scan the QR code next to a laptop, that laptop knows it was you and waits for your note. When you submit it, you can see it fly onto the map live.</p>"),
      `<div class="mrow" style="gap:${p(10)}">${item(["assets/cg-sheet.webp", 172, 121.8, {}])}${item(["assets/cg-email.webp", 172, 121.8, {}])}</div>`,
      text("<p>Every 10 notes, I get an email reminding me to check the document, so I can see if the notes are appropriate and if anything needs changing. This way notes can be posted without me, but there is still some order. Notes with people in them, self-harm, or other personal information are flagged and not posted on the website, and I get an email.</p>"),
      item(["assets/cg-responses.mp4", 354, 219.0, { v: 1, poster: "assets/cg-responses-poster.webp" }]),
      text("<p>You can also respond to a note through a QR code. The responses appear on the edge of the note you responded to, and you can click between them or move around to clearly see each one.</p>"),
      item(["assets/cg-scan.mp4", 354, 178.3, { v: 1, poster: "assets/cg-scan-poster.webp" }]),
      text("<h2>Process</h2><p>I started this project curious about how people interact with digital media. After a lot of ideation, my question went from how people interact with the web to how they interact with each other through it. Could I build a platform that doesn't just study people, but also gives them a space to express themselves?</p>"),
      item(["assets/cg-process.webp", 354, 182.4, {}]),
      text("<p>I decided that writing notes on physical paper would bring back the human aspect to the digital. I bought 2,400 sticky notes and asked people around me to finish the sentence “I wish I could…”. After writing, they were asked to flip the note over and put it in a closed bag, so the answers were anonymous. These notes became the first ones on the map.</p>"),
      item(["assets/cg-paper.webp", 354, 182.4, {}]),
      text("<p>My hypothesis was that most people have thoughts and worries they don't feel comfortable sharing, even with loved ones. To test it, I ran a survey and got 37 responses.</p>"),
      item(["assets/cg-survey.webp", 354, 170.5, {}]),
      text("<p>After the survey, I concluded that people carry the same worries but don't share them, so each person ends up feeling alone.</p>"),
      text("<h2>Testing</h2><p>I watched 10 people add a note on their own and used Clarity heatmaps to see where they got stuck. 3 problems kept coming up.</p>"),
      item(["assets/cg-test-camera.webp", 354, 196, { r: 10 }]),
      text("<h3>1. Taking a photo of the note</h3><p>A frame on the camera made it more confusing. I removed it and kept only the pre-filled “I wish I could…”.</p>"),
      
      item(["assets/cg-test-scan.mp4", 354, 129.7, { v: 1, poster: "assets/cg-test-scan-poster.webp", r: 10 }]),
      text("<h3>2. Nothing happened after scanning</h3><p>Now the page closes on its own, says “Phone connected”, and you watch your note fly in.</p>"),
      
      item(["assets/cg-test-map.mp4", 354, 129.7, { v: 1, poster: "assets/cg-test-map-poster.webp", r: 10 }]),
      text("<h3>3. Getting lost on the map</h3><p>The map moved 5 times faster than your hand. Now it follows your hand.</p>"),
      
      item(["assets/cg-stats.webp", 354, 103.5, {}]),
      text("<h2>Results</h2><p>So far there are 96 notes on the map. 81 of them I collected around school, and 15 were sent online through the website. 11 groups formed on their own, and 61 of the 96 notes (64%) are in a group.</p>"),
      item(["assets/cg-opening.mp4", 354, 199.1, { v: 1, poster: "assets/cg-opening-poster.webp" }]),
      text("<h2>What I learned</h2><p>I learned a lot about working with people and code. It was very interesting to understand how things are built and how all the parts connect, from the phone to the map. I also learned to look closely at how people read and understand things. What I thought was clear, like taking a photo of a note, was not clear to someone seeing it for the first time.</p>")
    ])]},
    orderly: { title: "Orderly", when: "September - December 2025", body: [group(40, [
      item(["assets/or-quotes.webp", 354, 173.1, {}]),
      text("<h2>The app</h2><p>Orderly lets you change the theme and set your first language, so the app feels more personal. It was made to test the hypothesis that apps feel unfriendly because of visual complexity and language barriers.</p>"),
      item(["assets/or-themes.webp", 354, 221.3, {}]),
      text("<p>The app allows you to put in multiple time zones, so you can at a glance see when to call your loved ones.</p>"),
      item(["assets/or-zones.mp4", 354, 159.8, { v: 1, poster: "assets/or-zones-poster.webp", fit: "fill" }]),
      text("<p>You can connect Orderly to your Google Calendar, and the app will show your weekly workload and daily schedule, so young professionals can stress less about their responsibilities.</p>"),
      item(["assets/or-gcal.webp", 354, 262.6, {}]),
      text("<p>Orderly also suggests when to meet up. Because it can see your and your friend’s calendars, it knows when you’re both free and where your events are. When you’re both free and nearby, the app suggests a time and place to meet, and writes the message for you.</p>"),
      item(["assets/or-suggest.mp4", 354, 262.6, { v: 1, poster: "assets/or-suggest-poster.webp", fit: "fill" }]),
      text("<h2>Process</h2><p>I started with time management: how might we help students organize their time and manage personal and school life in one place?</p>"),
      item(["assets/or-motion.mp4", 354, 140.3, { v: 1, poster: "assets/or-motion-poster.webp" }]),
      text("<h2>Research</h2><p>I interviewed 4 international students studying in New York, ages 18–21, about daily life, family back home, and the tools they use to stay in touch with family and friends.</p>"),
      item(["assets/or-wire.webp", 354, 153.7, {}]),
      text("<p>A few things kept coming up across the interviews:</p><p>Staying close takes a lot of effort. In New York you don’t see the same people every day, so friendships only last if you actively keep them going.<br>Time zones restrict when international students can call home. One student calls her family only in a small window because of a 13–14 hour difference, another said her mom’s most common text is “Are you asleep?”</p><p>The tools they use right now don’t help much. Notion feels too complex to set up, and Apple Calendar shows too little to connect with someone. As one student put it, there should be a “golden middle.”</p>"),
      item(["assets/or-affinity.webp", 354, 245.9, { r: 10 }]),
      text("<h2>The shift</h2><p>The interviews showed the bigger problem wasn’t time management, it was staying in touch with friends nearby and family far away.</p>"),
      item(["assets/orderly-weekly.mp4", 338, 468, { v: 1, c: [128.4, 134.65, -14.2, -17.13], r: TOP20, cap: "Solo event creation" }]),
      item(["assets/orderly-group-event.mp4", 318, 460, { v: 1, c: [133, 134.26, -16.5, -17.16], r: TOP20, cap: "Group event creation" }]),
      text("<h2>Testing</h2><p>In user testing, the old blocky layout was confusing. People had a hard time with the hierarchy of the today schedule and said it was a lot. So I reduced the amount of info on sight.</p>"),
      `<div class="mrow" style="gap:0">${item(["assets/or-old1.webp", 182, 143, {}])}${item(["assets/or-old2.webp", 188.4, 143, { ml: -16.3 }])}</div>`,
      text("<h2>What I learned</h2><p>This project was my first end-to-end app design. I learned how much real users shape the product. My first idea seemed more like time management, but talking to the target audience turned it into an app about staying connected.</p>")
    ])] },
    powerpoints: { title: "PowerPoints", when: "April 2025", body: [group(40, [
      text("<p>Long hours of studying and working can leave students physically exhausted and mentally drained. Between all-nighters, demanding deadlines, and hours spent at a desk, pain and fatigue often build up in different parts of the body. But what if we could move that discomfort somewhere else, or share it with someone else? PowerPoints explores this possibility through a speculative app that allows users to track, redistribute, and transfer physical energy and pain within their bodies and between other people.</p>"),
      item(["assets/pp-brand.webp", 360, 236, {}]),
      text("<p>PowerPoints imagines the body as a system of energy points. Each body part has a capacity of 0 to 10, allowing users to move points from one area to another when something becomes exhausted. The same ability extends to other people, making it possible to send or request energy from friends.</p>"),
      item(["assets/pp-body.webp", 240, 477, { c: [178.92, 130.48, -39.88, -15.45], r: TOP20, cap: "Selecting a body part" }]),
      item(["assets/pp-transmit.webp", 240, 469, { c: [177.49, 131.91, -38.75, -15.63], r: TOP20, cap: "Point transmission" }]),
      text("<p>The interactive body dashboard lets users select individual body parts, check their energy levels, and reallocate points where needed. Through the contacts screen, users can also search for friends, choose a type of discomfort, and send or request points. Both interactions are designed to make an imaginary superpower feel simple and familiar.</p>"),
      item(["assets/pp-contacts.webp", 250, 467, { c: [168.72, 131.34, -34.23, -15.62], r: TOP20, cap: "Contact list" }]),
      item(["assets/pp-sending.webp", 250, 484, { c: [173.1, 130.04, -35.61, -14.89], r: TOP20, cap: "Sending points" }])
    ])] },
    afterimage: { title: "After the Image", when: "September - December 2025", body: [
      group(40, [
        text("<p>After the Image is a print and digital exploration of grief. How it lives in memory, and in the empty spaces memory leaves behind. The project pairs a printed book with an interactive website, each offering a different way to sit with loss.</p><p>When someone passes, their memories don't disappear, they become harder to hold. After the Image is a two-part project that explores grief through image, absence, and the spaces a reader is forced to face on their own.</p>"),
        item(["assets/ati-mockups.webp", 354, 135, { c: [100, 100.62, 0, -0.54], r: TOP20 }]),
        item(["assets/ati-fade-1.mp4", 354, 223, { v: 1, r: TOP20 }]),
        item(["assets/ati-fade-2.mp4", 354, 275, { v: 1, r: 30 }]),
        text("<p>Each chapter is separated by an interactive puzzle that encourages visitors to pause and reflect before moving forward. By asking them to reconstruct fragments of memories, these interactions turn grief into something to actively engage with rather than passively observe.</p>")
      ]),
      item(["assets/ati-puzzle-1.mp4", 366, 257, { v: 1, fit: "contain" }]),
      item(["assets/ati-puzzle-2.mp4", 366, 256, { v: 1, fit: "contain" }]),
      item(["assets/ati-puzzle-3.mp4", 354, 247.9, { v: 1, fit: "contain" }]),
      item(["assets/ati-puzzle-4.mp4", 354, 247.9, { v: 1, fit: "contain" }]),
      text("<p>The final chapter reverses this progression, bringing the images back into focus. Just as a photograph or familiar detail can bring back a fading memory, the return of these images serves as a reminder that forgetting is not always permanent. Both the book and website end on a more hopeful note, emphasizing the memories that remain.</p>"),
      item(["assets/ati-restore-1.mp4", 382, 268, { v: 1, fit: "contain" }]),
      item(["assets/ati-restore-2.mp4", 382, 267.5, { v: 1, fit: "contain" }])
    ] },
    open: { title: "Open 10AM - 8PM", when: "August - September 2026", body: [
      group(40, [
        text("<p>Open 10AM - 8PM is a photographic archive exploring the relationship between people and the objects they choose. Through 256 photographs taken across Manhattan stores, the project documents everyday purchasing decisions, questioning what draws our attention to certain products and what those choices might reveal about us.</p>"),
        item(["assets/open-front.jpg", 354, 393, { c: [171.55, 121.41, -35.78, -10.7], r: 20 }]),
        item(["assets/open-back.webp", 354, 261, { c: [116.63, 138.64, -11.49, -23.09], r: 20 }]),
        text("<p>Each spread pairs a person with an object they selected. The person appears smaller on the left, while the product occupies the entire right page. This contrast shifts attention toward the object, encouraging readers to observe the relationship between the buyer and their choice without being given an explanation.</p>")
      ]),
      item(["assets/open-walkthrough.mp4", 354, 223, { v: 1 }]),
      text("<p>The photographs are arranged chronologically, following a day of shopping from 10 AM to 8 PM. A detachable cover index records the objects and their timestamps, allowing readers to navigate the collection as both a visual archive and a timeline of everyday consumption.</p>"),
      item(["assets/open-index.webp", 352, 168, { c: [103.23, 162.32, 0.07, -24.43], r: 20 }]),
      item(["assets/open-timestamp.webp", 352, 254, { c: [99.9, 103.57, 0.05, -1.79], r: 20 }]),
      item(["assets/open-backspread.webp", 360, 252.1, { r: 30 }]),
      item(["assets/open-spiral.webp", 360, 251, { r: 30 }]),
      item(["assets/open-canned.webp", 360, 274, { c: [111.25, 109.65, -5.73, -3.63], r: 30 }]),
      item(["assets/open-bag.webp", 360, 275, { c: [108.9, 106.9, -4.44, -3.45], r: 30 }])
    ] }
  };

  /* home cards: [card w, h], media [x, y, w, h], crop, title top, from the Phone-home frame */
  /* home cards — all the same size (354 × 454); the Orderly and PowerPoints phones are the same size (360 tall) */
  const CS = [354, 454];
  const CARDS = [
    { id: "commonground", title: "Common Ground", src: "assets/cg-card.mp4", poster: "assets/cg-card-poster.webp", v: 1, size: CS, box: [12, 120, 330, 199.6], tt: 410 },
    { id: "orderly", title: "Orderly", src: "assets/orderly-card.mp4", poster: "assets/orderly-card-poster.webp", v: 1, size: CS, box: [2.1, -44, 349.8, 507.8], tt: 410 },
    { id: "powerpoints", title: "PowerPoints", src: "assets/pp-card.png", size: CS, box: [-42.7, 0.8, 444.6, 419], tt: 410 }
  ];
  function card(c) {
    const [W, H] = c.size, [x, y, w, h] = c.box;
    const pos = c.c ? `style="width:${c.c[0]}%;height:${c.c[1]}%;left:${c.c[2]}%;top:${c.c[3]}%"` : `class="fill${c.fit === "contain" ? " contain" : ""}"`;
    const tag = c.v ? `<video src="${c.src}"poster="${c.poster || c.src.replace(/\.mp4$/, "-p.jpg")}" muted loop playsinline preload="none" data-auto ${pos}></video>` : `<img src="${c.src}" alt="" loading="lazy" ${pos}>`;
    return `<a class="ph-card${c.light ? " light" : ""}${c.noStroke ? " nostroke" : ""}" href="#${c.id}" style="width:${p(W)};height:${p(H)}">
      <span class="ph-card-m" style="left:${pct(x, W)};top:${pct(y, H)};width:${pct(w, W)};height:${pct(h, H)}">${tag}</span>
      <span class="ph-card-t" style="top:${pct(c.tt, H)}">${c.title}</span></a>`;
  }

  /* TRY phone layout (Figma "iPhone 18 Pro - 1", 517:351, 402 wide → --q). Same content: menu button, intro, 3 cards, footer. */
  const q = (n) => `calc(${n} * var(--q))`;
  const BCARDS = [   // [id, title, src, poster, video, card w, h, media x, y, w, h, year, link (0 = case study, 1 = none, URL = outside), mask]
    ["commonground", "Common Ground", "assets/cg-card.mp4", "assets/cg-card-poster.webp", 1, 361, 330, 16.5, 65, 328, 200, "2026", 0, "assets/cg-card-mask.png", "A live map of anonymous “I wish I could…” notes."],
    ["orderly", "Orderly", "assets/orderly-card.mp4", "assets/orderly-card-poster.webp", 1, 361, 330, 35.5, -45.8, 289.9, 421.2, "2025", 0, "assets/orderly-card-mask.png", "Helping international students keep in touch across time zones."],
    ["aleem", "Oki (Aleem)", "assets/aleem-card.webp", "", 0, 361, 330, 34.3, 30, 292.5, 270, "2025–26", 0, "", "Founding designer of an AI English app that hit #1 in Central Asia."],
    ["lovesigns", "LoveSigns", "assets/lovesigns-card.webp", "", 0, 361, 330, 16.5, 63, 328, 204, "2026", 0, "", "Sole designer on a live astrology site, from research to visual system."]
  ];
  // phone tile: grey stage with the device (soft shadow), then title + one-line hook underneath
  const bcard = ([id, t, src, poster, v, W, H, x, y, w, h, hook, noLink, mask, line]) => {
    const mk = mask ? ` style="-webkit-mask:url(${mask}) 0 0/100% 100% no-repeat;mask:url(${mask}) 0 0/100% 100% no-repeat;object-fit:fill"` : "";
    const cv = { aleem: "covers/oki.html?v=3" }[id];
    const m = cv ? `<iframe class="cvr" src="${cv}" loading="lazy" tabindex="-1" aria-hidden="true" title=""></iframe>` : v ? `<video src="${src}" poster="${poster}" muted loop playsinline preload="none" data-auto class="fill"${mk}></video>` : `<img src="${src}" alt="" class="fill"${mk}>`;
    // noLink: 1 = no link, a URL string = outside link (new tab, with an arrow in the top-right corner)
    const ext = typeof noLink === "string", el = noLink && !ext ? "div" : "a";
    const href = ext ? ` href="${noLink}" target="_blank" rel="noopener"` : noLink ? "" : ` href="#${id}"`;
    const arrow = ext ? `<svg class="ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` : "";
    return `<${el} class="phb-tile"${href} data-card="${id}">
      <span class="ph-card phb-card" style="width:${q(W)};height:${q(H)}"><span class="phb-sh">
        <span class="ph-card-m" style="left:${pct(x, W)};top:${pct(y, H)};width:${pct(w, W)};height:${pct(h, H)}">${m}</span></span>${arrow}<span class="pill"><b>${t}</b> • ${hook}</span></span>
      <span class="phb-cap"><span class="phb-cap-row"><span class="phb-cap-t">${t}</span><span class="phb-cap-s">${hook}</span></span>${line ? `<span class="phb-cap-h">${line}</span>` : ""}</span></${el}>`;
  };
  // phone top bar: "Aiya" + menu button that opens a full-page menu (like the Common Ground site)
  const PHB_HEAD = `<header class="phb-top"><a class="phb-name" href="#">Aiya</a>
      <button class="phb-menu" type="button" aria-label="Open the menu" aria-expanded="false"><img src="assets/menu.svg" alt=""></button></header>
    <div class="phb-full" hidden>
      <div class="phb-full-top"><a class="phb-name" href="#">Aiya</a><button class="phb-close" type="button" aria-label="Close the menu"><img src="assets/close.svg" alt=""></button></div>
      <nav class="phb-full-items"><a href="#about">About</a><a href="mailto:reachaiya@gmail.com">Contact</a><a href="https://drive.google.com/file/d/1MWNHI_hF2iFlGssFl_Fzegf-QyAklVxn/view?usp=sharing" target="_blank" rel="noopener">Resume</a>
        <div class="reach reach-ph">I am also on <span class="rp-b"><button type="button" class="rp-btn" aria-haspopup="true" aria-expanded="false"><span class="rp-blank">_______</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="rp-pop">${[["X", "https://x.com/aiya_zhuma"], ["GitHub", "https://github.com/aiyazhumagaliyeva"], ["Instagram", "https://www.instagram.com/aiya_zhuma/"], ["LinkedIn", "https://www.linkedin.com/in/aiya-zhumagaliyeva"]].map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join("")}</span></span></div></nav>
    </div>`;
  window.PHB_HEAD = PHB_HEAD;
  window.PHONE_HOME_B = (links) => `<main data-page="home" class="ph phb home">
    ${PHB_HEAD}
    <p class="phb-intro">Aiya is a Product Designer from <a href="https://en.wikipedia.org/wiki/Kazakhstan" target="_blank" rel="noopener">Kazakhstan</a> 🇰🇿, now in NYC. I like to start from research and build my designs!</p>
    <p class="phb-now">Right now exploring how people interact with each other and AI.</p>
    <div class="phb-cards">${BCARDS.map(bcard).join("")}
      <section class="exp-head" id="experiments"><h2>Experiments</h2></section><div class="phb-exp">${window.EXPS.map((x) => window.EXP_TILE(x, "phb-xtile")).join("")}</div>
      ${window.PHONE_FOOT_B(links)}</div></main>`;
  // the same footer on every phone page
  window.PHONE_FOOT_B = (links) => window.FOOT_ON === false ? `<footer class="phb-links"><a href="${links.email}">reachaiya@gmail.com</a>${window.RESUME_LINK || ""}<a href="${links.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${links.github}" target="_blank" rel="noopener">GitHub</a><a href="${links.instagram}" target="_blank" rel="noopener">Instagram</a></footer>` : `<footer class="phb-foot" data-sky="foot"><canvas class="sky"></canvas><div class="apple-slot"></div>
        <h2>Get in Touch!</h2>
        <nav class="phb-links"><a href="${links.email}">Email</a><a href="${links.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${links.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${links.github}" target="_blank" rel="noopener">GitHub</a></nav>
      </footer>`;

  window.PHONE_PAGES = {
    home: (intro, foot) => `<main data-page="home" class="ph home">${window.SKY_HTML}
      <header class="ph-top"><a class="ph-logo" href="#" aria-label="Home"><span>🍎</span><span>🍎</span><span>🍎</span><span>🍎</span></a><nav class="ph-navs"><a class="ph-nav" href="#about">About</a><a class="ph-nav" href="#experiments">Experiments</a></nav></header>
      <div class="ph-col">
        <section class="hero" id="intro" data-units="hero" aria-label="Introduction">${intro}</section>
        ${CARDS.map(card).join("")}
        ${foot}
      </div></main>`,
    playground: (foot, back) => `<main data-page="playground" class="ph${window.HOME_B_ON ? " phb-page" : " ph-cs"}">${window.HOME_B_ON ? `<div class="phb-head">${PHB_HEAD}</div>` : back}
      <div class="ph-col">${window.PG2_ON ? `<div class="pg2-col">${window.PG2_LIST()}</div>` : `<div class="pg-list">${window.PLAY_LIST()}</div>`}${foot}</div></main>`,
    case: (id, back, foot) => {
      const c = CASES[id] || window.PH_FROM_DESK(id);
      return `<main data-page="${id}" class="ph ph-cs">${back}
        <div class="ph-col ph-col-cs">
          <div class="ph-stack" style="gap:${p(23)}">
            <header class="ph-head"><h1>${c.title}</h1><p>${c.when}</p>${window.CS_LINK ? window.CS_LINK(id) : ""}</header>
            ${window.CS_INTRO ? `<div class="ph-txt ph-intro">${window.CS_INTRO(id)}</div>` : ""}
            ${c.body.join("")}
          </div>
          ${window.ALSO(id)}
          ${foot}
        </div></main>`;
    },
    about: (back, foot) => `<main data-page="about" class="ph phb-page ab2-page"><div class="phb-head">${PHB_HEAD}</div><div class="ph-col">${window.ABOUT2()}${foot}</div></main>`,
    about_old: (back, foot, bio, jobs) => `<main data-page="about" class="ph${window.HOME_B_ON ? " phb-page" : " ph-cs"}">${window.HOME_B_ON ? `<div class="phb-head">${PHB_HEAD}</div>` : back}
      <div class="ph-col ph-col-ab">
        <div class="ph-stack" style="gap:${p(23)}">
          ${group(40, [`<div class="mi ph-photo" style="width:${p(360)};height:${p(239.9)};border-radius:${p(40)}"><img src="assets/about.webp" alt="Aiya Zhumagaliyeva" style="width:115.31%;height:115.33%;left:-7.61%;top:-15.41%"></div>`, text(bio)])}
          <section class="ph-exp"><h2>Experience</h2><div class="ph-jobs">${jobs}</div></section>${window.ABOUT_MORE || ""}
        </div>
        ${foot}
      </div></main>`
  };
})();
