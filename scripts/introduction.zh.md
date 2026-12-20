**实战视频讲解与预算拆解（YouTube）：** [Muse Video 2 API + Muse Image 2 API: Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [Muse Image 2 API：$0.008 价格、文字渲染与 10 图编辑实测](https://www.youtube.com/watch?v=APan4yUcGqQ) · [Muse Video 2 API Pricing: 125 Clips for $10? Real Costs at $0.01/s](https://www.youtube.com/watch?v=l9SFnLskI_A) · [Muse Video 2 API — 125 clips for 833.20 RUB (RU)](https://www.youtube.com/watch?v=Ugxzk2jEmuI)（`00:00` 原生音频实测 · `00:35` Image 2 提示词 · `01:12` `reference_images` JSON · `03:00` 价格与重试）

面向 **Meta Muse Video 2**（`muse-video-2`）与 **Meta Muse Image 2**（`muse-image-2`）的开源提示词与实战案例画廊，全量收录 **234 条经核验的 X 精选公开帖子与改编提示词**（142 条视频 + 92 条图片，全量永久 R2 WebP 托管），全部保留原作者署名并可直接通过 **BeatAPI** 一键复现。

## 公开独立盲测榜首成绩（2026 年 12 月发布窗口实测）

- **Arena.ai Video Arena（匿名人类偏好盲测）**：**文生视频 #1**（Elo `1,595`，52 个模型）、**图生视频 #1**（Elo `1,580 ± 18`）、**视频编辑 #1**（Elo `1,451 ± 21`）三榜登顶。
- **Artificial Analysis Video Arena（AA-Video v2.1, 720p）**：**带音频文生视频 #1**（Elo `1,260`，95% CI `1,247–1,273`）、**视频编辑 #1**（Elo `1,255`）、**图生视频 #3**（Elo `1,185`）。
- **DesignArena（Intelligence.ai 多模态盲测）**：**多图参考生视频 #1**（Elo `~1,416`），领先第二名 **超过 100 Elo 分**。
- **Arena.ai Image Arena（`muse-image-2`）**：**多图编辑 #4**（Elo `1,480 ± 6`）、**单图编辑 #7**（Elo `1,459 ± 7`）、**文生图 #7**（Elo `1,368 ± 8`）。

## 为什么通过 BeatAPI 调用 Muse Video 2 & Muse Image 2

| 核心能力 | Meta Muse Video 2 (`muse-video-2`) | Meta Muse Image 2 (`muse-image-2`) |
| --- | --- | --- |
| **BeatAPI 接口** | `POST https://api.beatapi.io/v1/videos/tasks` | `POST https://api.beatapi.io/v1/images/tasks` |
| **BeatAPI 公开价格** | **`$0.01 / 秒`**（4 秒 `$0.04`，10 秒 `$0.10`，30 秒 `$0.30`） | **`$0.008 / 张`**（全画幅同价） |
| **对比 Meta 官方 API** | **直省 87.5% / 便宜 8 倍**（Meta 官方 `$0.08/秒`） | **省 20%**（Meta 官方 `$0.01/张`） |
| **输出规格** | 4–30 整秒、720p / 24fps、**自带原生同步空间音频** | 每次任务输出 1 张高像素原生尺寸图片 |
| **多图参考输入** | `reference_images`：1–10 条公开 HTTPS 图链（≤40 MB，0 加价） | `images`：1–10 条公开 HTTPS 图链（≤40 MB，0 加价，字段名不同） |
| **支持画幅** | `21:9`、`16:9`（默认）、`4:3`、`1:1`、`3:4`、`9:16` | `auto`（默认）、`1:1`、`16:9`、`9:16`、`4:3`、`3:4` |
| **失败退款保障** | `muse-video-2`（按秒计费）单任务失败退回该任务预留金额；实出更短按实际秒数扣费；链式流程中已成功步骤单独计费，最终结算以 `data.usage` 为准 | `muse-image-2`（按张计费）单任务失败退回该任务预留金额；链式流程中已成功步骤单独计费，最终结算以 `data.usage` 为准 |

## Muse Image 2 -> Muse Video 2 黄金闭环（10 秒成片仅 `$0.108`）

1. 先用 **`muse-image-2`**（`$0.008/张`）生成或传入最多 10 张参考图（`images`）精准锁死角色、商品与美术关键帧。
2. 将返回的 HTTPS `output.url` 直接传入 **`muse-video-2`** 的 `reference_images` 字段，一次生成 4–30 秒 720p 原生同步音频大片（`$0.01/秒`，比官方 `$0.08/秒` 直省 **87.5%**）。
3. 本地参考图可先经 `POST https://api.beatapi.io/v1/files` 上传获取公网 URL，配合 `Idempotency-Key`（24h 防重扣）与 `GET https://api.beatapi.io/v1/tasks/{task_id}` 轮询或 `callback_url` Webhook 完成生产级接入。

## BeatAPI Muse 2 开源开发生态（5 仓联动）

| 仓库 | 定位 |
| --- | --- |
| [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) | 本仓 — 234 条 X 精选公开帖子与改编提示词、永久 R2 高清视觉墙与即拷即用 cURL 详情页 |
| [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) | 生产级 API 起步包（Python / Node.js / TypeScript / cURL） |
| [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) | 面向 AI 编程与创意 Agent 的 MCP Server |
| [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) | n8n 自动化视频/生图节点与工作流模板 |
| [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) | ComfyUI 自定义节点（支持 Muse Image 2 -> Muse Video 2 多图参考链路） |
