// 生成翻译源文件 site/i18n/source.zh.json（页面文案 + 脚本文案 + 案件数据）
// 用法：node tools/build_i18n_source.js
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const SITE = fs.existsSync(path.join(ROOT, "site", "js", "data.js")) ? path.join(ROOT, "site") : ROOT;

global.window = {};
require(path.join(SITE, "js", "data.js"));
const D = window.MEMORIAL;

// 读取 i18n.js 里的 ZH_JS
const i18nSrc = fs.readFileSync(path.join(SITE, "js", "i18n.js"), "utf8");
const zhJsText = i18nSrc.match(/var ZH_JS = (\{[\s\S]*?\n  \});/)[1];
const ZH_JS = Function('"use strict"; return (' + zhJsText + ");")();

const page = JSON.parse(fs.readFileSync(path.join(SITE, "i18n", "page.zh.json"), "utf8"));

const FIELDS = ["name", "nameAlt", "ageText", "dateText", "place", "outcome", "summary", "detail", "legal"];
const victims = {};
D.victims.forEach((v) => {
  const o = {};
  FIELDS.forEach((f) => { if (v[f] != null && v[f] !== "") o[f] = v[f]; });
  if (v.sources) o.sources = v.sources.map((s) => (typeof s === "string" ? s : s.t));
  victims[v.id] = o;
});
const events = {};
Object.keys(D.events).forEach((k) => {
  const e = D.events[k];
  events[k] = { title: e.title, detail: e.detail, legal: e.legal };
  if (e.photos) events[k].photos = e.photos.map((p) => p.cap);
  if (e.photoCredit) events[k].photoCredit = e.photoCredit;
  if (e.sources) events[k].sources = e.sources.map((s) => (typeof s === "string" ? s : s.t));
});
const labels = {};
Object.keys(D.labels).forEach((k) => (labels[k] = { mark: D.labels[k].mark, desc: D.labels[k].desc }));

const out = {
  page,
  js: ZH_JS,
  data: { labels, sections: D.sections, victims, events, markers: D.markers.map((m) => m.text) }
};
fs.writeFileSync(path.join(SITE, "i18n", "source.zh.json"), JSON.stringify(out, null, 1));
const chars = JSON.stringify(out).length;
console.log("victims:", Object.keys(victims).length, "page keys:", Object.keys(page).length, "js keys:", Object.keys(ZH_JS).length, "chars:", chars);
