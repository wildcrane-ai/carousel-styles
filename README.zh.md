<h1 align="center">WildCrane Carousel Styles · 开源图文风格库</h1>

<p align="center">
  <strong>面向各类 AI Agent 的开源多页图文风格 Skill 库。</strong><br>
  给你的 AI Agent 装上一套精选风格，只需提供主题、笔记或文章，即可做出杂志级静态或动态多页图文——适配任意内容平台，无需设计或编程基础。
</p>

<p align="center">
  <a href="README.md">English</a> · 简体中文
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#为什么选风格-skill">为什么选风格 Skill</a> ·
  <a href="#风格图鉴">风格图鉴</a> ·
  <a href="#在-wildcrane-工作室中使用">WildCrane 工作室</a> ·
  <a href="#字体与开源协议">字体与开源协议</a>
</p>

---

## 快速开始

支持**任意兼容 Agent Skill 的 AI Agent**——既包括面向非技术用户的 WorkBuddy、OpenClaw 等桌面/通用 Agent，也包括 Trae、CodeBuddy、Qoder、Kimi Code、DSH（DeepSeek Harness）、ZCode、Claude Code、Codex、Cursor、Antigravity、OpenCode 等工具。

安装全部风格：

```sh
npx skills add wildcrane-ai/carousel-styles
```

也可以只安装单套自包含风格（例如 `kanso-editorial`）：

```sh
npx skills add wildcrane-ai/carousel-styles --skill kanso-editorial
```

> 使用无命令行的桌面或对话类 Agent（如 WorkBuddy、OpenClaw），或不便直接执行终端命令？可在 Agent 的 Skill 管理中导入 `wildcrane-ai/carousel-styles`（或下载 `skills/` 下的任意单套目录），也可以直接在 [WildCrane](https://wildcrane.ai/zh/templates/carousels) 中免配置使用。

装好后直接对你的 Agent 说：

> 使用 `kanso-editorial` 风格，围绕「日本车站导视设计为什么几乎不会让人迷路」创作一组 6 页图文并导出为 PNG。

---

## 为什么选风格 Skill

传统图文模板会锁死页数和占位框，而纯文生图又难以保证清晰的文字排版与多页风格统一。本仓库的每套风格都是**自包含的 Agent Style Skill**，底层由完整的视觉设计系统驱动：

- **真正的设计系统，而非死板套壳**：每套风格包含精炼视觉指导（`SKILL.md`）、设计规范文档（色彩、字体、排版节奏与配图）、可组合 TSX 组件原语及完整多页样例（`examples/`）。Agent 会围绕你的内容自由调整页数、画幅比例、版式节奏与中英双语排版。
- **不限工具，非技术用户同样可用**：基于开放的 Agent Skills 格式，创作者、运营、写作者、设计师与开发者都能直接上手，不绑定编程工具，也无需登录 WildCrane。
- **单套独立、字体免配置**：单独安装任意一套即可运行；开源字体默认自动从公共 CDN 加载并内置中文字体与系统字体兜底（不打包大体积字体文件），样例配图已压缩为轻量 WebP。
- **MIT 开源**：风格 Skill、TSX 原语、脚本与样例均为 MIT 协议；引用的全部开源字体均遵循 SIL OFL 1.1。

---

## 风格图鉴

点击任意风格的**在线演示**，可在 [wildcrane.ai/zh/templates/carousels](https://wildcrane.ai/zh/templates/carousels) 查看完整多页高清图与动态视频效果。

| 预览 | 风格简介 | 适用场景 | 链接 |
| --- | --- | --- | --- |
| <img src="https://api.wildcrane.ai/v1/catalog/kanso-editorial/media/3dfa2346-1432-480f-8473-8c5ff6a43f37/poster.webp" width="140" alt="简素日式极简画廊图文" /> | **简素日式极简画廊图文** (`kanso-editorial`)<br>融合日式留白美学与瑞士无衬线排版：零遮挡红黑标题、角标纵排汉字、直角摄影图版、高对比 Bento 与黑红几何图解。 | 建筑美学、设计随笔、文化科普、画廊专刊 | [SKILL.md](skills/kanso-editorial/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/kanso-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/dark-editorial-motion/media/b48165a4-1041-49ff-9efa-fcd0b2c51fcb/poster.webp" width="140" alt="暗黑杂志动态图文" /> | **暗黑杂志动态图文** (`dark-editorial-motion`)<br>深黑炭纸质感与竖向压缩衬线封面、有机墨迹溶解入场、暖桃色高亮擦除、暗调散景底板与打字机逐字正文。 | 暗黑质感观点片、深度随笔短视频轮播 | [SKILL.md](skills/dark-editorial-motion/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/dark-editorial-motion) |
| <img src="https://api.wildcrane.ai/v1/catalog/studio-editorial-notes/media/26b991c4-8271-4af6-b714-654308ca73e6/01-cover.webp" width="140" alt="极简工作室编辑风图文" /> | **极简工作室编辑风图文** (`studio-editorial-notes`)<br>暖白无颗粒画布配紧字距粗体无衬线标题、蓝针冰蓝选区高亮、朱红编辑注释与明暗浮层拼贴卡片。 | 产品拆解、设计笔记、前后对比卡片 | [SKILL.md](skills/studio-editorial-notes/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/studio-editorial-notes) |
| <img src="https://api.wildcrane.ai/v1/catalog/brutalist-data-editorial/media/55a36b4b-ff9f-4961-ae6c-b6293dbf3745/poster.webp" width="140" alt="新粗野主义编辑数据图文" /> | **新粗野主义编辑数据图文** (`brutalist-data-editorial`)<br>高饱和纯色与深黑反色底板、同色系矩形标题高亮、纯白直角卡片与零模糊硬偏移投影。 | 数据新闻、行业趋势报告、研究简报 | [SKILL.md](skills/brutalist-data-editorial/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/brutalist-data-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/magazine-essay/media/a02a8bfe-4eb7-4035-8cc5-e2366769da5a/poster.webp" width="140" alt="杂志专栏长文图文" /> | **杂志专栏长文图文** (`magazine-essay`)<br>暖白纸面与纯黑引语页交替，衬线正文混排粗体无衬线关键词与连续下划线，搭配版画拼贴与概念插图。 | 人文社科、杂志专栏、深度科普 | [SKILL.md](skills/magazine-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/magazine-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/contrast-issue-brief/media/e6c9a154-d60f-45d4-8a1b-bc0c30474132/poster.webp" width="140" alt="强对比暗黑纪实议题拆解" /> | **强对比暗黑纪实议题拆解** (`contrast-issue-brief`)<br>哑光黑底与撕纸边缘封面、暮蓝天空遮罩箭头因果拆解、信号金关键词强调与 35mm 纪实底图。 | 公共议题拆解、经济分析、深度纪实简报 | [SKILL.md](skills/contrast-issue-brief/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/contrast-issue-brief) |
| <img src="https://api.wildcrane.ai/v1/catalog/long-read/media/151aa6a5-ffab-46e6-a971-97c0b6eb69ad/poster.webp" width="140" alt="刊物长文图文" /> | **刊物长文图文** (`long-read`)<br>浅灰、纯白与深炭颗粒纸面，结合续读页眉、翻页箭头、黑白半调插画与高亮地图。 | 分析简报、观点评论、专题档案 | [SKILL.md](skills/long-read/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/long-read) |
| <img src="https://api.wildcrane.ai/v1/catalog/colorfield-essay/media/260f8d9b-891f-40d5-bff7-6bb7b8b6e7b5/poster.webp" width="140" alt="色块人文长文" /> | **色块人文长文** (`colorfield-essay`)<br>2:1 哑光几何色块或内嵌黑白纪实封面、温润纸底与居中长段正文，零水印、零导流收尾。 | 人文随笔、克制长文、思考记录 | [SKILL.md](skills/colorfield-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/colorfield-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/indie-newsprint/media/206410dd-dfa3-4355-aeea-3e56bb873728/poster.webp" width="140" alt="复古暖调独立杂志长文图文" /> | **复古暖调独立杂志长文图文** (`indie-newsprint`)<br>轻纸纹新闻纸底、Newsreader 衬线标题与舒朗正文、双线报头、复古强调色与圆形画中画配图。 | 独立刊物、深度故事、长文评论 | [SKILL.md](skills/indie-newsprint/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/indie-newsprint) |
| <img src="https://api.wildcrane.ai/v1/catalog/nocturnal-serif-essay/media/17747843-13c7-4891-97c8-e1d0e82bbcf6/poster.webp" width="140" alt="暗黑衬线深度随笔图文" /> | **暗黑衬线深度随笔图文** (`nocturnal-serif-essay`)<br>纯黑 `#000000` 底配 EB Garamond 衬线排版、SemiBold 行内引导词、斜体金句与稀疏铜版画图版。 | 沉浸式暗黑长文、思想随笔 | [SKILL.md](skills/nocturnal-serif-essay/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/nocturnal-serif-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/diagram-cheatsheet/media/280d864a-4a03-4e0c-ae26-0ebe11986052/cover.webp" width="140" alt="工程架构与流程速查表" /> | **工程架构与流程速查表** (`diagram-cheatsheet`)<br>浅色工程网格底、翡翠绿标题锚点、6 组语义彩色模块、虚线子系统框、中心辐射枢纽与时序生命线。 | 系统架构、技术流程、干货速查表 | [SKILL.md](skills/diagram-cheatsheet/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/diagram-cheatsheet) |
| <img src="https://api.wildcrane.ai/v1/catalog/swiss-editorial-grid/media/f07c4739-6a53-46ab-b23c-43ce05158348/cover.webp" width="140" alt="瑞士编辑网格图文" /> | **瑞士编辑网格图文** (`swiss-editorial-grid`)<br>画廊纯白底、常规体紧凑无衬线排版、27% 不对称对齐轨、大圆角纪实摄影卡片与多视角网格。 | 实用指南、步骤清单、多方案对比 | [SKILL.md](skills/swiss-editorial-grid/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/swiss-editorial-grid) |
| <img src="https://api.wildcrane.ai/v1/catalog/docu-story-split/media/22ae739b-0d3c-485d-8e15-2c70df3de16e/cover.webp" width="140" alt="纪实故事分屏图文" /> | **纪实故事分屏图文** (`docu-story-split`)<br>暗角满幅封面衔接锐利上下分屏：上方承载 35mm 摄影与图表，下方以纯黑电影字幕条推进叙事。 | 人物故事、商业案例、纪录片式拆解 | [SKILL.md](skills/docu-story-split/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/docu-story-split) |
| <img src="https://api.wildcrane.ai/v1/catalog/warm-explainer/media/2db1704a-086c-4bb1-b746-0e8208cddfb1/cover.webp" width="140" alt="暖调手绘科普图文" /> | **暖调手绘科普图文** (`warm-explainer`)<br>温润米白纸纹、大号衬线标题、自绘制陶土色马克笔轨迹、柔边卡片与水彩虚线数据动效。 | 科普图解、财经/习惯解读、循环动图 | [SKILL.md](skills/warm-explainer/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/warm-explainer) |
| <img src="https://api.wildcrane.ai/v1/catalog/mono-howto/media/e1385b0d-d63d-4782-8417-0d56fd519b20/cover.webp" width="140" alt="黑白极简教程图文" /> | **黑白极简教程图文** (`mono-howto`)<br>纯黑白瑞士极简版式、单字重紧凑无衬线、3px 线条分隔、直角摄影图版与克制橙色焦点循环动效。 | 操作教程、产品 FAQ、比例对比与清单 | [SKILL.md](skills/mono-howto/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/mono-howto) |
| <img src="https://api.wildcrane.ai/v1/catalog/taped-paper-editorial/media/9db457df-5317-4328-ae7e-71ecf561c526/poster.webp" width="140" alt="斑点纸纹胶带编辑图文" /> | **斑点纸纹胶带编辑图文** (`taped-paper-editorial`)<br>微距封面搭配明暗交替斑点彩纸与米白纸、顶部细进度条、光晕时间轴、撕纸毛边与磨砂胶带拍立得拼贴。 | 分步指南、生活方式随笔、编辑教程、拼贴清单 | [SKILL.md](skills/taped-paper-editorial/SKILL.md)<br>[在线演示](https://wildcrane.ai/zh/templates/carousels/taped-paper-editorial) |

---

## 在 WildCrane 工作室中使用

Skill 教会 Agent 怎么做好一组图文，**WildCrane 工作室**定义你和 Agent 怎么长期配合——直接复用你现有的本地 AI Agent 订阅（支持 Kimi Code、DSH、ZCode、Claude Code、Codex、Antigravity、OpenCode 等）。

- **按你的品牌精调并沉淀复用**：首篇即可把任意风格调成你的品牌设计语言（配色、字体、Logo 与语气）并保存为品牌基线，后续新稿自动沿用；支持一稿多平台适配（如小红书、微信公众号小绿书、抖音图文、即刻、Instagram、LinkedIn 等），并附带发布包。
- **先看真实预览，跨设备对话精调**：电脑发起任务，随时在电脑、平板或手机上查看真实渲染预览、直接对话精调细节，还能一键分享给队友审阅。
- **蒸馏你的专属风格**：不止库里的风格——提交 1–3 组喜欢的标杆图文，用「图文风格克隆」把它的版式、字体与视觉技法蒸馏为你自己的可复用 Style Skill。

前往 [wildcrane.ai/zh/templates/carousels](https://wildcrane.ai/zh/templates/carousels) 免费浏览全部风格与配套工作室。

---

## 字体与开源协议

- **字体默认在线自动加载（含国内弱网兜底）**：仓库不提交大体积 `.woff2` 字体二进制；各风格默认通过公共开源字体 CDN（jsDelivr Fontsource 与思源系列字体镜像）加载字体，并配置中英文系统字体栈兜底。若国内网络拉取较慢或需要离线出图，可展开下方说明一键预缓存到本地。
- **风格 Skill、TSX 组件原语、脚本与样例代码**：[MIT License](LICENSE)。
- **引用的开源字体**：全部引用字体家族均遵循 SIL Open Font License 1.1，完整声明见 [NOTICE](NOTICE)。

<details>
<summary>离线字体缓存与本地批量渲染（进阶 / 贡献者参考）</summary>

如需离线确定性渲染或在本地批量导出仓库中的样例图文，可在克隆仓库后运行：

```sh
npm install
npm run fetch-fonts                                              # 可选：将 CDN 字体缓存在本地忽略目录 .font-cache/
npm run render -- --slides skills/kanso-editorial/examples --out out/kanso
```

动态 MP4 风格（`dark-editorial-motion`、`warm-explainer`、`mono-howto`）自带位于 `skills/<name>/scripts/` 下的动效渲染脚本（需安装 `ffmpeg`）。

</details>
