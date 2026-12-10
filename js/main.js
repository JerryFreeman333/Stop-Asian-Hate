/* 我们记得 · 交互脚本 */
(function () {
  "use strict";

  var D = window.MEMORIAL;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ═════════ 多语言 ═════════ */
  var I18N = window.MEMORIAL_I18N;
  var LANG = I18N.current();
  var JS = I18N.js();
  function t(key, vars) {
    var str = JS[key];
    if (str == null) str = I18N.zhJS[key];
    if (str == null) return key;
    if (vars) str = String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return str;
  }
  function fmtDate(iso) {
    var p = iso.split("-");
    try {
      return new Intl.DateTimeFormat(I18N.locale(), { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])));
    } catch (e) {
      return p[0] + "-" + p[1] + "-" + p[2];
    }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ───────── 开场 ───────── */
  var intro = $("#intro");
  var lines = $$(".intro__line");
  var introTimers = [];
  var introFinished = false;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    introTimers.forEach(clearTimeout);
    intro.classList.add("is-done");
    intro.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-intro");
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    setTimeout(function () { document.body.classList.add("is-ready"); }, 300);
  }

  function runIntro() {
    var seen = false;
    try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
    if (seen || reduceMotion || location.hash) {
      intro.style.transition = "none";
      finishIntro();
      return;
    }
    var t = 600, per = 2300;
    lines.forEach(function (line, i) {
      var isLast = i === lines.length - 1;
      introTimers.push(setTimeout(function () { line.classList.add("is-on"); }, t));
      if (!isLast) {
        introTimers.push(setTimeout(function () { line.classList.remove("is-on"); line.classList.add("is-off"); }, t + per - 500));
        t += per;
      } else {
        introTimers.push(setTimeout(finishIntro, t + 3200));
      }
    });
  }
  $("#introSkip").addEventListener("click", finishIntro);
  document.addEventListener("keydown", function (e) {
    if (!introFinished && (e.key === "Escape" || e.key === " " || e.key === "Enter")) { e.preventDefault(); finishIntro(); }
  });
  runIntro();

  /* ───────── 导航与进度 ───────── */
  var nav = $("#nav"), progress = $("#progress"), hero = $("#hero");
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-visible", y > hero.offsetHeight * 0.6);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ───────── 滚动显现 ───────── */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  function observeReveals(root) { $$(".reveal:not(.is-in)", root).forEach(function (el) { io.observe(el); }); }

  /* ───────── 九天 ───────── */
  var nineWrap = $("#nineDays");
  var nineDates = ["11.26", "11.27", "11.28", "11.29", "11.30", "12.01", "12.02", "12.03", "12.04"];
  nineDates.forEach(function (d, i) {
    var el = document.createElement("div");
    el.className = "day";
    el.innerHTML = '<span class="day__light"></span><span class="day__date">' + d + '</span><span class="day__n">' + esc(t("days")[i]) + "</span>";
    nineWrap.appendChild(el);
  });
  var nineDone = false;
  new IntersectionObserver(function (entries, obs) {
    if (!entries[0].isIntersecting || nineDone) return;
    nineDone = true; obs.disconnect();
    var days = $$(".day", nineWrap);
    var step = reduceMotion ? 0 : 650;
    days.forEach(function (d, i) { setTimeout(function () { d.classList.add("is-lit"); }, 400 + i * step); });
    var end = 400 + days.length * step + 3200;
    setTimeout(function () {
      days.forEach(function (d) { d.classList.add("is-out"); });
    }, end);
    setTimeout(function () { $("#nineEnd").classList.add("is-in"); }, end + 1600);
  }, { threshold: 0.45 }).observe($("#nine"));

  /* ═════════ 案件库：时间之河 + 名册 ═════════ */
  var victims = D.victims.slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
  var byId = {};
  victims.forEach(function (v) { byId[v.id] = v; });

  function ageText(v) { return v.age ? t("age", { n: v.age }) : (v.ageText || ""); }
  function dateText(v) { return v.dateText || fmtDate(v.date); }
  function fmtRowDate(dt, iso) {
    if (!dt) return iso.slice(5).replace("-", ".");
    var rng = dt.match(/\d{4}\s*[–—~〜-]\s*\d{4}/);
    if (rng) return rng[0].replace(/\s+/g, "");
    var s = dt
      .replace(/(?:^|\s)(?:de|en|em|in|of|tahun|عام|سنة)\s+\d{4}(?:\b|$)/gi, " ")
      .replace(/\d{4}\s*(?:года|годы|год|г\.?|年|년)?/gi, " ")
      .replace(/\s+/g, " ")
      .replace(/^[\s,،·–—~〜-]+|[\s,،·–—~〜-]+$/g, "");
    return s || "—";
  }
  function openVictim(v) {
    if (v.link) {
      var t = $(v.link);
      if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    openModal(v);
  }

  /* —— 时间之河 —— */
  var LANES = [
    { key: "main", name: t("lanes")[0] },
    { key: "asianface", name: t("lanes")[1] },
    { key: "region", name: t("lanes")[2] },
    { key: "watch", name: t("lanes")[3] }
  ];
  var laneOf = function (v) { return v.section === "featured" ? 0 : LANES.map(function (l) { return l.key; }).indexOf(v.section); };
  var T0 = Date.UTC(2018, 0, 1), T1 = Date.UTC(2027, 0, 1);
  function xPct(iso) {
    var p = iso.split("-");
    return ((Date.UTC(+p[0], +p[1] - 1, +p[2]) - T0) / (T1 - T0)) * 100;
  }
  $("#river").setAttribute("dir", "ltr");
  var track = $("#riverTrack"), lanesEl = $("#riverLanes"), tip = $("#riverTip"), riverScroll = $("#riverScroll");
  var LANE_H = 64;

  LANES.forEach(function (l, i) {
    var row = document.createElement("div");
    row.className = "lane";
    row.style.top = i * LANE_H + "px";
    row.innerHTML = "<span>" + t("lanesHTML")[i] + "</span>";
    lanesEl.appendChild(row);
    var band = document.createElement("div");
    band.className = "river__band";
    band.style.top = i * LANE_H + "px";
    band.innerHTML = "<span>" + esc(l.name) + "</span>";
    track.appendChild(band);
  });
  for (var yr = 2018; yr <= 2026; yr++) {
    var tick = document.createElement("div");
    tick.className = "river__year";
    tick.style.left = xPct(yr + "-01-01") + "%";
    tick.innerHTML = "<span>" + yr + "</span>";
    track.appendChild(tick);
  }
  (D.markers || []).forEach(function (m, i) {
    var mk = document.createElement("div");
    mk.className = "river__marker river__marker--l" + (m.level || 0) + (m.anchor === "right" ? " river__marker--right" : "");
    mk.style.left = xPct(m.date) + "%";
    mk.innerHTML = "<span>" + esc(m.text) + "</span>";
    track.appendChild(mk);
  });

  // 同一泳道内日期相近的光点错开排列
  var laneLast = {};
  victims.forEach(function (v) {
    var lane = laneOf(v);
    var x = xPct(v.date);
    var stack = laneLast[lane] || [];
    var level = 0;
    stack.forEach(function (s) { if (Math.abs(s.x - x) < 0.7) level = Math.max(level, s.level + 1); });
    stack.push({ x: x, level: level });
    laneLast[lane] = stack;
    var offsets = [0, -14, 14, -26, 26, -7, 7];
    var dy = offsets[level % offsets.length];
    var dx = Math.floor(level / offsets.length) * 0.5;

    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "spark spark--" + (v.label || "featured") + (v.section === "featured" ? " spark--featured" : "") + " spark--" + v.kind;
    dot.style.left = (x + dx) + "%";
    dot.style.top = (lane * LANE_H + LANE_H / 2 + dy) + "px";
    dot.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
    dot.dataset.id = v.id;
    dot.dataset.section = v.section;
    dot.setAttribute("role", "listitem");
    dot.setAttribute("aria-label", v.name + "，" + dateText(v) + "，" + v.place);
    dot.addEventListener("mouseenter", function () { showTip(v, dot); highlight(v.id, true); });
    dot.addEventListener("mouseleave", function () { hideTip(); highlight(v.id, false); });
    dot.addEventListener("focus", function () { showTip(v, dot); });
    dot.addEventListener("blur", hideTip);
    dot.addEventListener("click", function () { openVictim(v); });
    track.appendChild(dot);
  });

  function showTip(v, dot) {
    var r = dot.getBoundingClientRect(), host = $("#river").getBoundingClientRect();
    tip.innerHTML = "<b>" + esc(v.name) + "</b><span>" + esc([ageText(v), dateText(v)].filter(Boolean).join(" · ")) + "</span><span>" + esc(v.place) + "</span>";
    tip.hidden = false;
    var left = r.left - host.left + r.width / 2;
    left = Math.max(110, Math.min(host.width - 110, left));
    tip.style.left = left + "px";
    tip.style.top = (r.top - host.top) + "px";
  }
  function hideTip() { tip.hidden = true; }
  function highlight(id, on) {
    $$('[data-id="' + id + '"]').forEach(function (el) { el.classList.toggle("is-hot", on); });
  }
  // 手机上，时间之河默认滚动到 2020 年
  setTimeout(function () {
    if (window.innerWidth < 760 && riverScroll.scrollWidth > riverScroll.clientWidth) {
      riverScroll.scrollLeft = riverScroll.scrollWidth * 0.2;
    }
  }, 100);

  /* —— 名册 —— */
  var ledger = $("#ledger"), ledgerCount = $("#ledgerCount"), search = $("#ledgerSearch");
  var currentFilter = "all";

  function renderLedger() {
    var q = (search.value || "").trim().toLowerCase();
    var list = victims.filter(function (v) {
      var inSec = currentFilter === "all" || v.section === currentFilter || (v.section === "featured" && currentFilter === "main");
      if (!inSec) return false;
      if (!q) return true;
      return [v.name, v.nameAlt, v.place, v.summary].join(" ").toLowerCase().indexOf(q) !== -1;
    });
    var years = {};
    list.forEach(function (v) { var y = v.date.slice(0, 4); (years[y] = years[y] || []).push(v); });

    var html = "";
    for (var y = 2018; y <= 2026; y++) {
      var rows = years[y];
      if (!rows && (q || currentFilter !== "all")) continue;
      html += '<div class="ledger__year"><div class="ledger__yr">' + y + '</div><div class="ledger__rows">';
      if (!rows) {
        html += '<p class="ledger__empty">' + esc(t("emptyYear")) + "</p>";
      } else {
        rows.forEach(function (v) {
          var d = fmtRowDate(v.dateText, v.date);
          var chip = v.label ? '<span class="chip chip--' + v.label + '">' + esc(D.labels[v.label].mark) + "</span>" : '<span class="chip chip--featured">' + esc(t("featuredChip")) + "</span>";
          html += '<button type="button" class="row row--' + v.kind + (v.section === "featured" ? " row--featured" : "") + '" data-id="' + v.id + '">' +
            '<span class="row__date">' + esc(d) + "</span>" +
            '<span class="row__flame" aria-hidden="true"></span>' +
            '<span class="row__name">' + esc(v.name) + "<em>" + esc([v.nameAlt, ageText(v)].filter(Boolean).join(" · ")) + "</em></span>" +
            '<span class="row__place">' + esc(v.place) + "</span>" +
            '<span class="row__out">' + esc(v.outcome || "") + "</span>" +
            chip + "</button>";
        });
      }
      html += "</div></div>";
    }
    ledger.innerHTML = html || '<p class="ledger__none">' + esc(t("noMatch")) + "</p>";

    var people = list.filter(function (v) { return v.section !== "watch" && v.section !== "featured"; }).length;
    var watch = list.filter(function (v) { return v.section === "watch"; }).length;
    ledgerCount.textContent = t("count", { n: list.length }) + (currentFilter === "all" && !q ? t("countAll", { people: people, watch: watch }) : "");

    $$(".row", ledger).forEach(function (row) {
      var v = byId[row.dataset.id];
      row.addEventListener("click", function () { openVictim(v); });
      row.addEventListener("mouseenter", function () { highlight(v.id, true); });
      row.addEventListener("mouseleave", function () { highlight(v.id, false); });
    });
    // 时间之河同步过滤
    $$(".spark", track).forEach(function (s) {
      var v = byId[s.dataset.id];
      var match = list.indexOf(v) !== -1;
      s.classList.toggle("is-dim", !match);
    });
  }

  function setFilter(f) {
    currentFilter = f;
    $$(".filter").forEach(function (b) {
      var on = b.dataset.filter === f;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    renderLedger();
  }
  $$(".filter").forEach(function (b) { b.addEventListener("click", function () { setFilter(b.dataset.filter); }); });
  search.addEventListener("input", renderLedger);
  renderLedger();

  /* ───────── 弹窗 ───────── */
  var modal = $("#modal"), lastFocus = null;
  function srcHTML(list) {
    return (list || [{ t: t("srcFallback") }]).map(function (s) {
      if (typeof s === "string") return esc(s);
      return s.u ? '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + "</a>" : esc(s.t);
    }).join("；");
  }
  function openModal(v) {
    lastFocus = document.activeElement;
    var ev = v.eventKey ? D.events[v.eventKey] : null;
    $("#modalName").textContent = v.name;
    $("#modalAlt").textContent = [v.nameAlt, ageText(v)].filter(Boolean).join(" · ");
    $("#modalMeta").textContent = [dateText(v), v.place, v.outcome].filter(Boolean).join(" · ");
    var lab = D.labels[v.label];
    $("#modalChip").innerHTML = '<span class="chip chip--' + v.label + '" title="' + esc(lab.desc) + '">' + esc(lab.mark) + "</span>";

    var html = "";
    html += v.detail ? v.detail.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") : "<p>" + esc(v.summary) + "</p>";
    if (ev) {
      html += "<h4>" + esc(ev.title) + "</h4>";
      if (ev.photos) {
        html += '<div class="modal__photos">' + ev.photos.map(function (p) {
          return '<figure><img src="' + esc(p.src) + '" alt="' + esc(p.cap) + '" loading="lazy"><figcaption>' + esc(p.cap) + "</figcaption></figure>";
        }).join("") + "</div>";
        if (ev.photoCredit) html += '<p class="modal__credit">' + esc(ev.photoCredit) + "</p>";
      }
      html += ev.detail.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    }
    if (v.kind === "unnamed") html += "<p>" + esc(t("unnamedNote")) + "</p>";
    $("#modalBody").innerHTML = html;
    $("#modalLegal").textContent = v.legal || (ev && ev.legal) || lab.desc;
    $("#modalSources").innerHTML = srcHTML(v.sources || (ev && ev.sources));

    modal.hidden = false;
    document.body.classList.add("is-modal");
    $(".modal__panel", modal).scrollTop = 0;
    $(".modal__close", modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("is-modal");
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-close]", modal).forEach(function (el) { el.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ───────── 数字 ───────── */
  function countUp(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || "";
    var dur = reduceMotion ? 0 : 2200, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = dur ? Math.min((ts - start) / dur, 1) : 1;
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); counterIO.unobserve(en.target); } });
  }, { threshold: 0.6 });
  $$(".stat__n").forEach(function (el) { counterIO.observe(el); });

  var chart = $("#chart");
  var maxV = Math.max.apply(null, D.fbi.map(function (d) { return d.value; }));
  D.fbi.forEach(function (d) {
    var b = document.createElement("div");
    b.className = "bar" + (d.value === maxV ? " bar--peak" : "");
    b.innerHTML = '<span class="bar__val">' + esc(d.text) + '</span><span class="bar__col" data-h="' + (d.value / maxV) * 82 + '"></span><span class="bar__year">' + d.year + "</span>";
    chart.appendChild(b);
  });
  new IntersectionObserver(function (entries, obs) {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    $$(".bar__col", chart).forEach(function (c, i) {
      setTimeout(function () { c.style.height = c.dataset.h + "%"; }, i * 140);
    });
  }, { threshold: 0.4 }).observe(chart);

  /* ═════════ 守夜：一支蜡烛，一个名字 ═════════ */
  (function vigil() {
    var KEY_LIT = "memorial_vigil_lit", KEY_ANON = "memorial_vigil_anon";
    var HOLD = 3000, CIRC = 2 * Math.PI * 64;
    var section = $("#candle"), namesEl = $("#vigilNames"), anonEl = $("#vigilAnon");
    var candle = $("#vCandle"), ring = $("#ringFg"), flame = $(".vcandle__flame", candle);
    var hint = $("#vigilHint"), caption = $("#vigilCaption"), bar = $("#vigilBar"), countEl = $("#vigilCount");
    var endEl = $("#vigilEnd"), resetBtn = $("#vigilReset");

    var lit = [], anon = 0, selected = null, holding = false, busy = false, t0 = 0, raf = 0, hintTimer = 0;
    try { lit = JSON.parse(localStorage.getItem(KEY_LIT) || "[]"); anon = +localStorage.getItem(KEY_ANON) || 0; } catch (e) {}
    lit = lit.filter(function (id) { return byId[id]; });
    function save() { try { localStorage.setItem(KEY_LIT, JSON.stringify(lit)); localStorage.setItem(KEY_ANON, String(anon)); } catch (e) {} }

    ring.style.strokeDasharray = CIRC;
    ring.style.strokeDashoffset = CIRC;

    // 名字散落在黑暗里
    victims.forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "vname vname--" + v.kind + (v.section === "featured" ? " vname--featured" : "");
      b.dataset.id = v.id;
      b.innerHTML = '<i aria-hidden="true"></i>' + esc(v.name);
      b.setAttribute("aria-label", t("ariaUnlit", { name: v.name }));
      b.addEventListener("click", function () { onNameClick(v, b); });
      namesEl.appendChild(b);
    });

    function nameEl(id) { return $('.vname[data-id="' + id + '"]', namesEl); }
    function isLit(id) { return lit.indexOf(id) !== -1; }

    function setHint(text, temp) {
      clearTimeout(hintTimer);
      hint.textContent = text;
      if (temp) hintTimer = setTimeout(function () { hint.textContent = defaultHint(); }, 2200);
    }
    function defaultHint() {
      if (selected && !isLit(selected)) return t("hintFor", { name: byId[selected].name });
      if (lit.length >= victims.length) return t("hintAnon");
      return lit.length ? t("hintNext") : t("hintStart");
    }

    function onNameClick(v, el) {
      if (isLit(v.id)) { showCaption(v); return; }
      $$(".vname.is-selected", namesEl).forEach(function (n) { n.classList.remove("is-selected"); });
      if (selected === v.id) { selected = null; }
      else { selected = v.id; el.classList.add("is-selected"); }
      setHint(defaultHint());
    }

    function pickTarget() {
      if (selected && !isLit(selected)) return selected;
      if (!isLit("jacky")) return "jacky";
      var rest = victims.filter(function (v) { return !isLit(v.id); });
      if (!rest.length) return null;
      return rest[Math.floor(Math.random() * rest.length)].id;
    }

    function render() {
      $$(".vname", namesEl).forEach(function (n) {
        var on = isLit(n.dataset.id);
        n.classList.toggle("is-lit", on);
        n.setAttribute("aria-label", t(on ? "ariaLit" : "ariaUnlit", { name: byId[n.dataset.id].name }));
      });
      var ratio = lit.length / victims.length;
      section.style.setProperty("--glow", ratio.toFixed(3));
      bar.style.width = (ratio * 100).toFixed(1) + "%";
      countEl.textContent = lit.length
        ? t("litCount", { n: lit.length, total: victims.length }) + (anon ? t("litAnon", { anon: anon }) : "")
        : t("litNone");
      endEl.hidden = lit.length < victims.length;
    }

    function addAnon(animate) {
      var s = document.createElement("span");
      s.className = "anon" + (animate ? " is-new" : "");
      s.style.left = (3 + Math.random() * 94) + "%";
      s.style.top = (4 + Math.random() * 92) + "%";
      s.style.animationDelay = animate ? "0s, 0s" : (Math.random() * 4).toFixed(2) + "s, 0s";
      anonEl.appendChild(s);
      while (anonEl.children.length > 240) anonEl.removeChild(anonEl.firstChild);
    }

    function showCaption(v, fresh) {
      var meta = [ageText(v), dateText(v), v.place].filter(Boolean).join(" · ");
      caption.innerHTML =
        '<p class="cap__lead">' + esc(fresh ? t("capFresh") : t("capAgain")) + "</p>" +
        '<p class="cap__name">' + esc(v.name) + "</p>" +
        '<p class="cap__meta">' + esc(meta) + "</p>" +
        '<p class="cap__sum">' + esc(v.summary) + "</p>" +
        '<button type="button" class="cap__more"></button>';
      $(".cap__more", caption).textContent = v.section === "featured" ? t("backToHim") : t("readStory");
      $(".cap__more", caption).addEventListener("click", function () { openVictim(v); });
      caption.classList.remove("is-in");
      void caption.offsetWidth;
      caption.classList.add("is-in");
    }
    function showAnonCaption() {
      caption.innerHTML = '<p class="cap__lead">' + esc(t("capAnonLead")) + '</p><p class="cap__name cap__name--anon">' + esc(t("capAnonName")) + "</p>" +
        '<p class="cap__sum">' + esc(t("capAnonSum")) + "</p>";
      caption.classList.remove("is-in"); void caption.offsetWidth; caption.classList.add("is-in");
    }

    function fly(toEl, done) {
      if (reduceMotion || !toEl || !Element.prototype.animate) { done(); return; }
      var a = flame.getBoundingClientRect(), b = toEl.getBoundingClientRect();
      var x0 = a.left + a.width / 2, y0 = a.top + a.height * 0.35;
      var x1 = b.left + 10, y1 = b.top + b.height / 2;
      var e = document.createElement("span");
      e.className = "ember";
      e.style.left = x0 + "px"; e.style.top = y0 + "px";
      document.body.appendChild(e);
      var dx = x1 - x0, dy = y1 - y0;
      var anim = e.animate([
        { transform: "translate(-50%,-50%) translate(0,0) scale(1)", opacity: 1 },
        { transform: "translate(-50%,-50%) translate(" + dx * 0.35 + "px," + (dy * 0.5 - 90) + "px) scale(1.4)", opacity: 1, offset: 0.45 },
        { transform: "translate(-50%,-50%) translate(" + dx + "px," + dy + "px) scale(.5)", opacity: 0.9 }
      ], { duration: 1500, easing: "cubic-bezier(.45,0,.25,1)" });
      anim.onfinish = function () { e.remove(); done(); };
    }

    function complete() {
      holding = false; busy = true;
      cancelAnimationFrame(raf);
      candle.classList.remove("is-holding");
      candle.classList.add("is-lit");
      section.classList.remove("is-hushed");
      var id = pickTarget();
      setHint("……");
      setTimeout(function () {
        if (!id) {
          anon++; save();
          addAnon(true);
          showAnonCaption();
          finish();
          return;
        }
        var el = nameEl(id);
        fly(el, function () {
          lit.push(id); save();
          if (selected === id) selected = null;
          $$(".vname.is-selected", namesEl).forEach(function (n) { n.classList.remove("is-selected"); });
          el.classList.add("is-arriving");
          setTimeout(function () { el.classList.remove("is-arriving"); }, 1600);
          render();
          showCaption(byId[id], true);
          setHint(defaultHint());
          finish();
        });
      }, 700);
    }
    function finish() {
      render();
      setTimeout(function () {
        candle.classList.remove("is-lit");
        ring.style.transition = "stroke-dashoffset .8s ease";
        ring.style.strokeDashoffset = CIRC;
        busy = false;
        setHint(defaultHint());
      }, 900);
    }

    function tickHold(now) {
      if (!holding) return;
      var p = Math.min((now - t0) / HOLD, 1);
      ring.style.strokeDashoffset = CIRC * (1 - p);
      candle.style.setProperty("--p", p.toFixed(3));
      hint.textContent = t("silence", { n: Math.max(1, Math.ceil((1 - p) * 3)) });
      if (p >= 1) { complete(); return; }
      raf = requestAnimationFrame(tickHold);
    }
    function down(e) {
      if (busy || holding) return;
      if (e && e.cancelable) e.preventDefault();
      holding = true; t0 = performance.now();
      ring.style.transition = "none";
      candle.classList.add("is-holding");
      section.classList.add("is-hushed");
      clearTimeout(hintTimer);
      raf = requestAnimationFrame(tickHold);
    }
    function up() {
      if (!holding) return;
      holding = false;
      cancelAnimationFrame(raf);
      candle.classList.remove("is-holding");
      candle.style.setProperty("--p", 0);
      section.classList.remove("is-hushed");
      ring.style.transition = "stroke-dashoffset .6s ease";
      ring.style.strokeDashoffset = CIRC;
      setHint(t("holdLonger"), true);
    }
    candle.addEventListener("pointerdown", down);
    candle.addEventListener("pointerup", up);
    candle.addEventListener("pointerleave", up);
    candle.addEventListener("pointercancel", up);
    candle.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    candle.addEventListener("keydown", function (e) {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); down(); }
    });
    candle.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") up(); });
    candle.addEventListener("click", function (e) { e.preventDefault(); });

    resetBtn.addEventListener("click", function () {
      if (!window.confirm(t("confirmReset"))) return;
      lit = []; anon = 0; selected = null; save();
      anonEl.innerHTML = ""; caption.innerHTML = "";
      render(); setHint(defaultHint());
    });

    for (var i = 0; i < Math.min(anon, 240); i++) addAnon(false);
    render();
    setHint(defaultHint());
  })();

  /* ───────── 余烬 ───────── */
  var canvas = $("#embers");
  if (!reduceMotion && canvas.getContext) {
    var ctx = canvas.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [];
    function resize() {
      W = canvas.width = window.innerWidth * dpr;
      H = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    }
    function spawn(initial) {
      return {
        x: Math.random() * W,
        y: initial ? Math.random() * H : H + 10,
        r: (Math.random() * 1.3 + 0.4) * dpr,
        vy: (Math.random() * 0.25 + 0.08) * dpr,
        vx: (Math.random() - 0.5) * 0.08 * dpr,
        a: Math.random() * 0.5 + 0.15,
        ph: Math.random() * Math.PI * 2
      };
    }
    resize();
    var N = window.innerWidth < 760 ? 22 : 44;
    for (var i = 0; i < N; i++) parts.push(spawn(true));
    window.addEventListener("resize", resize);
    var running = true;
    document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) requestAnimationFrame(loop); });
    function loop(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy; p.x += p.vx + Math.sin(t / 2400 + p.ph) * 0.12 * dpr;
        if (p.y < -10) parts[i] = p = spawn(false);
        var alpha = p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.ph)) * Math.min(1, p.y / (H * 0.25));
        ctx.beginPath();
        ctx.fillStyle = "rgba(230,175,100," + Math.max(alpha, 0).toFixed(3) + ")";
        ctx.shadowColor = "rgba(230,175,100,.8)";
        ctx.shadowBlur = 6 * dpr;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ───────── 其他 ───────── */
  $("#updated").textContent = fmtDate(D.updated);
  var creditList = $("#credits");
  if (creditList && D.photoCredits) {
    creditList.innerHTML = D.photoCredits.map(function (c) {
      return '<li><a href="' + esc(c.page) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a> — " + esc(c.author) +
        ' · <a href="' + esc(c.licenseUrl) + '" target="_blank" rel="noopener">' + esc(c.license) + "</a></li>";
    }).join("");
  }
  observeReveals(document);
})();
