# Match AI 6.0 · 视觉设计师 Brief

> 作者：视觉设计师（Linear / Arc / 即刻 背景）
> 输入：UX 专家 brief（决策为：默认浅色、可切暗色、主色可换）
> 立场：完全服从 UX，不推翻

---

## 0. 总方向

- **默认浅色 light**，深色 dark 同等完成度
- **主色 5 候选**（indigo / violet / cyan / amber / mint），运行时切换
- **场景色固定 5 个**（不随主题改色相，只调亮度），保留视觉评审报告中的 5 场景多色思路
- **质感**：浅色走"软白 + 微纸感 + 极少阴影"，暗色走"深空蓝 + 玻璃高光"
- **字体**：中文 PingFang SC，拉丁 Inter（取代 Space Grotesk，因 Inter 在小屏中性更好、与微信生态一致）
- **分身**：Low-poly 人形（沿用前任视觉报告决议）

---

## 1. 设计 token 完整方案（CSS 变量）

### 1.1 主题切换机制

```
:root[data-theme="light"]  → light tokens
:root[data-theme="dark"]   → dark tokens
:root[data-accent="indigo|violet|cyan|amber|mint"] → 主色一键换
```

### 1.2 中性 / 背景 / 前景 tokens

**Light**
| token | value | 用途 |
|---|---|---|
| --bg-app | #F7F8FA | 应用底色 |
| --bg-base | #FFFFFF | 卡片底 |
| --bg-elev | #FFFFFF | 浮层 |
| --bg-mute | #F1F3F6 | 输入/分组 |
| --surface | rgba(0,0,0,0.02) | 玻璃 |
| --border | rgba(15,18,28,0.08) | 边框 |
| --border-strong | rgba(15,18,28,0.14) | 强边框 |
| --fg | #0F121C | 主文字 |
| --fg-mute | #5C6273 | 次文字 |
| --fg-faint | #A0A5B2 | 弱文字 |
| --shadow-sm | 0 1px 2px rgba(15,18,28,0.04) | 卡片浅阴影 |
| --shadow-md | 0 4px 12px rgba(15,18,28,0.06) | 浮层 |
| --shadow-lg | 0 12px 40px rgba(15,18,28,0.10) | 模态 |

**Dark**
| token | value |
|---|---|
| --bg-app | #0A0C12 |
| --bg-base | #11141C |
| --bg-elev | #161A24 |
| --bg-mute | #1B1F2A |
| --surface | rgba(255,255,255,0.04) |
| --border | rgba(255,255,255,0.08) |
| --border-strong | rgba(255,255,255,0.14) |
| --fg | #EDEEF2 |
| --fg-mute | #9CA3B4 |
| --fg-faint | #5E6477 |
| --shadow-sm | 0 1px 2px rgba(0,0,0,0.3) |
| --shadow-md | 0 4px 16px rgba(0,0,0,0.4) |
| --shadow-lg | 0 20px 60px rgba(0,0,0,0.5) |

### 1.3 主色（accent）—— 5 候选，运行时切

| accent | hex | 适用调性 |
|---|---|---|
| indigo（默认）| #5E6AD2 | 经典 AI / Linear 同源 |
| violet | #8B5CF6 | 创造力 / 年轻感 |
| cyan | #0EA5E9 | 清爽 / 工具感 |
| amber | #F59E0B | 温度 / 收获感 |
| mint | #10B981 | 自然 / 成长 |

每个 accent 暴露三个变量：`--accent / --accent-strong / --accent-soft`（soft 用于浅底）

### 1.4 场景色（固定 5，不随主色变）

| 场景 | 色 | 暗色版本 |
|---|---|---|
| 合拍搭子 | #5E6AD2 | #818CF8 |
| 合拍伴侣 | #C084FC | #D8B4FE |
| 实习求职 | #38BDF8 | #7DD3FC |
| 技能交换 | #F59E0B | #FBBF24 |
| 易物 | #10B981 | #34D399 |

**使用约束**（继承前任评审）：仅 chip dot / 场景 tag / 高合拍光晕 / 该场景 CTA 渐变。

### 1.5 语义色

| token | light | dark | 用途 |
|---|---|---|---|
| --success | #10B981 | #34D399 | 成功 |
| --warning | #F59E0B | #FBBF24 | 警告 |
| --danger | #EF4444 | #F87171 | 危险 |
| --info | #0EA5E9 | #38BDF8 | 提示 |

### 1.6 字号阶梯（rem-like，使用 px）

| token | px | line-height |
|---|---|---|
| --fs-xs | 11 | 14 |
| --fs-sm | 12 | 18 |
| --fs-base | 14 | 22 |
| --fs-md | 15 | 22 |
| --fs-lg | 17 | 24 |
| --fs-xl | 20 | 28 |
| --fs-2xl | 24 | 32 |
| --fs-3xl | 32 | 40 |

字重：400 / 500 / 600 / 700。

### 1.7 间距（4 倍率）

`--sp-1 = 4`、`--sp-2 = 8`、`--sp-3 = 12`、`--sp-4 = 16`、`--sp-5 = 20`、`--sp-6 = 24`、`--sp-8 = 32`、`--sp-10 = 40`、`--sp-12 = 48`

### 1.8 圆角

`--r-xs=4` `--r-sm=8` `--r-md=12` `--r-lg=16` `--r-xl=20` `--r-2xl=24` `--r-pill=999`

### 1.9 动效

- timing：`--ease-out` = cubic-bezier(0.16, 1, 0.3, 1)；`--ease-std` = cubic-bezier(0.4, 0, 0.2, 1)
- duration：`--d-fast=120ms` `--d-base=200ms` `--d-slow=320ms`

---

## 2. 组件库规格

### button
- 高度 44 / 36 / 28；圆角 `--r-md`；字重 600；transition `--d-fast --ease-std`
- variant：primary（accent 实色，白字）/ secondary（border + accent 文）/ ghost（透明 + fg-mute）/ danger
- 状态：hover（亮度 +4%）/ active（亮度 -4%、scale 0.98）/ disabled（opacity 0.4）

### card
- bg-base + shadow-sm + r-lg + padding sp-4
- hover：shadow-md + translateY(-2px)
- active：shadow-sm + translateY(0)

### chip
- 高 32、padding 0 sp-3、r-pill、border 1px
- 默认：border + fg-mute；选中：accent-soft 底 + accent 文 + accent border
- 带 dot 时：dot 直径 8、占位左 sp-2

### tag
- 高 22、padding 0 sp-2、r-sm、字号 fs-xs
- 场景 tag：场景色 soft 底 + 场景色文（如：合拍伴侣 tag = `rgba(192,132,252,0.12)` + `#C084FC` 文）

### avatar
- 直径 32 / 40 / 56 / 80；圆角 50%
- 右下角分身角标：12px Low-poly 缩略

### input
- 高 44、border 1px + bg-base + r-md
- focus：border accent + 阴影 0 0 0 3px accent-soft
- 错误：border danger + 下方 12px danger 文

### toast
- 顶部下滑、底色 bg-elev + shadow-lg + r-md、3s 自动消失
- 成功带 ✓ icon（success 色）

### modal / half-sheet
- modal：居中、宽 320、r-xl、padding sp-6
- half-sheet：底部上滑、上圆角 r-2xl、抓手条 36×4

### tab-bar
- 高 56 + safe-area；3 项；当前项 accent + 上方 2px 圆角胶囊
- icon 24、字 fs-xs

### icon
- 线性图标，stroke 1.75；统一 24×24
- 来源：Lucide Icons 风格

---

## 3. Low-poly 分身视觉规格

### 3.1 风格
- 真人形剪影、低多边形切面
- 面切数随完成度增加：Lv.1（粗 ~30 面）/ Lv.5（中 ~80 面）/ Lv.10（精 ~200 面）
- 配色：accent 主色 + 切面光（白 alpha 0.2 高光、黑 alpha 0.3 阴影）
- 浅色主题下：人形外加 1px accent border 提升轮廓
- 暗色主题下：accent glow（box-shadow 24px accent 30%）

### 3.2 SVG 多边形示例（Lv.1 头部 + 肩，简化）

```html
<svg viewBox="0 0 200 240" width="160" height="192">
  <defs>
    <linearGradient id="lp-light" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="var(--accent)" stop-opacity="1"/>
      <stop offset="1" stop-color="var(--accent-strong)" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <!-- 头 -->
  <polygon points="100,20 140,50 130,100 70,100 60,50" fill="url(#lp-light)"/>
  <polygon points="100,20 140,50 100,55" fill="rgba(255,255,255,0.18)"/>
  <polygon points="100,20 60,50 100,55" fill="rgba(0,0,0,0.10)"/>
  <!-- 颈 -->
  <polygon points="85,100 115,100 120,120 80,120" fill="var(--accent-strong)"/>
  <!-- 肩 -->
  <polygon points="50,130 150,130 175,200 25,200" fill="url(#lp-light)"/>
  <polygon points="100,130 150,130 175,200 100,200" fill="rgba(0,0,0,0.08)"/>
</svg>
```

### 3.3 三档差异

| Lv | 切面 | 视觉效果 |
|---|---|---|
| Lv.1 | 极简 7-8 块 | 抽象、像剪影 |
| Lv.5 | 中等 ~30 块 | 有体积、有面部暗示 |
| Lv.10 | 精细 ~80 块 | 有发型/服装暗示 |

升级动效：相邻档间用 SVG morph + 200ms ease-out，切面"裂开"再"对齐"。

---

## 4. 空 / 加载 / 错误 视觉

### 空状态
- 居中插画 120×120（用纯几何 SVG，主色 accent + 中性灰）
- 标题 fs-lg、副标 fs-sm fg-mute
- CTA 按钮 primary

### 加载（骨架屏）
- 用 bg-mute 矩形，带 shimmer：linear-gradient 90deg + 1.4s 循环

### 错误
- 居中 ⚠ icon（danger 色 32px）+ 1 句"出了点问题" + 1 句解释 + "重试"按钮

---

## 5. 主题切换器 UI 规格

放在 index.html **顶栏右侧**：

```
[ Match AI 6.0 ]                      [☀/🌙 toggle] [● ● ● ● ● 主色 swatches]
```

- toggle：宽 56 高 28 胶囊，左 ☀ 右 🌙，滑块 24×24 圆，过渡 200ms
- swatches：5 个 28×28 圆形，hover 缩放 1.1，当前选中外圈 2px 同色 ring
- 切换时：写入 `<html data-theme="...">` 和 `<html data-accent="...">`，并 postMessage 给所有 iframe 同步

---

## 6. 页面布局原则

- **device frame**：375 × 812（iPhone 13 mini 友好），外圆角 44，内圆角 34，padding 12，黑边
- **顶部状态栏**：仿微信小程序胶囊（左 时间 9:41、右 信号/电量 + 胶囊"... ○"）高 44
- **底部 tab bar**（仅主 tab 页）高 56 + 34 home indicator
- **内容区栅格**：左右 padding `--sp-4`(16)；卡片间距 `--sp-3`(12)
- **页面主标题**：fs-2xl、fw-700、上 padding sp-5

---

## 7. 视觉决策摘要（< 200 字）

完全服从 UX 决策："默认浅色、可切暗色、主色 5 候选"。**双主题等成熟度**：light 走软白 + 微阴影 + 微纸感、dark 走深空蓝 + 玻璃高光，各自重写 token，不做反色。**主色 5 swatches**（indigo / violet / cyan / amber / mint）通过 `data-accent` 切，影响所有 primary CTA / chip 选中态 / Low-poly 分身。**场景 5 色固定不变**（合拍搭子 / 伴侣 / 求职 / 技能 / 易物），仅出现在 chip dot / tag / 高合拍光晕 / 场景 CTA 渐变 4 个位置。**Low-poly 分身**用 SVG 多边形 + 主色渐变 + 高低光面，3 档完成度（7/30/80 面）。**字体** Inter + PingFang SC。**间距 4 倍率**、**圆角阶梯 4-24**、**动效 120/200/320 ms 三档**统一缓动。组件库覆盖 button/card/chip/tag/avatar/input/toast/modal/half-sheet/tab-bar。
