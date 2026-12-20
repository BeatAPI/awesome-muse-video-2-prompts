**Watch Walkthroughs & Pricing Breakdowns (YouTube):** [Muse Video 2 API + Muse Image 2 API: Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [Muse Image 2 API: $0.008 Pricing, Text & 10-Image Edit Live Test](https://www.youtube.com/watch?v=APan4yUcGqQ) · [Muse Video 2 API Pricing: 125 Clips for $10? Real Costs at $0.01/s](https://www.youtube.com/watch?v=l9SFnLskI_A) · [Muse Video 2 API — 125 clips for 833.20 RUB (RU)](https://www.youtube.com/watch?v=Ugxzk2jEmuI) (`00:00` Live Test · `00:35` Image 2 Prompts · `01:12` `reference_images` JSON · `03:00` Pricing & Retries)

Curated, source-attributed prompt gallery of **234 verified X creator sightings** (**142** Muse Video 2 + **92** Muse Image 2, all backed by permanent R2 WebP previews) for **Meta Muse Video 2** (`muse-video-2`) and **Meta Muse Image 2** (`muse-image-2`) — built for reproducible API workflows on **BeatAPI**.

## Independent Leaderboard Performance (Dec 2026 Release Window)

- **Arena.ai Video Arena (blind human preference)**: **#1 Text-to-Video** (Elo `1,595` across 52 models), **#1 Image-to-Video** (Elo `1,580 ± 18`), and **#1 Video Edit** (Elo `1,451 ± 21`).
- **Artificial Analysis Video Arena (AA-Video v2.1, 720p)**: **#1 Text-to-Video with Audio** (Elo `1,260`, 95% CI `1,247–1,273`), **#1 Video Edit** (Elo `1,255`), and **#3 Image-to-Video** (Elo `1,185`).
- **DesignArena (Intelligence.ai multimodal blind eval)**: **#1 Multi-Image-to-Video** (Elo `~1,416`), leading second place by **more than 100 Elo points**.
- **Arena.ai Image Arena (`muse-image-2`)**: **#4 Multi-Image Edit** (Elo `1,480 ± 6`), **#7 Single-Image Edit** (Elo `1,459 ± 7`), and **#7 Text-to-Image** (Elo `1,368 ± 8`).

## Why Build With Muse Video 2 & Muse Image 2 on BeatAPI

| Capability | Meta Muse Video 2 (`muse-video-2`) | Meta Muse Image 2 (`muse-image-2`) |
| --- | --- | --- |
| **BeatAPI Endpoint** | `POST https://api.beatapi.io/v1/videos/tasks` | `POST https://api.beatapi.io/v1/images/tasks` |
| **BeatAPI List Price** | **`$0.01 / sec`** (`4s = $0.04`, `10s = $0.10`, `30s = $0.30`) | **`$0.008 / image`** flat across all aspect ratios |
| **vs Meta Official API** | **87.5% off / 8x cheaper** (Meta official `$0.08/sec`) | **20% off** (Meta official `$0.01/image`) |
| **Resolution & Output** | 4–30 whole seconds, 720p / 24fps, **native synced spatial audio** | 1 image per task at native high-res output |
| **Reference Inputs** | `reference_images`: 1–10 public HTTPS URLs (≤40 MB, `$0` surcharge) | `images`: 1–10 public HTTPS URLs (≤40 MB, `$0` surcharge) |
| **Aspect Ratios** | `21:9`, `16:9` (default), `4:3`, `1:1`, `3:4`, `9:16` | `auto` (default), `1:1`, `16:9`, `9:16`, `4:3`, `3:4` |
| **Failed Task Policy** | For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount (shorter delivered clips billed by actual seconds; already-succeeded steps in chained workflows are billed separately; final settlement in `data.usage`) | For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount (already-succeeded steps in chained workflows are billed separately; final settlement in `data.usage`) |

## End-to-End Muse Image 2 -> Muse Video 2 Loop (`$0.108` for 10s)

1. Generate or multi-reference edit hero keyframes with **`muse-image-2`** (`$0.008/img`, passing up to 10 references via `images`).
2. Pass the returned HTTPS `output.url` straight into **`muse-video-2`** via `reference_images` (`$0.01/s`, 4–30s 720p with native dialogue, SFX, and spatial audio — **87.5% cheaper** than Meta's `$0.08/s` list rate).
3. Upload local reference files first via `POST https://api.beatapi.io/v1/files`, attach an `Idempotency-Key` header for 24h retry safety, and poll `GET https://api.beatapi.io/v1/tasks/{task_id}` (or receive `callback_url` webhooks).

## BeatAPI Muse 2 Open-Source Ecosystem (5 Repositories)

| Repository | Purpose |
| --- | --- |
| [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) | This repo — 234 source-attributed X cases, permanent R2 visual gallery & copy-ready cURL pages |
| [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) | Production API starter kit (Python, Node.js, TypeScript, cURL) for `muse-video-2` & `muse-image-2` |
| [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) | Model Context Protocol (MCP) server for AI coding agents & creative assistants |
| [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) | Native n8n workflow templates & community node for automated video/image pipelines |
| [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) | ComfyUI custom nodes for Muse Image 2 -> Muse Video 2 multi-reference graphs |
