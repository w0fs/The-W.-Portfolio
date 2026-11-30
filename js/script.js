/* =========================================================
   Nurwahidah Razak | Personal Resume Website
   IMD318 Individual Project - Main Script
   Designed and developed by Nurwahidah Razak
   ========================================================= */

/* ---------------------------------------------------------
   SITE SETTINGS - edit these values when you update the site
   --------------------------------------------------------- */
const SITE_INFO = {
  owner: "Nurwahidah Razak",
  created: "2026-11-27",      // date the website was first created
  lastUpdated: "2026-11-30",  // CHANGE THIS manually every time you edit and re-upload the site
  timeZone: "Asia/Kuala_Lumpur"
};

document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* Safe storage helpers (storage can be blocked in some browsers) */
const store = {
  get(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } },
  set(key, val) { try { sessionStorage.setItem(key, val); } catch (e) { /* ignore */ } }
};

/* ---------- 1. Notifications (toasts) ---------- */
function notify(title, message, emoji = "✨", timeout = 6000) {
  let region = $(".toast-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "toast-region";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    document.body.appendChild(region);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML =
    '<span class="toast-emoji" aria-hidden="true">' + emoji + "</span>" +
    "<div><strong></strong><p></p></div>" +
    '<button class="toast-close" type="button" aria-label="Close notification">×</button>';
  toast.querySelector("strong").textContent = title;
  toast.querySelector("p").textContent = message;
  region.appendChild(toast);

  const remove = () => {
    if (!toast.isConnected) return;
    toast.classList.add("is-leaving");
    setTimeout(() => toast.remove(), reduceMotion.matches ? 0 : 350);
  };
  toast.querySelector(".toast-close").addEventListener("click", remove);
  if (timeout) setTimeout(remove, timeout);
}

/* ---------- 2. Malaysia time helpers ---------- */
const tz = SITE_INFO.timeZone;
const fmtTime = new Intl.DateTimeFormat("en-MY", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
const fmtDay = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long" });
const fmtDate = new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "long", year: "numeric" });
const fmtHour = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", hourCycle: "h23" });

function partsOf(date) {
  // Build the time string from parts so the AM/PM label is always uppercase
  const p = {};
  fmtTime.formatToParts(date).forEach(part => { p[part.type] = part.value; });
  const time = p.hour + ":" + p.minute + ":" + p.second + " " + (p.dayPeriod || "").toUpperCase();
  return { time, day: fmtDay.format(date), date: fmtDate.format(date) };
}

function formatISODate(iso) {
  // Converts "2026-11-27" into "27 November 2026" (date only, no time zone shift)
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, m - 1, d)));
}

/* ---------- 3. Digital clock, date and day ---------- */
function initClock() {
  const timeEls = $$("[data-clock-time]");
  const dayEls = $$("[data-clock-day]");
  const dateEls = $$("[data-clock-date]");
  const todayEls = $$("[data-today]");
  if (!timeEls.length && !dayEls.length && !dateEls.length && !todayEls.length) return;

  const tick = () => {
    const now = new Date();
    const p = partsOf(now);
    timeEls.forEach(el => { el.textContent = p.time; el.setAttribute("datetime", now.toISOString()); });
    dayEls.forEach(el => { el.textContent = p.day.toUpperCase(); });
    dateEls.forEach(el => { el.textContent = p.date.toUpperCase(); });
    todayEls.forEach(el => { el.textContent = p.day + ", " + p.date; });
    // re-align to the start of the next second so the display never drifts
    setTimeout(tick, 1000 - (Date.now() % 1000));
  };
  tick();
}

/* ---------- 4. Greeting based on Malaysia time ---------- */
function initGreeting() {
  const el = $("[data-greeting]");
  if (!el) return;
  const h = Number(fmtHour.format(new Date()));
  let text = "Good evening";
  if (h >= 5 && h < 12) text = "Good morning";
  else if (h >= 12 && h < 19) text = "Good afternoon";
  el.textContent = text + "! Welcome to my portfolio.";
}

/* ---------- 5. Typing animation ---------- */
function initTyping() {
  const el = $("[data-typing]");
  if (!el) return;
  const phrases = JSON.parse(el.getAttribute("data-typing"));
  const out = $(".typing-text", el);
  if (reduceMotion.matches) { out.textContent = phrases.join(" · "); return; }

  let i = 0, chars = 0, deleting = false;
  const step = () => {
    const word = phrases[i];
    chars += deleting ? -1 : 1;
    out.textContent = word.slice(0, chars);
    let delay = deleting ? 40 : 85;
    if (!deleting && chars === word.length) { deleting = true; delay = 1800; }
    else if (deleting && chars === 0) { deleting = false; i = (i + 1) % phrases.length; delay = 400; }
    setTimeout(step, delay);
  };
  step();
}

/* ---------- 6. Marquee pause button ---------- */
function initMarquee() {
  $$(".marquee").forEach(m => {
    const btn = $(".marquee-btn", m);
    if (!btn) return;
    btn.addEventListener("click", () => {
      const paused = m.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", String(paused));
      btn.textContent = paused ? "Play" : "Pause";
    });
  });
}

/* ---------- 7. Welcome notification (home page, once per visit) ---------- */
function initWelcome() {
  if (!document.body.classList.contains("page-home")) return;
  if (store.get("welcomeShown")) return;
  setTimeout(() => {
    notify("Welcome!", "Thank you for visiting my resume website. Feel free to explore every page.", "👋", 7000);
    store.set("welcomeShown", "yes");
  }, 900);
}

/* ---------- 8. Mobile navigation ---------- */
function initNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
  // Active navigation indicator (backup for the aria-current set in HTML)
  const here = location.pathname.split("/").pop() || "index.html";
  $$("a", nav).forEach(a => {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
}

/* ---------- 9. Scroll reveal & skill bars ---------- */
function initReveal() {
  const items = $$(".reveal, .skill");
  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ---------- 10. Back to top ---------- */
function initBackToTop() {
  const btn = $(".back-to-top");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("is-shown", window.scrollY > 500);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    const skip = $("#top");
    if (skip) skip.focus({ preventScroll: true });
  });
}

/* ---------- 11. Lightbox (gallery, project, certificates) ---------- */
function initLightbox() {
  const links = $$("a[data-lightbox]");
  if (!links.length || typeof HTMLDialogElement !== "function") return;

  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", "Image viewer");
  dlg.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Close image viewer">×</button>' +
    '<div class="lightbox-inner">' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous image">‹</button>' +
    '<figure><img alt=""><figcaption><span class="lightbox-caption"></span><span class="lightbox-count"></span></figcaption></figure>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next image">›</button>' +
    "</div>";
  document.body.appendChild(dlg);

  const img = $("img", dlg), cap = $(".lightbox-caption", dlg), count = $(".lightbox-count", dlg);
  let group = [], index = 0, opener = null;

  const visibleGroup = name => links.filter(a => a.dataset.lightbox === name && !a.closest("[hidden]"));
  const show = i => {
    index = (i + group.length) % group.length;
    const a = group[index];
    const thumb = $("img", a);
    img.src = a.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = a.dataset.caption || (thumb ? thumb.alt : "");
    count.textContent = "Image " + (index + 1) + " of " + group.length;
    const single = group.length < 2;
    $(".lb-prev", dlg).hidden = single;
    $(".lb-next", dlg).hidden = single;
  };

  links.forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    opener = a;
    group = visibleGroup(a.dataset.lightbox);
    show(group.indexOf(a));
    dlg.showModal();
    $(".lb-close", dlg).focus();
  }));
  $(".lb-close", dlg).addEventListener("click", () => dlg.close());
  $(".lb-prev", dlg).addEventListener("click", () => show(index - 1));
  $(".lb-next", dlg).addEventListener("click", () => show(index + 1));
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });
  dlg.addEventListener("close", () => { img.removeAttribute("src"); if (opener) opener.focus(); });
}

/* ---------- 12. Gallery filter ---------- */
function initFilter() {
  const bar = $(".filter-bar");
  if (!bar) return;
  const buttons = $$(".filter-btn", bar);
  const items = $$(".gallery-item[data-category]");
  const status = $("#filter-status");
  buttons.forEach(btn => btn.addEventListener("click", () => {
    const cat = btn.dataset.filter;
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    let shown = 0;
    items.forEach(item => {
      const match = cat === "all" || item.dataset.category === cat;
      item.hidden = !match;
      if (match) shown++;
    });
    if (status) status.textContent = "Showing " + shown + " photo" + (shown === 1 ? "" : "s") + " (" + btn.textContent.trim() + ").";
  }));
}

/* ---------- 13. Responsive image map ---------- */
function initImageMap() {
  const img = $("img[usemap]");
  if (!img) return;
  const map = $("map[name='" + img.getAttribute("usemap").slice(1) + "']");
  const areas = $$("area", map);
  areas.forEach(a => { a.dataset.coords = a.getAttribute("coords"); });
  const status = $(".map-status");
  const resize = () => {
    if (!img.naturalWidth) return;
    const scale = img.clientWidth / img.naturalWidth;
    areas.forEach(a => {
      a.setAttribute("coords", a.dataset.coords.split(",").map(n => Math.round(Number(n) * scale)).join(","));
    });
  };
  if (img.complete) resize(); else img.addEventListener("load", resize);
  window.addEventListener("resize", resize);
  areas.forEach(a => {
    const say = () => { if (status) status.textContent = "➜ " + a.alt; };
    a.addEventListener("mouseenter", say);
    a.addEventListener("focus", say);
  });
  if (map) map.addEventListener("mouseleave", () => { if (status) status.textContent = "Hover over or tab to a tile to preview where it goes."; });
}

/* ---------- 14. Site search ---------- */
const SEARCH_INDEX = [
  { url: "index.html", title: "Home", text: "welcome introduction internship education project clock date marquee resume download summary favourite song music standing by you nish spotify" },
  { url: "biodata.html", title: "Biodata", text: "about me personal information introduction career goal records management digital archives interests hobbies graphic design photography content creation future goals" },
  { url: "education.html", title: "Education", text: "uitm diploma information management cgpa 3.48 jpa scholarship spm smk labis 5a 4b segamat johor sk sri labis primary school sekolah agama labis religious darjah khas tiktok facebook logo" },
  { url: "experience.html", title: "Internship Experience", text: "industrial training kolej komuniti tanjong karang student recruitment unit google drive google sites scanning records" },
  { url: "family.html", title: "My Family", text: "family little family husband son father mother parents in-laws father-in-law mother-in-law siblings only child razak misnah syazwan aqil zuhayr abdul aziz norsuhaila graphic designer blessing" },
  { url: "skills.html", title: "Skills", text: "communication leadership teamwork time management organizational canva multimedia microsoft word powerpoint languages malay english" },
  { url: "leadership.html", title: "Leadership & Activities", text: "exco multimedia sekretariat rakan muda srm exco akademik information management society ims posters prefect upkk sdka darjah khas pangkat full attendance award secretary treasurer police cadet netball photography sports house primary secondary religious school" },
  { url: "project.html", title: "Featured Project", text: "internship my ambilan kktk website google sites information portal directory screenshots video" },
  { url: "certificates.html", title: "Certificates & Achievements", text: "dean's award semester internship industrial training website development appreciation certificate" },
  { url: "gallery.html", title: "Gallery", text: "photos images memories scrapbook family personal education internship profile project certificates lightbox" },
  { url: "reflection.html", title: "Reflection", text: "design choices challenges lessons learned skills developed html css responsive" },
  { url: "sitemap.html", title: "Sitemap", text: "site map all pages search" },
  { url: "contact.html", title: "Contact", text: "email whatsapp instagram social media message" }
];

function initSearch() {
  const input = $("#site-search-input");
  const list = $("#search-results");
  const status = $("#search-status");
  if (!input || !list) return;

  const run = q => {
    const query = q.trim().toLowerCase();
    list.innerHTML = "";
    if (!query) { status.textContent = "Type a word such as “internship”, “Canva” or “family”."; return; }
    const words = query.split(/\s+/);
    const hits = SEARCH_INDEX.filter(p => words.every(w => (p.title + " " + p.text).toLowerCase().includes(w)));
    hits.forEach(p => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = p.url;
      a.innerHTML = "<strong></strong><small></small>";
      a.querySelector("strong").textContent = p.title;
      a.querySelector("small").textContent = p.url;
      li.appendChild(a);
      list.appendChild(li);
    });
    status.textContent = hits.length ? hits.length + " page" + (hits.length > 1 ? "s" : "") + " found for “" + q + "”." : "No pages found for “" + q + "”. Try another word.";
  };
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { input.value = params.get("q"); run(input.value); } else run("");
  input.addEventListener("input", () => run(input.value));
  const form = input.closest("form");
  if (form) form.addEventListener("submit", e => { e.preventDefault(); run(input.value); });
}

/* ---------- 15. Copy email & contact form ---------- */
function initContact() {
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied!", text + " has been copied to your clipboard.", "📋", 4000);
    } catch (e) {
      notify("Copy not available", "Please select and copy the email address manually.", "ℹ️", 5000);
    }
  }));

  const form = $("#message-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !subject || !message) {
      notify("Almost there", "Please fill in your name, subject and message.", "✏️", 5000);
      return;
    }
    const body = "Hi Nurwahidah,\n\n" + message + "\n\nFrom: " + name;
    window.location.href = "mailto:" + form.dataset.to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    notify("Opening your email app", "Your message has been prepared. Press Send in your email app to deliver it.", "💌", 6000);
  });
}

/* ---------- 16. Footer dates ---------- */
function initFooterDates() {
  $$("[data-year]").forEach(el => { el.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric" }).format(new Date()); });
  $$("[data-last-updated]").forEach(el => { el.textContent = formatISODate(SITE_INFO.lastUpdated); el.setAttribute("datetime", SITE_INFO.lastUpdated); });
  $$("[data-created]").forEach(el => { el.textContent = formatISODate(SITE_INFO.created); el.setAttribute("datetime", SITE_INFO.created); });
}

/* ---------- 17. Resume download notice ---------- */
function initResume() {
  $$("a[data-resume]").forEach(a => a.addEventListener("click", () => {
    notify("Resume download", "Thank you for your interest! My one-page resume (PDF) is downloading.", "📄", 4500);
  }));
}

/* ---------- 18. Gallery category shortcuts (gallery page only) ----------
   The "Browse by category" cards press the matching filter button,
   then scroll down to the photos. Uses the existing filter (section 12). */
function initMemoryShortcuts() {
  const cards = $$("[data-mem-jump]");
  if (!cards.length) return;
  cards.forEach(card => card.addEventListener("click", () => {
    const btn = $('.filter-btn[data-filter="' + card.dataset.memJump + '"]');
    if (btn) btn.click();
    const target = $("#memories");
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
      if (btn) btn.focus({ preventScroll: true });
    }
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initClock();
  initGreeting();
  initTyping();
  initMarquee();
  initReveal();
  initBackToTop();
  initLightbox();
  initFilter();
  initImageMap();
  initSearch();
  initContact();
  initFooterDates();
  initResume();
  initWelcome();
  initMemoryShortcuts();
});
