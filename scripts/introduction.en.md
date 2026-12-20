**Watch Walkthroughs & Pricing Breakdowns (YouTube):** [Muse Video 2 API + Muse Image 2 API: Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [Muse Video 2 API Pricing: 125 Clips for $10? Real Costs at $0.01/s](https://www.youtube.com/watch?v=l9SFnLskI_A) · [Muse Video 2 API — 125 clips for 833.20 RUB (RU)](https://www.youtube.com/watch?v=Ugxzk2jEmuI) (`00:00` Live Test · `01:12` `reference_images` JSON · `03:00` Pricing & Retries)

Curated, source-attributed prompt gallery of **214 verified X creator sightings** for **Meta Muse Video 2** (`muse-video-2`) — all backed by permanent R2 WebP previews and copy-ready cURL payloads for **BeatAPI** (`$0.01/s`, **87.5% off** Meta's `$0.08/s` list price). Looking for still generation & 10-image editing? See our sister gallery: **[`BeatAPI/awesome-muse-image-2-prompts`](https://github.com/BeatAPI/awesome-muse-image-2-prompts)** (213 verified Muse Image 2 cases).

## Independent Video Leaderboard Performance (Dec 2026 Release Window)

- **Arena.ai Video Arena (blind human preference)**: **#1 Text-to-Video** (Elo `1,595` across 52 models), **#1 Image-to-Video** (Elo `1,580 ± 18`), and **#1 Video Edit** (Elo `1,451 ± 21`).
- **Artificial Analysis Video Arena (AA-Video v2.1, 720p)**: **#1 Text-to-Video with Audio** (Elo `1,260`, 95% CI `1,247–1,273`), **#1 Video Edit** (Elo `1,255`), and **#3 Image-to-Video** (Elo `1,185`).
- **DesignArena (Intelligence.ai multimodal blind eval)**: **#1 Multi-Image-to-Video** (Elo `~1,416`), leading second place by **more than 100 Elo points**.

## Why Build With Muse Video 2 on BeatAPI

| Capability | Meta Muse Video 2 (`muse-video-2`) on BeatAPI |
| --- | --- |
| **BeatAPI Endpoint** | `POST https://api.beatapi.io/v1/videos/tasks` |
| **BeatAPI List Price** | **`$0.01 / sec`** (`4s = $0.04`, `10s = $0.10`, `30s = $0.30`) |
| **vs Meta Official API** | **87.5% off / 8x cheaper** (Meta official `$0.08/sec`) |
| **Resolution & Output** | `4`–`30` whole seconds, `720p` / `24fps`, **always-on native synced spatial audio** |
| **Reference Inputs** | `reference_images`: `1`–`10` public HTTPS URLs (`≤40 MB` each, **`$0` surcharge**) |
| **Aspect Ratios** | `21:9`, `16:9` (default), `4:3`, `1:1`, `3:4`, `9:16` |
| **Failed Task Policy** | Per-second billing: a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows bill separately (final settlement in `data.usage`) |

## End-to-End Muse Image 2 -> Muse Video 2 Loop (`$0.108` for 10s)

1. Lock character, product, or layout keyframes first with **`muse-image-2`** (`$0.008/img` flat; see [`BeatAPI/awesome-muse-image-2-prompts`](https://github.com/BeatAPI/awesome-muse-image-2-prompts)).
2. Pass the returned HTTPS image URL directly into **`muse-video-2`** via `reference_images` (`$0.01/s`, 4–30s 720p with native dialogue, SFX, and spatial audio — **87.5% cheaper** than Meta's `$0.08/s` list rate).
3. Upload local reference files via `POST https://api.beatapi.io/v1/files`, attach an `Idempotency-Key` header for 24h retry safety, and poll `GET https://api.beatapi.io/v1/tasks/{task_id}` (or use `callback_url` webhooks).

## BeatAPI Muse 2 Open-Source Ecosystem (6 Repositories)

| Repository | Purpose |
| --- | --- |
| [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) | This repo — 214 verified Muse Video 2 X cases, permanent R2 visual wall & copy-ready cURL pages |
| [`BeatAPI/awesome-muse-image-2-prompts`](https://github.com/BeatAPI/awesome-muse-image-2-prompts) | Sister gallery — 213 verified Muse Image 2 X cases (`$0.008/img`, 10-image edit `$0` surcharge) |
| [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) | Production API starter kit (Python, Node.js, TypeScript, cURL) for `muse-video-2` & `muse-image-2` |
| [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) | Model Context Protocol (MCP) server for AI coding agents & creative assistants |
| [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) | Native n8n workflow templates & community node for automated video/image pipelines |
| [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) | ComfyUI custom nodes for Muse Image 2 -> Muse Video 2 multi-reference graphs |
