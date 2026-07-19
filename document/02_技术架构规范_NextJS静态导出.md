# 牛馬チャン家族 官方网站 — 技术架构规范（Next.js App Router / 静态导出优先）

> 本文档给 Claude Code 在初始化工程时直接参照执行。

---

## 一、技术选型总结

| 项目 | 选择 | 说明 |
|---|---|---|
| 框架 | **Next.js（最新稳定版，App Router）** | 不用 Astro/纯 Vite，理由：为后续可能的 SSR/API Routes 保留升级路径，同时练手主流 React 技术栈 |
| 渲染模式（第一版） | **纯静态导出** `output: 'export'` | 部署到 S3 + CloudFront，无需 EC2/Node 常驻服务器 |
| 渲染模式（预留） | 后续如需 SSR/ISR，去掉 `output: 'export'`，改用 AWS Amplify Hosting 部署 | 不使用 `@sls-next/serverless-component`（已过时、停止维护） |
| 样式 | Tailwind CSS | 组件化 UI，配合治愈系配色，方便统一主题变量管理各角色专属色 |
| 三语支持 | 基于 `[locale]` 动态路由分段（`app/[locale]/...`），不依赖 next-intl 等重型i18n库的服务端能力（因为要保持静态导出兼容） | 语言数据放 JSON，组件按 `locale` 参数选取对应字段 |
| 假名注音 | 原生 `<ruby><rt>` 标签 + CSS class 控制显示/隐藏 | 不依赖任何第三方假名转换库，内容里直接手写好 ruby 标注（因为你的故事文本已经是人工精心撰写的三语内容，不需要自动转换） |
| 内容管理 | 内容与代码分离，角色/故事数据放 `content/` 目录 JSON 文件 | 新增角色/故事 = 加数据文件 + 素材图，不需要碰页面组件代码 |
| 图片 | 存放于 `public/images/`，Next.js 静态导出模式下**不能用** `next/image` 的默认 Image Optimization（该功能需要服务端），需设置 `images: { unoptimized: true }` | 图片提前手动压缩好（可用 Squoosh/sharp 脚本批量处理后再放入项目） |
| 部署目标 | S3（静态资源）+ CloudFront（CDN/HTTPS） | `next build` 产出的 `out/` 目录整体上传 S3 |
| 表单/后端能力（预留，不在第一版实现） | 独立的 API Gateway + Lambda（不依赖 Next.js API Routes），前端用原生 `fetch()` 调用 | 保持前端纯静态、后端能力可插拔的解耦架构 |

---

## 二、目录结构规范

```
gyuuba-chan-site/
├── app/
│   ├── [locale]/                      # zh / ja / en 三语路由分段
│   │   ├── layout.tsx                 # 语言级 layout：Header/Footer/字体
│   │   ├── page.tsx                   # 首页
│   │   ├── characters/
│   │   │   ├── page.tsx               # 角色图鉴一览
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # 角色详情页
│   │   ├── stories/
│   │   │   ├── page.tsx               # 故事连载一览
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # 故事全文阅读页
│   │   ├── about/
│   │   │   ├── page.tsx               # 关于本作
│   │   │   └── creator/
│   │   │       └── page.tsx           # 关于创作者（可选）
│   │   ├── news/
│   │   │   └── page.tsx               # 更新记录（可选，先占位）
│   │   ├── contact/
│   │   │   └── page.tsx               # 联系我们
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   └── terms/
│   │       └── page.tsx
│   ├── layout.tsx                     # 根 layout（最外层 html/body）
│   └── not-found.tsx                  # 自定义 404
│
├── content/                            # 内容数据层（详见 03 数据结构规范文档）
│   ├── site-meta.json                  # 站点标题、导航文案、slogan等通用三语文案
│   ├── characters/
│   │   ├── official/
│   │   │   ├── gyuuba.json
│   │   │   ├── kouchou.json
│   │   │   ├── kuroneko.json
│   │   │   ├── hinata.json
│   │   │   └── hina.json
│   │   └── reserve/
│   │       ├── usagi.json
│   │       ├── kame.json
│   │       ├── tanuki.json
│   │       ├── hamster.json
│   │       ├── kojika.json
│   │       ├── panda.json
│   │       └── namakemono.json
│   └── stories/
│       ├── episode-01.json
│       ├── episode-02.json
│       ├── episode-03.json
│       └── episode-04.json
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   └── FuriganaToggle.tsx
│   ├── character/
│   │   ├── CharacterCard.tsx
│   │   ├── CharacterDetail.tsx
│   │   └── RelationBadge.tsx
│   └── story/
│       ├── StoryCard.tsx
│       ├── StoryTimeline.tsx
│       └── RubyText.tsx               # 封装 <ruby> 渲染的小组件
│
├── lib/
│   ├── i18n.ts                        # locale 相关工具函数（获取当前语言、生成三语路径等）
│   └── content.ts                     # 读取 content/ 目录 JSON 的工具函数（构建时用）
│
├── public/
│   └── images/
│       ├── characters/
│       │   ├── gyuuba/                # 每个角色一个子目录：立绘、图标、表情差分
│       │   └── ...
│       ├── stories/
│       │   └── episode-01/            # 每篇故事的插图
│       └── shared/                    # 家族合影、Logo等通用素材
│
├── next.config.js
├── tailwind.config.ts
├── package.json
└── README.md
```

---

## 三、`next.config.js` 关键配置（第一版）

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // 静态导出，产出纯静态 HTML/CSS/JS 到 out/ 目录
  images: {
    unoptimized: true,       // 静态导出模式下必须关闭默认图片优化（该功能依赖服务端）
  },
  trailingSlash: true,       // 建议开启，确保 S3 静态托管时目录形式路径能正确匹配 index.html
};

module.exports = nextConfig;
```

> **为后续 SSR 预留的开关点**：等真的需要 SSR/API Routes 时，只需删除 `output: 'export'` 一行，并把部署方式从"S3静态托管"切换为"AWS Amplify Hosting"（支持 Next.js 全功能）。页面代码本身不需要重写，这是选 Next.js 而非 Astro 的核心原因。

---

## 四、多语言路由方案说明

- 不使用 `next-intl` 这类依赖服务端 middleware 的库（会与静态导出冲突），改为：
  - 用 `generateStaticParams()` 在构建时枚举 `['zh', 'ja', 'en']`，为每个语言生成对应静态页面
  - 每个页面组件读取 `params.locale`，从 `content/` 对应 JSON 里取出该语言字段渲染
  - `LanguageSwitcher` 组件本质上只是把当前路径的 locale 段替换成目标语言，做纯前端跳转（`<Link href={...}>`），不涉及服务端判断

## 五、假名注音实现方案

- 故事/角色文案的日语字段，在 JSON 数据里直接写成带 ruby 标记的结构，例如：
  ```json
  { "text": "今日も[一日:いちにち]頑張るぞい" }
  ```
- `RubyText.tsx` 组件解析 `[汉字:假名]` 这种自定义标记语法（或直接存 HTML 字符串亦可，视你实际写作习惯而定），渲染为：
  ```html
  今日も<ruby>一日<rt>いちにち</rt></ruby>頑張るぞい
  ```
- CSS 控制显示/隐藏：
  ```css
  body.no-furigana rt { display: none; }
  ```
- `FuriganaToggle` 组件仅在 `locale === 'ja'` 时渲染，点击切换 `<body>` 的 class，用 React state + `useEffect` 简单实现即可，不需要额外状态管理库

---

## 六、构建与部署流程（第一版，纯静态）

```bash
npm install
npm run build        # 生成 out/ 目录
# 上传 out/ 目录内容到 S3 bucket（建议开启静态网站托管，或仅作为 CloudFront Origin）
aws s3 sync out/ s3://your-bucket-name/ --delete
# CloudFront 做 CDN + HTTPS，需要时手动触发 Invalidation 清缓存
```

具体 S3/CloudFront/域名/证书的 AWS 侧配置细节（bucket policy、OAC、ACM证书等），建议在 Claude Code 工程里另起一个 `infra/README.md` 记录部署步骤，具体值等你实际操作 AWS 控制台/CLI 时再逐步补充。

---

## 七、响应式设计规范（跨屏幕自适应）

**结论：Tailwind CSS 原生支持响应式设计，不需要额外引入媒体查询方案。**

Tailwind 的做法是把 CSS 媒体查询封装成了"响应式前缀"，写在 className 里，不需要手写 `@media` 语句：

```jsx
// 示例：角色卡片在不同屏幕宽度下，每行显示的列数不同
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
  {/* 移动端2列 → 平板3列 → 小型桌面4列 → 大屏5列 */}
</div>
```

### 7.1 默认断点（breakpoints）

Tailwind 默认提供以下断点，前缀越靠后代表"该宽度及以上"生效（mobile-first，即不加前缀的样式默认作用于最小屏幕，再用前缀逐级覆盖）：

| 前缀 | 最小宽度 | 典型对应设备 |
|---|---|---|
| （无前缀） | 0px | 手机（默认基准，先设计好移动端样式） |
| `sm:` | 640px | 大屏手机/竖屏平板 |
| `md:` | 768px | 平板 |
| `lg:` | 1024px | 笔记本/小型桌面 |
| `xl:` | 1280px | 桌面显示器 |
| `2xl:` | 1536px | 大屏桌面 |

如果家族角色卡片网格、导航栏折叠（移动端汉堡菜单）、故事阅读页的排版宽度这些有特殊断点需求，也可以在 `tailwind.config.ts` 里自定义断点值，不局限于默认这6档。

### 7.2 对本项目的具体应用建议

- **Header 导航**：桌面端横向展开完整导航；移动端（`< md`）收起为汉堡菜单，语言切换/假名开关可以放进菜单里或做成图标按钮
- **角色卡片网格**：移动端单列或双列纵向堆叠，桌面端多列网格（如上面代码示例）
- **故事阅读页正文**：桌面端限制最大阅读宽度（如 `max-w-2xl mx-auto`，避免大屏上一行字太长不好读），移动端占满宽度并保留左右内边距（`px-4`）
- **首页 Hero 大图**：移动端裁切/换用竖版构图的素材（如果有），桌面端展示完整横版全家福图；可以用 Tailwind 的 `hidden md:block` / `block md:hidden` 分别控制显示不同版本的图片，或用 `object-cover` 配合容器高度控制裁切效果
- **假名 ruby 注音**：小屏幕上 `<rt>` 注音文字建议整体字号跟着正文等比例缩小，避免换行错乱，这个可以用 Tailwind 的 `text-[0.6em]` 之类的相对单位保证比例稳定，而不是固定像素值

### 7.3 验收标准补充

- 需要在至少 3 个典型宽度下人工验证一遍显示效果：手机（375px 左右）、平板（768px 左右）、桌面（1440px 左右）
- 建议交给 Claude Code 时，明确要求"每个页面组件在实现时同步写好响应式 className，不要先写死桌面版再后补移动端"，这样返工成本最低

---

## 八、后续 SSR/后端能力的解耦原则（重要，务必遵守）

即使未来加论坛/表单等动态功能，**优先原则依然是**：
- 静态页面继续保持 `output: 'export'` + S3 托管，不要因为一个小功能就把整个网站切换成 SSR
- 动态功能（如表单提交、未来论坛）通过**独立的 API Gateway + Lambda** 提供，前端用 `fetch()` 调用，与页面渲染方式解耦
- 只有当"页面内容本身需要根据请求实时变化"（如个性化内容、需要服务端权限判断）时，才考虑去掉静态导出改用 Amplify Hosting 跑 SSR
