/* 我们记得 · 多语言与语言选择
 * 加载顺序：data.js → i18n.js →（选择语言、加载语言包）→ main.js
 * 语言包：i18n/<code>.js，内容为 window.I18N_PACKS[code] = { page, js, data }
 */
(function () {
  "use strict";

  var LANGS = [
    { code: "en", label: "English", html: "en", locale: "en-US", tag: "We remember", prompt: "Choose your language", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" },
    { code: "zh", label: "中文", html: "zh-CN", locale: "zh-CN", tag: "我们记得", prompt: "选择语言" },
    { code: "ja", label: "日本語", html: "ja", locale: "ja-JP", tag: "私たちは忘れない", prompt: "言語を選んでください", font: "Noto+Serif+JP:wght@300;400;500;700" },
    { code: "ko", label: "한국어", html: "ko", locale: "ko-KR", tag: "우리는 기억합니다", prompt: "언어를 선택하세요", font: "Noto+Serif+KR:wght@300;400;500;700" },
    { code: "fr", label: "Français", html: "fr", locale: "fr-FR", tag: "Nous nous souvenons", prompt: "Choisissez votre langue", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" },
    { code: "es", label: "Español", html: "es", locale: "es-ES", tag: "Recordamos", prompt: "Elige tu idioma", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" },
    { code: "pt", label: "Português", html: "pt", locale: "pt-BR", tag: "Nós lembramos", prompt: "Escolha o seu idioma", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" },
    { code: "ru", label: "Русский", html: "ru", locale: "ru-RU", tag: "Мы помним", prompt: "Выберите язык", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" },
    { code: "ar", label: "العربية", html: "ar", locale: "ar", tag: "نحن نتذكّر", prompt: "اختر لغتك", dir: "rtl", font: "Noto+Naskh+Arabic:wght@400;500;700" },
    { code: "id", label: "Bahasa Indonesia", html: "id", locale: "id-ID", tag: "Kami mengingat", prompt: "Pilih bahasa Anda", font: "Noto+Serif:ital,wght@0,300;0,400;0,500;0,700;1,300" }
  ];

  // 脚本里用到的中文文案（翻译源）
  var ZH_JS = {
    days: ["第一天", "第二天", "第三天", "第四天", "第五天", "第六天", "第七天", "第八天", "第九天"],
    age: "{n}岁",
    lanes: ["欧美澳新", "亚洲面孔", "东南亚 · 太平洋 · 非洲 · 中亚", "待观察"],
    lanesHTML: ["欧美澳新", "亚洲面孔", "东南亚 · 太平洋<br>非洲 · 中亚", "待观察"],
    emptyYear: "本站还没有收录这一年的案件。这不代表这一年没有伤害。",
    featuredChip: "本站献给他",
    noMatch: "没有找到符合条件的名字。",
    count: "共 {n} 条记录",
    countAll: "：本站献给梁杰财，正式收录 {people} 条，待观察 {watch} 条（不计入统计）",
    srcFallback: "详见资料库",
    unnamedNote: "名字没有出现在公开报道里。我们仍然记下这一天，记下这个人曾经在那里。",
    ariaUnlit: "{name}，尚未被照亮",
    ariaLit: "{name}，已被照亮",
    hintFor: "按住蜡烛，为「{name}」点亮",
    hintAnon: "按住蜡烛，为一位没有留下名字的人",
    hintNext: "再按住一次，为下一个名字",
    hintStart: "按住蜡烛，静默三秒",
    litCount: "你照亮了 {n} / {total} 个名字",
    litAnon: "，以及 {anon} 位没有留下名字的人",
    litNone: "还没有名字被照亮",
    capFresh: "你的烛光，照亮了",
    capAgain: "这个名字已经被照亮",
    backToHim: "回到他的故事 →",
    readStory: "读这个故事 →",
    capAnonLead: "你的烛光，留给了",
    capAnonName: "一位没有留下名字的人",
    capAnonSum: "他们的遭遇没有被报道，没有被统计，甚至没有被说出口。但他们同样存在过。",
    silence: "静默 · {n}",
    holdLonger: "请再停留一会儿。三秒，是我们能为他们做的很小的一件事。",
    confirmReset: "确定让所有烛光熄灭，重新开始吗？",
    langButton: "语言"
  };

  var KEY = "memorial_lang";
  var state = { lang: LANGS[1], pack: null };
  function find(code) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i]; return null; }

  window.I18N_PACKS = window.I18N_PACKS || {};
  window.MEMORIAL_I18N = {
    langs: LANGS,
    zhJS: ZH_JS,
    current: function () { return state.lang.code; },
    locale: function () { return state.lang.locale; },
    js: function () { return (state.pack && state.pack.js) || ZH_JS; }
  };

  /* —— 把语言包应用到页面 —— */
  function applyPage(page) {
    if (!page) return;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var v = page[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
      var v = page[el.getAttribute("data-i18n-html")];
      if (v != null) el.innerHTML = v;
    });
    ["alt", "aria-label", "placeholder"].forEach(function (a) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-" + a + "]"), function (el) {
        var v = page[el.getAttribute("data-i18n-" + a)];
        if (v != null) el.setAttribute(a, v);
      });
    });
    if (page["meta.title"]) document.title = page["meta.title"];
    var md = document.querySelector('meta[name="description"]');
    if (md && page["meta.desc"]) md.setAttribute("content", page["meta.desc"]);
  }

  function applyData(tr) {
    var D = window.MEMORIAL;
    if (!tr || !D) return;
    ["labels", "sections"].forEach(function (k) {
      if (!tr[k]) return;
      Object.keys(tr[k]).forEach(function (id) {
        if (typeof tr[k][id] === "object") Object.assign(D[k][id], tr[k][id]);
        else D[k][id] = tr[k][id];
      });
    });
    var FIELDS = ["name", "nameAlt", "ageText", "dateText", "place", "outcome", "summary", "detail", "legal"];
    (D.victims || []).forEach(function (v) {
      var x = tr.victims && tr.victims[v.id];
      if (!x) return;
      FIELDS.forEach(function (f) { if (x[f] != null && x[f] !== "") v[f] = x[f]; });
      if (x.sources && v.sources) x.sources.forEach(function (st, i) { if (st && v.sources[i]) v.sources[i].t = st; });
    });
    Object.keys(D.events || {}).forEach(function (k) {
      var e = D.events[k], x = tr.events && tr.events[k];
      if (!x) return;
      ["title", "detail", "legal", "photoCredit"].forEach(function (f) { if (x[f] != null) e[f] = x[f]; });
      if (x.photos && e.photos) x.photos.forEach(function (c, i) { if (c && e.photos[i]) e.photos[i].cap = c; });
      if (x.sources && e.sources) x.sources.forEach(function (st, i) { if (st && e.sources[i]) e.sources[i].t = st; });
    });
    if (tr.markers && D.markers) tr.markers.forEach(function (m, i) { if (m && D.markers[i]) D.markers[i].text = m; });
  }

  function setDocLang(l) {
    var html = document.documentElement;
    html.lang = l.html;
    html.dir = l.dir || "ltr";
    html.classList.toggle("is-cjk", /^(zh|ja|ko)/.test(l.code));
    html.classList.add("lang-" + l.code);
    if (l.font && !document.getElementById("font-" + l.code)) {
      var link = document.createElement("link");
      link.id = "font-" + l.code;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=" + l.font + "&display=swap";
      document.head.appendChild(link);
    }
    var btn = document.getElementById("langSwitch");
    if (btn) { btn.textContent = l.label; btn.setAttribute("aria-label", (state.pack && state.pack.js && state.pack.js.langButton) || ZH_JS.langButton); }
  }

  /* —— 启动主脚本 —— */
  var booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    var s = document.createElement("script");
    s.src = "js/main.js";
    document.body.appendChild(s);
  }

  function start(code, fromPicker) {
    var l = find(code) || LANGS[1];
    state.lang = l;
    try { localStorage.setItem(KEY, l.code); } catch (e) {}
    function done() {
      setDocLang(l);
      closePicker(fromPicker);
      boot();
    }
    if (l.code === "zh") { done(); return; }
    if (window.I18N_PACKS[l.code]) { use(window.I18N_PACKS[l.code]); done(); return; }
    var s = document.createElement("script");
    s.src = "i18n/" + l.code + ".js";
    s.onload = function () { use(window.I18N_PACKS[l.code]); done(); };
    s.onerror = function () { state.lang = LANGS[1]; done(); };
    document.head.appendChild(s);
  }
  function use(pack) {
    if (!pack) return;
    state.pack = pack;
    applyPage(pack.page);
    applyData(pack.data);
  }

  /* —— 语言选择界面 —— */
  var picker = document.getElementById("langPicker");
  var promptTimer = 0;
  function buildPicker() {
    var list = document.getElementById("langList");
    LANGS.forEach(function (l, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "langpick__opt";
      b.lang = l.html;
      b.dir = l.dir || "ltr";
      b.style.transitionDelay = (0.25 + i * 0.07) + "s";
      b.innerHTML = '<span class="langpick__name"></span><span class="langpick__tag"></span>';
      b.firstChild.textContent = l.label;
      b.lastChild.textContent = l.tag;
      b.addEventListener("click", function () { start(l.code, true); });
      list.appendChild(b);
      if (l.font) setFontPreload(l);
    });
    var prompt = document.getElementById("langPrompt"), idx = 0;
    function cycle() {
      var l = LANGS[idx % LANGS.length];
      prompt.classList.remove("is-on");
      setTimeout(function () {
        prompt.textContent = l.prompt;
        prompt.lang = l.html;
        prompt.dir = l.dir || "ltr";
        prompt.classList.add("is-on");
      }, 450);
      idx++;
    }
    cycle();
    promptTimer = setInterval(cycle, 2200);
  }
  function setFontPreload(l) {
    // 只加载语言名称、标语和提示语用到的字形，让每个选项用自己的字体显示
    if (document.getElementById("fontp-" + l.code)) return;
    var link = document.createElement("link");
    link.id = "fontp-" + l.code;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=" + l.font + "&text=" + encodeURIComponent(l.label + l.tag + l.prompt) + "&display=swap";
    document.head.appendChild(link);
  }
  function openPicker() {
    buildPicker();
    picker.hidden = false;
    requestAnimationFrame(function () { picker.classList.add("is-open"); });
    var first = picker.querySelector(".langpick__opt");
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 600);
  }
  function closePicker(animated) {
    clearInterval(promptTimer);
    if (!picker || picker.hidden) return;
    if (!animated) { picker.hidden = true; return; }
    picker.classList.add("is-leaving");
    setTimeout(function () { picker.hidden = true; }, 1300);
  }

  // 导航栏里的语言按钮：回到语言选择
  var sw = document.getElementById("langSwitch");
  if (sw) sw.addEventListener("click", function () {
    try { localStorage.removeItem(KEY); sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    if (/[?&]lang=/.test(location.search)) {
      var u = new URL(location.href);
      u.searchParams.delete("lang");
      location.href = u.toString();
    } else {
      location.reload();
    }
  });

  /* —— 入口 —— */
  var param = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  if (param && find(param)) start(param, false);
  else if (stored && find(stored)) start(stored, false);
  else openPicker();
})();
