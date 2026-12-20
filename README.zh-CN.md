<p align="center"><a href="https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-hero"><img src="./assets/readme-hero.webp" alt="Awesome Muse Video 2 and Muse Image 2 Prompts" width="100%" /></a></p>

# Awesome Muse Video 2 & Muse Image 2 Prompts（中文版）

> **[Muse Video 2 API](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-video-api) · [Muse Image 2 API](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-image-api) · [Muse Video 2 文档](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-video-docs) · [Muse Image 2 文档](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-image-docs) · [价格表（$0.01/秒 · $0.008/张）](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-pricing) · [API 文档](https://docs.beatapi.io/quick-guide?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-docs) · [获取 API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-nav-dashboard)**

[English](./README.md)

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

## 目录

- [Muse Video 2 精选画廊 (142 条案例 · 27 张精选大图)](#muse-video-2-showcase)
- [Muse Image 2 精选画廊 (92 条案例 · 12 张精选大图)](#muse-image-2-showcase)
- [BeatAPI 官方资源与 5 仓开发生态](#beatapi-official-resources)

本目录共收录 **234** 条经核验的 X 精选公开帖子与改编提示词（**142** 条 Muse Video 2 + **92** 条 Muse Image 2，全部 **234/234** 均已托管永久 R2 WebP 缩略图，其中 **39** 张电影级精选大图展示于上方视觉墙；[下载完整结构化目录 data/cases.json](./data/cases.json)）。

<a name="muse-video-2-showcase"></a>

## Muse Video 2 精选案例（142 条 · $0.01/秒 · 720p + 原生同步音频）

精选 **27** 张高清电影感实测帧（3 列等宽视觉墙），点击任意卡片查看完整提示词与一键复现 cURL；下方折叠表包含全部 **142** 条视频案例。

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
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-71-venturetwins-a69c6ec748ba.webp" alt="单提示词直出超高写实 UGC 口播实测" width="100%" /></a><br>
<a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md"><strong>单提示词直出超高写实 UGC 口播实测</strong></a><br>
<a href="https://x.com/venturetwins/status/2133637348395266115">@venturetwins</a> · <a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md">详情</a><br>
<sub>9:16 · 29s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-76-oggii_0-71ed60620d06.webp" alt="1962 蒙大拿农舍 30 秒纪录片人物专访（完整提示词）" width="100%" /></a><br>
<a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md"><strong>1962 蒙大拿农舍 30 秒纪录片人物专访（完整提示词）</strong></a><br>
<a href="https://x.com/oggii_0/status/2134290736325529717">@oggii_0</a> · <a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md">详情</a><br>
<sub>16:9 · 30s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-87-heywiktor-7828dec74dfd.webp" alt="玩具小警官定格动画儿童短片 20 秒（完整提示词）" width="100%" /></a><br>
<a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md"><strong>玩具小警官定格动画儿童短片 20 秒（完整提示词）</strong></a><br>
<a href="https://x.com/heywiktor/status/2134309052721123512">@heywiktor</a> · <a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md">详情</a><br>
<sub>16:9 · 20s · Product Ad</sub>
</td>
</tr>
</table>

<details>
<summary><strong>展开查看全部 142 条 Muse Video 2 完整索引表</strong></summary>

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
| `mv2-71` | 单提示词直出超高写实 UGC 口播实测 | [@venturetwins](https://x.com/venturetwins/status/2133637348395266115) | Product Ad | `9:16` · `29s` | [详情](./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md) |
| `mv2-72` | 地下车库一致性角色竖屏自拍 UGC 完整提示词 | [@chrisonss](https://x.com/chrisonss/status/2133991893981671463) | Product Ad | `9:16` · `11s` | [详情](./prompts/mv2-72-consistent-ai-character-vertical-parking-garage-selfie.md) |
| `mv2-73` | 无参考图穿越历史影像级写实短片 | [@maxescu](https://x.com/maxescu/status/2133841979343802608) | Historical Realism | `9:16` · `20s` | [详情](./prompts/mv2-73-zero-reference-historical-footage-self-insertion-showcase.md) |
| `mv2-74` | 竖屏健身达人种草口播带货短片实测 | [@filipugc](https://x.com/filipugc/status/2134294429037219878) | Product Ad | `9:16` · `20s` | [详情](./prompts/mv2-74-vertical-ai-fitness-creator-ugc-commercial-showcase.md) |
| `mv2-75` | 戏剧化运镜、皮肤质感与音频提示词进阶对比 | [@OriSilver](https://x.com/OriSilver/status/2133895068184371273) | Product Ad | `16:9` · `10s` | [详情](./prompts/mv2-75-prompt-engineering-breakdown-camera-skin-audio-cues.md) |
| `mv2-76` | 1962 蒙大拿农舍 30 秒纪录片人物专访（完整提示词） | [@oggii_0](https://x.com/oggii_0/status/2134290736325529717) | Product Ad | `16:9` · `30s` | [详情](./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md) |
| `mv2-77` | 一句话口语化极速生成趣味短片演示 | [@Preda2005](https://x.com/Preda2005/status/2133498687414223197) | Cinematic Audio | `16:9` · `5s` | [详情](./prompts/mv2-77-conversational-prompt-to-meme-fast-generation-demo.md) |
| `mv2-78` | MMA 训练前后反差变装竖屏 UGC（完整提示词） | [@chrisonss](https://x.com/chrisonss/status/2134352487024849005) | Product Ad | `9:16` · `12s` | [详情](./prompts/mv2-78-before-and-after-mma-training-vertical-ugc.md) |
| `mv2-79` | NBA 赛场直播大屏舞动镜头自拍参考（完整提示词） | [@techhalla](https://x.com/techhalla/status/2134273684814569653) | Product Ad | `16:9` · `30s` | [详情](./prompts/mv2-79-nba-arena-broadcast-dance-cam-selfie-reference.md) |
| `mv2-80` | 超写实 AI UGC 广告拆解与制作流程 | [@OriSilver](https://x.com/OriSilver/status/2133746525041758393) | Product Ad | `1:1` · `30s` | [详情](./prompts/mv2-80-hyper-realistic-ai-ugc-breakdown-production-workflow.md) |
| `mv2-81` | 7 张参考图唱片店三人对手戏 30 秒一镜到底 | [@zazzygfx](https://x.com/zazzygfx/status/2134275983691657462) | Character Consistency | `4:3` · `30s` | [详情](./prompts/mv2-81-7-reference-image-record-store-three-character.md) |
| `mv2-82` | 竖屏剧情广告多模型同题横向对比 | [@paulhan_23](https://x.com/paulhan_23/status/2134048333522141333) | Cinematic Audio | `9:16` · `30s` | [详情](./prompts/mv2-82-vertical-drama-ad-side-by-side-engine.md) |
| `mv2-83` | 提示词结构对竖屏视频质感与运镜的决定性影响 | [@OriSilver](https://x.com/OriSilver/status/2134336371326119961) | Cinematic Audio | `9:16` · `30s` | [详情](./prompts/mv2-83-prompt-structure-impact-on-vertical-video-fidelity.md) |
| `mv2-84` | 法语零实拍 AI UGC 74 条批量测试精选 | [@Mattioo81](https://x.com/Mattioo81/status/2134345126852059329) | Product Ad | `9:16` · `30s` | [详情](./prompts/mv2-84-french-ai-ugc-zero-shoot-creator-benchmark.md) |
| `mv2-85` | 单次直出 30 秒音画同步短片初体验 | [@okz_mo](https://x.com/okz_mo/status/2134364477521121485) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-85-one-shot-cinematic-audio-generation-first-impression.md) |
| `mv2-86` | 夏日海岛悬崖剧场版动漫风 12 秒参考锁脸 MV | [@Rainandust](https://x.com/Rainandust/status/2134291294155378793) | Character Consistency | `16:9` · `12s` | [详情](./prompts/mv2-86-summer-coastal-cliff-anime-music-video-12s.md) |
| `mv2-87` | 玩具小警官定格动画儿童短片 20 秒（完整提示词） | [@heywiktor](https://x.com/heywiktor/status/2134309052721123512) | Product Ad | `16:9` · `20s` | [详情](./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md) |
| `mv2-88` | 马拉卡纳球场多自拍融合 20 秒含解说与欢呼声 | [@Histriaenegcio1](https://x.com/Histriaenegcio1/status/2134368166620868818) | Character Consistency | `9:16` · `20s` | [详情](./prompts/mv2-88-maracana-stadium-multi-selfie-fan-insertion-20s.md) |
| `mv2-89` | AI 健身博主竖屏运动课程推广短视频 | [@heyitskevinai](https://x.com/heyitskevinai/status/2134302088784212317) | Product Ad | `9:16` · `14s` | [详情](./prompts/mv2-89-ai-gym-influencer-vertical-workout-ad-clip.md) |
| `mv2-90` | 零后期单提示词手机实拍感 UGC 短片 | [@JustFreshAI](https://x.com/JustFreshAI/status/2134323658445181277) | Product Ad | `9:16` · `29s` | [详情](./prompts/mv2-90-zero-edit-single-prompt-handheld-smartphone-ugc.md) |
| `mv2-91` | 社区精选提示词一键直出 10 秒电影感测试 | [@nznmeshuzhela1](https://x.com/nznmeshuzhela1/status/2134273012543492276) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-91-one-click-community-prompt-cinematic-render-test.md) |
| `mv2-92` | 260 万浏览爆款：肉眼难辨真假的写实视频实测 | [@andrewneel](https://x.com/andrewneel/status/2133774663591629294) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-92-indistinguishable-from-reality-viral-photorealism-showcase.md) |
| `mv2-93` | 动漫英雄现身真实街头采访 30 秒破次元短片 | [@D_studioproject](https://x.com/D_studioproject/status/2133640083890970953) | Anime & Stylized | `16:9` · `30s` | [详情](./prompts/mv2-93-anime-hero-live-action-street-interview-crossover.md) |
| `mv2-94` | 37 万浏览：竖屏物理动态与音频写实度实测 | [@otoide_a](https://x.com/otoide_a/status/2133506287694487738) | Cinematic Audio | `9:16` · `15s` | [详情](./prompts/mv2-94-vertical-motion-fidelity-audio-realism-first-test.md) |
| `mv2-95` | 高燃动漫双强对决竖屏动作特效短片 | [@hirenthakore](https://x.com/hirenthakore/status/2134346482333405616) | Anime & Stylized | `9:16` · `28s` | [详情](./prompts/mv2-95-high-impact-anime-boss-battle-vertical-action.md) |
| `mv2-96` | 松弛感氛围慢镜与环境声 20 秒测试 | [@NguynTu135869](https://x.com/NguynTu135869/status/2134345361238237487) | Cinematic Audio | `16:9` · `20s` | [详情](./prompts/mv2-96-chill-atmospheric-slow-motion-mood-sequence-20s.md) |
| `mv2-97` | 肉眼难辨的 AI 播客对谈实景 30 秒实测 | [@mightyking](https://x.com/mightyking/status/2134014593743646893) | Cinematic Audio | `9:16` · `30s` | [详情](./prompts/mv2-97-hyper-realistic-ai-studio-podcast-conversation-clip.md) |
| `mv2-98` | 日本创作者 13 万浏览初测：动态流畅度与音效表现 | [@nasuvit_z](https://x.com/nasuvit_z/status/2133400159258308933) | Cinematic Audio | `16:9` · `16s` | [详情](./prompts/mv2-98-japanese-creator-first-look-natural-motion-audio.md) |
| `mv2-99` | 吉祥物列车旅途分镜叙事短片测试 | [@MeatMETAc](https://x.com/MeatMETAc/status/2133369759034974654) | Product Ad | `9:16` · `24s` | [详情](./prompts/mv2-99-mascot-train-ride-two-clip-narrative-sequence.md) |
| `mv2-100` | 高能动作场面与电影级光影实测 | [@whatRanjuSaid](https://x.com/whatRanjuSaid/status/2133405339748126733) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-100-high-energy-action-cinematic-lighting-showcase.md) |
| `mv2-101` | 拒绝 PPT 动漫：足球热血番流畅运动镜头实测 | [@Leviwoyun](https://x.com/Leviwoyun/status/2133830005528608927) | Anime & Stylized | `16:9` · `30s` | [详情](./prompts/mv2-101-fluid-high-frame-rate-sports-anime-match.md) |
| `mv2-102` | 土耳其创作者实测：沉浸式动态与原生同步音效 | [@ozansihay](https://x.com/ozansihay/status/2133822450815389838) | Cinematic Audio | `16:9` · `20s` | [详情](./prompts/mv2-102-turkish-creator-review-lifelike-physics-sound-showcase.md) |
| `mv2-103` | 4:3 复古童年回忆温情短片 | [@ozansihay](https://x.com/ozansihay/status/2134292250146615458) | Cinematic Audio | `4:3` · `14s` | [详情](./prompts/mv2-103-nostalgic-childhood-memory-retro-4-3-short.md) |
| `mv2-104` | 单图参考迷你战争剧情短片《Koş Baba》实验 | [@ozansihay](https://x.com/ozansihay/status/2133482022085812714) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-104-run-father-single-reference-mini-war-film.md) |
| `mv2-105` | 俄语社区热议：突破真实感临界点的写实视频演示 | [@since1795](https://x.com/since1795/status/2134309799840174334) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-105-russian-creator-realism-threshold-demonstration.md) |
| `mv2-106` | 随机脑洞变身 30 秒竖屏多场景冒险短片 | [@ChillaiKalan__](https://x.com/ChillaiKalan__/status/2133890964045623685) | Multi-Shot | `9:16` · `30s` | [详情](./prompts/mv2-106-vertical-30-second-multi-scene-cinematic-adventure.md) |
| `mv2-107` | 复杂人类情绪与微表情特写深度实测 | [@azed_ai](https://x.com/azed_ai/status/2134288677107019797) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-107-complex-human-emotion-micro-expression-close-up.md) |
| `mv2-108` | 90 年代卧室老电脑怀旧风 4:3 实拍感短片 | [@Ieventyasar](https://x.com/Ieventyasar/status/2134303029658784056) | Historical Realism | `4:3` · `30s` | [详情](./prompts/mv2-108-1990s-bedroom-retro-pc-gaming-nostalgia-4.md) |
| `mv2-109` | 幽默讽刺社交推荐算法的 30 秒脱口秀短片 | [@rovvmut_](https://x.com/rovvmut_/status/2133771419582632029) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-109-comedic-satire-roasting-social-feed-algorithms-30s.md) |
| `mv2-110` | 三张收藏卡宣传动画与多镜头剪辑实测 | [@0x0funky](https://x.com/0x0funky/status/2133605371780735324) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-110-trading-card-promo-animation-with-multi-take.md) |
| `mv2-111` | Meta 核心负责人发布演示：从创意短梗到长镜头叙事 | [@vishalshahis](https://x.com/vishalshahis/status/2133328923102773656) | Official Launch | `16:9` · `30s` | [详情](./prompts/mv2-111-meta-leadership-launch-overview-memes-to-long.md) |
| `mv2-112` | 多 Agent 协作打造虚拟流行歌手 MV 写实短片 | [@sappyalien](https://x.com/sappyalien/status/2134331750922981432) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-112-agent-orchestrated-virtual-pop-star-music-video.md) |
| `mv2-113` | 《Runway》巴黎时装周后台突发危机微电影 | [@WorldEverett](https://x.com/WorldEverett/status/2134287944647139789) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-113-runway-paris-fashion-week-backstage-crisis-short.md) |
| `mv2-114` | 土耳其语对白与演唱文生视频原生音频测试 | [@ozansihay](https://x.com/ozansihay/status/2133335862767137186) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-114-turkish-dialogue-singing-text-to-video-audio.md) |
| `mv2-115` | 生成、续写与原生音频全能力深度演示 | [@intheworldofai](https://x.com/intheworldofai/status/2133325253489172608) | Multi-Shot | `16:9` · `30s` | [详情](./prompts/mv2-115-multi-scene-extension-native-audio-launch-walkthrough.md) |
| `mv2-116` | 上线首日 10 秒爆款短片质感实测 | [@thesoragirls](https://x.com/thesoragirls/status/2133323120572588151) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-116-launch-day-viral-short-clip-quality-test.md) |
| `mv2-117` | 波斯语科技媒体实测：30 秒生成与视频编辑演示 | [@Digiato](https://x.com/Digiato/status/2133450054631367159) | Cinematic Audio | `4:3` · `30s` | [详情](./prompts/mv2-117-persian-tech-media-feature-30s-text-to.md) |
| `mv2-118` | 2021 NFT 怀旧梗 10 秒搞笑情景短片 | [@Gratefulape](https://x.com/Gratefulape/status/2134399330215690473) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-118-crypto-nft-nostalgia-comedic-reaction-clip-10s.md) |
| `mv2-119` | 法语超写实人物情感口述 30 秒测试 | [@SitgesFranck](https://x.com/SitgesFranck/status/2134305743540998328) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-119-french-hyper-realistic-emotional-testimony-clip-30s.md) |
| `mv2-120` | 12 秒竖屏写实度与单秒成本横向评估 | [@simonecanciello](https://x.com/simonecanciello/status/2134343104379629788) | Cinematic Audio | `9:16` · `12s` | [详情](./prompts/mv2-120-vertical-side-by-side-cost-realism-evaluation.md) |
| `mv2-121` | 无缝循环街头吉祥物视觉符号 10 秒创意动画 | [@tibiboard](https://x.com/tibiboard/status/2134285978642919443) | Cinematic Audio | `9:16` · `10s` | [详情](./prompts/mv2-121-seamless-looping-urban-mascot-brand-mark-animation.md) |
| `mv2-122` | 冬季冰上花滑丝滑跟拍运镜 30 秒实测 | [@HeGuMeng](https://x.com/HeGuMeng/status/2133811550024581254) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-122-muse-winter-olympics-figure-skating-fluid-camera.md) |
| `mv2-123` | 江南水乡浅蓝汉服古风写实 30 秒长镜头 | [@lxuao](https://x.com/lxuao/status/2133764581973737483) | Historical Realism | `16:9` · `30s` | [详情](./prompts/mv2-123-jiangnan-water-town-hanfu-historical-realism-showcase.md) |
| `mv2-124` | 20 分钟快速技术复刻创意短片演示 | [@KevinRo90](https://x.com/KevinRo90/status/2133395123417575849) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-124-20-minute-rapid-technical-recreation-with-seafood.md) |
| `mv2-125` | 一口气直出 30 秒萌宠吉祥物旅行短片 | [@Naittt](https://x.com/Naittt/status/2134337993175666767) | Cinematic Audio | `9:16` · `30s` | [详情](./prompts/mv2-125-30-second-continuous-mascot-adventure-travel-clip.md) |
| `mv2-126` | 10 秒竖屏纯文生视频快速光影测试 | [@Salmaaboukarr](https://x.com/Salmaaboukarr/status/2133661659725959263) | Cinematic Audio | `9:16` · `10s` | [详情](./prompts/mv2-126-quick-vertical-text-to-video-motion-lighting.md) |
| `mv2-127` | 16 秒 720p 人物一致性不崩盘音画实测 | [@HoneyBiu](https://x.com/HoneyBiu/status/2133385971836105157) | Character Consistency | `16:9` · `16s` | [详情](./prompts/mv2-127-720p-synced-audio-character-identity-lock-showcase.md) |
| `mv2-128` | 坦诚边界实测：3D 白模参考与纯文生视频表现对比 | [@DerekAustin33](https://x.com/DerekAustin33/status/2133634514358255670) | Physics & VFX | `16:9` · `20s` | [详情](./prompts/mv2-128-honest-stress-test-3d-blockout-vs-text.md) |
| `mv2-129` | 泰迪熊豪宅导览 28 秒趣味角色短片 | [@RichSilver](https://x.com/RichSilver/status/2134328714905219306) | Cinematic Audio | `16:9` · `28s` | [详情](./prompts/mv2-129-teddy-s-home-tour-playful-character-walkthrough.md) |
| `mv2-130` | 第一视角经典点球大战历史瞬间 4:3 复现 | [@gefeye](https://x.com/gefeye/status/2134272633063797149) | Cinematic Audio | `4:3` · `19s` | [详情](./prompts/mv2-130-first-person-stadium-penalty-kick-historic-moment.md) |
| `mv2-131` | 大肥鱼住豪宅私人泳池 22 秒脑洞写实短片 | [@Xiemaimai610](https://x.com/Xiemaimai610/status/2134292732034388184) | Cinematic Audio | `16:9` · `22s` | [详情](./prompts/mv2-131-luxury-villa-private-pool-whimsical-fish-showcase.md) |
| `mv2-132` | 日本创作者热赞：音画连贯叙事短片体验 | [@niramayo2096](https://x.com/niramayo2096/status/2133344678405947459) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-132-japanese-creator-reaction-single-story-audio-visual.md) |
| `mv2-133` | 单次直出街头快速约会搞笑社交短片 30 秒 | [@Manto_ai](https://x.com/Manto_ai/status/2134275755572084770) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-133-one-shot-viral-speed-dating-social-comedy.md) |
| `mv2-134` | 角色细节与动作保真度 15 秒对比实测 | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133340326513250443) | Character Consistency | `3:4` · `15s` | [详情](./prompts/mv2-134-character-detail-motion-fidelity-side-by-side.md) |
| `mv2-135` | 15 秒竖屏街头趣味挑战搞笑短视频 | [@Manto_ai](https://x.com/Manto_ai/status/2134276278115262501) | Cinematic Audio | `9:16` · `15s` | [详情](./prompts/mv2-135-one-shot-vertical-social-challenge-comedy-clip.md) |
| `mv2-136` | 90 秒多段拼接视觉短片：为什么构建 Muse | [@ElaheDabir](https://x.com/ElaheDabir/status/2134323691123249317) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-136-90-second-illustrated-visual-essay-on-building.md) |
| `mv2-137` | 星空草地奔跑回眸一笑 30 秒含风声草叶声 | [@e382b7e3838e](https://x.com/e382b7e3838e/status/2134302469383741628) | Cinematic Audio | `16:9` · `30s` | [详情](./prompts/mv2-137-starry-night-meadow-run-with-wind-grass.md) |
| `mv2-138` | 30 秒音画同步与多场景自动拼接能力深度解读 | [@MaoXuuwux](https://x.com/MaoXuuwux/status/2133434518006628627) | Cinematic Audio | `16:9` · `10s` | [详情](./prompts/mv2-138-30-second-synchronized-audio-multi-scene-feature.md) |
| `mv2-139` | 《毛绒真心话》播客 29 秒萌宠毒舌主播动画 | [@MrDasCreates](https://x.com/MrDasCreates/status/2134275246668849199) | Anime & Stylized | `16:9` · `29s` | [详情](./prompts/mv2-139-the-fluffy-truth-podcast-animated-tiny-host.md) |
| `mv2-140` | 3:4 竖幅 30 秒写实动态对比实测 | [@codewithjerry01](https://x.com/codewithjerry01/status/2134454186817290372) | Cinematic Audio | `3:4` · `30s` | [详情](./prompts/mv2-140-30-second-portrait-format-realism-comparison-clip.md) |
| `mv2-141` | 童年做客归途装睡让爸爸抱 4:3 温情短片 | [@harslan_ai](https://x.com/harslan_ai/status/2134365861750157461) | Cinematic Audio | `4:3` · `16s` | [详情](./prompts/mv2-141-nostalgic-childhood-car-ride-pretending-to-sleep.md) |
| `mv2-142` | 动漫角色集装箱后喘息重振 6 秒动态分镜 | [@aoiro5079](https://x.com/aoiro5079/status/2134324502570172681) | Anime & Stylized | `3:4` · `6s` | [详情](./prompts/mv2-142-anime-character-recovery-behind-cargo-container-6s.md) |

</details>

<a name="muse-image-2-showcase"></a>

## Muse Image 2 精选案例（92 条 · $0.008/张 · 全画幅同价）

精选 **12** 张高清实测案例图（3 列等宽视觉墙），下方折叠表包含全部 **92** 条图像案例与独立详情页。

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
<td width="33%" valign="top">
<a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-39-uniyume-e09a8dc619f2.webp" alt="《光之图鉴》75 组窗边木漏日与四季光影精选" width="100%" /></a><br>
<a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md"><strong>《光之图鉴》75 组窗边木漏日与四季光影精选</strong></a><br>
<a href="https://x.com/uniyume/status/2133767198573244791">@uniyume</a> · <a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md">详情</a><br>
<sub>3:4 · Stylized Art</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-41-chrisonss-adc31385da32.webp" alt="结构化 JSON 提示词：9:16 手机随拍超写实生活人像" width="100%" /></a><br>
<a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md"><strong>结构化 JSON 提示词：9:16 手机随拍超写实生活人像</strong></a><br>
<a href="https://x.com/chrisonss/status/2134261702250156428">@chrisonss</a> · <a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md">详情</a><br>
<sub>9:16 · Benchmark Leaderboard</sub>
</td>
</tr>
</table>

<details>
<summary><strong>展开查看全部 92 条 Muse Image 2 完整索引表</strong></summary>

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
| `mi2-39` | 《光之图鉴》75 组窗边木漏日与四季光影精选 | [@uniyume](https://x.com/uniyume/status/2133767198573244791) | Stylized Art | `3:4` | [详情](./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md) |
| `mi2-40` | 日语一图看懂 Muse Image 2 与 Video 2 能力及费用 | [@_made_by_joy](https://x.com/_made_by_joy/status/2133370137608847865) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-40-japanese-one-sheet-guide-muse-image-2.md) |
| `mi2-41` | 结构化 JSON 提示词：9:16 手机随拍超写实生活人像 | [@chrisonss](https://x.com/chrisonss/status/2134261702250156428) | Benchmark Leaderboard | `9:16` | [详情](./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md) |
| `mi2-42` | 圣诞冬日氛围人像场景迁移实测 | [@glum_ai](https://x.com/glum_ai/status/2133917521170629022) | Photorealism | `9:16` | [详情](./prompts/mi2-42-festive-holiday-scene-adaptation-portrait-study.md) |
| `mi2-43` | 直出手机闪光灯与随性构图写实人像测试 | [@mukuarchives](https://x.com/mukuarchives/status/2133779254353768881) | Infographic & Text | `9:16` | [详情](./prompts/mi2-43-one-shot-phone-flash-candid-framing-realism.md) |
| `mi2-44` | 广告素材批量生产单价与回报率拆解图 | [@ArefBuilder](https://x.com/ArefBuilder/status/2133926255775093151) | Benchmark Leaderboard | `3:4` | [详情](./prompts/mi2-44-ad-creative-unit-economics-performance-media-breakdown.md) |
| `mi2-45` | 2026 年 12 月主流文生图模型核心能力对比总览 | [@kanamilinda](https://x.com/kanamilinda/status/2134499447019282900) | Benchmark Leaderboard | `3:4` | [详情](./prompts/mi2-45-december-2026-text-to-image-capability-matrix.md) |
| `mi2-46` | 跨镜头角色与光影连贯性工业工作流图解 | [@vipxpf](https://x.com/vipxpf/status/2134250409451815149) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-46-continuity-first-production-pipeline-image-keyframes-to.md) |
| `mi2-47` | 同题耗时与成本实测：窗台晨光小机器人浇花 | [@SAMHE2](https://x.com/SAMHE2/status/2133828094318567769) | Image -> Video Workflow | `1:1` | [详情](./prompts/mi2-47-same-prompt-latency-cost-study-desk-robot.md) |
| `mi2-48` | Muse 双模型协同创意工作流发布速览 | [@ApollonVisual](https://x.com/ApollonVisual/status/2133523044417110475) | Image -> Video Workflow | `4:3` | [详情](./prompts/mi2-48-muse-image-2-video-2-unified-creative.md) |
| `mi2-49` | 雨夜猫侦探分镜关键帧与 Agent 提示词工作流 | [@QingZai46511](https://x.com/QingZai46511/status/2133962446293340430) | Image -> Video Workflow | `1:1` | [详情](./prompts/mi2-49-rainy-night-cat-detective-storyboard-keyframe-prompt.md) |
| `mi2-50` | Meta 全生态分发与 30 秒音画同步发布摘要 | [@MarcoCerux](https://x.com/MarcoCerux/status/2133688699460211017) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-50-cross-surface-distribution-30s-synced-media-release.md) |
| `mi2-51` | 低像素手持夜景自拍颗粒感与肤质写实测试 | [@CratePW](https://x.com/CratePW/status/2134421501801558022) | Photorealism | `9:16` | [详情](./prompts/mi2-51-low-resolution-candid-nighttime-selfie-texture-study.md) |
| `mi2-52` | 结构化 JSON 与自然语言提示词 A/B 效果对比 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134468704759054753) | Benchmark Leaderboard | `9:16` | [详情](./prompts/mi2-52-json-vs-prose-prompt-a-b-evaluation.md) |
| `mi2-53` | 零后期单提示词原图直出质感实测 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134412358013579629) | Photo Edit | `9:16` | [详情](./prompts/mi2-53-zero-edit-straight-out-of-model-single.md) |
| `mi2-54` | 热带雨林严格 JSON 结构化提示词生图验证 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134535703241638097) | Infographic & Text | `3:4` | [详情](./prompts/mi2-54-rainforest-verbatim-json-structured-prompt-visual-proof.md) |
| `mi2-55` | 云海凌空女术士与群鹤环绕奇幻插画 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521053510807824) | Stylized Art | `9:16` | [详情](./prompts/mi2-55-levitating-sorceress-over-cloud-sea-with-circling.md) |
| `mi2-56` | 五人同框复杂战甲群像单帧构图压力测试 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521955705667924) | Benchmark Leaderboard | `9:16` | [详情](./prompts/mi2-56-five-character-coordinated-armor-lineup-single-frame.md) |
| `mi2-57` | 泳池日光严格 JSON 提示词写实渲染验证 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134532919591137493) | Infographic & Text | `9:16` | [详情](./prompts/mi2-57-poolside-verbatim-json-photorealism-proof.md) |
| `mi2-58` | 官方演示：角色设定图直连多风格视频动画链路 | [@alexandr_wang](https://x.com/alexandr_wang/status/2133324285171421384) | Official Launch | `4:3` | [详情](./prompts/mi2-58-official-character-sheet-to-multi-style-video.md) |
| `mi2-59` | 日语技术规格总览：10 图参考合成与高像素输出 | [@old_pgmrs_will](https://x.com/old_pgmrs_will/status/2133354819482218509) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-59-japanese-technical-spec-summary-10-ref-synthesis.md) |
| `mi2-60` | 极致细节解析度与写实纹理初测惊艳样片 | [@ianmiles](https://x.com/ianmiles/status/2134085425291522211) | Photorealism | `16:9` | [详情](./prompts/mi2-60-ultra-detailed-high-resolution-photorealism-first-look.md) |
| `mi2-61` | 周额度消耗实测与 API 按需计费成本对比 | [@sep_is_heim](https://x.com/sep_is_heim/status/2133352391164809445) | Photorealism | `16:9` | [详情](./prompts/mi2-61-weekly-usage-quota-high-volume-api-cost.md) |
| `mi2-62` | 波斯语创作者写实人像与光影保真度样片 | [@itsavanik](https://x.com/itsavanik/status/2133834677639057615) | Photorealism | `1:1` | [详情](./prompts/mi2-62-persian-creator-photorealism-lighting-fidelity-showcase.md) |
| `mi2-63` | 日本社区榜单速报：画质与性价比双优解析 | [@percell100](https://x.com/percell100/status/2133870487214133329) | Benchmark Leaderboard | `4:3` | [详情](./prompts/mi2-63-japanese-leaderboard-summary-dual-1-quality-cost.md) |
| `mi2-64` | 冒险游戏四人组关键帧生成与 10 秒动画衔接 | [@emmyb0y](https://x.com/emmyb0y/status/2134078567789347102) | Image -> Video Workflow | `9:16` | [详情](./prompts/mi2-64-adventure-game-4-character-keyframe-sheet-for.md) |
| `mi2-65` | 中文深度拆解：低价策略与续写计费细则分析 | [@willwang_xx](https://x.com/willwang_xx/status/2133895062643962042) | Benchmark Leaderboard | `16:9` | [详情](./prompts/mi2-65-chinese-editorial-breakdown-720p-pricing-edit-billing.md) |
| `mi2-66` | 冬夜橘子天气图星形排列温馨插画 | [@riddi0908](https://x.com/riddi0908/status/2134235250352111617) | Stylized Art | `4:3` | [详情](./prompts/mi2-66-winter-citrus-weather-map-cozy-anime-illustration.md) |
| `mi2-67` | 坦诚边界实测：中文生僻字「寰宇人生」排版压力测试 | [@Ralfhe0408](https://x.com/Ralfhe0408/status/2133541498633453743) | Infographic & Text | `16:9` | [详情](./prompts/mi2-67-honest-typography-stress-test-rare-chinese-character.md) |
| `mi2-68` | 按秒明码标价拆解与视频生成成本指南 | [@AI_Wushuang](https://x.com/AI_Wushuang/status/2133570467529122075) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-68-per-second-api-pricing-transparency-workflow-cost.md) |
| `mi2-69` | 独立创作者极速交付：关键帧分镜到音画成片 | [@nusagain](https://x.com/nusagain/status/2134109210409402432) | Image -> Video Workflow | `3:4` | [详情](./prompts/mi2-69-solo-creator-client-pitch-storyboard-frame-to.md) |
| `mi2-70` | Arena.ai 视频榜全面登顶媒体解读图 | [@EugenioFierro3](https://x.com/EugenioFierro3/status/2133675742546239704) | Benchmark Leaderboard | `1:1` | [详情](./prompts/mi2-70-arena-ai-video-arena-sweep-editorial-summary.md) |
| `mi2-71` | 连续续拍与 10 图参考局部改图能力图解 | [@langbenai](https://x.com/langbenai/status/2133595970030207226) | Image -> Video Workflow | `3:4` | [详情](./prompts/mi2-71-continuous-shot-extension-10-reference-image-editing.md) |
| `mi2-72` | 截图喂图风格化角色重绘与配饰精修 | [@gachopopo](https://x.com/gachopopo/status/2134265931606208539) | Photo Edit | `9:16` | [详情](./prompts/mi2-72-screenshot-to-stylized-character-redesign-portrait-edit.md) |
| `mi2-73` | 超高性价比写实人像样片实测 | [@largoRomance](https://x.com/largoRomance/status/2133422425862021512) | Photorealism | `3:4` | [详情](./prompts/mi2-73-high-value-to-quality-photorealistic-portrait-showcase.md) |
| `mi2-74` | 全身动漫角色高端健身房对镜自拍一致性测试 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521499835129878) | Character Consistency | `9:16` | [详情](./prompts/mi2-74-full-body-anime-upscale-gym-mirror-selfie.md) |
| `mi2-75` | 连贯图腾纹身电竞玩家肖像（6 抽精选最佳） | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134520526865670344) | Photorealism | `3:4` | [详情](./prompts/mi2-75-coherent-tribal-tattoo-gamer-portrait-best-of.md) |
| `mi2-76` | 秋日特写关键帧：专为 Muse Video 2 动效打底 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134523745125695518) | Image -> Video Workflow | `9:16` | [详情](./prompts/mi2-76-autumn-extreme-close-up-keyframe-for-video.md) |
| `mi2-77` | 动漫 OP 关键帧：白金和服与竹笛角色定妆图 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134524655465808214) | Benchmark Leaderboard | `3:4` | [详情](./prompts/mi2-77-anime-opening-keyframe-white-and-gold-kimono.md) |
| `mi2-78` | 流行文化风格写实人物质感渲染测试 | [@r0b3r7jcr055](https://x.com/r0b3r7jcr055/status/2134404990139847036) | Photorealism | `3:4` | [详情](./prompts/mi2-78-stylized-pop-culture-character-realism-render-test.md) |
| `mi2-79` | 三组大片盲测：普拉提自拍、红丝缎封面与日光泳池胶片 | [@sands321_](https://x.com/sands321_/status/2134466359295975501) | Benchmark Leaderboard | `4:3` | [详情](./prompts/mi2-79-blind-3-scene-studio-shoot-evaluation-pilates.md) |
| `mi2-80` | 宽松毛衣与三只小猫温馨治愈动漫静帧 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134522849176224209) | Stylized Art | `3:4` | [详情](./prompts/mi2-80-cozy-oversized-knit-sweater-anime-still-with.md) |
| `mi2-81` | 半真人半手工折纸雕塑创意人像编辑实测 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134532026246328417) | Photo Edit | `3:4` | [详情](./prompts/mi2-81-half-human-half-origami-paper-sculpture-portrait.md) |
| `mi2-82` | 《猫与奶酪》黏土定格动画六宫格分镜表 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134524201738686900) | Image -> Video Workflow | `3:4` | [详情](./prompts/mi2-82-the-cat-and-the-cheese-six-panel.md) |
| `mi2-83` | 雕像收藏手办渲染与底座铭牌清晰文字实测 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134523299044749400) | Stylized Art | `3:4` | [详情](./prompts/mi2-83-collectible-resin-statue-mockup-with-engraved-front.md) |
| `mi2-84` | 高反差杂志风大字海报人像编辑实测 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134522403627970562) | Photo Edit | `9:16` | [详情](./prompts/mi2-84-high-contrast-editorial-typography-poster-portrait.md) |
| `mi2-85` | 工业化剪辑心得：AI 画面层与后期字幕图层彻底解耦 | [@vipxpf](https://x.com/vipxpf/status/2133949425785688095) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-85-production-workflow-guide-separating-ai-visuals-from.md) |
| `mi2-86` | 阿拉伯语创作者解读：对话式音画一体创作体验 | [@KareemM0hamed0](https://x.com/KareemM0hamed0/status/2133921182583787981) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-86-arabic-creator-overview-conversational-image-video-studio.md) |
| `mi2-87` | 冬日圣诞主题红绒装写实人像光影实测 | [@misakin883](https://x.com/misakin883/status/2134472358421483655) | Photorealism | `9:16` | [详情](./prompts/mi2-87-winter-holiday-santa-cosplay-photorealism-comparison.md) |
| `mi2-88` | 原生协同设计：10 图参考生图直通音画视频 | [@_jayyy18_13k](https://x.com/_jayyy18_13k/status/2133345781310767560) | Image -> Video Workflow | `1:1` | [详情](./prompts/mi2-88-designed-together-10-reference-image-2-to.md) |
| `mi2-89` | Meta 10 天连发 4 款多模态模型时间线盘点 | [@laopai1990](https://x.com/laopai1990/status/2133747975948321086) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-89-meta-december-2026-multimodal-release-timeline-summary.md) |
| `mi2-90` | 开发者视角：音画同步生成 API 能力上线速览 | [@PayalKumar89652](https://x.com/PayalKumar89652/status/2133814834781356156) | Image -> Video Workflow | `16:9` | [详情](./prompts/mi2-90-synchronized-visual-audio-generation-developer-launch-post.md) |
| `mi2-91` | 1 美分低成本试错经济学与 720p 交付画质客观评价 | [@chenYijl](https://x.com/chenYijl/status/2133825229302735319) | Image -> Video Workflow | `4:3` | [详情](./prompts/mi2-91-sub-cent-image-trial-economics-720p-delivery.md) |
| `mi2-92` | 宽屏写实光影与材质连贯性样片 | [@yash__patidar_](https://x.com/yash__patidar_/status/2133863791465304084) | Photorealism | `16:9` | [详情](./prompts/mi2-92-clean-widescreen-photorealism-lighting-coherence-sample.md) |

</details>

<a name="beatapi-official-resources"></a>

## BeatAPI 官方资源与 5 仓开发生态

- **[Muse Video 2 API 官网商业页](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-video-api)**
- **[Muse Image 2 API 官网商业页](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-image-api)**
- [Muse Video 2 API 文档](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-video-docs)
- [Muse Image 2 API 文档](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-image-docs)
- [BeatAPI 实时价格表](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-pricing)
- [BeatAPI 开发者文档总览](https://docs.beatapi.io/quick-guide?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-docs)
- [BeatAPI 控制台（创建 API Key）](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=zh-footer-dashboard)

- [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) — 234 条 X 案例、永久 R2 视觉画廊与 cURL 详情页
- [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) — Python / Node.js / TypeScript / cURL 起步包
- [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) — 面向 AI Agent 的 MCP Server
- [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) — n8n 自动化节点与工作流模板
- [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) — ComfyUI 自定义节点（图转视频链路）
