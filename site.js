/* Rowan Ashgrove · book site */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var kindle = function (a) { return "https://www.amazon.com/dp/" + a; };

  // Kindle prices: the site price is never lower than Kindle.
  var BOOKS = [
    { n: "Book I", slug: "unbroken-thread", t: "The Unbroken Thread", s: "On the Unity of All Things, the Flame Within, and the Working of Sacred Power", c: "media/cover1.webp", a: "B0HJN9ZRC3", pr: "$4.99",
      d: "The philosophy every later practice leans on: the Seven Hermetic Principles, the indwelling creative spark, and grounding. Then full ritual libraries for warding, abundance and personal power, the 24 runes of the Elder Futhark, chaos magic and classical planetary timing.",
      x: "Inside: grounding and centering practice · 8 warding rituals · 6 abundance rites · 6 personal-power practices · full rune-casting method · sigil craft and servitor building · planetary timing and 5 celestial rituals · a 30-day practice plan." },
    { n: "Book II", slug: "waking-vessel", t: "The Waking Vessel", s: "On Amulets, Anointing Oils, and Objects That Carry a Charge and Waken What Sleeps", c: "media/cover2.webp", a: "B0HNSJ6YXN", pr: "$4.99",
      d: "A complete system for making, charging and retiring your own amulets, oils and instruments: the Threefold Vessel (Body, Charge, Tether), the Seven Offices, and the Law of the Limit: every charged object needs a stated end from the day it is made.",
      x: "Inside: 7 amulets with full construction steps · 7 oils with the Master Method · 7 instruments · the Five Faculties object set · 7 new bindrunes · correspondence tables and a 40-night practice plan. Assumes The Unbroken Thread." },
    { n: "Book III", slug: "tended-flame", t: "The Tended Flame", s: "On Candle Craft, Dressing, and the Drawing of Power from a Light You Keep Yourself", c: "media/cover3.webp", a: "B0HJRLLLV7", pr: "$4.99",
      d: "The candle as its own subject: the Four Bodies of a candle, dressing in three directions, carving zones and burn-lines, and a fire-safety chapter the book calls not optional. Ten full workings, from the Anchor Light to the nine-night Nine-Band Pillar.",
      x: "Inside: candle dressing rite · 10 full candle workings · the Two-Column burn-reading method · timing and correspondence tables · 30 days of candle practice. Assumes Books I and II." },
    { n: "Book IV", slug: "wide-sky", t: "The Wide Sky", s: "On Celestial Events, Places of Power, and Working at a Scale You Cannot Command", c: "media/cover4.webp", a: "B0HJR21P43", pr: "$4.99",
      d: "Built around the sky's own timetable: eclipses, meteor showers, oppositions, and the solstice sunrise on your own horizon. A dated calendar from late 2026 through 2028, solar and field safety, and how to find and keep a place of power, with southern skies in mind.",
      x: "Inside: three-scale event model · dated 2026 to 2028 celestial calendar · 10 full workings, from the Meteor Vigil to the Long Tether · solar and field safety cards · a place-of-power survey method · southern-sky seasonal wheel." },
    { n: "Book V", slug: "whole-work", t: "The Whole Work", s: "The Complete System of the Four Books, and the Seven Great Workings Built From It", c: "media/cover5.webp", a: "B0HJSTZJ9J", pr: "$5.99",
      d: "The capstone: the system reduced to five laws, the Seven-Part Anatomy to diagnose any ritual that isn't working, and seven great workings that run for months or years. It closes with a chapter on when to stop.",
      x: "Inside: the Five Laws · the Seven-Part Anatomy diagnostic · Six Multipliers and Four Counterfeits · 7 great workings · a master index of every working across all five books · the practitioner's own annual audit. Read after the first four." }
  ];

  // Ashgrove's Origins: live on Kindle (KDP Select until March 2027; u = end of that story's Select term if not 14 March). Cover, blurb and Kindle link only.
  var STORIES = [
    { t: "The Keeper of the Unbroken Thread", c: "media/books/keeper.jpg", a: "B0HJRKXMMF", d: "An empty house, a study no one has touched in eleven years, and a book that teaches how to begin a working but never how to end one." },
    { t: "The Careful Hand", c: "media/books/careful-hand.jpg", a: "B0HJRL29WB", d: "A letter with no return address, in a hand Rowan already knows, about a page eleven that isn't in the book Rowan owns." },
    { t: "The Turning Key", c: "media/books/turning-key.jpg", a: "B0HJRMKMF9", d: "A woman with no name knocks at an unlisted door, and a key that fits no lock turns out to be cut for a book." },
    { t: "The Hollow Hour", c: "media/books/hollow-hour.jpg", a: "B0HJRFHWN9", d: "The man who wants nothing comes to collect the second book, and the clock on its cover keeps time at last." },
    { t: "The Borrowed Ink", c: "media/books/borrowed-ink.jpg", a: "B0HW771WZH", d: "The second book has opened, and every page is blank. Rowan begins to write in it, and by morning the careless lines are gone and the careful ones have turned the brown of old blood." },
    { t: "The Offer", c: "media/books/offer.jpg", a: "B0HW6Z67H2", d: "Lucan Sorrell writes on engraved paper, names no price, and asks to meet. He wants the original manuscript, and the second book too, though no one alive should know it exists." },
    { t: "The Second Key", u: "19 March 2027", c: "media/books/second-key.jpg", a: "B0HWZMW3NR", d: "In a chandler's shop two hours north, a key has hung behind the counter for a hundred years. Dealers have come, and a collector has photographed it. None of them could say what it was for. Rowan can." },
    { t: "The Shelf Behind the Shelves", u: "19 March 2027", c: "media/books/shelf-behind-the-shelves.jpg", a: "B0HWZSHH97", d: "Turned on its side and held to the candle, the strange section of the first book is a plan of the study, with one word written across the fifth bay: Behind." },
    { t: "The Last Burn", u: "27 March 2027", c: "media/books/last-burn.jpg", a: "", d: "Rowan Ashgrove lights one plain candle to test a working, and nine days later it has not burned a fingernail shorter. The first book taught how to begin a working safely; it never said how to end one." },
    { t: "The Standing Hour", u: "27 March 2027", c: "media/books/standing-hour.jpg", a: "", d: "On the night of the equinox Rowan climbs a nameless hill to begin the fourth book among the stones, and finds the man who wants nothing already waiting." }
  ];
  var NEXT = ["The Third Hand", "The Name in the Margin", "The Return", "The Next Keeper"];

  var soonBtn = '<button class="btn" type="button" disabled aria-disabled="true">Buy on this site <em>Coming soon</em></button>';

  var shelf = $("#shelf");
  if (shelf) shelf.innerHTML = BOOKS.map(function (b) {
    return '<article class="book rise">' +
      '<a class="cover" href="' + kindle(b.a) + '" aria-label="' + esc(b.t) + ' on Kindle"><img src="' + b.c + '" alt="' + esc(b.t) + ' cover" width="563" height="900" loading="lazy"></a>' +
      '<div><div class="n">' + b.n + '</div><h3><a class="tlink" href="books/' + b.slug + '.html">' + esc(b.t) + '</a></h3><p class="s">' + esc(b.s) + '</p><p>' + esc(b.d) + '</p>' +
      '<div class="price">' + b.pr + ' <small>Kindle eBook</small></div>' +
      '<div class="buy">' + soonBtn + '<a class="btn ghost" href="' + kindle(b.a) + '">Buy on Kindle</a><a class="btn ghost" href="reader.html?book=' + b.slug + '">Read a sample</a></div></div>' +
      '<details><summary>What is inside</summary><p>' + esc(b.x) + ' <a href="books/' + b.slug + '.html">More about this book</a></p></details></article>';
  }).join("");

  var sl = $("#sampleList");
  if (sl) sl.innerHTML = BOOKS.map(function (b) {
    return '<a class="sample" href="reader.html?book=' + b.slug + '"><span class="cover"><img src="' + b.c + '" alt="" width="563" height="900" loading="lazy"></span><b>' + esc(b.t) + '</b><span>Read the first chapter free</span></a>';
  }).join("");

  var st = $("#stories");
  if (st) st.innerHTML = STORIES.map(function (s, i) {
    var img = '<img src="' + s.c + '" alt="' + esc(s.t) + ' cover" width="480" height="768" loading="lazy">';
    if (!s.a) return '<article class="story rise"><span class="cover">' + img + '</span>' +
      '<div><div class="label">Story ' + (i + 1) + ' · new</div><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p>' +
      '<p class="meta">Out on Kindle in a few days · $0.99</p></div></article>';
    return '<article class="story rise"><a class="cover" href="' + kindle(s.a) + '" aria-label="' + esc(s.t) + ' on Kindle">' + img + '</a>' +
      '<div><div class="label">Story ' + (i + 1) + '</div><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p>' +
      '<p class="meta">$0.99 on Kindle · on this site after ' + (s.u || "14 March 2027") + '</p>' +
      '<div class="buy"><a class="btn sm" href="' + kindle(s.a) + '">Buy on Kindle</a></div></div></article>';
  }).join("");

  var nl = $("#nextList");
  if (nl) nl.innerHTML = NEXT.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");


  // the twenty-four runes (meanings from Book I, Part Five: The Runic Path)
  var RUNES = [["ᚠ","Fehu","Wealth, cattle, abundance, mobile resources"],["ᚢ","Uruz","Wild strength, vitality, untamed will"],["ᚦ","Thurisaz","Conflict, defense, a directed force to be respected"],["ᚨ","Ansuz","Divine breath, communication, inspired wisdom"],["ᚱ","Raidho","Journey, rightful movement, progress"],["ᚲ","Kenaz","Torch-fire, knowledge, controlled illumination"],["ᚷ","Gebo","Gift, exchange, balanced reciprocity"],["ᚹ","Wunjo","Joy, harmony, fellowship, ease after struggle"],["ᚺ","Hagalaz","Hail, disruptive catalyst, necessary upheaval"],["ᚾ","Nauthiz","Need, constraint, the friction that forges resolve"],["ᛁ","Isa","Ice, stillness, a pause that must be respected"],["ᛃ","Jera","Harvest, the fruit of patient, cyclical effort"],["ᛇ","Eihwaz","The yew tree, endurance, transformation through difficulty"],["ᛈ","Perthro","The unknown, fate, chance, hidden mechanisms"],["ᛉ","Algiz","Protection, the guardian, instinctive defense"],["ᛊ","Sowilo","The sun, success, guidance, victory after effort"],["ᛏ","Tiwaz","Justice, honorable sacrifice, disciplined leadership"],["ᛒ","Berkano","The birch, new growth, nurturing beginnings"],["ᛖ","Ehwaz","The horse, partnership, trust, steady progress"],["ᛗ","Mannaz","Humanity, self and community, honest self-assessment"],["ᛚ","Laguz","Water, intuition, the flow of the unconscious"],["ᛜ","Ingwaz","Fertility, potential gathering before release"],["ᛟ","Othala","Ancestral land, inheritance, deep-rooted legacy"],["ᛞ","Dagaz","Daybreak, breakthrough, sudden clarity"]];
  var wheel = $("#runeWheel");
  if (wheel) {
    RUNES.forEach(function (r, i) {
      var a = (i / RUNES.length) * 2 * Math.PI - Math.PI / 2;
      var bt = document.createElement("button");
      bt.type = "button"; bt.className = "rune"; bt.textContent = r[0];
      bt.setAttribute("aria-label", r[1] + ": " + r[2]);
      bt.style.left = (50 + 43 * Math.cos(a)) + "%"; bt.style.top = (50 + 43 * Math.sin(a)) + "%";
      bt.addEventListener("click", function () { pick(i); });
      wheel.appendChild(bt);
    });
    var cur = 0;
    var pick = function (i) {
      cur = i; var r = RUNES[i];
      wheel.querySelectorAll(".rune").forEach(function (b, k) { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); });
      var g = $("#runeGlyph"); g.classList.remove("lit"); void g.offsetWidth; g.classList.add("lit");
      g.textContent = r[0]; $("#runeName").textContent = r[1]; $("#runeMean").textContent = r[2];
    };
    pick(0);
    wheel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick((cur + 1) % 24); wheel.querySelectorAll(".rune")[cur].focus(); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick((cur + 23) % 24); wheel.querySelectorAll(".rune")[cur].focus(); }
    });
  }

  // letters: the email goes to Rowan's Google Form (the same list the old site used)
  var SIGNUP = { action: "https://docs.google.com/forms/d/e/1FAIpQLSd_1ODE-FIfMC1K2MM_JD1D4B8q18KRP0xduUwVY5o1mtmgNQ/formResponse", field: "entry.360860348" };
  var su = $("#signup");
  if (su) su.addEventListener("submit", function (e) {
    e.preventDefault();
    var em = $("#suEmail"), note = $("#suNote"), v = em.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { note.textContent = "That email doesn't look right. Check it and try again."; em.focus(); return; }
    var body = new URLSearchParams(); body.append(SIGNUP.field, v);
    fetch(SIGNUP.action, { method: "POST", mode: "no-cors", body: body }).then(function () {
      su.classList.add("done"); gcEvent("letters-signup", "Letters signup"); note.textContent = "Thank you. The next letter from the Ashgrove will find you.";
    }).catch(function () { note.textContent = "Something went wrong. Please try again in a moment."; });
  });

  // links that leave the site open in a new tab
  document.querySelectorAll('a[href^="http"]').forEach(function (a) { if (a.hostname !== location.hostname) { a.target = "_blank"; a.rel = "noopener"; } });


  // GoatCounter events: Kindle clicks, sample opens (no cookies, nothing personal)
  var gcEvent = function (path, title) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title, event: true }); } catch (e) {} };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a"); if (!a) return;
    var m = a.href.match(/amazon\.com\/dp\/([A-Z0-9]+)/);
    if (m) gcEvent("kindle-" + m[1], "Kindle click: " + m[1]);
    var r = a.href.match(/reader\.html\?book=([a-z-]+)/);
    if (r) gcEvent("sample-" + r[1], "Sample opened: " + r[1]);
  });

  // menu
  var mb = $("#menuBtn"), nav = $("#nav");
  if (mb) {
    mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });
  }

  // reveal on scroll
  var rs = document.querySelectorAll(".rise");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    rs.forEach(function (r) { io.observe(r); });
  } else rs.forEach(function (r) { r.classList.add("in"); });

  // sigil: tilts toward the pointer (or the phone's tilt), lightly
  var sg = $("#sigil");
  if (sg && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var svg = sg.querySelector("svg");
    var tilt = function (x, y) { svg.style.setProperty("--ry", (x * 16).toFixed(1) + "deg"); svg.style.setProperty("--rx", (-y * 16).toFixed(1) + "deg"); };
    addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") tilt(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); }, { passive: true });
    addEventListener("deviceorientation", function (e) { if (e.gamma != null) tilt(Math.max(-1, Math.min(1, e.gamma / 45)) / 2, Math.max(-1, Math.min(1, (e.beta - 45) / 45)) / 2); }, { passive: true });
  }

  // embers: light, paused when off screen or reduced motion
  var cv = $("#embers");
  if (cv && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var cx = cv.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [], run = true;
    var count = innerWidth < 700 ? 26 : 55;
    var size = function () { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    var spawn = function (p, init) { p.x = Math.random() * W; p.y = init ? Math.random() * H : H + 10; p.r = Math.random() * 1.8 + .4; p.vy = -(Math.random() * .5 + .2); p.vx = (Math.random() - .5) * .25; p.l = Math.random() * .6 + .3; p.ph = Math.random() * 6.3; return p; };
    size(); addEventListener("resize", size);
    for (var i = 0; i < count; i++) parts.push(spawn({}, true));
    new IntersectionObserver(function (e) { run = e[0].isIntersecting; if (run) requestAnimationFrame(tick); }).observe(cv);
    function tick(t) {
      if (!run) return;
      cx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i]; p.x += p.vx + Math.sin(t / 1400 + p.ph) * .2; p.y += p.vy;
        if (p.y < -10) spawn(p);
        var a = p.l * (0.6 + 0.4 * Math.sin(t / 300 + p.ph));
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3);
        cx.fillStyle = "rgba(240,170,90," + a.toFixed(3) + ")"; cx.shadowColor = "rgba(228,138,60,.9)"; cx.shadowBlur = 8; cx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
