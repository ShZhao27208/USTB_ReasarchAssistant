# 贝壳研助手 · 交接文档

> 最后更新：2026-12-06 · 对应版本 v0.4
> 配套文件：`PLAN.md`（计划与版本记录）、`README.md`（运行与数据规模）

---

## 一、这是什么

**一个给实验室人员用的化学品安全前端。** 纯静态网页，双击就能跑，没有后端、没有数据库、没有账号。

解决的问题很具体：做实验前，一个人要在 SDS、危化品目录、课题组 SOP、师兄的经验之间来回翻，才能确定「这瓶东西有什么危害、能不能和那瓶放一起、今天这个反应要戴什么手套」。这个项目把这些动作收进一个手机尺寸的界面里：

- 查一种化学品 → 危害、GHS 标签、禁配物
- 判两种物质能不能共存 → 结论 + 处置
- 描述一个实验 → 风险等级、工程控制、PPE、应急处置、废物分类
- 算配制量 → 称多少克、取多少毫升、缓冲液怎么配
- 剩下的边角问题 → 问 AI，且 AI 被约束成"实验室安全助手"而不是通用聊天机器人

**定位是个人学习工具，不是合规系统。** 所有页面都写明「仅供学习，不作合规依据」，这是刻意保留的边界，不要删。

---

## 二、快速开始

### 本地运行

```bash
cd D:\AselfRE\ASelfvRep\dd
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

不建议直接双击 `index.html`：`file://` 协议下部分浏览器会限制 `localStorage` 与跨域请求，AI 和在线检索会失效。

### 配置 AI 密钥

两种方式，任选一种：

**方式 A（推荐，本机）** — 打开页面 → 我的 → API 设置 → 粘贴 `sk-...` → 保存。
密钥写进 `localStorage`，不上传任何服务器。

**方式 B（文件）**

```bash
cp assets/js/config.local.example.js assets/js/config.local.js
# 编辑 config.local.js，填入 window.APP_CONFIG.apiKey = 'sk-...';
```

`config.local.js` 在 `.gitignore` 中，不会被提交。

### 部署

静态托管即可（GitHub Pages / Vercel / 任意 CDN）。**但公开部署前必须解决密钥问题**，见第六节。

---

## 三、功能地图

### 三个主页面（底部 tab）

| 页面 | 路由 | 内容 |
|---|---|---|
| 化学品 | `#/home` | 搜索（名称 / CAS / 分子式 / 别名）、热搜词、数据统计、AI 入口、6 个工具宫格、能力示例 |
| AI | `#/ai` | 模型切换、流式对话、示例问题、思考态提示、回答可存为方案 |
| 我的 | `#/mine` | 历史查询 / 化合物收藏 / 方案保存三个计数入口；API 设置；清空本地数据 |

### 六个工具

| 工具 | 路由 | 输入 | 输出 |
|---|---|---|---|
| 禁忌查询 | `#/incompat` · `#/incompat/new` | 多选试剂（73 种） | 严禁同存 / 必须物理分隔 / 可同区 + 原因 + 存放建议；可保存、可查最近 |
| 实验风险分析 | `#/risk` · `#/risk/p/:pid` · `#/risk/new/:pid` | 项目名 + 实验过程描述 | 风险分数与等级、危害清单、工程控制、PPE 四项、应急处置、废物分类、审批要求；可存为方案 |
| 危废禁忌 | `#/waste` · `#/waste/result` | 多选危废类别（58 类 / 7 组） | 冲突组合、分区要求、暂存规范 |
| 气体分类 | `#/gas` · `#/gas/mix` | 单体查询，或 2–5 组分混合 | FTSC 分级、爆炸极限标尺、OEL / IDLH、忌配；混合气算爆炸极限、毒性指数、腐蚀性组分 |
| 配制计算器 | `#/prep` | 浓度 / 体积 / 摩尔质量 / 纯度 / pH | 固体称量、稀释取液量、缓冲液酸碱克数 |
| 管制化学品 | `#/control` | 搜索，或五类清单 | 是否受管制、类别、CAS、管制要求、法条依据 |

### 功能页

| 页面 | 路由 | 说明 |
|---|---|---|
| 化学品详情 | `#/chem/:cid` | 本地记录：GHS、基本信息、禁配物、收藏 |
| 在线记录 | `#/online/:cid` | PubChem 实时拉取，与本地页同构，无禁配物（规则库不覆盖） |
| 历史查询 | `#/history` | 自动记录，上限 200 条，可清空 |
| 化合物收藏 | `#/favorites` | 详情页星标或按钮收藏 |
| 方案保存 | `#/plans` | AI 回答或风险报告一键存 |
| 方案详情 | `#/plan/:id` | 正文、复制全文、删除 |
| API 设置 | `#/apikey` | 填 / 换 / 清密钥，查看可用模型 |

---

## 四、代码结构

```
index.html
  └─ 按顺序装载 10 个脚本，顺序不能乱（见下）
assets/css/style.css        设计系统 + 全部组件（单文件，约 2400 行）
assets/js/
  config.js                 公开配置：品牌、模型列表、系统提示词、maxTurns、超时
  config.local.js           本机密钥覆盖（gitignore）
  data.js                   14 条化学品 + GHS 元数据 + 首页工具入口定义
  data-tools.js             规则库：73 试剂 / 16 类 / 36 类别规则 / 40 指名禁忌 / 58 危废 / 62 危废规则 / 8 缓冲 / 11 浓试剂 / 40 溶质
  data-gas.js               气体性质库：31 种单体（FTSC、LFL/UFL、OEL、IDLH、忌配、储存）
  data-control.js           管制名录：易制毒 45 / 易制爆 74 / 剧毒 58 / 精麻 37 / 危化品 49
  store.js                  localStorage 封装：history / fav / plans / chat / settings
  ai.js                     DeepSeek 对话：chat 流式 SSE + ask 单轮 JSON
  pubchem.js                名称/CAS/分子式 → CID → 属性 + GHS 解析 → 渲染
  tools.js                  工具页（一）：禁忌 / 风险 / 危废（约 1270 行）
  tools2.js                 工具页（二）：气体 / 配制 / 管制 + 统一路由注册（约 1180 行）
  app.js                    路由、页面渲染、事件绑定、markdown 轻解析
```

### 装载顺序（`index.html` 底部）

```
config.js → config.local.js → data.js → data-tools.js → data-gas.js → data-control.js
→ store.js → ai.js → pubchem.js → tools.js → tools2.js → app.js
```

`app.js` 必须最后：它启动时直接调用 `render()`，依赖前面所有全局对象（`APP_CONFIG` / `CHEMICALS` / `Store` / `TOOLS_ROUTE`）。

`tools2.js` 必须晚于 `tools.js`：它在文件末尾读取 `window.__TOOLS1` 来组装 `TOOLS_ROUTE`。

### 工具页的双文件架构（v0.4 引入，改代码必看）

六个工具页拆成两个模块，靠三个全局钩子协作：

| 钩子 | 定义在 | 作用 |
|---|---|---|
| `window.__TOOLS1` | `tools.js` | 导出 `viewXxx` / `bindXxx` 共 14 个函数 |
| `window.TOOLS_ROUTE(hash)` | `tools2.js` | 按 hash 分发到六个工具页，返回 HTML 字符串 |
| `window.bindToolPage(hash)` | `tools2.js` | 按 hash 分发到对应的 `bindXxx` |

`app.js` 的 `render()` 只做一件事：hash 匹配 `#/(incompat|risk|waste|gas|prep|control)` 时调 `TOOLS_ROUTE` + `bindToolPage`，这六个路由不在 `PAGES` 表里。

每次交互的整体重渲染走 `rerenderTool()`（`tools2.js` 内），它做三件事：重设 `#view` 的 innerHTML、重新绑定事件、调 `window.__syncFoot()`。

**新增一个工具页**：在 `tools2.js` 写 `viewXxx` / `bindXxx`，在 `TOOLS_ROUTE` 与 `bindToolPage` 各加一个分支，再在 `data.js` 的 `TOOLS` 数组加一条宫格入口。不需要动 `app.js`。

### 固定底栏必须挂在 body 下

`.tool-foot` 用 `position: fixed`，但 `.page-enter` 的入场动画带 `transform`，会创建包含块，把 fixed 元素困在页面里（表现为按钮跑到页面最底部）。

因此渲染后必须把 `.tool-foot` 从 `#view` 移到 `document.body`：`app.js` 的 `render()` 末尾和 `tools2.js` 的 `rerenderTool()` 都会调 `__syncFoot()`。**不要删这段**，删了按钮会错位。

### 数据流

```
用户输入
   │
   ├─ 搜索 ──→ findChem() 本地命中 ──→ #/chem/:cid ──→ 渲染 + 写历史
   │                └─ 未命中 ──→ PubChem.find() ──→ #/online/:cid ──→ 实时拉 GHS
   │
   ├─ 工具 ──→ 本地规则引擎 ──→ 结果卡 ──→ 可存为方案 / 可带问题进 AI
   │
   └─ AI ──→ ai.js 流式 ──→ 逐字渲染 ──→ 完成后写 localStorage
```

**关键设计：规则计算全在本地，AI 只做补充。** 六个工具不依赖网络，断网可用；AI 挂了不影响工具。唯一例外是风险页的危险源识别——优先用 AI 抽关键词，失败自动回落本地关键词识别，并在报告顶部明确标注「已降级」，不假装 AI 跑过。

---

## 五、约定（改代码前先看这段）

### 路由

`location.hash` 驱动，`app.js` 里 `render()` 先匹配工具路由，再查 `PAGES` 表。新增**普通页面**三步：

1. 写 `viewXxx()` 返回 HTML 字符串
2. 在 `PAGES` 里注册 `'#/xxx': { title: '', view: viewXxx }`（`title` 为 `null` 表示不显示顶栏）
3. 若需要事件，写 `bindXxx()` 并在 `render()` 末尾调用

二级页 `title` 传 `''`，顶栏只留返回箭头，大标题交给页面自己的 `.masthead`。

新增**工具页**走另一条路（见第四节的双文件架构），不要往 `PAGES` 里塞。

### 每次交互都整体重渲染

工具页没有虚拟 DOM，也没有局部更新。所有状态存在模块级变量里，交互后调 `rerenderTool()` 重设 `#view` 的 innerHTML 并重新绑事件。

由此带来两个必须注意的点：

1. **事件绑定写在 `bindXxx()` 里，不要写在 `viewXxx()` 里**——`viewXxx` 只负责产出 HTML 字符串。
2. **输入框失焦会丢光标**。连续输入的场景（如搜索过滤）不要触发整体重渲染，直接操作 DOM 的 `style.display` 过滤即可，`bindIncompatNew()` 里的搜索就是这样做的。

### 样式

全部走 CSS 变量，不要写死颜色：

```css
--bg / --bg-card / --bg-hover / --bg-raise
--ink / --ink-mid / --ink-muted / --ink-faint
--vermilion / --warn / --danger / --safe
--border / --radius / --mono / --serif-cn
```

常用组件类：`.card` `.card-hover` `.masthead` `.section-head` `.chip` `.tag` `.verdict` `.kv-row` `.haz-row` `.notice` `.notice-warn` `.btn` `.seg` `.pick-panel` `.pick-item` `.risk-head` `.stat-2` `.waste-card` `.gas-card` `.mix-line` `.ctrl-item`。

`.btn-outline` 是描边按钮（朱红边 + 底色），不要和 `.btn-ghost`（无边框）混用。

### 存储

命名空间 `bky_`，只通过 `window.Store` 读写，不要直接碰 `localStorage`。写入前用 `slim()` 裁字段——历史记录里塞整条化学品对象会很快撑爆 5 MB 配额。

工具页自己的键（`INC_SAVED` / `INC_RECENT` / `RK_PROJ` / `RK_STEP` 等）在 `tools.js` 顶部统一定义，同样以 `bky_` 开头。

### 命名

- 变量、函数、注释用中文说明意图，代码标识符用英文
- 全局对象统一挂在 `window` 下：`APP_CONFIG` `CHEMICALS` `Store` `AI` `PubChem` `__TOOLS1` `TOOLS_ROUTE` `bindToolPage`

### 安全

- 所有插入 HTML 的外部数据必须过 `esc()`（`app.js`）或 `E()`（`tools.js`）或 `escapeHtml()`（`pubchem.js`）
- 不要用 `innerHTML` 拼接未转义的用户输入或网络返回值

---

## 六、已知风险

### 1. 密钥（最高优先级）

当前架构是**浏览器直连 DeepSeek**。这意味着：

- 密钥不入库，但**跑在谁的浏览器里，谁就能看到它**
- 如果部署到公网并希望访客能用 AI，就必须有人替访客持有密钥 → **必须上后端代理**
- 现状下只适合本地或私有环境使用

正确的上线姿势：`浏览器 → 你自己的 /api/chat → DeepSeek`，密钥存在服务端环境变量里。

### 2. 数据准确性

- 名录是**节选**，未命中不代表不受管制（危化品 2828 条已收 49、剧毒 148 条已收 58、精麻 540 条已收 37；易制毒与易制爆为全量）
- 危废 58 类 ≠ 官方 46 大类，分类口径不同，不可逐条对应
- 混合气按 Le Chatelier 估算，忽略含氧量变化；余量按氮气计且不参与反应性判定
- FTSC 四位为便于检索的分级编码，氧化性不在四位内
- 规则库的判定是工程近似，不能替代 SDS 与本单位 SOP

任何情况下不要把「未发现禁忌」说成「可以混放」——代码里所有 `level: none` 的文案都刻意写成「未命中已知规则，仍需复核」。

### 3. 外部依赖

| 依赖 | 影响 | 失效表现 |
|---|---|---|
| PubChem API | 在线检索与 GHS | 搜索报「在线检索失败」，本地库不受影响 |
| DeepSeek API | AI 对话、风险页危险源识别 | 对话提示 HTTP 错误码；风险页自动回落本地关键词识别并显示「已降级」 |
| Google Fonts | 字体 | 回落系统宋体，排版略变，功能正常 |

### 4. 性能

- `tools.js` + `tools2.js` 合计约 2450 行，全量解析但无构建，首屏可接受（本地实测 < 300 ms）
- PubChem 单次查询 0.45–0.79 s，未做缓存，同一物质反复查会重复请求
- 风险页一次识别约 5 s（DeepSeek `ask()` 单轮，非流式），期间按钮置 disabled 并显示「识别中」

---

## 七、常见改动怎么做

### 加一种化学品（本地）

`assets/js/data.js` 的 `CHEMICALS` 数组里加一条：

```js
{
  cid: 702,                        // PubChem CID，用于详情页路由
  name: '乙醇', en: 'Ethanol',
  cas: '64-17-5', formula: 'C2H6O', mw: 46.07,
  aliases: ['酒精', '无水乙醇'],
  ghs: { pictograms: ['GHS02'], signal: 'Danger', codes: ['H225'] },
  appearance: '无色透明液体，有酒香刺激味',
  un: 'UN 1170',
  control: null                    // 或 'precursor3' 等，见 CONTROL_LABELS
}
```

首页「本地收录」数字会自动跟着变。

### 加一条配伍禁忌

`assets/js/data-tools.js`：

- 类别级：往 `INCOMPAT_RULES` 加 `{ a: 'oxidizer', b: 'reducer', level: 'ban', why: '...', how: '...' }`
- 指名级（优先级更高）：往 `INCOMPAT_PAIRS` 加 `{ x: '硝酸', y: '乙醇', level: 'ban', why: '...', how: '...' }`

`level` 取 `ban` / `high` / `caution`。加完详情页的「禁配物」会自动生效，无需改渲染代码。

### 加一个工具页

1. `data.js` 的 `TOOLS` 数组加一条 `{ route, icon, name, desc }`（首页宫格自动出现）
2. 在 `tools2.js` 写 `viewXxx()` + `bindXxx()`
3. 在 `tools2.js` 的 `TOOLS_ROUTE` 与 `bindToolPage` 各加一个分支

不需要动 `app.js`——工具路由的正则已经覆盖 `#/(incompat|risk|waste|gas|prep|control)`，新加工具要同步改这条正则。

### 加一种气体

`assets/js/data-gas.js` 的 `GASES` 数组加一条，字段见文件头部注释：

```js
{ name: '氪气', en: 'Krypton', formula: 'Kr', cas: '7439-90-9', un: 'UN 1056', mw: 83.80,
  cats: ['inert', 'asphyxiant'], state: 'compressed', ftsc: '0000',
  lfl: null, ufl: null, oel: null, idlh: null, d: 2.87,
  incompat: '—', store: '直立固定', note: '比空气重，低处积聚' }
```

`ftsc` 四位依次是 可燃性 / 毒性 / 自反应性 / 腐蚀性（0–4）。**不可燃的物质第一位必须是 0**，氧化性不在四位内、靠 `cats` 里的 `oxidizer` 表达。

### 加一条危废规则

`data-tools.js` 的 `WASTE_RULES` 加 `{ a: 'W44', b: 'W01', level: 'ban', tags: ['剧毒','产气'], why: '...', how: '...' }`。`a`/`b` 是 `WASTE_GROUPS` 里的 `id`，`level` 取 `ban` / `high` / `caution`。

### 加一条管制化学品

`data-control.js` 的对应分类（`precursor` / `explosive` / `highlytoxic` / `narcotic` / `hazardous`）的 `items` 数组加一条 `{ name, en, alias, cas, cls, hazard, warn, tags }`，并把该分类的 `officialTotal` 保持为官方总数（不是已收录数）——页面会显示「已收录 / 官方总数」。

### 换主题色

只改 `style.css` 顶部的 `:root` 变量，全站跟着变。`--vermilion` 是主色，`--ink` 系列是文字层级。

---

## 八、验收清单

改完代码，按这个顺序过一遍：

```bash
# 1. 语法
for f in assets/js/*.js; do node --check "$f"; done

# 2. 起服务
python -m http.server 8080
```

浏览器逐项确认：

- [ ] 首页标题为「贝壳研助手 · 实验室个体防护数据库」，统计数字非 0
- [ ] 搜索「乙醇」进详情页；搜索 `caffeine` 进在线页
- [ ] 历史里点在线记录，能正常打开（不 404）
- [ ] 禁忌查询选「硝酸 × 乙醇」，结论为「严禁同存」；选「乙醇 × 甲醇」为「未见明确禁忌」
- [ ] 离开再进入「新建查询」，上一次选的物质已清空
- [ ] 风险页：新建项目 → 新增步骤 → 填描述 → 出报告 → 存为方案 → 我的 → 方案保存能看到
- [ ] 断开网络（或填错 Key）再跑风险页，报告顶部出现「已降级」提示
- [ ] 危废选 W06 + W20，结论「严禁同区暂存」
- [ ] 气体混合：甲烷 10%，下限 5% / 上限 15%，不判「高于爆炸上限」
- [ ] 气体混合选一氧化氮，拒算并给 GB/T 34710.3 依据
- [ ] 配制计算：0.1 mol/L、500 mL、NaCl 58.44 → 2.922 g
- [ ] 配制计算输入分子式 `Na2CO3`，M 自动变 105.99
- [ ] 缓冲液：磷酸盐 pH 7.2 / 50 mM / 1 L → 3.9 g + 8.954 g，酸碱比 1:1
- [ ] 管制化学品：五个 tab 都能切，计数显示「已收录 / 官方总数」
- [ ] 固定底栏贴在视口底部，不遮挡最后一张卡片
- [ ] AI 无密钥时显示提示条；有密钥时能流式输出
- [ ] 方案保存 → 详情 → 删除，三步都能走通
- [ ] 我的 → 清空本地数据，三个计数归零
- [ ] 控制台无红色报错

`PLAN.md` 第七之二节记录了 v0.4 实测的完整结果，可直接对照。

---

## 九、接手后第一件事

先跑一遍上面的验收清单，再读 `PLAN.md` 第八节「未解决」。如果打算公开部署，**第一优先级是加后端代理**，其他都可以往后排。
