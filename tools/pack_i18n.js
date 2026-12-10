// 校验翻译好的 JSON，并打包成浏览器可直接加载的语言包 site/i18n/<code>.js
// 用法：node tools/pack_i18n.js en ja ko ...
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const DIR = fs.existsSync(path.join(ROOT, "site", "i18n")) ? path.join(ROOT, "site", "i18n") : path.join(ROOT, "i18n");
const src = JSON.parse(fs.readFileSync(path.join(DIR, "source.zh.json"), "utf8"));

function tags(s) { return (String(s).match(/<\/?[a-z][^>]*>/gi) || []).map((t) => t.replace(/\s.*?(\/?)>$/, ">").toLowerCase()).sort().join(""); }
function vars(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(""); }

function walk(a, b, p, problems) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) { problems.push(p + ": expected array"); return; }
    if (a.length !== b.length) problems.push(p + ": array length " + b.length + " vs " + a.length);
    a.forEach((x, i) => walk(x, b[i], p + "[" + i + "]", problems));
  } else if (a && typeof a === "object") {
    if (!b || typeof b !== "object") { problems.push(p + ": missing object"); return; }
    Object.keys(a).forEach((k) => walk(a[k], b[k], p + "." + k, problems));
  } else if (typeof a === "string") {
    if (typeof b !== "string" || (!b.trim() && a.trim())) { problems.push(p + ": missing string"); return; }
    if (tags(a) !== tags(b)) problems.push(p + ": HTML tags differ");
    if (vars(a) !== vars(b)) problems.push(p + ": {placeholders} differ");
  }
}

const codes = process.argv.slice(2);
let bad = 0;
codes.forEach((code) => {
  const f = path.join(DIR, code + ".json");
  if (!fs.existsSync(f)) { console.log(code, "MISSING FILE"); bad++; return; }
  let tr;
  try { tr = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { console.log(code, "INVALID JSON", e.message); bad++; return; }
  const problems = [];
  walk(src, tr, code, problems);
  if (problems.length) { console.log(code, problems.length, "problems:\n  " + problems.slice(0, 30).join("\n  ")); }
  else console.log(code, "OK");
  fs.writeFileSync(path.join(DIR, code + ".js"),
    "/* 语言包（由 tools/pack_i18n.js 从 " + code + ".json 生成） */\nwindow.I18N_PACKS = window.I18N_PACKS || {};\nwindow.I18N_PACKS[" + JSON.stringify(code) + "] = " + JSON.stringify(tr) + ";\n");
});
process.exit(bad ? 1 : 0);
