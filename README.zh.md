<h1 align="center">WildCrane Carousel Styles · 开源图文风格库</h1>

<p align="center">
  <strong>15 套面向 Coding Agent 的开源多页图文风格 Skill（适配小红书 3:4 与 Instagram 4:5）。</strong><br>
  开箱即用的设计规范、可组合 TSX 组件原语与可运行样例——支持 Claude Code、Codex、Cursor、Antigravity、OpenCode 等主流编程 Agent，免登录即可直接使用。
</p>

<p align="center">
  <a href="README.md">English</a> · 简体中文
</p>

<p align="center">
  <a href="#风格图鉴">风格图鉴</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#字体与本地渲染">字体与本地渲染</a> ·
  <a href="#在-wildcrane-工作室中使用">WildCrane 工作室</a> ·
  <a href="#开源协议">开源协议</a>
</p>

---

## 为什么是「风格 Skill」而不是死板套版

传统图文模板会锁死页数和占位框；本仓库每套风格都是**自包含的 Agent Style Skill**——包含精炼视觉规则（`SKILL.md`）、色彩/字体/节奏/配图参考文档、可组合 TSX 组件原语与完整样例（`examples/`）。Agent 会围绕你的新主题自由组织页数、版式节奏与中英双语排版。

- **整库轻量（约 5–6 MB）**：开源字体默认走公共 CDN（不提交 `.woff2` 二进制），样例配图自动压缩为轻量 WebP。
- **单套独立可用**：单独安装任意一套风格即可免登录运行，不依赖克隆整仓或登录 WildCrane。
- **MIT 开源**：风格说明、TSX 原语与脚本均为 MIT 协议，涉及全部 15 个字体家族均为 SIL OFL 1.1 开源字体。

---

## 快速开始

### 方式一：通过 Agent Skills 一键安装（推荐）

安装全部 15 套风格：

```sh
npx skills add wildcrane-ai/carousel-styles
```

也可以只安装单套自包含风格（例如 `kanso-editorial`）：

```sh
npx skills add wildcrane-ai/carousel-styles --skill kanso-editorial
```

直接对你的编程 Agent 说：

> 使用 `kanso-editorial` 风格，围绕「日本车站导视设计为什么几乎不会让人迷路」创作一组 6 页 3:4 图文并渲染导出为 PNG。

### 方式二：克隆仓库并使用内置本地渲染器

```sh
git clone https://github.com/wildcrane-ai/carousel-styles.git
cd carousel-styles
npm install
```

直接把任意 TSX 图文目录（含各风格自带的 `examples/`）导出为 PNG：

```sh
npm run render -- --slides skills/kanso-editorial/examples --out out/kanso
```

---

## 风格图鉴

点击任意风格的**在线演示**，可在 [wildcrane.ai/zh/templates/carousels](https://wildcrane.ai/zh/templates/carousels) 查看完整多页高清图与动态视频效果。

| 预览 | 风格简介 | 比例与形态 | 适用场景 | 链接 |
| --- | --- | --- | --- | --- |
| <img src="https://api.wildcrane.ai/v1/catalog/kanso-editorial/media/3dfa2346-1432-480f-8473-8c5ff6a43f37/poster.webp" width="140" alt="简素日式极简画廊图文" /> | **简素日式极简画廊图文** (`kanso-editorial`)<br>融合日式留白美学与瑞士无衬线排版：零遮挡红黑标题、角标纵排汉字、直角摄影图版、高对比 Bento 与黑红几何图解。 | `3:4` · `4:5`<br>静态 · 中/英/日 | 建筑美学、设计随笔、文化科普、画廊专刊 | [SKILL.md](skills/kanso-editorial/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/kanso-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/dark-editorial-motion/media/b48165a4-1041-49ff-9efa-fcd0b2c51fcb/poster.webp" width="140" alt="暗黑杂志动态图文" /> | **暗黑杂志动态图文** (`dark-editorial-motion`)<br>深黑炭纸质感与竖向压缩衬线封面、有机墨迹溶解入场、暖桃色高亮擦除、暗调散景底板与打字机逐字正文。 | `4:5`<br>**动态 MP4** · 中/英 | 暗黑质感观点片、深度随笔短视频轮播 | [SKILL.md](skills/dark-editorial-motion/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/dark-editorial-motion) |
| <img src="https://api.wildcrane.ai/v1/catalog/studio-editorial-notes/media/26b991c4-8271-4af6-b714-654308ca73e6/01-cover.webp" width="140" alt="极简工作室编辑风图文" /> | **极简工作室编辑风图文** (`studio-editorial-notes`)<br>暖白无颗粒画布配紧字距粗体无衬线标题、蓝针冰蓝选区高亮、朱红编辑注释与明暗浮层拼贴卡片。 | `4:5` · `3:4` · `1:1`<br>静态 · 英 | 产品拆解、设计笔记、前后对比卡片 | [SKILL.md](skills/studio-editorial-notes/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/studio-editorial-notes) |
| <img src="https://api.wildcrane.ai/v1/catalog/brutalist-data-editorial/media/55a36b4b-ff9f-4961-ae6c-b6293dbf3745/poster.webp" width="140" alt="新粗野主义编辑数据图文" /> | **新粗野主义编辑数据图文** (`brutalist-data-editorial`)<br>高饱和纯色与深黑反色底板、同色系矩形标题高亮、纯白直角卡片与零模糊硬偏移投影。 | `4:5`<br>静态 · 英 | 数据新闻、行业趋势报告、研究简报 | [SKILL.md](skills/brutalist-data-editorial/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/brutalist-data-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/magazine-essay/media/a02a8bfe-4eb7-4035-8cc5-e2366769da5a/poster.webp" width="140" alt="杂志专栏长文图文" /> | **杂志专栏长文图文** (`magazine-essay`)<br>暖白纸面与纯黑引语页交替，衬线正文混排粗体无衬线关键词与连续下划线，搭配版画拼贴与概念插图。 | `4:5` · `3:4`<br>静态 · 中/英 | 人文社科、杂志专栏、深度科普 | [SKILL.md](skills/magazine-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/magazine-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/contrast-issue-brief/media/e6c9a154-d60f-45d4-8a1b-bc0c30474132/poster.webp" width="140" alt="强对比暗黑纪实议题拆解" /> | **强对比暗黑纪实议题拆解** (`contrast-issue-brief`)<br>哑光黑底与撕纸边缘封面、暮蓝天空遮罩箭头因果拆解、信号金关键词强调与 35mm 纪实底图。 | `3:4` · `4:5`<br>静态 · 中/英 | 公共议题拆解、经济分析、深度纪实简报 | [SKILL.md](skills/contrast-issue-brief/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/contrast-issue-brief) |
| <img src="https://api.wildcrane.ai/v1/catalog/long-read/media/151aa6a5-ffab-46e6-a971-97c0b6eb69ad/poster.webp" width="140" alt="刊物长文图文" /> | **刊物长文图文** (`long-read`)<br>浅灰、纯白与深炭颗粒纸面，结合续读页眉、翻页箭头、黑白半调插画与高亮地图。 | `4:5` · `3:4`<br>静态 · 中/英 | 分析简报、观点评论、专题档案 | [SKILL.md](skills/long-read/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/long-read) |
| <img src="https://api.wildcrane.ai/v1/catalog/colorfield-essay/media/260f8d9b-891f-40d5-bff7-6bb7b8b6e7b5/poster.webp" width="140" alt="色块人文长文" /> | **色块人文长文** (`colorfield-essay`)<br>2:1 哑光几何色块或内嵌黑白纪实封面、温润纸底与居中长段正文，零水印、零导流收尾。 | `4:5` · `3:4`<br>静态 · 中/英 | 人文随笔、克制长文、思考记录 | [SKILL.md](skills/colorfield-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/colorfield-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/indie-newsprint/media/206410dd-dfa3-4355-aeea-3e56bb873728/poster.webp" width="140" alt="复古暖调独立杂志长文图文" /> | **复古暖调独立杂志长文图文** (`indie-newsprint`)<br>轻纸纹新闻纸底、Newsreader 衬线标题与舒朗正文、双线报头、复古强调色与圆形画中画配图。 | `3:4` · `4:5`<br>静态 · 中/英 | 独立刊物、深度故事、长文评论 | [SKILL.md](skills/indie-newsprint/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/indie-newsprint) |
| <img src="https://api.wildcrane.ai/v1/catalog/nocturnal-serif-essay/media/17747843-13c7-4891-97c8-e1d0e82bbcf6/poster.webp" width="140" alt="暗黑衬线深度随笔图文" /> | **暗黑衬线深度随笔图文** (`nocturnal-serif-essay`)<br>纯黑 `#000000` 底配 EB Garamond 衬线排版、SemiBold 行内引导词、斜体金句与稀疏铜版画图版。 | `4:5` · `3:4`<br>静态 · 中/英 | 沉浸式暗黑长文、思想随笔 | [SKILL.md](skills/nocturnal-serif-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/nocturnal-serif-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/diagram-cheatsheet/media/280d864a-4a03-4e0c-ae26-0ebe11986052/cover.webp" width="140" alt="工程架构与流程速查表" /> | **工程架构与流程速查表** (`diagram-cheatsheet`)<br>浅色工程网格底、翡翠绿标题锚点、6 组语义彩色模块、虚线子系统框、中心辐射枢纽与时序生命线。 | `4:5` · `3:4`<br>静态 · 中/英 | 系统架构、技术流程、干货速查表 | [SKILL.md](skills/diagram-cheatsheet/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/diagram-cheatsheet) |
| <img src="https://api.wildcrane.ai/v1/catalog/swiss-editorial-grid/media/f07c4739-6a53-46ab-b23c-43ce05158348/cover.webp" width="140" alt="瑞士编辑网格图文" /> | **瑞士编辑网格图文** (`swiss-editorial-grid`)<br>画廊纯白底、常规体紧凑无衬线排版、27% 不对称对齐轨、大圆角纪实摄影卡片与多视角网格。 | `4:5` · `3:4`<br>静态 · 中/英 | 实用指南、步骤清单、多方案对比 | [SKILL.md](skills/swiss-editorial-grid/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/swiss-editorial-grid) |
| <img src="https://api.wildcrane.ai/v1/catalog/docu-story-split/media/22ae739b-0d3c-485d-8e15-2c70df3de16e/cover.webp" width="140" alt="纪实故事分屏图文" /> | **纪实故事分屏图文** (`docu-story-split`)<br>暗角满幅封面衔接锐利上下分屏：上方承载 35mm 摄影与图表，下方以纯黑电影字幕条推进叙事。 | `1:1` · `4:5` · `3:4`<br>静态 · 英 | 人物故事、商业案例、纪录片式拆解 | [SKILL.md](skills/docu-story-split/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/docu-story-split) |
| <img src="https://api.wildcrane.ai/v1/catalog/warm-explainer/media/2db1704a-086c-4bb1-b746-0e8208cddfb1/cover.webp" width="140" alt="暖调手绘科普图文" /> | **暖调手绘科普图文** (`warm-explainer`)<br>温润米白纸纹、大号衬线标题、自绘制陶土色马克笔轨迹、柔边卡片与水彩虚线数据动效。 | `4:5` · `3:4`<br>**动态 MP4** · 中/英 | 科普图解、财经/习惯解读、循环动图 | [SKILL.md](skills/warm-explainer/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/warm-explainer) |
| <img src="https://api.wildcrane.ai/v1/catalog/mono-howto/media/e1385b0d-d63d-4782-8417-0d56fd519b20/cover.webp" width="140" alt="黑白极简教程图文" /> | **黑白极简教程图文** (`mono-howto`)<br>纯黑白瑞士极简版式、单字重紧凑无衬线、3px 线条分隔、直角摄影图版与克制橙色焦点循环动效。 | `4:5` · `3:4`<br>**动态 MP4** · 英 | 操作教程、产品 FAQ、比例对比与清单 | [SKILL.md](skills/mono-howto/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/mono-howto) |

---

## 字体与本地渲染

为保持克隆与安装秒开，仓库不提交大体积 `.woff2` 字体二进制：

- **默认联网渲染**：各风格通过公共开源字体 CDN（Google Fonts / jsDelivr Fontsource，以及保留完整 `vert`/`vrt2` 竖排字形表的思源黑体 CDN）加载字体，并配置优雅的系统字体栈作为弱网兜底。
- **可选离线字体缓存（克隆整仓时）**：运行 `npm run fetch-fonts`（或 `npm run fetch-fonts -- --skill <name>`）可将开源字体下载到本地忽略目录 `.font-cache/`；使用 `npm run render` 渲染时会自动拦截并优先命中 `.font-cache/`，实现确定性离线渲染且不修改仓库文件。
- **本地导出成片（克隆整仓时）**：
  - 静态 PNG（全 15 套通用）：`npm run render -- --slides <dir> --out <out-dir>`（基于本地 `esbuild` + `react` + 无头 Chromium）。
  - 动态 MP4 循环（`dark-editorial-motion`、`warm-explainer`、`mono-howto`）：运行对应风格目录 `skills/<name>/scripts/` 下的动效渲染脚本（需安装 `ffmpeg`）。

---

## 在 WildCrane 工作室中使用

Skill 教会 Agent 怎么做好一组图文，**WildCrane 工作室**定义你和 Agent 怎么长期配合——全程沿用你现有的本地编码 Agent 订阅。

- **按你的品牌精调并沉淀复用**：首篇即可把任意风格调成你的品牌设计语言（配色、字体、Logo 与语气）并保存为品牌基线，后续新稿自动沿用；支持 Instagram（`4:5`）、小红书（`3:4`）、TikTok 图文与 LinkedIn 一稿多渠道适配，并附带渠道发布包。
- **先看真实预览，跨设备对话精调**：电脑发起任务，随时在电脑、平板或手机上查看真实渲染预览、直接对话精调细节，还能一键分享给队友审阅。
- **蒸馏你的专属风格**：不止这 15 套——提交 1–3 组喜欢的标杆图文，用「图文风格克隆」把它的版式、字体与视觉技法蒸馏为你自己的可复用 Style Skill。

前往 [wildcrane.ai/zh/templates/carousels](https://wildcrane.ai/zh/templates/carousels) 免费浏览全部风格与配套工作室。

---

## 开源协议

- **风格 Skill、TSX 组件原语、脚本与样例代码**：[MIT License](LICENSE)。
- **引用的开源字体**：全部 15 个字体家族均沿用 SIL Open Font License 1.1（Inter、Inter Tight、Source Serif 4、思源黑体 / Source Han Sans、Noto Sans / Noto Sans SC / Noto Serif SC、IBM Plex Sans、IBM Plex Serif、IBM Plex Mono、Barlow Condensed、Plus Jakarta Sans、Newsreader、EB Garamond、Playfair Display、Caveat、La Belle Aurore），完整声明见 [NOTICE](NOTICE)。
