# 精品大狗不可能不教（简称《狗叫教程》）

> 《狗叫教程》是一套围绕 [OpenDoge](https://github.com/OpenDogeRobotics/OpenDoge_origin) 全栈开源四足机器人的中文教程站。

站点使用 **Next.js 16 + Fumadocs** 构建，覆盖从行业全景、硬件结构、软件运行时、控制算法到强化学习与实机部署的完整链路。当前内容已同步到 OpenDoge **2026-11** 的技术路线：

- 训练主线：**mjlab 1.6（MuJoCo-Warp）+ RSL-RL PPO**
- 部署主线：**非 ROS C++17 单进程运行时**
- 训练/部署契约：**48 维观测、12 维动作、`Kp=12`、`action_scale=0.25`**
- 硬件版本：**OpenDoge / OpenDog V1.1**
- 在线仿真器：<https://opendogerobotics.github.io/>

> 旧版的 Isaac Gym + HIMLoco 训练栈、ROS2 部署链和 49 维策略属于历史分支/旧版本，教程中已标注，不再作为主线。

---

## 目录

- [功能特性](#功能特性)
- [内容结构](#内容结构)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [环境变量](#环境变量)
- [常用命令](#常用命令)
- [项目结构](#项目结构)
- [编写文档](#编写文档)
- [搜索与 AI 问答](#搜索与-ai-问答)
- [部署](#部署)
- [技术口径与内容维护](#技术口径与内容维护)
- [已知限制](#已知限制)
- [相关仓库与链接](#相关仓库与链接)
- [贡献](#贡献)
- [许可与转载](#许可与转载)
- [致谢](#致谢)

---

## 功能特性

- **30 篇内容**：教程首页 + 快速入门 9 篇 + 硬件 / 软件 / 控制 / AI 各 5 篇。
- **完整技术路线**：覆盖硬件拓扑、URDF/MJCF、SocketCAN、48 维运行时、状态机、安全监控、运动学、步态、MPC/WBC、RL、BC/DAgger 与 Sim2Real。
- **中文全文搜索**：Mandarin 分词 + 2–3 字中文 n-gram，避免「运动学」被拆成「运动 / 学」后搜不到。
- **AI 问答**：基于站内文档检索的 RAG 助手，先搜索再回答，并给出来源链接。
- **Markdown 友好**：每页可复制 Markdown、跳转 GitHub 编辑，同时输出 `llms.txt`、`llms-full.txt` 和单页 Markdown。
- **主题与响应式**：Fumadocs 默认设计系统 + 自定义首页、课程体系、学习路径和深浅色适配。
- **OG 图与 metadata**：按页面生成 Open Graph 图，带站点级 SEO 配置。

---

## 内容结构

```text
content/docs/
├── index.mdx                    # 教程首页
├── 01-quick-start/              # 快速入门（9 篇）
│   ├── industry-panorama.mdx    # 行业全景与主流开源方案
│   ├── knowledge-map.mdx        # 五层技术栈知识地图
│   ├── learning-path.mdx        # 三条学习路线
│   ├── project-selection.mdx    # 项目选型与六仓库 clone 顺序
│   ├── toolchain-prep.mdx       # uv + mjlab + 部署环境
│   ├── project-overview.mdx     # V1.1 架构与 48 维契约
│   ├── environment-setup.mdx    # 最小仿真环境
│   └── first-run.mdx            # 浏览器 / MuJoCo 首次运行
├── 02-hardware/                 # 硬件篇（5 篇）
├── 03-software/                 # 软件篇（5 篇）
├── 04-control/                  # 控制算法（5 篇）
└── 05-ai/                       # AI 与具身智能（5 篇）
```

每一章都包含：

- `index.mdx`：本章导读、学习目标、阅读顺序和产出；
- 若干篇正文：按「这一章在干嘛 → 原理 → 代码 / 命令 → 常见问题 → 小结」组织；
- `meta.json`：侧边栏标题、描述和页面顺序。

---

## 技术栈

| 层 | 技术 |
|----|------|
| 框架 | Next.js 16.2（App Router、Turbopack） |
| UI | React 19、Tailwind CSS 4、Fumadocs UI |
| 文档 | Fumadocs MDX 15 / Core 16 |
| 语言 | TypeScript 6 |
| 搜索 | Fumadocs Orama + `@orama/tokenizers`（Mandarin） |
| AI | Vercel AI SDK、`@openrouter/ai-sdk-provider` |
| 内容 | MDX、Remark GFM、Shiki 代码高亮（Fumadocs 内置） |
| 数学公式 | remark-math + KaTeX（经 `<Math>` 组件在渲染时生成 HTML） |
| 包管理 | pnpm 10 |

---

## 快速开始

### 环境要求

- Node.js **20+**（推荐 22 / 24）
- pnpm **10+**
- 能访问 GitHub 的网络环境

### 安装与启动

```bash
git clone https://github.com/OpenDogeRobotics/GOUJIAO.git goujiao-tutorial
cd goujiao-tutorial

pnpm install
pnpm dev
```

> GitHub 仓库 slug 为 `GOUJIAO`，仅作为代码托管地址；教程正式名称是「精品大狗不可能不教」，简称《狗叫教程》。

打开 <http://localhost:3000>。

`pnpm install` 的 `postinstall` 会执行 `fumadocs-mdx`，在 `.source/` 下生成文档索引。如果 `.source/server.ts` 意外为空，可以手动重新生成：

```bash
pnpm exec fumadocs-mdx
```

> Windows 上如果通过某些包装器启动时终端没有输出，可以直接用
> `node node_modules/next/dist/bin/next dev` 启动，行为与 `pnpm dev` 相同。

---

## 环境变量

在项目根目录创建 `.env.local`：

```bash
# AI 问答（可选；不配置时 /api/chat 返回 503 提示）
OPENROUTER_API_KEY=sk-or-...

# 可选：覆盖默认模型
OPENROUTER_MODEL=anthropic/claude-3.5-sonnet

# 可选：站点对外 URL，用于 metadata / Open Graph
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

| 变量 | 必填 | 用途 |
|------|------|------|
| `OPENROUTER_API_KEY` | AI 问答必填 | 调用 OpenRouter 模型 |
| `OPENROUTER_MODEL` | 否 | 覆盖默认模型；默认 `anthropic/claude-3.5-sonnet` |
| `NEXT_PUBLIC_SITE_URL` | 否 | 生成绝对 URL、OG 图和 canonical 链接；默认 `http://localhost:3000` |

> `/api/search` 不依赖外部服务；即使没有 OpenRouter key，站内搜索仍然可用。

---

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器（Turbopack，已禁用 source map 以降低内存占用） |
| `pnpm build` | 生产构建，生成静态页面 |
| `pnpm start` | 启动生产服务器（需先 `pnpm build`） |
| `pnpm types:check` | 重新生成 MDX/路由类型并运行 `tsc --noEmit` |
| `pnpm exec fumadocs-mdx` | 手动重新生成 `.source/` |
| `pnpm add <pkg>` | 添加依赖 |
| `pnpm approve-builds` | 允许 esbuild / sharp 等依赖执行构建脚本（pnpm 提示时使用） |

---

## 项目结构

```text
goujiao-tutorial/
├── content/
│   └── docs/                     # 所有教程 MDX 与 meta.json
├── src/
│   ├── app/
│   │   ├── (home)/page.tsx       # 首页（Hero / 课程体系 / 三步上手）
│   │   ├── docs/[[...slug]]/     # 文档渲染页
│   │   ├── api/search/route.ts   # 中文全文搜索
│   │   ├── api/chat/route.ts     # AI RAG 问答
│   │   ├── llms.txt/route.ts     # LLM 索引
│   │   ├── llms-full.txt/route.ts
│   │   ├── llms.mdx/docs/        # 单页 Markdown 输出
│   │   └── og/docs/              # 动态 OG 图
│   ├── components/
│   │   ├── home/                 # 首页组件
│   │   ├── docs/tech-stack.tsx   # 行业全景里的五层技术栈图
│   │   ├── ai/search.tsx         # AI 问答面板
│   │   └── mdx.tsx               # MDX 默认组件
│   └── lib/
│       ├── source.ts             # Fumadocs loader / 页面路径
│       ├── shared.ts             # 站点名、GitHub 配置、路由前缀
│       └── layout.shared.tsx     # 文档布局与导航
├── source.config.ts              # Fumadocs MDX 配置
├── next.config.mjs
├── proxy.ts                      # Markdown 内容协商 / 重写
└── package.json
```

---

## 编写文档

### 新增一篇文档

1. 在对应章节目录下创建 `.mdx` 文件：

```mdx
---
title: 我的新章节
description: 一句话说明这页解决什么问题
---

# 我的新章节 🚀

正文……
```

2. 把文件名加入同目录的 `meta.json` 的 `pages` 数组（决定侧边栏顺序）：

```json
{
  "title": "软件篇",
  "pages": ["index", "architecture", "communication", "ros-integration", "firmware-source"]
}
```

3. 运行 `pnpm dev` 预览，并在提交前跑 `pnpm types:check`。

### MDX 约定

Fumadocs 使用 MDX，不是原生 HTML：

- 可以在 MDX 中写 JSX 标签，但 HTML 属性要改成 JSX 形式：
  - `class` → `className`
  - `style="..."` → `style={{ ... }}`
- 不要写裸自动链接 `<https://example.com>`，MDX 会把它当 JSX 解析；请使用 `[示例](https://example.com)`。
- 内置可用组件：`<Callout>`、`<Cards>`、`<Card>`；复杂图表建议做成 React 组件，再在 MDX 中 `import`。
- 自定义组件放在 `src/components/`，例如行业全景页的 `TechStack`：

```mdx
import TechStack from '@/components/docs/tech-stack';

## 五层技术栈

<TechStack />
```

- 内部链接使用绝对路径，例如 `/docs/03-software/firmware-source`，并在本地检查是否 404。

### 数学公式

行内公式用 `$...$`，独立公式用 `$$...$$`：

```mdx
杜宾动力学：$\tau = J^T F$。

$$
J = \begin{bmatrix}
\frac{\partial x}{\partial \theta_1} & \frac{\partial x}{\partial \theta_2}
\end{bmatrix}
$$
```

- 大括号直接写 `{` / `}` 即可，MDX 管线会先把公式交给 remark-math；
- 不要在公式里写 `#` 注释（KaTeX 不支持），注释放到公式外；
- 公式由 `src/components/math.tsx` 在渲染时调用 KaTeX，新增 `\operatorname` 等命令前先本地预览。

### 内容口径

写 OpenDoge 相关章节时，以最新仓库为准：

- 训练主线：`OpenDoge_train` 的 `mjlab` 分支；
- 部署主线：`OpenDoge_deploy`（不是旧的 `OpenDoge_firmware`）；
- 观测/动作：48 维 / 12 维；
- 默认姿态：`(0, 0.8, -1.6)` × 4；
- PD：`Kp=12`、`Kd=0.5`（训练/仿真）、`Kd=0.8`（实机）；
- 频率：100 Hz 策略 / 200 Hz 目标 / 200 Hz CAN；
- 旧 49 维策略、ROS2 控制链、Isaac Gym 主线只作为历史说明。

---

## 搜索与 AI 问答

### 站内搜索

- 路由：`GET /api/search?query=...`
- 索引：Fumadocs 从所有 MDX 页面构建；
- 中文优化：`src/app/api/search/route.ts` 使用 Mandarin tokenizer，并补充 2–3 字中文 n-gram，让「运动学」等完整词优先命中对应页面；
- 无外部依赖，部署后即可用。

### AI 问答

- 前端：`src/components/ai/search.tsx`，文档页右下角「AI 问答」；
- 后端：`src/app/api/chat/route.ts`；
- 模型：OpenRouter；
- 检索：AI 先调用 `search` 工具搜索站内文档，再基于结果回答，并提示引用来源；
- 未配置 `OPENROUTER_API_KEY` 时返回 503，不会静默失败。

---

## 部署

### Vercel（推荐）

1. 导入仓库；
2. 设置环境变量（至少 `NEXT_PUBLIC_SITE_URL`；需要 AI 问答再加 `OPENROUTER_API_KEY`）；
3. 使用默认的 Next.js 构建配置即可。

### 自托管

```bash
pnpm install
pnpm build
pnpm start
```

生产服务器默认监听 `3000` 端口。`/api/search` 和 `/api/chat` 是动态路由，需要 Node 运行时；其余文档页在构建时静态生成。

如果使用反向代理，请把 `NEXT_PUBLIC_SITE_URL` 设置为最终对外域名，否则 OG 图和 canonical 链接会指向 localhost。

---

## 技术口径与内容维护

本站内容跟随 OpenDoge 主仓库更新。维护时请优先核对：

| 内容 | 权威来源 |
|------|----------|
| 项目总览、路线图、跨仓库契约 | [OpenDoge_origin](https://github.com/OpenDogeRobotics/OpenDoge_origin) |
| 机械、器件、BOM | [OpenDoge_hardware](https://github.com/OpenDogeRobotics/OpenDoge_hardware) |
| URDF / MJCF / STL | [OpenDoge_description](https://github.com/OpenDogeRobotics/OpenDoge_description) |
| 训练任务、baseline、导出 | [OpenDoge_train](https://github.com/OpenDogeRobotics/OpenDoge_train)（`mjlab` 分支） |
| 48 维运行时、CAN、上机手册 | [OpenDoge_deploy](https://github.com/OpenDogeRobotics/OpenDoge_deploy) |
| 浏览器仿真 | [OpenDogeRobotics.github.io](https://github.com/OpenDogeRobotics/OpenDogeRobotics.github.io) |

**注意**：`OpenDoge_deploy` 的 README 目前仍有部分旧 49 维参数的描述，跨仓库契约以 `OpenDoge_origin` 和 deploy 实际代码/配置为准。更新内容时不要只对照 README。

---

## 已知限制

- **AI 问答需要 OpenRouter key**；没有 key 时该功能不可用，但搜索和文档阅读不受影响。
- **OG 图中文动态字体**依赖 `next/og` 在构建时拉取字体；离线/受限网络下会回退，页面本身不受影响。
- **开发服务器**在 Windows + Turbopack 下快速连续抓取大量页面时可能因内存占用过高而退出；`pnpm dev` 已禁用 source map 缓解，正常浏览和生产构建稳定。
- **OpenDoge 项目本身**：实机 RL 行走仍在调试，完整 BOM/装配文档尚未发布；教程会跟随上游更新。
- **内容范围**：不覆盖人形机器人、多机协同、商业级可靠性设计等相邻方向。

---

## 相关仓库与链接

- 教程仓库（GitHub）：<https://github.com/OpenDogeRobotics/GOUJIAO>
- 项目总览：<https://github.com/OpenDogeRobotics/OpenDoge_origin>
- 在线仿真器：<https://opendogerobotics.github.io/>
- Fumadocs 文档：<https://fumadocs.dev>
- Next.js 文档：<https://nextjs.org/docs>

---

## 贡献

欢迎修正错别字、补充踩坑记录、更新过时参数或新增示例。

提交 Issue 时请尽量包含：

- 操作系统与版本；
- 完整命令；
- 完整报错；
- 相关仓库的 commit / 分支；
- 已尝试过的排查步骤。

提交 PR 前建议：

```bash
pnpm types:check
pnpm build
```

并确认内部链接没有 404、命令与最新仓库一致。

---

## 许可与转载

本教程仓库暂未附带独立的 `LICENSE` 文件。引用、转载或商用教程内容前，请先联系维护者确认授权。

教程中涉及的 OpenDoge 子仓库按各自许可证发布：

- `OpenDoge_train`、`OpenDoge_deploy`、`OpenDogeRobotics.github.io`：Apache-2.0；
- `OpenDoge_description`：BSD；
- 硬件 CAD / STEP / 3MF：使用前请阅读 `OpenDoge_hardware` 仓库说明。

---

## 致谢

- [Fumadocs](https://fumadocs.dev) — 文档框架、搜索与 UI；
- [Next.js](https://nextjs.org) — React 全栈框架；
- [OpenDogeRobotics](https://github.com/OpenDogeRobotics) — 机器人硬件、训练、部署与浏览器仿真；
- [mjlab](https://github.com/mujocolab/mjlab) / [RSL-RL](https://github.com/leggedrobotics/rsl_rl) — 训练与 PPO 实现；
- 所有让四足机器人更便宜、更开放的开源项目与社区。
