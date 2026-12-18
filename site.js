/* Rowan Ashgrove · book site */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var kindle = function (a) { return "https://www.amazon.com/dp/" + a; };

  // Kindle prices: the site price is never lower than Kindle.
  var BOOKS = [
    { n: "Book I", slug: "unbroken-thread", t: "The Unbroken Thread", s: "On the Unity of All Things, the Flame Within, and the Working of Sacred Power", c: "media/cover1.jpg", a: "B0HJN9ZRC3", pr: "$4.99",
      d: "The philosophy every later practice leans on: the Seven Hermetic Principles, the indwelling creative spark, and grounding. Then full ritual libraries for warding, abundance and personal power, the 24 runes of the Elder Futhark, chaos magic and classical planetary timing.",
      x: "Inside: grounding and centering practice · 8 warding rituals · 6 abundance rites · 6 personal-power practices · full rune-casting method · sigil craft and servitor building · planetary timing and 5 celestial rituals · a 30-day practice plan." },
    { n: "Book II", slug: "waking-vessel", t: "The Waking Vessel", s: "On Amulets, Anointing Oils, and Objects That Carry a Charge and Waken What Sleeps", c: "media/cover2.jpg", a: "B0HNSJ6YXN", pr: "$4.99",
      d: "A complete system for making, charging and retiring your own amulets, oils and instruments: the Threefold Vessel (Body, Charge, Tether), the Seven Offices, and the Law of the Limit: every charged object needs a stated end from the day it is made.",
      x: "Inside: 7 amulets with full construction steps · 7 oils with the Master Method · 7 instruments · the Five Faculties object set · 7 new bindrunes · correspondence tables and a 40-night practice plan. Assumes The Unbroken Thread." },
    { n: "Book III", slug: "tended-flame", t: "The Tended Flame", s: "On Candle Craft, Dressing, and the Drawing of Power from a Light You Keep Yourself", c: "media/cover3.jpg", a: "B0HJRLLLV7", pr: "$4.99",
      d: "The candle as its own subject: the Four Bodies of a candle, dressing in three directions, carving zones and burn-lines, and a fire-safety chapter the book calls not optional. Ten full workings, from the Anchor Light to the nine-night Nine-Band Pillar.",
      x: "Inside: candle dressing rite · 10 full candle workings · the Two-Column burn-reading method · timing and correspondence tables · 30 days of candle practice. Assumes Books I and II." },
    { n: "Book IV", slug: "wide-sky", t: "The Wide Sky", s: "On Celestial Events, Places of Power, and Working at a Scale You Cannot Command", c: "media/cover4.jpg", a: "B0HJR21P43", pr: "$4.99",
      d: "Built around the sky's own timetable: eclipses, meteor showers, oppositions, and the solstice sunrise on your own horizon. A dated calendar from late 2026 through 2028, solar and field safety, and how to find and keep a place of power, with southern skies in mind.",
      x: "Inside: three-scale event model · dated 2026 to 2028 celestial calendar · 10 full workings, from the Meteor Vigil to the Long Tether · solar and field safety cards · a place-of-power survey method · southern-sky seasonal wheel." },
    { n: "Book V", slug: "whole-work", t: "The Whole Work", s: "The Complete System of the Four Books, and the Seven Great Workings Built From It", c: "media/cover5.jpg", a: "B0HJSTZJ9J", pr: "$5.99",
      d: "The capstone: the system reduced to five laws, the Seven-Part Anatomy to diagnose any ritual that isn't working, and seven great workings that run for months or years. It closes with a chapter on when to stop.",
      x: "Inside: the Five Laws · the Seven-Part Anatomy diagnostic · Six Multipliers and Four Counterfeits · 7 great workings · a master index of every working across all five books · the practitioner's own annual audit. Read after the first four." }
  ];

  // Ashgrove's Origins: live on Kindle (KDP Select until March 2027). Cover, blurb and Kindle link only.
  var STORIES = [
    { t: "The Keeper of the Unbroken Thread", c: "media/books/keeper.jpg", a: "B0HJRKXMMF", d: "An empty house, a study no one has touched in eleven years, and a book that teaches how to begin a working but never how to end one." },
    { t: "The Careful Hand", c: "media/books/careful-hand.jpg", a: "B0HJRL29WB", d: "A letter with no return address, in a hand Rowan already knows, about a page eleven that isn't in the book Rowan owns." },
    { t: "The Turning Key", c: "media/books/turning-key.jpg", a: "B0HJRMKMF9", d: "A woman with no name knocks at an unlisted door, and a key that fits no lock turns out to be cut for a book." },
    { t: "The Hollow Hour", c: "media/books/hollow-hour.jpg", a: "B0HJRFHWN9", d: "The man who wants nothing comes to collect the second book, and the clock on its cover keeps time at last." },
    { t: "The Borrowed Ink", c: "media/books/borrowed-ink.jpg", a: "B0HW771WZH", d: "The second book has opened, and every page is blank. Rowan begins to write in it, and by morning the careless lines are gone and the careful ones have turned the brown of old blood." },
    { t: "The Offer", c: "media/books/offer.jpg", a: "B0HW6Z67H2", d: "Lucan Sorrell writes on engraved paper, names no price, and asks to meet. He wants the original manuscript, and the second book too, though no one alive should know it exists." }
  ];
  var NEXT = ["The Second Key", "The Shelf Behind the Shelves", "The Last Burn", "The Standing Hour", "The Third Hand", "The Name in the Margin", "The Return", "The Next Keeper"];

  var soonBtn = '<button class="btn" type="button" disabled aria-disabled="true">Buy on this site <em>Coming soon</em></button>';

  var shelf = $("#shelf");
  if (shelf) shelf.innerHTML = BOOKS.map(function (b) {
    return '<article class="book rise">' +
      '<a class="cover" href="' + kindle(b.a) + '" aria-label="' + esc(b.t) + ' on Kindle"><img src="' + b.c + '" alt="' + esc(b.t) + ' cover" width="563" height="900" loading="lazy"></a>' +
      '<div><div class="n">' + b.n + '</div><h3>' + esc(b.t) + '</h3><p class="s">' + esc(b.s) + '</p><p>' + esc(b.d) + '</p>' +
      '<div class="price">' + b.pr + ' <small>Kindle eBook</small></div>' +
      '<div class="buy">' + soonBtn + '<a class="btn ghost" href="' + kindle(b.a) + '">Buy on Kindle</a><a class="btn ghost" href="reader.html?book=' + b.slug + '">Read a sample</a></div></div>' +
      '<details><summary>What is inside</summary><p>' + esc(b.x) + '</p></details></article>';
  }).join("");

  var sl = $("#sampleList");
  if (sl) sl.innerHTML = BOOKS.map(function (b) {
    return '<a class="sample" href="reader.html?book=' + b.slug + '"><span class="cover"><img src="' + b.c + '" alt="" width="563" height="900" loading="lazy"></span><b>' + esc(b.t) + '</b><span>Read the first chapter free</span></a>';
  }).join("");

  var st = $("#stories");
  if (st) st.innerHTML = STORIES.map(function (s, i) {
    return '<article class="story rise"><a class="cover" href="' + kindle(s.a) + '" aria-label="' + esc(s.t) + ' on Kindle"><img src="' + s.c + '" alt="' + esc(s.t) + ' cover" width="480" height="768" loading="lazy"></a>' +
      '<div><div class="label">Story ' + (i + 1) + '</div><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p>' +
      '<p class="meta">$0.99 on Kindle · on this site after 14 March 2027</p>' +
      '<div class="buy"><a class="btn sm" href="' + kindle(s.a) + '">Buy on Kindle</a></div></div></article>';
  }).join("");

  var nl = $("#nextList");
  if (nl) nl.innerHTML = NEXT.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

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
