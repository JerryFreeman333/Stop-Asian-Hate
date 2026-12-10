# Stop Asian Hate · 我们记得 · We Remember

献给梁杰财（Jacky Jie Cai Liang），以及 2018–2026 年间，因为一张亚洲面孔而受伤、失去生命的人。

*In memory of Jacky Jie Cai Liang, and everyone who was hurt or killed between 2018 and 2026 because of an Asian face.*

🕯️ **在线访问 / Visit:** https://jerryfreeman333.github.io/Stop-Asian-Hate/

---

## 关于 / About

这是一个非营利的纪念网站：

- **梁杰财的故事**：2026年11月25日，42岁的厨师梁杰财在纽约地铁站遭到围殴，九天后离世。
- **他们的名字**：东亚裔和海外华人遭受仇恨暴力的案件库，用一条“时间之河”和一本按年份排列的名册呈现，每条记录都标注了来源和司法认定状态。
- **一支蜡烛，一个名字**：访客按住蜡烛、静默三秒，烛光会照亮一个名字。
- **10 种语言**：English、中文、日本語、한국어、Français、Español、Português、Русский、العربية、Bahasa Indonesia。

A non-profit memorial site with the story of Jacky Liang, an archive of anti-East-Asian and anti-Chinese hate violence (2018–2026) with sources and legal status for every case, and a candlelight ritual. Available in 10 languages.

## 编辑原则 / Editorial principles

1. 不放暴力视频和袭击画面，不写血腥细节。
2. 不公开行凶者（尤其是未成年人）的姓名和照片，不提及行凶者的族裔；仇恨不能用仇恨来回答。
3. 审理中的案件使用“被控”等措辞，嫌疑人依法被推定无罪。
4. 每条记录至少两个独立来源。认定标签分为：已认定 / 已起诉·立案 / 有族裔针对证据 / 待观察（不计入统计）。
5. 东南亚、太平洋岛国、非洲的案件，不简单采信当地政府或任何官方单一说法，必须结合当地华人社区与华文媒体交叉核实。

## 目录 / Structure

```
index.html            页面
css/style.css         样式
js/data.js            案件库数据（中文源）
js/i18n.js            语言选择与多语言加载
js/main.js            交互：开场、九天、时间之河、名册、守夜蜡烛
i18n/                 语言包（<code>.js 由 <code>.json 生成）
  source.zh.json      翻译源（由 tools/build_i18n_source.js 生成）
assets/               图片（纪实照片来自 Wikimedia Commons，署名见 assets/photos/credits.json）
资料库/               信息收集库（案件档案、来源与核实说明）
信息收集清单.md        信息收集标准
tools/                构建与校验脚本
```

## 本地预览 / Local preview

```bash
python3 -m http.server 8765
# 打开 http://localhost:8765
```

## 新增或修改案件 / Updating cases

1. 在 `js/data.js` 的 `victims` 数组里新增或修改记录（中文）。
2. 运行 `node tools/build_i18n_source.js` 生成新的翻译源。
3. 更新各语言的 `i18n/<code>.json`，再运行 `node tools/pack_i18n.js en ja ko fr es pt ru ar id` 校验并生成语言包。

## 图片 / Images

纪实照片均来自 Wikimedia Commons，按各自的知识共享许可（CC BY / CC BY-SA）使用，署名见网站页脚和 `assets/photos/credits.json`。首屏站台和白菊为 AI 生成的示意图像，不是真实现场。

## 致家属 / To families

如果你是受害者的家属，希望修改、补充或撤下任何内容，请在本仓库提交 Issue，或通过网站页脚的联系方式联系我们。

If you are a family member of a victim and would like anything corrected, added or removed, please open an issue in this repository.
