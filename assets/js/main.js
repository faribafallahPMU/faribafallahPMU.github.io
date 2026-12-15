/* =====================================================================================================
   FARIBA FALLAH · WHAT THE PAGE DOES
   1. Builds every section from content.js (window.SITE).
   2. Brings it to life: intro, header, menu, before/after slider, galleries, category tabs, accordions,
      and the green booking bar whose text follows the part of the page being read.
   No library. Works on the real site and when the page is opened straight from the Mac (file://).
   ===================================================================================================== */
(() => {
  "use strict";

  const root = document.documentElement;
  const S = window.SITE;
  if (!S) { root.classList.remove("intro-on"); return; }   // content.js missing: the CSS safety net shows the page

  /* ---------- 1. Small helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad2 = n => String(n).padStart(2, "0");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const plain = s => String(s == null ? "" : s).replace(/<[^>]*>/g, "").trim();
  const icon = (id, cls) => `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const smooth = reduce ? "auto" : "smooth";
  const nextFrame = fn => requestAnimationFrame(() => requestAnimationFrame(fn));
  const listOf = v => (Array.isArray(v) ? v : v ? [v] : []);

  const wa = msg => "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg || S.whatsappDefault);
  const waAttrs = (msg, from) => `href="${esc(wa(msg))}" target="_blank" rel="noopener" data-from="${esc(from)}"`;

  // special offer (SITE.offer.on)
  const offer = S.offer && S.offer.on ? S.offer : null;
  const offerFor = id => (offer ? offer.items.find(o => o.id === id) : null);
  const offerRow = name => (offer ? offer.items.find(o => o.row === name) : null);
  const offerTag = o => (o ? ` <span class="tag-offer">${offer.label}</span>` : "");
  const offerMsg = (m, o) => {          // "… lip blush 💋"  →  "… lip blush (special offer AED 1,500) 💋"
    if (!o) return m;
    const k = m.lastIndexOf(" "), last = m.slice(k + 1);
    return k > 0 && /\p{Extended_Pictographic}/u.test(last)
      ? m.slice(0, k) + " (special offer " + o.now + ") " + last
      : m + " (special offer " + o.now + ")";
  };
  const amount = s => String(s).replace(/^AED\s*/i, "");

  // photos of a service: photos/services/<folder>/1.jpg … <count>.jpg
  const photosOf = s => {
    const out = [];
    (s.photos || []).forEach(p => {
      for (let i = 1; i <= (p.count || 0); i++) out.push({ src: `photos/services/${p.folder}/${i}.jpg`, label: p.label || "" });
    });
    return out;
  };

  // wraps every word of an element, keeping <em>, <a>…; make(word) returns the node that replaces the word
  const wrapWords = (el, make) => {
    const walk = node => Array.from(node.childNodes).forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (part) frag.appendChild(/^\s+$/.test(part) ? document.createTextNode(" ") : make(part));
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && ch.tagName !== "BR" && !ch.classList.contains("tag-offer")) walk(ch);
    });
    walk(el);
  };

  /* ---------- 2. One scroll loop for everything: every part measures first, then every part changes ---------- */
  const parts = [], onResize = [];
  let ticking = false, menuOpen = false;
  const frame = () => {
    ticking = false;
    const st = { y: window.scrollY, vh: window.innerHeight };
    parts.forEach(p => p.read && p.read(st));
    parts.forEach(p => p.write && p.write(st));
  };
  const requestFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  // the sliding pill under the selected tab (before/after tabs, treatment categories)
  function movePill(wrap, btn, instant) {
    const pill = $(".seg-pill", wrap);
    if (!pill || !btn) return;
    if (instant) pill.style.transition = "none";
    pill.style.width = btn.offsetWidth + "px";
    pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    if (instant) { pill.getBoundingClientRect(); pill.style.transition = ""; }
  }

  /* =====================================================================================================
     3. BUILD THE PAGE FROM content.js
     ===================================================================================================== */
  function fillCommon() {
    $$("[data-wa]").forEach(a => {
      a.href = wa(a.dataset.msg === "question" ? S.whatsappQuestion : a.dataset.msg);
      a.target = "_blank"; a.rel = "noopener";
    });
    const ig = "https://www.instagram.com/" + S.instagram + "/";
    $$("[data-ig]").forEach(a => { a.href = ig; a.target = "_blank"; a.rel = "noopener"; });
    const text = (sel, v) => { if (v) $$(sel).forEach(el => { el.textContent = v; }); };
    text("[data-ig-handle]", "@" + S.instagram);
    text("[data-hours]", S.hours);
    text("[data-studio]", S.studio);
    text("[data-parking]", S.parking);
    text("[data-phone]", S.phoneDisplay);
    $("#year").textContent = new Date().getFullYear();
  }

  function renderOffer() {
    if (!offer) return;
    const el = $("#offer");
    el.className = "offer-line";
    el.innerHTML = `<span class="offer-pill">${offer.label}</span><span>${offer.line}</span>`;
    el.hidden = false;
  }

  function renderTicker() {
    const names = listOf(S.ticker).length ? S.ticker : (S.services || []).map(s => s.name);
    const one = names.map(n => `<span>${n}</span>`).join("");
    $("#ticker").innerHTML = one + one;          // twice, so the loop is seamless
  }

  function renderAbout() {
    const A = S.about;
    if (!A) return;
    if (A.title) $("#about-title").innerHTML = A.title;
    $("#about-text").innerHTML = listOf(A.text).map(p => `<p>${p}</p>`).join("");
    const q = $("#about-quote");
    if (A.quote) { q.innerHTML = "“" + A.quote + "”"; wrapWords(q, w => { const s = document.createElement("span"); s.className = "qw"; s.textContent = w; return s; }); }
    else q.remove();
    const vals = $("#about-values");
    vals.innerHTML = listOf(A.values).map(v => `<li><b>${v.t}</b><span>${v.d}</span></li>`).join("");
    vals.classList.add("stagger");
    $("#about-thanks").innerHTML = A.thanks || "";
  }

  /* ----- treatments ----- */
  function galleryHTML(s, photos) {
    const n = photos.length, name = plain(s.name);
    const figs = photos.map((p, i) =>
      `<figure><img src="${p.src}" alt="${esc(name + (p.label ? ", " + p.label.toLowerCase() : "") + ", photo " + (i + 1) + " of " + n)}" loading="lazy" decoding="async">${p.label ? `<figcaption>${p.label}</figcaption>` : ""}</figure>`).join("");
    const ui = n > 1
      ? `<div class="gal-ui"><span class="gal-count" aria-hidden="true"><b>01</b> / ${pad2(n)}</span><span class="gal-bar" aria-hidden="true"><i></i></span>` +
        `<span class="gal-arrows"><button type="button" data-dir="-1" aria-label="Previous photo">${icon("arrow")}</button><button type="button" data-dir="1" aria-label="Next photo">${icon("arrow")}</button></span></div>`
      : "";
    return `<div class="gal"><div class="gal-track" tabindex="0" role="group" aria-label="${esc(name)}: ${n} photo${n > 1 ? "s" : ""}">${figs}</div>${ui}${s.caption ? `<p class="gal-cap">${s.caption}</p>` : ""}</div>`;
  }

  function priceHTML(s, o, cls) {
    if (!s.price) return "";
    return `<p class="${cls}">${o ? `<s class="was">${o.was}</s>${o.now}` : s.price.amount}${s.price.note ? `<small>${s.price.note}</small>` : ""}</p>`;
  }

  function fullHTML(s, n) {
    const o = offerFor(s.id), photos = photosOf(s), bk = s.book || {};
    const paras = listOf(s.text).map(t => `<p class="svc-text">${t}</p>`).join("");
    const pts = (s.points || []).map(p => `<li class="pt"><b>${p.t}</b>${p.d ? `<span>${p.d}</span>` : ""}</li>`).join("");
    return `<article class="svc" id="${s.id}" data-book="${s.id}">
  <header class="svc-hd"><span class="svc-no">${pad2(n)}</span><h3 class="svc-name" data-split>${s.name}${offerTag(o)}</h3>${s.lead ? `<p class="svc-lead" data-reveal>${s.lead}</p>` : ""}</header>
  ${photos.length ? galleryHTML(s, photos) : ""}
  <div class="svc-body">
    ${s.facts && s.facts.length ? `<ul class="facts stagger">${s.facts.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
    ${s.sub ? `<p class="svc-sub" data-reveal>${s.sub}</p>` : ""}
    ${s.swatches ? `<div class="swatch" data-reveal>${s.swatches.map(w => `<span style="--c:${esc(w.c)}">${w.t}</span>`).join("")}</div>` : ""}
    ${paras ? `<div data-reveal>${paras}</div>` : ""}
    ${pts ? `<div class="collapse" id="more-${s.id}"><div><ul class="pts">${pts}</ul></div></div><button class="more-btn" type="button" aria-expanded="false" aria-controls="more-${s.id}"><i aria-hidden="true"></i><span>Read more</span></button>` : ""}
    ${s.notice ? `<div class="notice" data-reveal><b>${s.notice.title}</b><p>${s.notice.text}</p></div>` : ""}
    <div class="svc-foot" data-reveal>${priceHTML(s, o, "price")}${bk.msg ? `<a class="btn btn-wa btn-sm" ${waAttrs(offerMsg(bk.msg, o), s.id)}>${icon("wa")}<span>${bk.label || "Book on WhatsApp"}</span></a>` : ""}</div>
  </div>
</article>`;
  }

  function miniHTML(s, n) {
    const o = offerFor(s.id), photos = photosOf(s), bk = s.book || {}, name = plain(s.name);
    const text = listOf(s.text)[0] || s.lead || "";
    const chips = (s.points || []).map(p => `<li>${p.t}</li>`).join("");
    return `<article class="mini" id="${s.id}">
  <div class="mini-img" data-reveal="clip">${photos.map((p, i) => `<img src="${p.src}" alt="${esc(name + ", photo " + (i + 1))}" loading="lazy" decoding="async"${i === 0 ? ' class="on"' : ""}>`).join("")}</div>
  <div class="mini-body" data-reveal>
    <span class="mini-no">${pad2(n)}</span>
    <h3>${s.name}${offerTag(o)}</h3>
    <p class="mini-text">${text}</p>
    ${chips ? `<ul class="facts">${chips}</ul>` : ""}
    <div class="mini-foot">${priceHTML(s, o, "mini-price")}<a class="btn btn-wa btn-sm" ${waAttrs(offerMsg(bk.msg || S.whatsappDefault, o), s.id)} aria-label="${esc(bk.label || "Book on WhatsApp")}">${icon("wa")}<span>Book</span></a></div>
  </div>
</article>`;
  }

  function renderTreatments() {
    let n = 0;   // chapters are numbered in the order they appear
    $("#services").innerHTML = (S.categories || []).map(c => {
      const list = (S.services || []).filter(s => s.cat === c.id);
      if (!list.length) return "";
      const full = list.filter(s => s.size !== "compact"), mini = list.filter(s => s.size === "compact");
      return `<div class="cat" id="cat-${c.id}"><p class="cat-label">${c.title}</p>` +
        full.map(s => fullHTML(s, ++n)).join("") +
        (mini.length ? `<div class="minis">${mini.map(s => miniHTML(s, ++n)).join("")}</div>` : "") + `</div>`;
    }).join("");
  }

  function renderSteps() {
    $("#steps").insertAdjacentHTML("beforeend", listOf(S.process).map((p, i) =>
      `<li class="step" data-reveal><span class="step-no">${pad2(i + 1)}</span><h3>${p.t}</h3><p>${p.d}</p></li>`).join(""));
  }

  function renderPrices() {
    $("#price-list").innerHTML = listOf(S.priceList).map(g => `<div class="pgroup" data-reveal><h3>${g.group}</h3>${g.items.map((it, i) => {
      const o = offerRow(it.name);
      return `<a class="prow" style="--d:${(i * 0.07).toFixed(2)}s" ${waAttrs(offerMsg(it.msg || S.whatsappDefault, o), it.name)}>` +
        `<span class="nm">${it.name}${offerTag(o)}</span><span class="dots" aria-hidden="true"></span>` +
        `<span class="pr">${o ? `<s class="was">AED ${amount(o.was)}</s><span>AED</span>${amount(o.now)}` : `<span>AED</span>${it.price}`}</span>${icon("arrow", "go")}</a>`;
    }).join("")}</div>`).join("");
    $("#price-note").innerHTML = S.priceNote || "";
  }

  function accHTML(id, i, title, body) {
    return `<div class="acc" data-reveal style="--d:${(Math.min(i, 5) * 0.05).toFixed(2)}s"><h3><button class="acc-q" type="button" id="${id}-q${i}" aria-expanded="false" aria-controls="${id}-a${i}"><span>${title}</span><span class="acc-ico" aria-hidden="true"></span></button></h3>` +
      `<div class="acc-a collapse" id="${id}-a${i}" role="region" aria-labelledby="${id}-q${i}"><div><div class="acc-in">${body}</div></div></div></div>`;
  }

  function renderAccordions() {
    $("#care").innerHTML = listOf(S.aftercare).map((g, i) =>
      accHTML("care", i, g.title, `<ul>${g.items.map(it => `<li><b>${it.t}</b>${it.d}</li>`).join("")}</ul>`)).join("");
    $("#faq-list").innerHTML = listOf(S.faq).map((f, i) => accHTML("faq", i, f.q, `<p>${f.a}</p>`)).join("");
  }

  function renderReviews() {
    const R = listOf(S.reviews);
    if (!R.length) return;
    $("#reviews-track").innerHTML = R.map(r =>
      `<article class="rev"><div class="stars" role="img" aria-label="5 stars">${icon("star").repeat(5)}</div><blockquote>${r.text}</blockquote><p>${r.name}${r.source ? " · " + r.source : ""}</p></article>`).join("");
    $("#reviews").hidden = false;
  }

  // lets Google show the questions and answers directly in search results
  function faqSchema() {
    const F = listOf(S.faq);
    if (!F.length) return;
    const sc = document.createElement("script");
    sc.type = "application/ld+json";
    sc.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: F.map(f => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } }))
    });
    document.head.appendChild(sc);
  }

  // headings that rise word by word, and the big name in the footer that rises letter by letter
  function splitText() {
    $$("[data-split]").forEach(el => {
      let i = 0;
      wrapWords(el, word => {
        const w = document.createElement("span"), inner = document.createElement("span");
        w.className = "w"; inner.className = "wi"; inner.style.setProperty("--wi", i++); inner.textContent = word;
        w.appendChild(inner);
        return w;
      });
    });
    const mark = $("#wordmark");
    if (mark) {
      let i = 0;
      wrapWords(mark, word => {
        const w = document.createElement("span");
        w.style.whiteSpace = "nowrap";
        Array.from(word).forEach(ch => { const l = document.createElement("span"); l.className = "lt"; l.style.setProperty("--li", i++); l.textContent = ch; w.appendChild(l); });
        return w;
      });
    }
  }

  /* =====================================================================================================
     4. BRING IT TO LIFE
     ===================================================================================================== */

  /* ----- scroll reveals ----- */
  function initReveals() {
    $$(".stagger").forEach(s => Array.from(s.children).forEach((c, i) => c.style.setProperty("--si", i)));
    const els = $$("[data-reveal], [data-split], .stagger, .prow, #wordmark");
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -7% 0px" });
    els.forEach(el => io.observe(el));
  }

  /* ----- before / after slider ----- */
  function initResults() {
    const R = listOf(S.results), sec = $("#results");
    if (!R.length) { sec.hidden = true; return; }
    const tabs = $("#ba-tabs"), frameEl = $("#ba-frame"), after = $("#ba-after"), before = $("#ba-before"),
      range = $("#ba-range"), cap = $("#ba-cap"), hint = $("#ba-hint");
    let cur = 0, pos = 50, touched = false, tw = 0, drag = null;

    const setPos = p => { pos = clamp(p, 0, 100); frameEl.style.setProperty("--pos", pos.toFixed(2) + "%"); range.value = pos; };
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tween = (to, dur, done) => {
      cancelAnimationFrame(tw);
      if (reduce) { setPos(to); if (done) done(); return; }
      const from = pos, t0 = performance.now();
      const step = now => {
        const t = Math.min(1, (now - t0) / dur);
        setPos(from + (to - from) * ease(t));
        if (t < 1) tw = requestAnimationFrame(step); else if (done) done();
      };
      tw = requestAnimationFrame(step);
    };
    const used = () => { touched = true; hint.classList.add("gone"); };
    const load = r => {
      before.src = r.before; after.src = r.after;
      before.alt = "Before. " + plain(r.caption); after.alt = "After. " + plain(r.caption);
      cap.innerHTML = r.caption || "";
      sec.dataset.book = r.book || "default";
    };
    before.loading = after.loading = "lazy";
    load(R[0]);
    setPos(50);

    if (R.length > 1) {
      tabs.innerHTML = R.map((r, i) => `<button type="button" role="tab" id="ba-tab-${i}" aria-selected="${i === 0}" aria-controls="ba-frame">${r.tab}</button>`).join("") +
        `<span class="seg-pill" aria-hidden="true"></span>`;
      frameEl.setAttribute("role", "tabpanel");
      frameEl.setAttribute("aria-labelledby", "ba-tab-0");
      const btns = $$("button", tabs);
      const place = instant => movePill(tabs, btns[cur], instant);
      onResize.push(() => place(true));
      place(true);
      const choose = i => {
        if (i === cur) return;
        cur = i; touched = true; cancelAnimationFrame(tw);
        btns.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
        place();
        frameEl.setAttribute("aria-labelledby", btns[i].id);
        frameEl.classList.add("swap");
        setTimeout(() => {
          load(R[i]);
          const decoded = [before, after].map(im => (im.decode ? im.decode().catch(() => {}) : null));
          Promise.race([Promise.all(decoded), new Promise(r => setTimeout(r, 1200))]).then(() => { frameEl.classList.remove("swap"); tween(50, 520); });
          requestFrame();
        }, 180);
      };
      btns.forEach((b, k) => { b.tabIndex = k === 0 ? 0 : -1; });
      tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) choose(btns.indexOf(b)); });
      tabs.addEventListener("keydown", e => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const i = (cur + (e.key === "ArrowRight" ? 1 : -1) + R.length) % R.length;
        btns[i].focus(); choose(i);
      });
    } else tabs.remove();

    // drag with the finger (or the mouse); a vertical swipe still scrolls the page
    const xToPos = (x, rect) => ((x - rect.left) / rect.width) * 100;
    frameEl.addEventListener("pointerdown", e => {
      if (e.button) return;
      cancelAnimationFrame(tw); touched = true;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rect: frameEl.getBoundingClientRect(), on: e.pointerType === "mouse" };
      if (drag.on) { frameEl.setPointerCapture(e.pointerId); frameEl.classList.add("dragging"); setPos(xToPos(e.clientX, drag.rect)); used(); }
    });
    frameEl.addEventListener("pointermove", e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.on) {
        const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
        if (dy > 10 && dy > dx) { drag = null; return; }
        if (dx < 6) return;
        drag.on = true; frameEl.classList.add("dragging"); used();
        try { frameEl.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      }
      setPos(xToPos(e.clientX, drag.rect));
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.type === "pointerup" && !drag.on) { tween(xToPos(e.clientX, drag.rect), 450); used(); }   // a tap moves the line there
      drag = null;
      frameEl.classList.remove("dragging");
    };
    frameEl.addEventListener("pointerup", end);
    frameEl.addEventListener("pointercancel", end);
    range.addEventListener("input", () => { cancelAnimationFrame(tw); touched = true; setPos(+range.value); used(); });

    // the first time it is seen, the line moves by itself to show that it can be dragged
    const peek = () => {
      if (touched || reduce) return;
      const seq = [[74, 700], [26, 900], [50, 700]];
      let k = 0;
      const next = () => { if (touched || k >= seq.length) return; const [to, d] = seq[k++]; tween(to, d, () => setTimeout(next, 90)); };
      next();
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.disconnect();
        R.forEach(r => [r.before, r.after].forEach(src => { const im = new Image(); im.src = src; }));   // the other tabs open instantly
        setTimeout(peek, 750);
      }), { threshold: 0.6 });
      io.observe(frameEl);
    }
  }

  /* ----- photo galleries: swipe, counter, progress line, slow auto-advance while visible ----- */
  function initGalleries() {
    $$(".gal").forEach(g => {
      const track = $(".gal-track", g), figs = $$("figure", track), n = figs.length;
      if (n < 2) return;
      const count = $(".gal-count b", g), bar = $(".gal-bar", g);
      let idx = 0, visible = false, hover = false, timer = 0, raf = 0;
      const stepW = () => (figs[1].offsetLeft - figs[0].offsetLeft) || track.clientWidth;
      const update = () => {
        raf = 0;
        const sl = track.scrollLeft, max = track.scrollWidth - track.clientWidth;
        const i = sl >= max - 4 ? n - 1 : clamp(Math.round(sl / stepW()), 0, n - 1);
        if (i !== idx) { idx = i; count.textContent = pad2(i + 1); }
        bar.style.setProperty("--gp", ((idx + 1) / n).toFixed(3));
        if (!reduce) {   // each photo glides a little inside its frame
          const w = track.clientWidth || 1, x0 = figs[0].offsetLeft;
          figs.forEach(f => {
            const off = clamp((f.offsetLeft - x0 - sl) / w, -1, 1);
            f.firstElementChild.style.transform = `translate3d(${(off * -5).toFixed(2)}%,0,0)`;
          });
        }
      };
      const go = i => {
        const max = track.scrollWidth - track.clientWidth;
        track.scrollTo({ left: Math.min(((i + n) % n) * stepW(), max), behavior: smooth });
      };
      const schedule = (ms = 4500) => {
        clearTimeout(timer);
        if (reduce || !visible) return;
        timer = setTimeout(() => {
          if (visible && !hover && !document.hidden) go(idx >= n - 1 ? 0 : idx + 1);
          schedule();
        }, ms);
      };
      track.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
      ["pointerdown", "touchstart", "wheel", "keydown"].forEach(t => track.addEventListener(t, () => schedule(9000), { passive: true }));
      $$(".gal-arrows button", g).forEach(b => b.addEventListener("click", () => { go(idx + Number(b.dataset.dir)); schedule(9000); }));
      if (finePointer) {
        g.addEventListener("mouseenter", () => { hover = true; });
        g.addEventListener("mouseleave", () => { hover = false; });
      }
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => entries.forEach(en => {
          visible = en.isIntersecting;
          if (visible) schedule(); else clearTimeout(timer);
        }), { threshold: 0.55 }).observe(track);
      }
      update();
      onResize.push(update);
    });
  }

  /* ----- small cards with two photos: gentle cross-fade while visible ----- */
  function initMinis() {
    const boxes = $$(".mini-img").filter(m => m.children.length > 1);
    if (!boxes.length || reduce || !("IntersectionObserver" in window)) return;
    const seen = new Set();
    const io = new IntersectionObserver(entries => entries.forEach(en => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target))), { threshold: 0.4 });
    boxes.forEach(b => io.observe(b));
    setInterval(() => seen.forEach(b => {
      const imgs = Array.from(b.children), i = imgs.findIndex(x => x.classList.contains("on"));
      imgs[Math.max(i, 0)].classList.remove("on");
      imgs[(i + 1) % imgs.length].classList.add("on");
    }), 3400);
  }

  /* ----- "Read more" in the treatments ----- */
  function initMore() {
    document.addEventListener("click", e => {
      const b = e.target.closest(".more-btn");
      if (!b) return;
      const box = document.getElementById(b.getAttribute("aria-controls"));
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open);
      box.classList.toggle("open", open);
      $("span", b).textContent = open ? "Show less" : "Read more";
      setTimeout(requestFrame, 650);
    });
  }

  /* ----- accordions (aftercare, FAQ): one open at a time ----- */
  function setAcc(acc, open) {
    acc.classList.toggle("open", open);
    $(".acc-q", acc).setAttribute("aria-expanded", open);
    $(".collapse", acc).classList.toggle("open", open);
  }
  function initAccordions() {
    $$(".acc-list").forEach(list => list.addEventListener("click", e => {
      const q = e.target.closest(".acc-q");
      if (!q) return;
      const acc = q.closest(".acc"), open = !acc.classList.contains("open");
      $$(".acc.open", list).forEach(a => { if (a !== acc) setAcc(a, false); });
      setAcc(acc, open);
      setTimeout(() => {   // if closing the one above pushed this question out of sight, bring it back
        if (open) { const top = q.getBoundingClientRect().top; if (top < 70) window.scrollBy({ top: top - 96, behavior: smooth }); }
        requestFrame();
      }, 640);
    }));
  }

  /* ----- treatment categories: sticky tabs that follow the scroll ----- */
  function initCats() {
    const nav = $("#cats"), wrap = $("#cats-in"), cats = $$(".cat");
    if (cats.length < 2) { nav.remove(); return; }
    wrap.innerHTML = cats.map(c => `<button type="button" data-go="${c.id}">${esc(plain($(".cat-label", c).innerHTML))}</button>`).join("") +
      `<span class="seg-pill" aria-hidden="true"></span>`;
    const btns = $$("button", wrap);
    let cur = -1, lock = 0, want = 0, target = -1;
    const set = (i, instant) => {
      if (i === cur && !instant) return;
      cur = i;
      btns.forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      movePill(wrap, btns[i], instant);
      if (wrap.scrollWidth > wrap.clientWidth + 2) wrap.scrollTo({ left: btns[i].offsetLeft - (wrap.clientWidth - btns[i].offsetWidth) / 2, behavior: instant ? "auto" : smooth });
    };
    wrap.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      target = btns.indexOf(b);
      lock = performance.now() + 2500;      // the tab stays put while the page glides to its category
      set(target);
      document.getElementById(b.dataset.go).scrollIntoView({ behavior: smooth, block: "start" });
    });
    onResize.push(() => movePill(wrap, btns[Math.max(cur, 0)], true));
    set(0, true);
    parts.push({
      read() { want = 0; cats.forEach((c, i) => { if (c.getBoundingClientRect().top <= 210) want = i; }); },
      write() {
        if (lock && (want === target || performance.now() > lock)) lock = 0;
        if (!lock) set(want);
      }
    });
  }

  /* ----- full-screen menu (phone) ----- */
  function initMenu() {
    const btn = $("#menu-btn"), menu = $("#menu"), word = $(".menu-word", btn);
    $$(".menu-links a", menu).forEach((a, i) => a.style.setProperty("--i", i));
    const set = open => {
      menuOpen = open;
      root.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-hidden", !open);
      word.textContent = open ? "Close" : "Menu";
      requestFrame();
    };
    btn.addEventListener("click", () => set(!menuOpen));
    menu.addEventListener("click", e => {
      const a = e.target.closest("a");
      if (!a) return;
      const hash = a.getAttribute("href") || "", target = hash.length > 1 && hash[0] === "#" ? document.getElementById(hash.slice(1)) : null;
      set(false);
      if (!target) return;
      e.preventDefault();     // the page jumps behind the closing curtain instead of scrolling through every section
      target.scrollIntoView({ behavior: "instant", block: "start" });
      if (history.replaceState) history.replaceState(null, "", hash);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) { set(false); btn.focus(); } });
    const wide = matchMedia("(min-width: 1000px)");
    if (wide.addEventListener) wide.addEventListener("change", ev => { if (ev.matches && menuOpen) set(false); });
  }

  /* ----- buttons: ripple from the finger, tiny vibration (Android), magnetic pull with a mouse ----- */
  function initButtons() {
    document.addEventListener("pointerdown", e => {
      const b = e.target.closest(".btn, .dock-btn");
      if (!b || reduce) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.4;
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      b.appendChild(s);
      setTimeout(() => s.remove(), 800);
    }, { passive: true });
    document.addEventListener("click", e => {
      if (navigator.vibrate && e.target.closest('a[href^="https://wa.me/"]')) { try { navigator.vibrate(12); } catch (_) { /* ignore */ } }
    });
    if (finePointer && !reduce) {
      $$(".btn-xl, .dock-btn").forEach(b => {
        b.addEventListener("pointermove", e => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`;
        });
        b.addEventListener("pointerleave", () => { b.style.translate = ""; });
      });
    }
  }

  /* ----- header: glass after the photo, hides when scrolling down, dark or light text, reading progress ----- */
  function headerPart() {
    const hdr = $("#hdr"), bar = $(".hdr-progress i", hdr), meta = $('meta[name="theme-color"]');
    const themed = $$("[data-theme]");
    let lastY = window.scrollY, down = 0, up = 0, theme = "dark", maxY = 1, hidden = false;
    const setHidden = h => { if (h === hidden) return; hidden = h; hdr.classList.toggle("hide", h); root.classList.toggle("hdr-hidden", h); };
    parts.push({
      read(st) {
        maxY = Math.max(1, root.scrollHeight - st.vh);
        let t = "dark";
        for (const el of themed) {
          if (el.hidden) continue;
          const r = el.getBoundingClientRect();
          if (r.top <= 30 && r.bottom > 30) t = el.dataset.theme;   // the later sheet sits on top
        }
        theme = t;
      },
      write(st) {
        const y = st.y, dy = y - lastY;
        lastY = y;
        if (dy > 0) { down += dy; up = 0; } else if (dy < 0) { up -= dy; down = 0; }
        if (menuOpen || y < 120) setHidden(false);
        else if (down > 40) setHidden(true);
        else if (up > 24) setHidden(false);
        hdr.classList.toggle("solid", y > 20);
        const light = theme === "light";
        if (light !== hdr.classList.contains("on-light")) {
          hdr.classList.toggle("on-light", light);
          if (meta) meta.content = light ? "#f4efe8" : "#1b1512";
        }
        bar.style.setProperty("--p", clamp(y / maxY, 0, 1).toFixed(4));
      }
    });
  }

  /* ----- the ticker speeds up while the page scrolls ----- */
  function tickerPart() {
    const track = $("#ticker");
    if (reduce || !track || !track.getAnimations) return;
    let anim = null, rate = 1, lastY = window.scrollY, raf = 0;
    const apply = () => {
      anim = anim || track.getAnimations()[0] || null;
      if (anim) { if (anim.updatePlaybackRate) anim.updatePlaybackRate(rate); else anim.playbackRate = rate; }
    };
    const decay = () => {
      rate = 1 + (rate - 1) * 0.93;
      if (rate < 1.02) rate = 1;
      apply();
      raf = rate > 1 ? requestAnimationFrame(decay) : 0;
    };
    parts.push({
      write(st) {
        const v = Math.abs(st.y - lastY);
        lastY = st.y;
        rate = Math.max(rate, 1 + Math.min(v * 0.25, 4));
        if (!raf) raf = requestAnimationFrame(decay);
      }
    });
  }

  /* ----- the quote lights up word by word ----- */
  function quotePart() {
    const q = $("#about-quote");
    const words = q ? $$(".qw", q) : [];
    if (!words.length) return;
    let lit = -1, want = 0;
    parts.push({
      read(st) {
        if (reduce) { want = words.length; return; }
        const r = q.getBoundingClientRect();
        want = Math.round(clamp((st.vh * 0.88 - r.top) / (r.height + st.vh * 0.38), 0, 1) * words.length);
      },
      write() {
        if (want === lit) return;
        lit = want;
        words.forEach((w, i) => w.classList.toggle("lit", i < lit));
      }
    });
  }

  /* ----- the appointment timeline fills as you read ----- */
  function stepsPart() {
    const ol = $("#steps"), fill = $("#steps-fill"), items = $$(".step", ol);
    if (!items.length) return;
    let p = 0, h = 1, tops = [];
    parts.push({
      read(st) {
        const r = ol.getBoundingClientRect();
        h = r.height || 1;
        p = clamp((st.vh * 0.62 - r.top) / h, 0, 1);
        tops = items.map(s => s.offsetTop);
      },
      write() {
        fill.style.setProperty("--sp", p.toFixed(4));
        items.forEach((s, i) => s.classList.toggle("lit", tops[i] + 14 <= p * h));
      }
    });
  }

  /* ----- depth: the portrait drifts slower than the page, the photo in "About" glides inside its frame ----- */
  function parallaxPart() {
    if (reduce) return;
    const els = $$("[data-parallax]").map(el => ({ el, f: parseFloat(el.dataset.parallax) || 0.08, box: el.parentElement, v: 0, on: false }));
    const media = $(".hero-media"), copy = $(".hero-copy");
    parts.push({
      read(st) {
        els.forEach(o => {
          const r = o.box.getBoundingClientRect();
          o.on = r.bottom > -100 && r.top < st.vh + 100;
          if (o.on) o.v = clamp(-(r.top + r.height / 2 - st.vh / 2) * o.f, -r.height * 0.07, r.height * 0.07);
        });
      },
      write(st) {
        els.forEach(o => { if (o.on) o.el.style.transform = `translate3d(0,${o.v.toFixed(1)}px,0)`; });
        if (st.y <= st.vh * 1.2) {
          media.style.transform = `translate3d(0,${(st.y * 0.28).toFixed(1)}px,0)`;
          copy.style.opacity = (1 - clamp(st.y / (st.vh * 0.7), 0, 1)).toFixed(3);
        }
      }
    });
  }

  /* ----- the green booking bar: appears after the photo, its text and message follow the section being read ----- */
  function dockPart() {
    const dock = $("#dock"), btn = $("#dock-btn"), label = $("#dock-label");
    const hero = $(".hero"), book = $("#book"), foot = $(".foot");
    const targets = $$(".svc[data-book]").concat($$("section[data-book]"));   // a treatment wins over its section
    const inline = $$(".svc-foot .btn");    // the bar steps aside while a treatment's own booking button is on screen
    let show = false, on = false, key = "default", cur = null;
    const info = k => {
      if (k === "faq") return { text: "Ask me on WhatsApp", msg: S.whatsappQuestion };
      const s = (S.services || []).find(x => x.id === k);
      if (s && s.book && s.book.msg) return { text: s.book.dock || s.book.label || "Book on WhatsApp", msg: offerMsg(s.book.msg, offerFor(s.id)) };
      return { text: "Book on WhatsApp", msg: S.whatsappDefault };
    };
    const swap = text => {
      const old = label.lastElementChild;
      if (old && old.textContent === text) return;
      const s = document.createElement("span");
      s.textContent = text;
      if (!on || reduce || !old) { label.textContent = ""; label.appendChild(s); return; }
      s.className = "enter";
      label.appendChild(s);
      s.getBoundingClientRect();
      s.className = "";
      old.className = "out";
      setTimeout(() => old.remove(), 600);
    };
    const setKey = k => {
      cur = k;
      const i = info(k);
      btn.href = wa(i.msg);
      btn.dataset.from = k === "default" ? "floating button" : "floating button · " + k;
      swap(i.text);
    };
    btn.tabIndex = -1;
    dock.setAttribute("aria-hidden", "true");
    parts.push({
      read(st) {
        const vh = st.vh, br = book.getBoundingClientRect();
        const busy = inline.some(b => { const r = b.getBoundingClientRect(); return r.top < vh - 16 && r.bottom > vh * 0.12; });
        show = !menuOpen && !busy && hero.getBoundingClientRect().bottom < vh * 0.45 && !(br.top < vh * 0.82 && br.bottom > 0) && foot.getBoundingClientRect().top > vh - 24;
        const line = vh * 0.55;
        key = "default";
        for (const el of targets) {
          const r = el.getBoundingClientRect();
          if (r.top <= line && r.bottom >= line) { key = el.dataset.book || "default"; break; }
        }
      },
      write() {
        if (key !== cur) setKey(key);
        if (show !== on) {
          on = show;
          dock.classList.toggle("on", on);
          btn.tabIndex = on ? 0 : -1;
          dock.setAttribute("aria-hidden", on ? "false" : "true");
        }
      }
    });
  }

  /* ----- intro (first visit of the session): over a closed eye, a hand holding a microblading pen draws the brow
           hair by hair, the name appears, the curtain lifts. Everything is drawn here, in lines, no image file. ----- */
  function introScene(svg) {
    const f = v => String(Math.round(v * 10) / 10);
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const inOut = t => 0.5 - Math.cos(Math.PI * t) / 2;
    const out3 = t => 1 - Math.pow(1 - t, 3);
    const in3 = t => t * t * t;
    const bz = (P, t) => {
      const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]];
    };
    const cs = getComputedStyle(root), col = (n, d) => cs.getPropertyValue(n).trim() || d;
    const LINE = col("--cream", "#efe6da"), GOLD = col("--champ", "#c9a46a"), BG = col("--esp", "#1b1512"), HAIR = col("--rose-l", "#e2b3a8");

    /* the brow: the same hair strokes as before (same seed), each with its points to follow the blade */
    const LOW = [[40, 98], [120, 80], [235, 64], [336, 88]];   // lower edge of the brow
    const TOP = [[32, 70], [120, 38], [250, 6], [340, 84]];    // upper edge
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const hairs = [];
    const hair = (t, reach) => {
      const b = bz(LOW, t);
      b[1] -= 1 + rnd() * 3;
      const top = bz(TOP, Math.min(1, t + 0.05 + 0.06 * t));     // hairs lean towards the tail
      const k = reach * (0.86 + rnd() * 0.14);
      const e = [b[0] + (top[0] - b[0]) * k, b[1] + (top[1] - b[1]) * k];
      const dx = e[0] - b[0], dy = e[1] - b[1], len = Math.hypot(dx, dy) || 1, bend = len * (0.12 + rnd() * 0.1);
      const c = [(b[0] + e[0]) / 2 + (dy / len) * bend, (b[1] + e[1]) / 2 - (dx / len) * bend];
      const pts = [], acc = [0];
      for (let i = 0; i <= 16; i++) { const s = i / 16, u = 1 - s; pts.push([u * u * b[0] + 2 * u * s * c[0] + s * s * e[0], u * u * b[1] + 2 * u * s * c[1] + s * s * e[1]]); }
      for (let i = 1; i <= 16; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      hairs.push({ t, long: reach === 1, b, e, pts, acc, d: `M${f(b[0])} ${f(b[1])}Q${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])}` });
    };
    for (let i = 0; i < 26; i++) hair(clamp((i + 0.5) / 26 + (rnd() - 0.5) * 0.02, 0, 0.97), 1);
    for (let i = 0; i < 12; i++) hair(0.04 + (i / 12) * 0.7 + rnd() * 0.02, 0.6);
    hairs.sort((a, b) => a.t - b.t);
    const along = (h, p) => {                                    // the point at a share p of a hair's length
      const s = p * h.acc[16];
      let i = 1;
      while (i < 16 && h.acc[i] < s) i++;
      return lerp(h.pts[i - 1], h.pts[i], clamp((s - h.acc[i - 1]) / ((h.acc[i] - h.acc[i - 1]) || 1), 0, 1));
    };

    /* timing (ms): the hand comes in, the pen flicks every other long hair, the others grow in just behind it */
    const IN = 420, DRAW = 72, HOP = 36, CYCLE = DRAW + HOP, OUT = 480, SIZE = 1.3;
    const hero = hairs.filter(h => h.long).filter((h, i) => i % 2 === 0);
    hero.forEach((h, i) => { h.hero = true; h.at = IN + i * CYCLE; });
    const DONE = IN + hero.length * CYCLE - HOP;
    hairs.forEach(h => {
      if (h.hero) return;
      let i = 0;
      while (i < hero.length - 1 && hero[i + 1].t <= h.t) i++;
      h.at = IN + i * CYCLE + DRAW * 0.7 + (h.long ? 20 : 70);
    });

    /* the hand, drawn as seen on screen: blade at 0,0, pen going up-right; fingers are rounded tubes through their joints */
    const spline = (P, n, closed) => {                           // a smooth line through the points (Catmull-Rom)
      const N = P.length, out = [], get = i => (closed ? P[(i + N) % N] : P[clamp(i, 0, N - 1)]);
      for (let i = 0; i < (closed ? N : N - 1); i++) {
        const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
        for (let k = 0; k < n; k++) {
          const t = k / n, t2 = t * t, t3 = t2 * t;
          const c = j => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3);
          out.push([c(0), c(1), i, t]);
        }
      }
      if (!closed) out.push([P[N - 1][0], P[N - 1][1], N - 2, 1]);
      return out;
    };
    const blob = P => "M" + spline(P, 6, true).map(p => f(p[0]) + " " + f(p[1])).join("L") + "Z";
    const tube = (P, R) => {
      const pts = spline(P, 8, false), A = [], B = [];
      pts.forEach((p, k) => {
        const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)];
        const r = R[p[2]] + (R[p[2] + 1] - R[p[2]]) * p[3] * p[3] * (3 - 2 * p[3]);
        let tx = b[0] - a[0], ty = b[1] - a[1];
        const m = Math.hypot(tx, ty) || 1;
        tx /= m; ty /= m;
        A.push(f(p[0] - ty * r) + " " + f(p[1] + tx * r));
        B.unshift(f(p[0] + ty * r) + " " + f(p[1] - tx * r));
      });
      const r0 = f(R[0]), r1 = f(R[R.length - 1]);
      return `M${A.join("L")}A${r1} ${r1} 0 0 0 ${B.join("L")}A${r0} ${r0} 0 0 0 ${A[0]}Z`;
    };
    const back = [                                               // behind the pen: back of the hand, index finger, middle finger
      blob([[58, -66], [95, -72], [140, -70], [178, -58], [186, -22], [146, -8], [104, -2], [72, 2], [50, -12], [46, -44]]),
      tube([[7.4, -31.5], [11.2, -41.9], [14.9, -52.2], [16.1, -64.7], [17.2, -77.1], [37, -69.9], [56.7, -62.7]], [6.1, 6.3, 6.5, 6.9, 7.3, 8, 8.8]),
      tube([[22, -11.4], [35.6, -26.4], [59.5, -29.1], [73.4, -52.4]], [6.2, 6.8, 7.6, 8.6])
    ];
    const thumb = tube([[24, -42], [44, -38.5], [66, -34], [100, -48], [140, -58]], [8.6, 9, 10.6, 13.5, 16]);   // in front of the pen
    let knurl = "";
    for (let x = 24; x < 79; x += 3.2) knurl += `M${f(x)} -5l2.6 10`;
    // each shape twice: a wide outline, then a fill on top, so only the outer contour of the hand shows
    const handSvg =
      `<defs>` +
        `<radialGradient id="intro-fg" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(28 -45) rotate(-55) scale(150 85)"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>` +
        `<mask id="intro-fm" maskUnits="userSpaceOnUse" x="-60" y="-260" width="320" height="300"><rect x="-60" y="-260" width="320" height="300" fill="url(#intro-fg)"/></mask>` +
        `<g id="intro-hb">${back.map(d => `<path d="${d}"/>`).join("")}</g>` +
        `<path id="intro-ht" d="${thumb}"/>` +
      `</defs>` +
      `<g mask="url(#intro-fm)" stroke-linejoin="round" stroke-linecap="round">` +
        `<use href="#intro-hb" fill="none" stroke="${LINE}" stroke-opacity=".88" stroke-width="2.6"/><use href="#intro-hb" fill="${BG}"/>` +
        `<g fill="${BG}" stroke="${GOLD}" stroke-width="1.2" transform="rotate(-55)">` +   // the microblading pen
          `<path d="M78 -4.5H247A4.5 4.5 0 0 1 247 4.5H78Z"/>` +
          `<rect x="22" y="-5" width="58" height="10" rx="1.6"/>` +
          `<path d="M16 -4.2H22V4.2H16Z"/>` +
          `<path d="M16 -3.4L5 -1.4V1.4L16 3.4Z"/>` +
          `<path d="M5.4 -1.7L-.5 .3L.4 1.6L5.4 1.7Z" fill="${GOLD}"/>` +
          `<path d="${knurl}" stroke-width=".6" opacity=".55"/>` +
          `<path d="M84 -2.1H240" stroke-width=".8" opacity=".35"/>` +
        `</g>` +
        `<use href="#intro-ht" fill="none" stroke="${LINE}" stroke-opacity=".88" stroke-width="2.6"/><use href="#intro-ht" fill="${BG}"/>` +
        `<path d="M20 -45.8C21 -50.6 29.6 -52 33.6 -48.2M3.1 -32C3.6 -35.6 4.6 -38.8 6.1 -41.5" fill="none" stroke="${LINE}" stroke-width="1" opacity=".8"/>` +   // nails
      `</g>`;

    /* a closed eye under the brow, as when the client lies down */
    const lid = [[92, 147], [140, 171], [236, 173], [292, 139]];
    let lashes = "";
    for (let i = 0; i < 11; i++) {
      const t = 0.2 + i * 0.075, p = bz(lid, t), q = bz(lid, t + 0.01);
      const m = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, tx = (q[0] - p[0]) / m, ty = (q[1] - p[1]) / m;
      const L = 7 + i * 0.9, lean = 0.25 + i * 0.05;
      lashes += `M${f(p[0])} ${f(p[1])}Q${f(p[0] - ty * L * 0.6)} ${f(p[1] + tx * L * 0.6)} ${f(p[0] + (tx * lean - ty) * L)} ${f(p[1] + (tx + ty * lean) * L)}`;
    }

    svg.innerHTML =
      `<g fill="none" stroke="${LINE}" stroke-linecap="round">` +
        `<path class="intro-eye" pathLength="1" stroke-width="1.3" d="M92 147C140 171 236 173 292 139"/>` +
        `<path class="intro-eye" pathLength="1" stroke-width="1" opacity=".55" d="M104 126C158 112 238 111 284 123"/>` +
        `<path class="intro-eye" pathLength="1" stroke-width="1" d="${lashes}"/>` +
      `</g>` +
      `<g fill="none" stroke="${HAIR}" stroke-width="1.5" stroke-linecap="round">` +
        hairs.map(h => `<path class="intro-hair" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" visibility="hidden" d="${h.d}"/>`).join("") +
      `</g>` +
      `<g class="intro-hand" opacity="0">${handSvg}</g>`;
    const eyeEls = svg.querySelectorAll(".intro-eye"), hairEls = svg.querySelectorAll(".intro-hair"), handEl = svg.querySelector(".intro-hand");
    const AX = [0.574, -0.819];                                  // the pen's direction on screen
    const last = hero[hero.length - 1];

    function at(T) {
      eyeEls.forEach((p, i) => {                                 // the eye draws itself while the hand comes in
        const k = out3(clamp((T - i * 90) / 520, 0, 1));
        p.setAttribute("stroke-dasharray", "1");
        p.setAttribute("stroke-dashoffset", (1 - k).toFixed(3));
        p.setAttribute("visibility", k > 0 ? "visible" : "hidden");
      });
      hairs.forEach((h, i) => {
        const k = h.hero ? inOut(clamp((T - h.at) / DRAW, 0, 1)) : out3(clamp((T - h.at) / 300, 0, 1));
        hairEls[i].setAttribute("stroke-dashoffset", (1 - k).toFixed(3));
        hairEls[i].setAttribute("visibility", k > 0 ? "visible" : "hidden");   // a dash of length 0 would still show a dot
      });
      let tip, rot = 0, lift = 0, op = 1;
      if (T < IN) {                                              // the hand glides in
        const k = out3(clamp(T / IN, 0, 1));
        tip = lerp([hero[0].b[0] + 190, hero[0].b[1] - 240], hero[0].b, k);
        rot = -8 * (1 - k);
        op = clamp(T / 180, 0, 1);
      } else if (T < DONE) {                                     // flick a hair, lift, move to the next one
        const i = Math.min(hero.length - 1, Math.floor((T - IN) / CYCLE)), u = T - IN - i * CYCLE;
        if (u < DRAW || i === hero.length - 1) {
          const p = inOut(clamp(u / DRAW, 0, 1));
          tip = along(hero[i], p);
          rot = 3 * (p - 0.5);
        } else {
          const v = (u - DRAW) / HOP;
          tip = lerp(hero[i].e, hero[i + 1].b, inOut(v));
          lift = Math.sin(Math.PI * v);
          rot = 1.5 - 3 * inOut(v);
        }
      } else {                                                   // the hand leaves
        const k = clamp((T - DONE) / OUT, 0, 1);
        tip = lerp(last.e, [last.e[0] + 200, last.e[1] - 240], in3(k));
        rot = 7 * k;
        op = 1 - clamp((k - 0.35) / 0.65, 0, 1);
      }
      handEl.setAttribute("transform", `translate(${f(tip[0] + AX[0] * 7 * lift)} ${f(tip[1] + AX[1] * 7 * lift)}) rotate(${f(rot)}) scale(${(SIZE * (1 + 0.03 * lift)).toFixed(3)})`);
      handEl.setAttribute("opacity", op.toFixed(2));
    }
    return { at, name: IN + (DONE - IN) * 0.6, curtain: DONE + 200, end: DONE + OUT };
  }

  function runIntro(done) {
    const el = $("#intro");
    if (!el || !root.classList.contains("intro-on")) { done(); return; }
    const scene = introScene($("#intro-brow"));
    let over = false, t0 = 0;
    const finish = () => {
      if (over) return;
      over = true;
      el.classList.add("out");
      done();
      setTimeout(() => { root.classList.remove("intro-on"); el.remove(); }, 1050);
    };
    const tick = now => {
      if (!t0) t0 = now;
      const T = now - t0;
      scene.at(T);
      if (T >= scene.name) el.classList.add("named");
      if (T >= scene.curtain) finish();
      if (T < scene.end && el.isConnected) requestAnimationFrame(tick);
    };
    scene.at(0);
    requestAnimationFrame(tick);
    setTimeout(finish, scene.curtain + 700);                     // safety: if frames are paused, open the curtain anyway
    el.addEventListener("pointerdown", finish, { once: true });  // a tap skips it
  }

  /* ----- visits and WhatsApp clicks: only on the real site (https), never when opened from the Mac ----- */
  function analytics() {
    if (location.protocol !== "https:") return;
    const an = S.analytics || {};
    if (an.umami) {
      const sc = document.createElement("script");
      sc.defer = true; sc.src = "https://cloud.umami.is/script.js"; sc.dataset.websiteId = an.umami;
      document.head.appendChild(sc);
    }
    if (an.ga4) {
      const sc = document.createElement("script");
      sc.async = true; sc.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(an.ga4);
      document.head.appendChild(sc);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", an.ga4);
    }
    if (!an.umami && !an.ga4) return;
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="https://wa.me/"]');
      if (!a) return;
      const box = a.closest(".svc, .mini");
      const from = a.dataset.from || (box ? box.id : "page");
      if (window.umami) window.umami.track("whatsapp-click", { from });
      if (window.gtag && an.ga4) window.gtag("event", "whatsapp_click", { from });
    });
  }

  /* =====================================================================================================
     5. START
     ===================================================================================================== */
  function boot() {
    fillCommon();
    renderOffer(); renderTicker(); renderAbout(); renderTreatments(); renderSteps(); renderPrices(); renderAccordions(); renderReviews(); faqSchema();
    splitText();
    initResults(); initGalleries(); initMinis(); initMore(); initAccordions(); initCats(); initMenu(); initButtons();
    headerPart(); tickerPart(); quotePart(); stepsPart(); parallaxPart(); dockPart();
    initReveals();
    analytics();
    root.classList.add("booted");

    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", () => { onResize.forEach(fn => fn()); requestFrame(); });
    window.addEventListener("load", requestFrame);
    window.addEventListener("pageshow", requestFrame);
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(() => { onResize.forEach(fn => fn()); requestFrame(); });
    frame();

    // the headline waits for its font (at most 0.6 s) so the lines rise in their final shape
    const fontsOrTimeout = Promise.race([fonts, new Promise(r => setTimeout(r, 600))]);
    runIntro(() => {
      fontsOrTimeout.then(() => nextFrame(() => root.classList.add("ready")));
      setTimeout(() => root.classList.add("ready"), 1500);   // safety: if frames are paused, show the headline anyway
    });
  }

  try { boot(); } catch (err) {
    console.error(err);
    root.classList.remove("intro-on");
    root.classList.add("ready");
  }
})();
