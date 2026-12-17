<p align="center"><a href="https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-hero"><img src="./assets/readme-hero.webp" alt="Awesome Muse Video 2 and Muse Image 2 Prompts" width="100%" /></a></p>

# Awesome Muse Video 2 & Muse Image 2 Prompts（中文版）

> **[Muse Video 2 API](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-video-api) · [Muse Image 2 API](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-image-api) · [Muse Video 2 文档](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-video-docs) · [Muse Image 2 文档](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-image-docs) · [价格表（$0.01/秒 · $0.008/张）](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-pricing) · [API 文档](https://beatapi.io/docs?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-docs) · [获取 API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-dashboard)**

[English](./README.md)

**实战视频讲解（YouTube）：** [Muse Video 2 API + Muse Image 2 API: Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [Muse Image 2 API：$0.008 价格、文字渲染与 10 图编辑实测](https://www.youtube.com/watch?v=APan4yUcGqQ)（`00:00` 原生音频实测 · `00:35` Image 2 提示词 · `01:12` `reference_images` JSON · `03:00` 价格与重试）

面向 **Meta Muse Video 2**（`muse-video-2`）与 **Meta Muse Image 2**（`muse-image-2`）的开源提示词与实战案例画廊，全量收录 **108 条经核验的 X 精选公开帖子与改编提示词**（70 条视频 + 38 条图片），全部保留原作者署名并可直接通过 **BeatAPI** 一键复现。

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
| [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) | 本仓 — 108 条 X 精选公开帖子与改编提示词、R2 高清视觉墙与即拷即用 cURL 详情页 |
| [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) | 生产级 API 起步包（Python / Node.js / TypeScript / cURL） |
| [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) | 面向 AI 编程与创意 Agent 的 MCP Server |
| [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) | n8n 自动化视频/生图节点与工作流模板 |
| [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) | ComfyUI 自定义节点（支持 Muse Image 2 -> Muse Video 2 多图参考链路） |

## 目录

- [Muse Video 2 精选画廊 (70 条案例 · 24 张精选大图)](#muse-video-2-showcase)
- [Muse Image 2 精选画廊 (38 条案例 · 10 张精选大图)](#muse-image-2-showcase)
- [BeatAPI 官方资源与 5 仓开发生态](#beatapi-official-resources)

本目录共收录 **108** 条经核验的 X 精选公开帖子与改编提示词（**70** 条 Muse Video 2 + **38** 条 Muse Image 2，其中 **34** 张电影级 R2 精选大图展示于上方视觉墙；[下载完整结构化目录 data/cases.json](./data/cases.json)）。

<a name="muse-video-2-showcase"></a>

## Muse Video 2 精选案例（70 条 · $0.01/秒 · 720p + 原生同步音频）

精选 **24** 张高清电影感实测帧（3 列等宽视觉墙），点击任意卡片查看完整提示词与一键复现 cURL；下方折叠表包含全部 **70** 条视频案例。

<table>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-01-finkd-2bda1e6fd4e7.webp" alt="官方发布：Muse Video 2 与 Muse Image 2 正式上线" width="100%" /></a><br>
<a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md"><strong>官方发布：Muse Video 2 与 Muse Image 2 正式上线</strong></a><br>
<a href="https://x.com/finkd/status/2133321305361613137">@finkd</a> · <a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md">详情</a><br>
<sub>4:3 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-02-muse-1ca51f6a5971.webp" alt="从创意到动态音画：Muse 2 官方发布样片" width="100%" /></a><br>
<a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md"><strong>从创意到动态音画：Muse 2 官方发布样片</strong></a><br>
<a href="https://x.com/Muse/status/2133324113347256617">@Muse</a> · <a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md">详情</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-03-alexandr_wang-de3a668f05fd.webp" alt="沙漠科幻沙丘电影级实测短片" width="100%" /></a><br>
<a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md"><strong>沙漠科幻沙丘电影级实测短片</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133401467201687582">@alexandr_wang</a> · <a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md">详情</a><br>
<sub>16:9 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-04-alexandr_wang-a7e82e449f3b.webp" alt="单模型实现生成、续写与带音视频编辑" width="100%" /></a><br>
<a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md"><strong>单模型实现生成、续写与带音视频编辑</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133321672648524212">@alexandr_wang</a> · <a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md">详情</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-07-alexandr_wang-f5aaa677f960.webp" alt="跨平台创意视频能力上线演示" width="100%" /></a><br>
<a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md"><strong>跨平台创意视频能力上线演示</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133325072886898842">@alexandr_wang</a> · <a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md">详情</a><br>
<sub>9:16 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-08-alexandr_wang-9578b2a27448.webp" alt="高表现力角色对白与趣味短片实测" width="100%" /></a><br>
<a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md"><strong>高表现力角色对白与趣味短片实测</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133328235463365060">@alexandr_wang</a> · <a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md">详情</a><br>
<sub>9:16 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-09-gokayfem-ba16ffc93ae6.webp" alt="极度逼真的手持街景与原生同步音频实测" width="100%" /></a><br>
<a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md"><strong>极度逼真的手持街景与原生同步音频实测</strong></a><br>
<a href="https://x.com/gokayfem/status/2133376479631143158">@gokayfem</a> · <a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md">详情</a><br>
<sub>16:9 · 30s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-10-qiuruih-130b6daa6a72.webp" alt="南极旅行实拍照片多图转动态短片" width="100%" /></a><br>
<a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md"><strong>南极旅行实拍照片多图转动态短片</strong></a><br>
<a href="https://x.com/QiuruiH/status/2133342655325298893">@QiuruiH</a> · <a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md">详情</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-11-naomigleit-8cfb5ab948bf.webp" alt="多场景角色与环境连贯演示" width="100%" /></a><br>
<a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md"><strong>多场景角色与环境连贯演示</strong></a><br>
<a href="https://x.com/naomigleit/status/2133361378908164408">@naomigleit</a> · <a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md">详情</a><br>
<sub>9:16 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-12-techhalla-4b18d667d643.webp" alt="早期内测：多图参考角色一致性深度实测" width="100%" /></a><br>
<a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md"><strong>早期内测：多图参考角色一致性深度实测</strong></a><br>
<a href="https://x.com/techhalla/status/2133323010308477261">@techhalla</a> · <a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md">详情</a><br>
<sub>16:9 · 30s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-13-leviwoyun-6e34171fa80d.webp" alt="720p 电影级运动与光影质感实测" width="100%" /></a><br>
<a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md"><strong>720p 电影级运动与光影质感实测</strong></a><br>
<a href="https://x.com/Leviwoyun/status/2133403684302405986">@Leviwoyun</a> · <a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md">详情</a><br>
<sub>1:1 · 30s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-14-ronrauwerda-75c7cb844b65.webp" alt="单条提示词直出竖屏 UGC 商品广告" width="100%" /></a><br>
<a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md"><strong>单条提示词直出竖屏 UGC 商品广告</strong></a><br>
<a href="https://x.com/RonRauwerda/status/2133352019281035309">@RonRauwerda</a> · <a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md">详情</a><br>
<sub>9:16 · 15s · Product Ad</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-15-minchoi-98c593ec855e.webp" alt="家庭奥运会：10 组全 AI 视频创意案例" width="100%" /></a><br>
<a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md"><strong>家庭奥运会：10 组全 AI 视频创意案例</strong></a><br>
<a href="https://x.com/minchoi/status/2133419915021340846">@minchoi</a> · <a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md">详情</a><br>
<sub>16:9 · 20s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-16-sammyxxiv-27efc3b2481b.webp" alt="写实动态与自然物理光影实测" width="100%" /></a><br>
<a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md"><strong>写实动态与自然物理光影实测</strong></a><br>
<a href="https://x.com/sammyXXIV/status/2133345767989334227">@sammyXXIV</a> · <a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md">详情</a><br>
<sub>9:16 · 15s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-18-lonely__mh-d527e2a41fa9.webp" alt="动态运镜下的高保真人物锁脸实测" width="100%" /></a><br>
<a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md"><strong>动态运镜下的高保真人物锁脸实测</strong></a><br>
<a href="https://x.com/Lonely__MH/status/2133468463574528289">@Lonely__MH</a> · <a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md">详情</a><br>
<sub>9:16 · 10s · Character Consistency</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-20-tomlikesrobots-5dd36084f447.webp" alt="角色连贯性与多镜头切换实测" width="100%" /></a><br>
<a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md"><strong>角色连贯性与多镜头切换实测</strong></a><br>
<a href="https://x.com/TomLikesRobots/status/2133327585085907445">@TomLikesRobots</a> · <a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md">详情</a><br>
<sub>16:9 · 10s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-21-mklapperen_-2cfe71d55ab8.webp" alt="真实毛发物理质感与自然步伐动态测试" width="100%" /></a><br>
<a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md"><strong>真实毛发物理质感与自然步伐动态测试</strong></a><br>
<a href="https://x.com/mKLAPPEREN_/status/2133483783529615777">@mKLAPPEREN_</a> · <a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md">详情</a><br>
<sub>1:1 · 10s · Physics &amp; VFX</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-22-omidaziz-a1ef974c0e41.webp" alt="极限压力测试：近景数手指与手部物理细节" width="100%" /></a><br>
<a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md"><strong>极限压力测试：近景数手指与手部物理细节</strong></a><br>
<a href="https://x.com/omidaziz/status/2133355297343504835">@omidaziz</a> · <a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md">详情</a><br>
<sub>9:16 · 15s · Physics &amp; VFX</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-23-theomediaai-fa015935b974.webp" alt="《CENSUS》：多镜头科幻叙事微电影" width="100%" /></a><br>
<a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md"><strong>《CENSUS》：多镜头科幻叙事微电影</strong></a><br>
<a href="https://x.com/TheoMediaAI/status/2133323165887566283">@TheoMediaAI</a> · <a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md">详情</a><br>
<sub>16:9 · 10s · Multi-Shot</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-26-wolfriccardo-a871a7574653.webp" alt="零参考图单提示词历史写实长镜头实测" width="100%" /></a><br>
<a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md"><strong>零参考图单提示词历史写实长镜头实测</strong></a><br>
<a href="https://x.com/WolfRiccardo/status/2133346821015519391">@WolfRiccardo</a> · <a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md">详情</a><br>
<sub>21:9 · 20s · Historical Realism</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-27-testingcatalog-862198089da0.webp" alt="Muse Video 2 与 Muse Image 2 综合实测评价" width="100%" /></a><br>
<a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md"><strong>Muse Video 2 与 Muse Image 2 综合实测评价</strong></a><br>
<a href="https://x.com/testingcatalog/status/2133339218529472766">@testingcatalog</a> · <a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md">详情</a><br>
<sub>4:3 · 10s · Cinematic Audio</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-28-techhalla-19990bde8e87.webp" alt="自然语言精准视频编辑与镜头一致性实测" width="100%" /></a><br>
<a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md"><strong>自然语言精准视频编辑与镜头一致性实测</strong></a><br>
<a href="https://x.com/techhalla/status/2133522947214041441">@techhalla</a> · <a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md">详情</a><br>
<sub>16:9 · 22s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-29-filipradenovic-063df66c98c5.webp" alt="21:9 超宽银幕角色连贯电影片段" width="100%" /></a><br>
<a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md"><strong>21:9 超宽银幕角色连贯电影片段</strong></a><br>
<a href="https://x.com/filipradenovic/status/2133323759943856522">@filipradenovic</a> · <a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md">详情</a><br>
<sub>21:9 · 17s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-30-michelleekokoko-d7c7fdfe5b75.webp" alt="氛围感电影片段与同步环境音效演示" width="100%" /></a><br>
<a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md"><strong>氛围感电影片段与同步环境音效演示</strong></a><br>
<a href="https://x.com/michelleekokoko/status/2133325720600629273">@michelleekokoko</a> · <a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md">详情</a><br>
<sub>16:9 · 10s · Cinematic Audio</sub>
</td>
</tr>
</table>

<details>
<summary><strong>展开查看全部 70 条 Muse Video 2 完整索引表</strong></summary>

| ID | 案例标题 | 原作者 | 分类 | 画幅 · 时长 | 详情 |
| --- | --- | --- | --- | --- | --- |
| `mv2-01` | 官方发布：Muse Video 2 与 Muse Image 2 正式上线 | [@finkd](https://x.com/finkd/status/2133321305361613137) | Official Launch | `4:3` · `30s` | [详情](./prompts/mv2-01-official-launch-muse-video-2-muse.md) |
| `mv2-02` | 从创意到动态音画：Muse 2 官方发布样片 | [@Muse](https://x.com/Muse/status/2133324113347256617) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-02-from-idea-to-motion-and-sound.md) |
| `mv2-03` | 沙漠科幻沙丘电影级实测短片 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133401467201687582) | Official Launch | `16:9` · `20s` | [详情](./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md) |
| `mv2-04` | 单模型实现生成、续写与带音视频编辑 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133321672648524212) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md) |
| `mv2-05` | 萌系角色动态发布演示 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133327148090085773) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-05-playful-character-motion-launch-teaser.md) |
| `mv2-06` | 从创意到成片的全流程电影工作流演示 | [@AIatMeta](https://x.com/AIatMeta/status/2133323393197887676) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-06-end-to-end-creative-film-workflow.md) |
| `mv2-07` | 跨平台创意视频能力上线演示 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133325072886898842) | Official Launch | `9:16` · `30s` | [详情](./prompts/mv2-07-cross-app-creative-launch-demo-reel.md) |
| `mv2-08` | 高表现力角色对白与趣味短片实测 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133328235463365060) | Official Launch | `9:16` · `20s` | [详情](./prompts/mv2-08-expressive-character-meme-dialogue-demo.md) |
| `mv2-09` | 极度逼真的手持街景与原生同步音频实测 | [@gokayfem](https://x.com/gokayfem/status/2133376479631143158) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-09-hyper-real-handheld-street-clip-with.md) |
| `mv2-10` | 南极旅行实拍照片多图转动态短片 | [@QiuruiH](https://x.com/QiuruiH/status/2133342655325298893) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md) |
| `mv2-11` | 多场景角色与环境连贯演示 | [@naomigleit](https://x.com/naomigleit/status/2133361378908164408) | Official Launch | `9:16` · `20s` | [详情](./prompts/mv2-11-multi-scene-character-environment-launch-reel.md) |
| `mv2-12` | 早期内测：多图参考角色一致性深度实测 | [@techhalla](https://x.com/techhalla/status/2133323010308477261) | Character Consistency | `16:9` · `30s` | [详情](./prompts/mv2-12-early-access-multi-reference-character-consistency.md) |
| `mv2-13` | 720p 电影级运动与光影质感实测 | [@Leviwoyun](https://x.com/Leviwoyun/status/2133403684302405986) | Cinematic Audio | `1:1` · `30s` | [详情](./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md) |
| `mv2-14` | 单条提示词直出竖屏 UGC 商品广告 | [@RonRauwerda](https://x.com/RonRauwerda/status/2133352019281035309) | Product Ad | `9:16` · `15s` | [详情](./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md) |
| `mv2-15` | 家庭奥运会：10 组全 AI 视频创意案例 | [@minchoi](https://x.com/minchoi/status/2133419915021340846) | Cinematic Audio | `16:9` · `20s` | [详情](./prompts/mv2-15-household-olympics-10-wild-100-ai.md) |
| `mv2-16` | 写实动态与自然物理光影实测 | [@sammyXXIV](https://x.com/sammyXXIV/status/2133345767989334227) | Cinematic Audio | `9:16` · `15s` | [详情](./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md) |
| `mv2-17` | 登顶盲测第一视频模型社区实测反馈 | [@bobolv235824](https://x.com/bobolv235824/status/2133364050167763329) | Cinematic Audio | `3:4` · `10s` | [详情](./prompts/mv2-17-leaderboard-1-ai-video-model-community.md) |
| `mv2-18` | 动态运镜下的高保真人物锁脸实测 | [@Lonely__MH](https://x.com/Lonely__MH/status/2133468463574528289) | Character Consistency | `9:16` · `10s` | [详情](./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md) |
| `mv2-19` | 30 秒零参考图东方水墨长镜头实测 | [@vastxie](https://x.com/vastxie/status/2133357152974844198) | Anime & Stylized | `1:1` · `30s` | [详情](./prompts/mv2-19-30-second-zero-reference-ink-wash.md) |
| `mv2-20` | 角色连贯性与多镜头切换实测 | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133327585085907445) | Character Consistency | `16:9` · `10s` | [详情](./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md) |
| `mv2-21` | 真实毛发物理质感与自然步伐动态测试 | [@mKLAPPEREN_](https://x.com/mKLAPPEREN_/status/2133483783529615777) | Physics & VFX | `1:1` · `10s` | [详情](./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md) |
| `mv2-22` | 极限压力测试：近景数手指与手部物理细节 | [@omidaziz](https://x.com/omidaziz/status/2133355297343504835) | Physics & VFX | `9:16` · `15s` | [详情](./prompts/mv2-22-stress-test-close-up-finger-counting.md) |
| `mv2-23` | 《CENSUS》：多镜头科幻叙事微电影 | [@TheoMediaAI](https://x.com/TheoMediaAI/status/2133323165887566283) | Multi-Shot | `16:9` · `10s` | [详情](./prompts/mv2-23-census-multi-shot-sci-fi-short.md) |
| `mv2-24` | DesignArena 四榜登顶与 720p 成本优势解读 | [@SPAC89](https://x.com/SPAC89/status/2133326923451277450) | Product Ad | `1:1` · `15s` | [详情](./prompts/mv2-24-designarena-4-board-sweep-720p-cost.md) |
| `mv2-25` | 30 秒带音视频生产级单价与商业潜力拆解 | [@hackapreneur](https://x.com/hackapreneur/status/2133437796295602594) | Multi-Shot | `4:3` · `30s` | [详情](./prompts/mv2-25-30-second-synced-audio-production-unit.md) |
| `mv2-26` | 零参考图单提示词历史写实长镜头实测 | [@WolfRiccardo](https://x.com/WolfRiccardo/status/2133346821015519391) | Historical Realism | `21:9` · `20s` | [详情](./prompts/mv2-26-single-prompt-historical-realism-without-references.md) |
| `mv2-27` | Muse Video 2 与 Muse Image 2 综合实测评价 | [@testingcatalog](https://x.com/testingcatalog/status/2133339218529472766) | Cinematic Audio | `4:3` · `10s` | [详情](./prompts/mv2-27-hands-on-evaluation-of-muse-video.md) |
| `mv2-28` | 自然语言精准视频编辑与镜头一致性实测 | [@techhalla](https://x.com/techhalla/status/2133522947214041441) | Product Ad | `16:9` · `22s` | [详情](./prompts/mv2-28-natural-language-video-editing-scene-preservation.md) |
| `mv2-29` | 21:9 超宽银幕角色连贯电影片段 | [@filipradenovic](https://x.com/filipradenovic/status/2133323759943856522) | Character Consistency | `21:9` · `17s` | [详情](./prompts/mv2-29-widescreen-21-9-character-continuity-film.md) |
| `mv2-30` | 氛围感电影片段与同步环境音效演示 | [@michelleekokoko](https://x.com/michelleekokoko/status/2133325720600629273) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md) |
| `mv2-31` | 画质与动态表现跃升实测 | [@cicada3301_kig](https://x.com/cicada3301_kig/status/2133464667628712186) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-31-high-fidelity-motion-quality-upgrade-demo.md) |
| `mv2-32` | 松弛氛围感音画实验短片 | [@imhaotian](https://x.com/imhaotian/status/2133435065686483406) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-32-chill-visual-mood-piece-image-2.md) |
| `mv2-33` | 30 秒多场景叙事与关键帧局部编辑实测拆解 | [@29meat_ai](https://x.com/29meat_ai/status/2133374366352363813) | Product Ad | `16:9` · `30s` | [详情](./prompts/mv2-33-30s-multi-scene-storytelling-keyframe-edit.md) |
| `mv2-34` | 视频内清晰文字渲染与动态排版测试 | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133331937053835608) | Physics & VFX | `16:9` · `15s` | [详情](./prompts/mv2-34-in-video-legible-typography-motion-graphics.md) |
| `mv2-35` | 《FINDERS KEEPERS》：内测多镜头叙事短片 | [@juliewdesign_](https://x.com/juliewdesign_/status/2133436198286704971) | Multi-Shot | `16:9` · `10s` | [详情](./prompts/mv2-35-finders-keepers-early-access-narrative-short.md) |
| `mv2-36` | 隔着咖啡馆玻璃点蛋糕的日常写实短片 | [@kisaragi_sakura](https://x.com/kisaragi_sakura/status/2133541435354022242) | Cinematic Audio | `9:16` · `20s` | [详情](./prompts/mv2-36-ordering-cake-through-cafe-glass-with.md) |
| `mv2-37` | 9:16 竖屏社媒 UGC 广告写实度实测 | [@rjrazzle](https://x.com/rjrazzle/status/2133490892975788260) | Product Ad | `9:16` · `30s` | [详情](./prompts/mv2-37-vertical-9-16-social-ugc-ad.md) |
| `mv2-38` | 单张参考图生成三场景角色日常短片 | [@50yoyoyoyo](https://x.com/50yoyoyoyo/status/2133401810748747945) | Multi-Shot | `16:9` · `14s` | [详情](./prompts/mv2-38-three-scene-character-day-in-the.md) |
| `mv2-39` | 强剧情张力信息流广告短片实测 | [@RonRauwerda](https://x.com/RonRauwerda/status/2133502541497520191) | Product Ad | `9:16` · `30s` | [详情](./prompts/mv2-39-dramatic-short-form-commercial-ad-sequence.md) |
| `mv2-40` | Muse Video 2 动态生成流程初体验 | [@rai_kotonoha](https://x.com/rai_kotonoha/status/2133478437453226180) | Cinematic Audio | `9:16` · `4s` | [详情](./prompts/mv2-40-first-look-at-muse-video-2.md) |
| `mv2-41` | 双角色参考图 10 秒一镜到底动漫格斗 | [@viva_artificial](https://x.com/viva_artificial/status/2133447238680776856) | Anime & Stylized | `16:9` · `10s` | [详情](./prompts/mv2-41-10-second-one-take-anime-hand.md) |
| `mv2-42` | 高稳定度原画级动漫风格一致性测试 | [@Leviwoyun](https://x.com/Leviwoyun/status/2133490634736513199) | Character Consistency | `16:9` · `30s` | [详情](./prompts/mv2-42-consistent-anime-style-stable-motion-showcase.md) |
| `mv2-43` | 趣味时尚周角色走秀短片 | [@mominoki0824](https://x.com/mominoki0824/status/2133443365207437490) | Cinematic Audio | `16:9` · `20s` | [详情](./prompts/mv2-43-playful-catwalk-fashion-week-character-showcase.md) |
| `mv2-44` | 20 秒巫女塔罗占卜连贯叙事短片 | [@kuwabara_ai_](https://x.com/kuwabara_ai_/status/2133410697950450022) | Cinematic Audio | `9:16` · `20s` | [详情](./prompts/mv2-44-20-second-shrine-maiden-tarot-reading.md) |
| `mv2-45` | 零样本参考图发丝光影精准锁定测试 | [@clairecc24](https://x.com/clairecc24/status/2133483227117752810) | Character Consistency | `16:9` · `10s` | [详情](./prompts/mv2-45-zero-shot-reference-image-hair-lighting.md) |
| `mv2-46` | 汽车内饰写实细节与趣味动态测试 | [@aikokuyamatomin](https://x.com/aikokuyamatomin/status/2133481307997118944) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-46-car-interior-realism-comedic-motion-test.md) |
| `mv2-47` | 高速 720p 视频生成与榜单亮点速览 | [@vishalsingh2972](https://x.com/vishalsingh2972/status/2133336126509453456) | Cinematic Audio | `16:9` · `29s` | [详情](./prompts/mv2-47-fast-720p-video-generation-leaderboard-highlights.md) |
| `mv2-48` | 同提示词电影感动态与声场表现评测 | [@howparth_](https://x.com/howparth_/status/2133542891146670102) | Cinematic Audio | `9:16` · `8s` | [详情](./prompts/mv2-48-same-prompt-cinematic-motion-audio-evaluation.md) |
| `mv2-49` | 夜空烟花大会光影与音效动态测试 | [@Awed_Urshy](https://x.com/Awed_Urshy/status/2133392682051674478) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-49-night-sky-pyrotechnics-festival-motion-study.md) |
| `mv2-50` | 纯动作镜头与全程对白短片双组初测 | [@edyjayakarya](https://x.com/edyjayakarya/status/2133456484348616968) | Cinematic Audio | `3:4` · `30s` | [详情](./prompts/mv2-50-dialogue-vs-motion-only-first-impressions.md) |
| `mv2-51` | 单张角色设定表驱动完整动画短片 | [@bilalpn](https://x.com/bilalpn/status/2133393235821425073) | Character Consistency | `9:16` · `28s` | [详情](./prompts/mv2-51-character-sheet-to-full-animated-agent.md) |
| `mv2-52` | 30 秒意大利修车师与浓缩咖啡多镜短片 | [@raffaeleacanf85](https://x.com/raffaeleacanf85/status/2133342790343872524) | Multi-Shot | `9:16` · `30s` | [详情](./prompts/mv2-52-30-second-italian-mechanic-espresso-narrative.md) |
| `mv2-53` | 面向创作者的多镜头与原生音频续写演示 | [@Paul_eth01](https://x.com/Paul_eth01/status/2133411872435003903) | Multi-Shot | `16:9` · `10s` | [详情](./prompts/mv2-53-creator-focused-multi-shot-audio-extension.md) |
| `mv2-54` | 风格化动漫动态序列实测 | [@JakerJoe1](https://x.com/JakerJoe1/status/2133442402027205011) | Anime & Stylized | `9:16` · `30s` | [详情](./prompts/mv2-54-stylized-anime-motion-sequence-test.md) |
| `mv2-55` | 竖屏透明电梯潜入深海夜景视觉短片 | [@miokonboDaysAI](https://x.com/miokonboDaysAI/status/2133566497641611720) | Cinematic Audio | `9:16` · `8s` | [详情](./prompts/mv2-55-vertical-glass-elevator-descent-to-the.md) |
| `mv2-56` | 登顶全球第一视频模型实测初体验 | [@Szaonly666](https://x.com/Szaonly666/status/2133354396323029212) | Cinematic Audio | `16:9` · `5s` | [详情](./prompts/mv2-56-first-impression-of-world-1-video.md) |
| `mv2-57` | 官方内测商业品牌影片合作实测 | [@WorldEverett](https://x.com/WorldEverett/status/2133326526158405841) | Product Ad | `16:9` · `10s` | [详情](./prompts/mv2-57-early-access-commercial-brand-film-partnership.md) |
| `mv2-58` | 命令行驱动 Image 2 与 Video 2 联动实测 | [@Awed_Urshy](https://x.com/Awed_Urshy/status/2133389387249627265) | Cinematic Audio | `4:3` · `10s` | [详情](./prompts/mv2-58-cli-driven-muse-image-2-video.md) |
| `mv2-59` | 《地下生活》：沉浸式世界观氛围短片 | [@Julianc_AI](https://x.com/Julianc_AI/status/2133561176223326623) | Cinematic Audio | `9:16` · `30s` | [详情](./prompts/mv2-59-underground-living-atmospheric-worldbuilding-clip.md) |
| `mv2-60` | 高性价比 720p 电影质感实测 | [@VraserX](https://x.com/VraserX/status/2133449968270630930) | Cinematic Audio | `4:3` · `30s` | [详情](./prompts/mv2-60-low-cost-high-quality-720p-cinematic.md) |
| `mv2-61` | AI 音乐 MV 多镜头节奏编排实测 | [@Alex_TCTR](https://x.com/Alex_TCTR/status/2133359897743954140) | Product Ad | `16:9` · `10s` | [详情](./prompts/mv2-61-ai-music-video-multi-shot-choreography.md) |
| `mv2-62` | 高提示词遵循度与戏剧动作实测 | [@kodavid](https://x.com/kodavid/status/2133545027481551204) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-62-high-prompt-adherence-dramatic-action-test.md) |
| `mv2-63` | Muse Image 2 与 Video 2 上线实测点评 | [@timliu92](https://x.com/timliu92/status/2133385142240756107) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-63-hands-on-review-of-muse-image.md) |
| `mv2-64` | 12 秒双参考图分镜驱动热血动漫过肩摔 | [@leaf_sanren](https://x.com/leaf_sanren/status/2133507496279195742) | Product Ad | `16:9` · `12s` | [详情](./prompts/mv2-64-12-second-two-reference-action-anime.md) |
| `mv2-65` | 30 秒单提示词音画同出能力实测 | [@Globitz9](https://x.com/Globitz9/status/2133407177067106382) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-65-30-second-single-prompt-video-audio.md) |
| `mv2-66` | 30 秒毛绒小英雄沙漠冒险单镜大片 | [@quicknews_hu](https://x.com/quicknews_hu/status/2133519864589394109) | Multi-Shot | `9:16` · `30s` | [详情](./prompts/mv2-66-30-second-plush-hero-desert-raiders.md) |
| `mv2-67` | 单提示词直出 30 秒带同步声效影片 | [@luck_pathY5](https://x.com/luck_pathY5/status/2133445053871796596) | Physics & VFX | `9:16` · `30s` | [详情](./prompts/mv2-67-30-second-one-prompt-film-with.md) |
| `mv2-68` | 物理连贯性与原生音效上线演示 | [@ilexax](https://x.com/ilexax/status/2133537176004796548) | Physics & VFX | `4:3` · `30s` | [详情](./prompts/mv2-68-physics-coherence-native-sfx-launch-showcase.md) |
| `mv2-69` | 多镜头连续性与转场控制演示 | [@OzanTRAI](https://x.com/OzanTRAI/status/2133464920259727371) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-69-multi-shot-continuity-scene-transitions-showcase.md) |
| `mv2-70` | 电影感视觉叙事镜头演示 | [@DemetrioView](https://x.com/DemetrioView/status/2133529173696365006) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-70-cinematic-visual-storytelling-sequence.md) |

</details>

<a name="muse-image-2-showcase"></a>

## Muse Image 2 精选案例（38 条 · $0.008/张 · 全画幅同价）

精选 **10** 张高清实测案例图（3 列等宽视觉墙），下方折叠表包含全部 **38** 条图像案例与独立详情页。

<table>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-03-hjshah9-cd22de06ed6c.webp" alt="官方上线样片：Muse Image 2 与 Video 2" width="100%" /></a><br>
<a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md"><strong>官方上线样片：Muse Image 2 与 Video 2</strong></a><br>
<a href="https://x.com/hjshah9/status/2133344301606441077">@hjshah9</a> · <a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md">详情</a><br>
<sub>16:9 · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-05-tomlikesrobots-d741ce2ed73f.webp" alt="保留自然发际线与脸型结构的精准换脸实测" width="100%" /></a><br>
<a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md"><strong>保留自然发际线与脸型结构的精准换脸实测</strong></a><br>
<a href="https://x.com/TomLikesRobots/status/2133516805977055387">@TomLikesRobots</a> · <a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md">详情</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-06-hinakelos-4b6e6bf354af.webp" alt="柔和自然光写实人物肖像生成实测" width="100%" /></a><br>
<a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md"><strong>柔和自然光写实人物肖像生成实测</strong></a><br>
<a href="https://x.com/hinakelos/status/2133543703654625528">@hinakelos</a> · <a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md">详情</a><br>
<sub>16:9 · Photorealism</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-07-taa0802-69414e1c70fb.webp" alt="雪夜商店街深红大衣双参考图融合实测" width="100%" /></a><br>
<a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md"><strong>雪夜商店街深红大衣双参考图融合实测</strong></a><br>
<a href="https://x.com/taa0802/status/2133503721560748498">@taa0802</a> · <a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md">详情</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-09-jinosabu1999-d0221705edc3.webp" alt="文生图排版细节与画面锐度实测" width="100%" /></a><br>
<a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md"><strong>文生图排版细节与画面锐度实测</strong></a><br>
<a href="https://x.com/JinoSabu1999/status/2133384197771571521">@JinoSabu1999</a> · <a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md">详情</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-10-braintivity_x-1d864a1ce53d.webp" alt="解决 YouTube 创作者跨镜头角色一致性痛点" width="100%" /></a><br>
<a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md"><strong>解决 YouTube 创作者跨镜头角色一致性痛点</strong></a><br>
<a href="https://x.com/Braintivity_X/status/2133549166672458051">@Braintivity_X</a> · <a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md">详情</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-11-timliu92-f554072a36c0.webp" alt="中文海报排版、写实手部、计数与信息图 4 组实测" width="100%" /></a><br>
<a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md"><strong>中文海报排版、写实手部、计数与信息图 4 组实测</strong></a><br>
<a href="https://x.com/timliu92/status/2133424287424164341">@timliu92</a> · <a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md">详情</a><br>
<sub>16:9 · Photorealism</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-14-season-only-edit-while-locking-street.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-14-xxmanprompts-554154e5dc9f.webp" alt="仅切换季节而 100% 锁定招牌文字精准编辑" width="100%" /></a><br>
<a href="./prompts/mi2-14-season-only-edit-while-locking-street.md"><strong>仅切换季节而 100% 锁定招牌文字精准编辑</strong></a><br>
<a href="https://x.com/XXmanPrompts/status/2133444874309648871">@XXmanPrompts</a> · <a href="./prompts/mi2-14-season-only-edit-while-locking-street.md">详情</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-17-rishabhxai-6466d24632db.webp" alt="以假乱真的手写字体质感渲染实测" width="100%" /></a><br>
<a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md"><strong>以假乱真的手写字体质感渲染实测</strong></a><br>
<a href="https://x.com/rishabhxAi/status/2133334751096528979">@rishabhxAi</a> · <a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md">详情</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-18-jaidcel-46e643b47c7f.webp" alt="杂志级视觉风格与光影一致性研究" width="100%" /></a><br>
<a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md"><strong>杂志级视觉风格与光影一致性研究</strong></a><br>
<a href="https://x.com/Jaidcel/status/2133441843685917022">@Jaidcel</a> · <a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md">详情</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
<td width="33%"></td>
<td width="33%"></td>
</tr>
</table>

<details>
<summary><strong>展开查看全部 38 条 Muse Image 2 完整索引表</strong></summary>

| ID | 案例标题 | 原作者 | 分类 | 画幅 | 详情 |
| --- | --- | --- | --- | --- | --- |
| `mi2-01` | DesignArena 多图参考视频第一与榜单战报 | [@Intelligence_ai](https://x.com/Intelligence_ai/status/2133322075997983214) | Benchmark Leaderboard | `16:9` | [详情](./prompts/mi2-01-designarena-1-multi-image-to-video.md) |
| `mi2-02` | Arena.ai 视频三榜全面登顶官宣 | [@arena](https://x.com/arena/status/2133330905263702017) | Benchmark Leaderboard | `16:9` | [详情](./prompts/mi2-02-arena-ai-video-arena-triple-1.md) |
| `mi2-03` | 官方上线样片：Muse Image 2 与 Video 2 | [@hjshah9](https://x.com/hjshah9/status/2133344301606441077) | Official Launch | `16:9` | [详情](./prompts/mi2-03-official-launch-showcase-muse-image-2.md) |
| `mi2-04` | Arena.ai 图像榜头部排名与低成本表现 | [@arena](https://x.com/arena/status/2133339114162512208) | Benchmark Leaderboard | `16:9` | [详情](./prompts/mi2-04-arena-ai-image-arena-top-tier.md) |
| `mi2-05` | 保留自然发际线与脸型结构的精准换脸实测 | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133516805977055387) | Photo Edit | `16:9` | [详情](./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md) |
| `mi2-06` | 柔和自然光写实人物肖像生成实测 | [@hinakelos](https://x.com/hinakelos/status/2133543703654625528) | Photorealism | `16:9` | [详情](./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md) |
| `mi2-07` | 雪夜商店街深红大衣双参考图融合实测 | [@taa0802](https://x.com/taa0802/status/2133503721560748498) | Infographic & Text | `16:9` | [详情](./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md) |
| `mi2-08` | 从单点生成到闭环创作工作流深度解读 | [@U9gjt](https://x.com/U9gjt/status/2133383317089353898) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-08-closed-loop-ai-creative-workflow-analysis.md) |
| `mi2-09` | 文生图排版细节与画面锐度实测 | [@JinoSabu1999](https://x.com/JinoSabu1999/status/2133384197771571521) | Infographic & Text | `16:9` | [详情](./prompts/mi2-09-text-to-image-typography-detail-fidelity.md) |
| `mi2-10` | 解决 YouTube 创作者跨镜头角色一致性痛点 | [@Braintivity_X](https://x.com/Braintivity_X/status/2133549166672458051) | Photo Edit | `16:9` | [详情](./prompts/mi2-10-solving-multi-shot-character-consistency-for.md) |
| `mi2-11` | 中文海报排版、写实手部、计数与信息图 4 组实测 | [@timliu92](https://x.com/timliu92/status/2133424287424164341) | Photorealism | `16:9` | [详情](./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md) |
| `mi2-12` | 雨夜便利店跨镜头人物与声线连贯实操指南 | [@Viho_Huangg](https://x.com/Viho_Huangg/status/2133496957859725430) | Infographic & Text | `16:9` | [详情](./prompts/mi2-12-rainy-convenience-store-multi-clip-continuity.md) |
| `mi2-13` | 美分级超低生图单价带来的高频创意迭代策略 | [@mhykhael](https://x.com/mhykhael/status/2133510015428473005) | Stylized Art | `16:9` | [详情](./prompts/mi2-13-rapid-iteration-economics-at-sub-cent.md) |
| `mi2-14` | 仅切换季节而 100% 锁定招牌文字精准编辑 | [@XXmanPrompts](https://x.com/XXmanPrompts/status/2133444874309648871) | Infographic & Text | `16:9` | [详情](./prompts/mi2-14-season-only-edit-while-locking-street.md) |
| `mi2-15` | AI 视觉发布速报：Muse Video 2 与 Image 2 登顶 | [@aiZttt__](https://x.com/aiZttt__/status/2133399154122764384) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-15-ai-media-release-roundup-muse-video.md) |
| `mi2-16` | 视频续写与精准换装编辑能力实测解析 | [@CrisSL0617](https://x.com/CrisSL0617/status/2133554484886265994) | Infographic & Text | `16:9` | [详情](./prompts/mi2-16-video-extension-targeted-outfit-editing-breakdown.md) |
| `mi2-17` | 以假乱真的手写字体质感渲染实测 | [@rishabhxAi](https://x.com/rishabhxAi/status/2133334751096528979) | Infographic & Text | `16:9` | [详情](./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md) |
| `mi2-18` | 杂志级视觉风格与光影一致性研究 | [@Jaidcel](https://x.com/Jaidcel/status/2133441843685917022) | Photo Edit | `16:9` | [详情](./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md) |
| `mi2-19` | 代际跃升：同提示词自动排版与画质对比 | [@eiji_who](https://x.com/eiji_who/status/2133535242778780126) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-19-generational-leap-same-prompt-layout-quality.md) |
| `mi2-20` | 写实人像布光与皮肤纹理实测 | [@nxrskyz](https://x.com/nxrskyz/status/2133409275326410867) | Photorealism | `16:9` | [详情](./prompts/mi2-20-photorealistic-portrait-lighting-texture-showcase.md) |
| `mi2-21` | 多轮编辑锁脸与自然语言修图能力速览 | [@Node_Park](https://x.com/Node_Park/status/2133356770060034391) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-21-multi-turn-identity-lock-natural-language.md) |
| `mi2-22` | 多端图像与视频创作能力正式推送 | [@AndruEdwards](https://x.com/AndruEdwards/status/2133384302071103743) | Photo Edit | `16:9` | [详情](./prompts/mi2-22-cross-platform-image-video-creation-rollout.md) |
| `mi2-23` | Arena.ai 文生图第 7 与超高性价比成本分析 | [@DavidAmal](https://x.com/DavidAmal/status/2133385969349128559) | Infographic & Text | `16:9` | [详情](./prompts/mi2-23-arena-ai-7-text-to-image.md) |
| `mi2-24` | 高难度角色一致性基准测试通关 | [@c4chaos](https://x.com/c4chaos/status/2133459952626975141) | Character Consistency | `16:9` | [详情](./prompts/mi2-24-stylized-character-consistency-benchmark-pass.md) |
| `mi2-25` | 写实度与精准编辑核心升级亮点 | [@thestherfaith](https://x.com/thestherfaith/status/2133451027730890825) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-25-major-realism-editing-upgrade-highlights.md) |
| `mi2-26` | 视频与图像生产级 API 成本结构分析 | [@lis1091fu](https://x.com/lis1091fu/status/2133527376583709067) | Photo Edit | `16:9` | [详情](./prompts/mi2-26-api-cost-breakdown-for-video-image.md) |
| `mi2-27` | 30 秒短视频与高质图像管线的行业影响 | [@xminipopo](https://x.com/xminipopo/status/2133353365388349457) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-27-30-second-short-form-video-image.md) |
| `mi2-28` | 写实人物同框构图实测 | [@burakbuilds](https://x.com/burakbuilds/status/2133392150469689717) | Photorealism | `16:9` | [详情](./prompts/mi2-28-photorealistic-portrait-composition-experiment.md) |
| `mi2-29` | 风格化插画完成度与色彩层次实测 | [@AI_Akari_AI](https://x.com/AI_Akari_AI/status/2133488127935426813) | Stylized Art | `16:9` | [详情](./prompts/mi2-29-stylized-illustration-polish-color-harmony-test.md) |
| `mi2-30` | 从静态生图演进至一体化视频叙事工作流 | [@zabracloud](https://x.com/zabracloud/status/2133472737696026747) | Character Consistency | `16:9` | [详情](./prompts/mi2-30-from-static-image-generation-to-unified.md) |
| `mi2-31` | 原创角色 Dawnbird 海报设计与动态世界观 | [@Rundudu](https://x.com/Rundudu/status/2133446074903982566) | Infographic & Text | `16:9` | [详情](./prompts/mi2-31-dawnbird-character-posters-animated-worldbuilding.md) |
| `mi2-32` | 营销素材完整闭环：Image 2 联动 Video 2 | [@vadimchoi](https://x.com/vadimchoi/status/2133460380412444689) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-32-closed-loop-marketing-pipeline-image-2.md) |
| `mi2-33` | 对话内直出结构化阿拉伯语信息图设计 | [@Als3ditec](https://x.com/Als3ditec/status/2133458422544691363) | Infographic & Text | `16:9` | [详情](./prompts/mi2-33-arabic-infographic-layout-generated-inside-chat.md) |
| `mi2-34` | 五个月逆袭 Arena 三榜第一与超低生图单价 | [@chlovelyn](https://x.com/chlovelyn/status/2133484846605345027) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-34-triple-arena-1-comeback-sub-cent.md) |
| `mi2-35` | Muse Image 2 与 Video 2 联动上手实测 | [@dalao10944075](https://x.com/dalao10944075/status/2133372298120114402) | Photo Edit | `16:9` | [详情](./prompts/mi2-35-hands-on-dual-test-of-muse.md) |
| `mi2-36` | 高清晰度写实渲染初体验 | [@DylanBishopX](https://x.com/DylanBishopX/status/2133372877068226650) | Photorealism | `16:9` | [详情](./prompts/mi2-36-high-clarity-photorealistic-render-first-look.md) |
| `mi2-37` | 写实表现与提示词遵循度盲测点评 | [@ImageGardener](https://x.com/ImageGardener/status/2133468912540954726) | Photorealism | `16:9` | [详情](./prompts/mi2-37-photorealism-prompt-adherence-blind-evaluation.md) |
| `mi2-38` | 发布全景速览：规格、权威榜单与 API 价格 | [@qinmeng827](https://x.com/qinmeng827/status/2133416906832891904) | Infographic & Text | `16:9` | [详情](./prompts/mi2-38-release-summary-specs-benchmarks-api-pricing.md) |

</details>

<a name="beatapi-official-resources"></a>

## BeatAPI 官方资源与 5 仓开发生态

- **[Muse Video 2 API 官网商业页](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-video-api)**
- **[Muse Image 2 API 官网商业页](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-image-api)**
- [Muse Video 2 API 文档](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-video-docs)
- [Muse Image 2 API 文档](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-image-docs)
- [BeatAPI 实时价格表](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-pricing)
- [BeatAPI 开发者文档总览](https://beatapi.io/docs?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-docs)
- [BeatAPI 控制台（创建 API Key）](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-dashboard)

- [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) — 108 条 X 案例、视觉画廊与 cURL 详情页
- [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) — Python / Node.js / TypeScript / cURL 起步包
- [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) — 面向 AI Agent 的 MCP Server
- [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) — n8n 自动化节点与工作流模板
- [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) — ComfyUI 自定义节点（图转视频链路）
