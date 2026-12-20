<p align="center"><a href="https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-hero"><img src="./assets/readme-hero.webp" alt="Awesome Muse Video 2 and Muse Image 2 Prompts" width="100%" /></a></p>

# Awesome Muse Video 2 & Muse Image 2 Prompts

> **[Muse Video 2 API](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-video-api) · [Muse Image 2 API](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-image-api) · [Muse Video 2 Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-video-docs) · [Muse Image 2 Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-image-docs) · [Pricing ($0.01/s & $0.008/img)](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-pricing) · [API Docs](https://docs.beatapi.io/quick-guide?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-docs) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-nav-dashboard) · [RapidAPI](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi)**

[Simplified Chinese](./README.zh-CN.md)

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

## Contents

- [Muse Video 2 Showcase (142 Cases · 27 Featured Visuals)](#muse-video-2-showcase)
- [Muse Image 2 Showcase (92 Cases · 12 Featured Visuals)](#muse-image-2-showcase)
- [BeatAPI Official Resources & 5-Repo Ecosystem](#beatapi-official-resources)

Cataloging **234** verified X creator sightings (**142** Muse Video 2 + **92** Muse Image 2, all **234/234** backed by permanent R2 WebP thumbnails, with **39** curated visual showcase cards above the full tables; [download structured catalog data/cases.json](./data/cases.json)).

<a name="muse-video-2-showcase"></a>

## Muse Video 2 Showcase (142 Cases · $0.01/s · 720p + Native Synced Audio)

**27** curated high-resolution visual showcases in a 3-column grid. Click any card for the full reproducible prompt and BeatAPI cURL snippet, or expand the table below for all **142** video cases.

<table>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-01-finkd-2bda1e6fd4e7.webp" alt="Official Launch: Muse Video 2 &amp; Muse Image 2 Rollout" width="100%" /></a><br>
<a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md"><strong>Official Launch: Muse Video 2 &amp; Muse Image 2 Rollout</strong></a><br>
<a href="https://x.com/finkd/status/2133321305361613137">@finkd</a> · <a href="./prompts/mv2-01-official-launch-muse-video-2-muse.md">Details</a><br>
<sub>4:3 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-02-muse-1ca51f6a5971.webp" alt="From Idea to Motion and Sound: Official Muse 2 Reel" width="100%" /></a><br>
<a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md"><strong>From Idea to Motion and Sound: Official Muse 2 Reel</strong></a><br>
<a href="https://x.com/Muse/status/2133324113347256617">@Muse</a> · <a href="./prompts/mv2-02-from-idea-to-motion-and-sound.md">Details</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-03-alexandr_wang-de3a668f05fd.webp" alt="Desert Sci-Fi Dune Cinematic Showcase" width="100%" /></a><br>
<a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md"><strong>Desert Sci-Fi Dune Cinematic Showcase</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133401467201687582">@alexandr_wang</a> · <a href="./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md">Details</a><br>
<sub>16:9 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-04-alexandr_wang-a7e82e449f3b.webp" alt="Generate, Extend &amp; Edit With Synchronized Audio" width="100%" /></a><br>
<a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md"><strong>Generate, Extend &amp; Edit With Synchronized Audio</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133321672648524212">@alexandr_wang</a> · <a href="./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md">Details</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-07-alexandr_wang-f5aaa677f960.webp" alt="Cross-App Creative Launch Demo Reel" width="100%" /></a><br>
<a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md"><strong>Cross-App Creative Launch Demo Reel</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133325072886898842">@alexandr_wang</a> · <a href="./prompts/mv2-07-cross-app-creative-launch-demo-reel.md">Details</a><br>
<sub>9:16 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-08-alexandr_wang-9578b2a27448.webp" alt="Expressive Character Meme &amp; Dialogue Demo" width="100%" /></a><br>
<a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md"><strong>Expressive Character Meme &amp; Dialogue Demo</strong></a><br>
<a href="https://x.com/alexandr_wang/status/2133328235463365060">@alexandr_wang</a> · <a href="./prompts/mv2-08-expressive-character-meme-dialogue-demo.md">Details</a><br>
<sub>9:16 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-09-gokayfem-ba16ffc93ae6.webp" alt="Hyper-Real Handheld Street Clip With Native Audio" width="100%" /></a><br>
<a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md"><strong>Hyper-Real Handheld Street Clip With Native Audio</strong></a><br>
<a href="https://x.com/gokayfem/status/2133376479631143158">@gokayfem</a> · <a href="./prompts/mv2-09-hyper-real-handheld-street-clip-with.md">Details</a><br>
<sub>16:9 · 30s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-10-qiuruih-130b6daa6a72.webp" alt="Antarctica Trip Photos Animated Into 720p Footage" width="100%" /></a><br>
<a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md"><strong>Antarctica Trip Photos Animated Into 720p Footage</strong></a><br>
<a href="https://x.com/QiuruiH/status/2133342655325298893">@QiuruiH</a> · <a href="./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md">Details</a><br>
<sub>16:9 · 30s · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-11-naomigleit-8cfb5ab948bf.webp" alt="Multi-Scene Character &amp; Environment Launch Reel" width="100%" /></a><br>
<a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md"><strong>Multi-Scene Character &amp; Environment Launch Reel</strong></a><br>
<a href="https://x.com/naomigleit/status/2133361378908164408">@naomigleit</a> · <a href="./prompts/mv2-11-multi-scene-character-environment-launch-reel.md">Details</a><br>
<sub>9:16 · 20s · Official Launch</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-12-techhalla-4b18d667d643.webp" alt="Early-Access Multi-Reference Character Consistency Test" width="100%" /></a><br>
<a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md"><strong>Early-Access Multi-Reference Character Consistency Test</strong></a><br>
<a href="https://x.com/techhalla/status/2133323010308477261">@techhalla</a> · <a href="./prompts/mv2-12-early-access-multi-reference-character-consistency.md">Details</a><br>
<sub>16:9 · 30s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-13-leviwoyun-6e34171fa80d.webp" alt="720p Cinematic Motion &amp; Lighting Benchmark Clip" width="100%" /></a><br>
<a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md"><strong>720p Cinematic Motion &amp; Lighting Benchmark Clip</strong></a><br>
<a href="https://x.com/Leviwoyun/status/2133403684302405986">@Leviwoyun</a> · <a href="./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md">Details</a><br>
<sub>1:1 · 30s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-14-ronrauwerda-75c7cb844b65.webp" alt="Single-Prompt Vertical UGC Product Commercial" width="100%" /></a><br>
<a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md"><strong>Single-Prompt Vertical UGC Product Commercial</strong></a><br>
<a href="https://x.com/RonRauwerda/status/2133352019281035309">@RonRauwerda</a> · <a href="./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md">Details</a><br>
<sub>9:16 · 15s · Product Ad</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-15-minchoi-98c593ec855e.webp" alt="Household Olympics: 10 Wild 100% AI Video Examples" width="100%" /></a><br>
<a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md"><strong>Household Olympics: 10 Wild 100% AI Video Examples</strong></a><br>
<a href="https://x.com/minchoi/status/2133419915021340846">@minchoi</a> · <a href="./prompts/mv2-15-household-olympics-10-wild-100-ai.md">Details</a><br>
<sub>16:9 · 20s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-16-sammyxxiv-27efc3b2481b.webp" alt="Photorealistic Motion &amp; Natural Physics Side-Test" width="100%" /></a><br>
<a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md"><strong>Photorealistic Motion &amp; Natural Physics Side-Test</strong></a><br>
<a href="https://x.com/sammyXXIV/status/2133345767989334227">@sammyXXIV</a> · <a href="./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md">Details</a><br>
<sub>9:16 · 15s · Cinematic Audio</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-18-lonely__mh-d527e2a41fa9.webp" alt="Facial Identity Lock Across Dynamic Camera Motion" width="100%" /></a><br>
<a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md"><strong>Facial Identity Lock Across Dynamic Camera Motion</strong></a><br>
<a href="https://x.com/Lonely__MH/status/2133468463574528289">@Lonely__MH</a> · <a href="./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md">Details</a><br>
<sub>9:16 · 10s · Character Consistency</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-20-tomlikesrobots-5dd36084f447.webp" alt="Character Continuity &amp; Multi-Shot Launch Showcase" width="100%" /></a><br>
<a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md"><strong>Character Continuity &amp; Multi-Shot Launch Showcase</strong></a><br>
<a href="https://x.com/TomLikesRobots/status/2133327585085907445">@TomLikesRobots</a> · <a href="./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md">Details</a><br>
<sub>16:9 · 10s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-21-mklapperen_-2cfe71d55ab8.webp" alt="Realistic Fur Physics &amp; Grounded Motion Study" width="100%" /></a><br>
<a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md"><strong>Realistic Fur Physics &amp; Grounded Motion Study</strong></a><br>
<a href="https://x.com/mKLAPPEREN_/status/2133483783529615777">@mKLAPPEREN_</a> · <a href="./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md">Details</a><br>
<sub>1:1 · 10s · Physics &amp; VFX</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-22-omidaziz-a1ef974c0e41.webp" alt="Stress Test: Close-Up Finger Counting &amp; Hand Physics" width="100%" /></a><br>
<a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md"><strong>Stress Test: Close-Up Finger Counting &amp; Hand Physics</strong></a><br>
<a href="https://x.com/omidaziz/status/2133355297343504835">@omidaziz</a> · <a href="./prompts/mv2-22-stress-test-close-up-finger-counting.md">Details</a><br>
<sub>9:16 · 15s · Physics &amp; VFX</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-23-theomediaai-fa015935b974.webp" alt="CENSUS: Multi-Shot Sci-Fi Short Film Sequence" width="100%" /></a><br>
<a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md"><strong>CENSUS: Multi-Shot Sci-Fi Short Film Sequence</strong></a><br>
<a href="https://x.com/TheoMediaAI/status/2133323165887566283">@TheoMediaAI</a> · <a href="./prompts/mv2-23-census-multi-shot-sci-fi-short.md">Details</a><br>
<sub>16:9 · 10s · Multi-Shot</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-26-wolfriccardo-a871a7574653.webp" alt="Single-Prompt Historical Realism Without References" width="100%" /></a><br>
<a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md"><strong>Single-Prompt Historical Realism Without References</strong></a><br>
<a href="https://x.com/WolfRiccardo/status/2133346821015519391">@WolfRiccardo</a> · <a href="./prompts/mv2-26-single-prompt-historical-realism-without-references.md">Details</a><br>
<sub>21:9 · 20s · Historical Realism</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-27-testingcatalog-862198089da0.webp" alt="Hands-On Evaluation of Muse Video 2 &amp; Image 2" width="100%" /></a><br>
<a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md"><strong>Hands-On Evaluation of Muse Video 2 &amp; Image 2</strong></a><br>
<a href="https://x.com/testingcatalog/status/2133339218529472766">@testingcatalog</a> · <a href="./prompts/mv2-27-hands-on-evaluation-of-muse-video.md">Details</a><br>
<sub>4:3 · 10s · Cinematic Audio</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-28-techhalla-19990bde8e87.webp" alt="Natural-Language Video Editing &amp; Scene Preservation" width="100%" /></a><br>
<a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md"><strong>Natural-Language Video Editing &amp; Scene Preservation</strong></a><br>
<a href="https://x.com/techhalla/status/2133522947214041441">@techhalla</a> · <a href="./prompts/mv2-28-natural-language-video-editing-scene-preservation.md">Details</a><br>
<sub>16:9 · 22s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-29-filipradenovic-063df66c98c5.webp" alt="Widescreen 21:9 Character Continuity Film Clip" width="100%" /></a><br>
<a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md"><strong>Widescreen 21:9 Character Continuity Film Clip</strong></a><br>
<a href="https://x.com/filipradenovic/status/2133323759943856522">@filipradenovic</a> · <a href="./prompts/mv2-29-widescreen-21-9-character-continuity-film.md">Details</a><br>
<sub>21:9 · 17s · Character Consistency</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-30-michelleekokoko-d7c7fdfe5b75.webp" alt="Atmospheric Cinema Clip With Synced Ambient Sound" width="100%" /></a><br>
<a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md"><strong>Atmospheric Cinema Clip With Synced Ambient Sound</strong></a><br>
<a href="https://x.com/michelleekokoko/status/2133325720600629273">@michelleekokoko</a> · <a href="./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md">Details</a><br>
<sub>16:9 · 10s · Cinematic Audio</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-71-venturetwins-a69c6ec748ba.webp" alt="One-Shot Pure Text-to-Video UGC Realism Showcase" width="100%" /></a><br>
<a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md"><strong>One-Shot Pure Text-to-Video UGC Realism Showcase</strong></a><br>
<a href="https://x.com/venturetwins/status/2133637348395266115">@venturetwins</a> · <a href="./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md">Details</a><br>
<sub>9:16 · 29s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-76-oggii_0-71ed60620d06.webp" alt="1962 Montana Farmhouse Documentary Interview (30s Full Prompt)" width="100%" /></a><br>
<a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md"><strong>1962 Montana Farmhouse Documentary Interview (30s Full Prompt)</strong></a><br>
<a href="https://x.com/oggii_0/status/2134290736325529717">@oggii_0</a> · <a href="./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md">Details</a><br>
<sub>16:9 · 30s · Product Ad</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-87-heywiktor-7828dec74dfd.webp" alt="Stop-Motion Toy Police Officer Kids Cartoon (20s Full Prompt)" width="100%" /></a><br>
<a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md"><strong>Stop-Motion Toy Police Officer Kids Cartoon (20s Full Prompt)</strong></a><br>
<a href="https://x.com/heywiktor/status/2134309052721123512">@heywiktor</a> · <a href="./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md">Details</a><br>
<sub>16:9 · 20s · Product Ad</sub>
</td>
</tr>
</table>

<details>
<summary><strong>Browse all 142 Muse Video 2 cases (full index table)</strong></summary>

| ID | Case | Author | Category | Specs | Details |
| --- | --- | --- | --- | --- | --- |
| `mv2-01` | Official Launch: Muse Video 2 & Muse Image 2 Rollout | [@finkd](https://x.com/finkd/status/2133321305361613137) | Official Launch | `4:3` · `30s` | [Details](./prompts/mv2-01-official-launch-muse-video-2-muse.md) |
| `mv2-02` | From Idea to Motion and Sound: Official Muse 2 Reel | [@Muse](https://x.com/Muse/status/2133324113347256617) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-02-from-idea-to-motion-and-sound.md) |
| `mv2-03` | Desert Sci-Fi Dune Cinematic Showcase | [@alexandr_wang](https://x.com/alexandr_wang/status/2133401467201687582) | Official Launch | `16:9` · `20s` | [Details](./prompts/mv2-03-desert-sci-fi-dune-cinematic-showcase.md) |
| `mv2-04` | Generate, Extend & Edit With Synchronized Audio | [@alexandr_wang](https://x.com/alexandr_wang/status/2133321672648524212) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-04-generate-extend-edit-with-synchronized-audio.md) |
| `mv2-05` | Playful Character Motion Launch Teaser | [@alexandr_wang](https://x.com/alexandr_wang/status/2133327148090085773) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-05-playful-character-motion-launch-teaser.md) |
| `mv2-06` | End-to-End Creative Film Workflow Showcase | [@AIatMeta](https://x.com/AIatMeta/status/2133323393197887676) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-06-end-to-end-creative-film-workflow.md) |
| `mv2-07` | Cross-App Creative Launch Demo Reel | [@alexandr_wang](https://x.com/alexandr_wang/status/2133325072886898842) | Official Launch | `9:16` · `30s` | [Details](./prompts/mv2-07-cross-app-creative-launch-demo-reel.md) |
| `mv2-08` | Expressive Character Meme & Dialogue Demo | [@alexandr_wang](https://x.com/alexandr_wang/status/2133328235463365060) | Official Launch | `9:16` · `20s` | [Details](./prompts/mv2-08-expressive-character-meme-dialogue-demo.md) |
| `mv2-09` | Hyper-Real Handheld Street Clip With Native Audio | [@gokayfem](https://x.com/gokayfem/status/2133376479631143158) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-09-hyper-real-handheld-street-clip-with.md) |
| `mv2-10` | Antarctica Trip Photos Animated Into 720p Footage | [@QiuruiH](https://x.com/QiuruiH/status/2133342655325298893) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-10-antarctica-trip-photos-animated-into-720p.md) |
| `mv2-11` | Multi-Scene Character & Environment Launch Reel | [@naomigleit](https://x.com/naomigleit/status/2133361378908164408) | Official Launch | `9:16` · `20s` | [Details](./prompts/mv2-11-multi-scene-character-environment-launch-reel.md) |
| `mv2-12` | Early-Access Multi-Reference Character Consistency Test | [@techhalla](https://x.com/techhalla/status/2133323010308477261) | Character Consistency | `16:9` · `30s` | [Details](./prompts/mv2-12-early-access-multi-reference-character-consistency.md) |
| `mv2-13` | 720p Cinematic Motion & Lighting Benchmark Clip | [@Leviwoyun](https://x.com/Leviwoyun/status/2133403684302405986) | Cinematic Audio | `1:1` · `30s` | [Details](./prompts/mv2-13-720p-cinematic-motion-lighting-benchmark-clip.md) |
| `mv2-14` | Single-Prompt Vertical UGC Product Commercial | [@RonRauwerda](https://x.com/RonRauwerda/status/2133352019281035309) | Product Ad | `9:16` · `15s` | [Details](./prompts/mv2-14-single-prompt-vertical-ugc-product-commercial.md) |
| `mv2-15` | Household Olympics: 10 Wild 100% AI Video Examples | [@minchoi](https://x.com/minchoi/status/2133419915021340846) | Cinematic Audio | `16:9` · `20s` | [Details](./prompts/mv2-15-household-olympics-10-wild-100-ai.md) |
| `mv2-16` | Photorealistic Motion & Natural Physics Side-Test | [@sammyXXIV](https://x.com/sammyXXIV/status/2133345767989334227) | Cinematic Audio | `9:16` · `15s` | [Details](./prompts/mv2-16-photorealistic-motion-natural-physics-side-test.md) |
| `mv2-17` | Leaderboard #1 AI Video Model Community Reaction | [@bobolv235824](https://x.com/bobolv235824/status/2133364050167763329) | Cinematic Audio | `3:4` · `10s` | [Details](./prompts/mv2-17-leaderboard-1-ai-video-model-community.md) |
| `mv2-18` | Facial Identity Lock Across Dynamic Camera Motion | [@Lonely__MH](https://x.com/Lonely__MH/status/2133468463574528289) | Character Consistency | `9:16` · `10s` | [Details](./prompts/mv2-18-facial-identity-lock-across-dynamic-camera.md) |
| `mv2-19` | 30-Second Zero-Reference Ink-Wash Long Take Test | [@vastxie](https://x.com/vastxie/status/2133357152974844198) | Anime & Stylized | `1:1` · `30s` | [Details](./prompts/mv2-19-30-second-zero-reference-ink-wash.md) |
| `mv2-20` | Character Continuity & Multi-Shot Launch Showcase | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133327585085907445) | Character Consistency | `16:9` · `10s` | [Details](./prompts/mv2-20-character-continuity-multi-shot-launch-showcase.md) |
| `mv2-21` | Realistic Fur Physics & Grounded Motion Study | [@mKLAPPEREN_](https://x.com/mKLAPPEREN_/status/2133483783529615777) | Physics & VFX | `1:1` · `10s` | [Details](./prompts/mv2-21-realistic-fur-physics-grounded-motion-study.md) |
| `mv2-22` | Stress Test: Close-Up Finger Counting & Hand Physics | [@omidaziz](https://x.com/omidaziz/status/2133355297343504835) | Physics & VFX | `9:16` · `15s` | [Details](./prompts/mv2-22-stress-test-close-up-finger-counting.md) |
| `mv2-23` | CENSUS: Multi-Shot Sci-Fi Short Film Sequence | [@TheoMediaAI](https://x.com/TheoMediaAI/status/2133323165887566283) | Multi-Shot | `16:9` · `10s` | [Details](./prompts/mv2-23-census-multi-shot-sci-fi-short.md) |
| `mv2-24` | DesignArena 4-Board Sweep & 720p Cost Efficiency | [@SPAC89](https://x.com/SPAC89/status/2133326923451277450) | Product Ad | `1:1` · `15s` | [Details](./prompts/mv2-24-designarena-4-board-sweep-720p-cost.md) |
| `mv2-25` | 30-Second Synced-Audio Production Unit Economics | [@hackapreneur](https://x.com/hackapreneur/status/2133437796295602594) | Multi-Shot | `4:3` · `30s` | [Details](./prompts/mv2-25-30-second-synced-audio-production-unit.md) |
| `mv2-26` | Single-Prompt Historical Realism Without References | [@WolfRiccardo](https://x.com/WolfRiccardo/status/2133346821015519391) | Historical Realism | `21:9` · `20s` | [Details](./prompts/mv2-26-single-prompt-historical-realism-without-references.md) |
| `mv2-27` | Hands-On Evaluation of Muse Video 2 & Image 2 | [@testingcatalog](https://x.com/testingcatalog/status/2133339218529472766) | Cinematic Audio | `4:3` · `10s` | [Details](./prompts/mv2-27-hands-on-evaluation-of-muse-video.md) |
| `mv2-28` | Natural-Language Video Editing & Scene Preservation | [@techhalla](https://x.com/techhalla/status/2133522947214041441) | Product Ad | `16:9` · `22s` | [Details](./prompts/mv2-28-natural-language-video-editing-scene-preservation.md) |
| `mv2-29` | Widescreen 21:9 Character Continuity Film Clip | [@filipradenovic](https://x.com/filipradenovic/status/2133323759943856522) | Character Consistency | `21:9` · `17s` | [Details](./prompts/mv2-29-widescreen-21-9-character-continuity-film.md) |
| `mv2-30` | Atmospheric Cinema Clip With Synced Ambient Sound | [@michelleekokoko](https://x.com/michelleekokoko/status/2133325720600629273) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-30-atmospheric-cinema-clip-with-synced-ambient.md) |
| `mv2-31` | High-Fidelity Motion Quality Upgrade Demo | [@cicada3301_kig](https://x.com/cicada3301_kig/status/2133464667628712186) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-31-high-fidelity-motion-quality-upgrade-demo.md) |
| `mv2-32` | Chill Visual Mood Piece (Image 2 -> Video 2) | [@imhaotian](https://x.com/imhaotian/status/2133435065686483406) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-32-chill-visual-mood-piece-image-2.md) |
| `mv2-33` | 30s Multi-Scene Storytelling & Keyframe Edit Breakdown | [@29meat_ai](https://x.com/29meat_ai/status/2133374366352363813) | Product Ad | `16:9` · `30s` | [Details](./prompts/mv2-33-30s-multi-scene-storytelling-keyframe-edit.md) |
| `mv2-34` | In-Video Legible Typography & Motion Graphics Test | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133331937053835608) | Physics & VFX | `16:9` · `15s` | [Details](./prompts/mv2-34-in-video-legible-typography-motion-graphics.md) |
| `mv2-35` | FINDERS KEEPERS: Early-Access Narrative Short | [@juliewdesign_](https://x.com/juliewdesign_/status/2133436198286704971) | Multi-Shot | `16:9` · `10s` | [Details](./prompts/mv2-35-finders-keepers-early-access-narrative-short.md) |
| `mv2-36` | Ordering Cake Through Cafe Glass With Ambient Audio | [@kisaragi_sakura](https://x.com/kisaragi_sakura/status/2133541435354022242) | Cinematic Audio | `9:16` · `20s` | [Details](./prompts/mv2-36-ordering-cake-through-cafe-glass-with.md) |
| `mv2-37` | Vertical 9:16 Social UGC Ad Realism Test | [@rjrazzle](https://x.com/rjrazzle/status/2133490892975788260) | Product Ad | `9:16` · `30s` | [Details](./prompts/mv2-37-vertical-9-16-social-ugc-ad.md) |
| `mv2-38` | Three-Scene Character Day-in-the-Life From One Image | [@50yoyoyoyo](https://x.com/50yoyoyoyo/status/2133401810748747945) | Multi-Shot | `16:9` · `14s` | [Details](./prompts/mv2-38-three-scene-character-day-in-the.md) |
| `mv2-39` | Dramatic Short-Form Commercial Ad Sequence | [@RonRauwerda](https://x.com/RonRauwerda/status/2133502541497520191) | Product Ad | `9:16` · `30s` | [Details](./prompts/mv2-39-dramatic-short-form-commercial-ad-sequence.md) |
| `mv2-40` | First Look at Muse Video 2 Motion Pipeline | [@rai_kotonoha](https://x.com/rai_kotonoha/status/2133478437453226180) | Cinematic Audio | `9:16` · `4s` | [Details](./prompts/mv2-40-first-look-at-muse-video-2.md) |
| `mv2-41` | 10-Second One-Take Anime Hand-to-Hand Fight Scene | [@viva_artificial](https://x.com/viva_artificial/status/2133447238680776856) | Anime & Stylized | `16:9` · `10s` | [Details](./prompts/mv2-41-10-second-one-take-anime-hand.md) |
| `mv2-42` | Consistent Anime Style & Stable Motion Showcase | [@Leviwoyun](https://x.com/Leviwoyun/status/2133490634736513199) | Character Consistency | `16:9` · `30s` | [Details](./prompts/mv2-42-consistent-anime-style-stable-motion-showcase.md) |
| `mv2-43` | Playful Catwalk Fashion Week Character Showcase | [@mominoki0824](https://x.com/mominoki0824/status/2133443365207437490) | Cinematic Audio | `16:9` · `20s` | [Details](./prompts/mv2-43-playful-catwalk-fashion-week-character-showcase.md) |
| `mv2-44` | 20-Second Shrine Maiden Tarot Reading Short Clip | [@kuwabara_ai_](https://x.com/kuwabara_ai_/status/2133410697950450022) | Cinematic Audio | `9:16` · `20s` | [Details](./prompts/mv2-44-20-second-shrine-maiden-tarot-reading.md) |
| `mv2-45` | Zero-Shot Reference-Image Hair & Lighting Lock | [@clairecc24](https://x.com/clairecc24/status/2133483227117752810) | Character Consistency | `16:9` · `10s` | [Details](./prompts/mv2-45-zero-shot-reference-image-hair-lighting.md) |
| `mv2-46` | Car Interior Realism & Comedic Motion Test | [@aikokuyamatomin](https://x.com/aikokuyamatomin/status/2133481307997118944) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-46-car-interior-realism-comedic-motion-test.md) |
| `mv2-47` | Fast 720p Video Generation & Leaderboard Highlights | [@vishalsingh2972](https://x.com/vishalsingh2972/status/2133336126509453456) | Cinematic Audio | `16:9` · `29s` | [Details](./prompts/mv2-47-fast-720p-video-generation-leaderboard-highlights.md) |
| `mv2-48` | Same-Prompt Cinematic Motion & Audio Evaluation | [@howparth_](https://x.com/howparth_/status/2133542891146670102) | Cinematic Audio | `9:16` · `8s` | [Details](./prompts/mv2-48-same-prompt-cinematic-motion-audio-evaluation.md) |
| `mv2-49` | Night Sky Pyrotechnics Festival Motion Study | [@Awed_Urshy](https://x.com/Awed_Urshy/status/2133392682051674478) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-49-night-sky-pyrotechnics-festival-motion-study.md) |
| `mv2-50` | Dialogue vs Motion-Only First Impressions Test | [@edyjayakarya](https://x.com/edyjayakarya/status/2133456484348616968) | Cinematic Audio | `3:4` · `30s` | [Details](./prompts/mv2-50-dialogue-vs-motion-only-first-impressions.md) |
| `mv2-51` | Character Sheet to Full Animated Agent Showcase | [@bilalpn](https://x.com/bilalpn/status/2133393235821425073) | Character Consistency | `9:16` · `28s` | [Details](./prompts/mv2-51-character-sheet-to-full-animated-agent.md) |
| `mv2-52` | 30-Second Italian Mechanic & Espresso Narrative | [@raffaeleacanf85](https://x.com/raffaeleacanf85/status/2133342790343872524) | Multi-Shot | `9:16` · `30s` | [Details](./prompts/mv2-52-30-second-italian-mechanic-espresso-narrative.md) |
| `mv2-53` | Creator-Focused Multi-Shot & Audio Extension Demo | [@Paul_eth01](https://x.com/Paul_eth01/status/2133411872435003903) | Multi-Shot | `16:9` · `10s` | [Details](./prompts/mv2-53-creator-focused-multi-shot-audio-extension.md) |
| `mv2-54` | Stylized Anime Motion Sequence Test | [@JakerJoe1](https://x.com/JakerJoe1/status/2133442402027205011) | Anime & Stylized | `9:16` · `30s` | [Details](./prompts/mv2-54-stylized-anime-motion-sequence-test.md) |
| `mv2-55` | Vertical Glass Elevator Descent to the Deep Sea | [@miokonboDaysAI](https://x.com/miokonboDaysAI/status/2133566497641611720) | Cinematic Audio | `9:16` · `8s` | [Details](./prompts/mv2-55-vertical-glass-elevator-descent-to-the.md) |
| `mv2-56` | First Impression of World-#1 Video Model Output | [@Szaonly666](https://x.com/Szaonly666/status/2133354396323029212) | Cinematic Audio | `16:9` · `5s` | [Details](./prompts/mv2-56-first-impression-of-world-1-video.md) |
| `mv2-57` | Early-Access Commercial Brand Film Partnership Demo | [@WorldEverett](https://x.com/WorldEverett/status/2133326526158405841) | Product Ad | `16:9` · `10s` | [Details](./prompts/mv2-57-early-access-commercial-brand-film-partnership.md) |
| `mv2-58` | CLI-Driven Muse Image 2 & Video 2 Pipeline Test | [@Awed_Urshy](https://x.com/Awed_Urshy/status/2133389387249627265) | Cinematic Audio | `4:3` · `10s` | [Details](./prompts/mv2-58-cli-driven-muse-image-2-video.md) |
| `mv2-59` | Underground Living: Atmospheric Worldbuilding Clip | [@Julianc_AI](https://x.com/Julianc_AI/status/2133561176223326623) | Cinematic Audio | `9:16` · `30s` | [Details](./prompts/mv2-59-underground-living-atmospheric-worldbuilding-clip.md) |
| `mv2-60` | Low-Cost High-Quality 720p Cinematic Showcase | [@VraserX](https://x.com/VraserX/status/2133449968270630930) | Cinematic Audio | `4:3` · `30s` | [Details](./prompts/mv2-60-low-cost-high-quality-720p-cinematic.md) |
| `mv2-61` | AI Music Video Multi-Shot Choreography Potential | [@Alex_TCTR](https://x.com/Alex_TCTR/status/2133359897743954140) | Product Ad | `16:9` · `10s` | [Details](./prompts/mv2-61-ai-music-video-multi-shot-choreography.md) |
| `mv2-62` | High Prompt Adherence & Dramatic Action Test | [@kodavid](https://x.com/kodavid/status/2133545027481551204) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-62-high-prompt-adherence-dramatic-action-test.md) |
| `mv2-63` | Hands-On Review of Muse Image 2 & Video 2 Launch | [@timliu92](https://x.com/timliu92/status/2133385142240756107) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-63-hands-on-review-of-muse-image.md) |
| `mv2-64` | 12-Second Two-Reference Action Anime Throw Storyboard | [@leaf_sanren](https://x.com/leaf_sanren/status/2133507496279195742) | Product Ad | `16:9` · `12s` | [Details](./prompts/mv2-64-12-second-two-reference-action-anime.md) |
| `mv2-65` | 30-Second Single-Prompt Video & Audio Overview | [@Globitz9](https://x.com/Globitz9/status/2133407177067106382) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-65-30-second-single-prompt-video-audio.md) |
| `mv2-66` | 30-Second Plush Hero Desert Raiders Mini-Adventure | [@quicknews_hu](https://x.com/quicknews_hu/status/2133519864589394109) | Multi-Shot | `9:16` · `30s` | [Details](./prompts/mv2-66-30-second-plush-hero-desert-raiders.md) |
| `mv2-67` | 30-Second One-Prompt Film With Synchronized Sound | [@luck_pathY5](https://x.com/luck_pathY5/status/2133445053871796596) | Physics & VFX | `9:16` · `30s` | [Details](./prompts/mv2-67-30-second-one-prompt-film-with.md) |
| `mv2-68` | Physics Coherence & Native SFX Launch Showcase | [@ilexax](https://x.com/ilexax/status/2133537176004796548) | Physics & VFX | `4:3` · `30s` | [Details](./prompts/mv2-68-physics-coherence-native-sfx-launch-showcase.md) |
| `mv2-69` | Multi-Shot Continuity & Scene Transitions Showcase | [@OzanTRAI](https://x.com/OzanTRAI/status/2133464920259727371) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-69-multi-shot-continuity-scene-transitions-showcase.md) |
| `mv2-70` | Cinematic Visual Storytelling Sequence | [@DemetrioView](https://x.com/DemetrioView/status/2133529173696365006) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-70-cinematic-visual-storytelling-sequence.md) |
| `mv2-71` | One-Shot Pure Text-to-Video UGC Realism Showcase | [@venturetwins](https://x.com/venturetwins/status/2133637348395266115) | Product Ad | `9:16` · `29s` | [Details](./prompts/mv2-71-one-shot-pure-text-to-video-ugc.md) |
| `mv2-72` | Consistent AI Character Vertical Parking Garage Selfie UGC | [@chrisonss](https://x.com/chrisonss/status/2133991893981671463) | Product Ad | `9:16` · `11s` | [Details](./prompts/mv2-72-consistent-ai-character-vertical-parking-garage-selfie.md) |
| `mv2-73` | Zero-Reference Historical Footage Self-Insertion Showcase | [@maxescu](https://x.com/maxescu/status/2133841979343802608) | Historical Realism | `9:16` · `20s` | [Details](./prompts/mv2-73-zero-reference-historical-footage-self-insertion-showcase.md) |
| `mv2-74` | Vertical AI Fitness Creator UGC Commercial Showcase | [@filipugc](https://x.com/filipugc/status/2134294429037219878) | Product Ad | `9:16` · `20s` | [Details](./prompts/mv2-74-vertical-ai-fitness-creator-ugc-commercial-showcase.md) |
| `mv2-75` | Prompt Engineering Breakdown: Camera, Skin & Audio Cues for Drama | [@OriSilver](https://x.com/OriSilver/status/2133895068184371273) | Product Ad | `16:9` · `10s` | [Details](./prompts/mv2-75-prompt-engineering-breakdown-camera-skin-audio-cues.md) |
| `mv2-76` | 1962 Montana Farmhouse Documentary Interview (30s Full Prompt) | [@oggii_0](https://x.com/oggii_0/status/2134290736325529717) | Product Ad | `16:9` · `30s` | [Details](./prompts/mv2-76-1962-montana-farmhouse-documentary-interview-30s-full.md) |
| `mv2-77` | Conversational Prompt-to-Meme Fast Generation Demo | [@Preda2005](https://x.com/Preda2005/status/2133498687414223197) | Cinematic Audio | `16:9` · `5s` | [Details](./prompts/mv2-77-conversational-prompt-to-meme-fast-generation-demo.md) |
| `mv2-78` | Before-and-After MMA Training Vertical UGC (Full Prompt) | [@chrisonss](https://x.com/chrisonss/status/2134352487024849005) | Product Ad | `9:16` · `12s` | [Details](./prompts/mv2-78-before-and-after-mma-training-vertical-ugc.md) |
| `mv2-79` | NBA Arena Broadcast Dance Cam Selfie Reference (Full Prompt) | [@techhalla](https://x.com/techhalla/status/2134273684814569653) | Product Ad | `16:9` · `30s` | [Details](./prompts/mv2-79-nba-arena-broadcast-dance-cam-selfie-reference.md) |
| `mv2-80` | Hyper-Realistic AI UGC Breakdown & Production Workflow | [@OriSilver](https://x.com/OriSilver/status/2133746525041758393) | Product Ad | `1:1` · `30s` | [Details](./prompts/mv2-80-hyper-realistic-ai-ugc-breakdown-production-workflow.md) |
| `mv2-81` | 7-Reference-Image Record Store Three-Character Drama (30s One-Take) | [@zazzygfx](https://x.com/zazzygfx/status/2134275983691657462) | Character Consistency | `4:3` · `30s` | [Details](./prompts/mv2-81-7-reference-image-record-store-three-character.md) |
| `mv2-82` | Vertical Drama Ad Side-by-Side Engine Evaluation | [@paulhan_23](https://x.com/paulhan_23/status/2134048333522141333) | Cinematic Audio | `9:16` · `30s` | [Details](./prompts/mv2-82-vertical-drama-ad-side-by-side-engine.md) |
| `mv2-83` | Prompt Structure Impact on Vertical Video Fidelity | [@OriSilver](https://x.com/OriSilver/status/2134336371326119961) | Cinematic Audio | `9:16` · `30s` | [Details](./prompts/mv2-83-prompt-structure-impact-on-vertical-video-fidelity.md) |
| `mv2-84` | French AI UGC Zero-Shoot Creator Benchmark (74-Clip Test) | [@Mattioo81](https://x.com/Mattioo81/status/2134345126852059329) | Product Ad | `9:16` · `30s` | [Details](./prompts/mv2-84-french-ai-ugc-zero-shoot-creator-benchmark.md) |
| `mv2-85` | One-Shot Cinematic Audio Generation First Impression | [@okz_mo](https://x.com/okz_mo/status/2134364477521121485) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-85-one-shot-cinematic-audio-generation-first-impression.md) |
| `mv2-86` | Summer Coastal Cliff Anime Music Video (12s Reference Lock) | [@Rainandust](https://x.com/Rainandust/status/2134291294155378793) | Character Consistency | `16:9` · `12s` | [Details](./prompts/mv2-86-summer-coastal-cliff-anime-music-video-12s.md) |
| `mv2-87` | Stop-Motion Toy Police Officer Kids Cartoon (20s Full Prompt) | [@heywiktor](https://x.com/heywiktor/status/2134309052721123512) | Product Ad | `16:9` · `20s` | [Details](./prompts/mv2-87-stop-motion-toy-police-officer-kids-cartoon.md) |
| `mv2-88` | Maracana Stadium Multi-Selfie Fan Insertion (20s With Crowd Audio) | [@Histriaenegcio1](https://x.com/Histriaenegcio1/status/2134368166620868818) | Character Consistency | `9:16` · `20s` | [Details](./prompts/mv2-88-maracana-stadium-multi-selfie-fan-insertion-20s.md) |
| `mv2-89` | AI Gym Influencer Vertical Workout Ad Clip | [@heyitskevinai](https://x.com/heyitskevinai/status/2134302088784212317) | Product Ad | `9:16` · `14s` | [Details](./prompts/mv2-89-ai-gym-influencer-vertical-workout-ad-clip.md) |
| `mv2-90` | Zero-Edit Single-Prompt Handheld Smartphone UGC Clip | [@JustFreshAI](https://x.com/JustFreshAI/status/2134323658445181277) | Product Ad | `9:16` · `29s` | [Details](./prompts/mv2-90-zero-edit-single-prompt-handheld-smartphone-ugc.md) |
| `mv2-91` | One-Click Community Prompt Cinematic Render Test | [@nznmeshuzhela1](https://x.com/nznmeshuzhela1/status/2134273012543492276) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-91-one-click-community-prompt-cinematic-render-test.md) |
| `mv2-92` | Indistinguishable-From-Reality Viral Photorealism Showcase | [@andrewneel](https://x.com/andrewneel/status/2133774663591629294) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-92-indistinguishable-from-reality-viral-photorealism-showcase.md) |
| `mv2-93` | Anime Hero Live-Action Street Interview Crossover (30s) | [@D_studioproject](https://x.com/D_studioproject/status/2133640083890970953) | Anime & Stylized | `16:9` · `30s` | [Details](./prompts/mv2-93-anime-hero-live-action-street-interview-crossover.md) |
| `mv2-94` | Vertical Motion Fidelity & Audio Realism First Test | [@otoide_a](https://x.com/otoide_a/status/2133506287694487738) | Cinematic Audio | `9:16` · `15s` | [Details](./prompts/mv2-94-vertical-motion-fidelity-audio-realism-first-test.md) |
| `mv2-95` | High-Impact Anime Boss Battle Vertical Action Sequence | [@hirenthakore](https://x.com/hirenthakore/status/2134346482333405616) | Anime & Stylized | `9:16` · `28s` | [Details](./prompts/mv2-95-high-impact-anime-boss-battle-vertical-action.md) |
| `mv2-96` | Chill Atmospheric Slow-Motion Mood Sequence (20s) | [@NguynTu135869](https://x.com/NguynTu135869/status/2134345361238237487) | Cinematic Audio | `16:9` · `20s` | [Details](./prompts/mv2-96-chill-atmospheric-slow-motion-mood-sequence-20s.md) |
| `mv2-97` | Hyper-Realistic AI Studio Podcast Conversation Clip (30s) | [@mightyking](https://x.com/mightyking/status/2134014593743646893) | Cinematic Audio | `9:16` · `30s` | [Details](./prompts/mv2-97-hyper-realistic-ai-studio-podcast-conversation-clip.md) |
| `mv2-98` | Japanese Creator First Look: Natural Motion & Audio Quality | [@nasuvit_z](https://x.com/nasuvit_z/status/2133400159258308933) | Cinematic Audio | `16:9` · `16s` | [Details](./prompts/mv2-98-japanese-creator-first-look-natural-motion-audio.md) |
| `mv2-99` | Mascot Train Ride Two-Clip Narrative Sequence | [@MeatMETAc](https://x.com/MeatMETAc/status/2133369759034974654) | Product Ad | `9:16` · `24s` | [Details](./prompts/mv2-99-mascot-train-ride-two-clip-narrative-sequence.md) |
| `mv2-100` | High-Energy Action & Cinematic Lighting Showcase | [@whatRanjuSaid](https://x.com/whatRanjuSaid/status/2133405339748126733) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-100-high-energy-action-cinematic-lighting-showcase.md) |
| `mv2-101` | Fluid High-Frame-Rate Sports Anime Match Sequence | [@Leviwoyun](https://x.com/Leviwoyun/status/2133830005528608927) | Anime & Stylized | `16:9` · `30s` | [Details](./prompts/mv2-101-fluid-high-frame-rate-sports-anime-match.md) |
| `mv2-102` | Turkish Creator Review: Lifelike Physics & Sound Showcase | [@ozansihay](https://x.com/ozansihay/status/2133822450815389838) | Cinematic Audio | `16:9` · `20s` | [Details](./prompts/mv2-102-turkish-creator-review-lifelike-physics-sound-showcase.md) |
| `mv2-103` | Nostalgic Childhood Memory Retro 4:3 Short Clip | [@ozansihay](https://x.com/ozansihay/status/2134292250146615458) | Cinematic Audio | `4:3` · `14s` | [Details](./prompts/mv2-103-nostalgic-childhood-memory-retro-4-3-short.md) |
| `mv2-104` | Run Father: Single-Reference Mini War Film Experiment | [@ozansihay](https://x.com/ozansihay/status/2133482022085812714) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-104-run-father-single-reference-mini-war-film.md) |
| `mv2-105` | Russian Creator Realism Threshold Demonstration | [@since1795](https://x.com/since1795/status/2134309799840174334) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-105-russian-creator-realism-threshold-demonstration.md) |
| `mv2-106` | Vertical 30-Second Multi-Scene Cinematic Adventure | [@ChillaiKalan__](https://x.com/ChillaiKalan__/status/2133890964045623685) | Multi-Shot | `9:16` · `30s` | [Details](./prompts/mv2-106-vertical-30-second-multi-scene-cinematic-adventure.md) |
| `mv2-107` | Complex Human Emotion & Micro-Expression Close-Up Study | [@azed_ai](https://x.com/azed_ai/status/2134288677107019797) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-107-complex-human-emotion-micro-expression-close-up.md) |
| `mv2-108` | 1990s Bedroom Retro PC Gaming Nostalgia (4:3) | [@Ieventyasar](https://x.com/Ieventyasar/status/2134303029658784056) | Historical Realism | `4:3` · `30s` | [Details](./prompts/mv2-108-1990s-bedroom-retro-pc-gaming-nostalgia-4.md) |
| `mv2-109` | Comedic Satire Roasting Social Feed Algorithms (30s) | [@rovvmut_](https://x.com/rovvmut_/status/2133771419582632029) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-109-comedic-satire-roasting-social-feed-algorithms-30s.md) |
| `mv2-110` | Trading Card Promo Animation With Multi-Take Editing | [@0x0funky](https://x.com/0x0funky/status/2133605371780735324) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-110-trading-card-promo-animation-with-multi-take.md) |
| `mv2-111` | Meta Leadership Launch Overview: Memes to Long-Form Video | [@vishalshahis](https://x.com/vishalshahis/status/2133328923102773656) | Official Launch | `16:9` · `30s` | [Details](./prompts/mv2-111-meta-leadership-launch-overview-memes-to-long.md) |
| `mv2-112` | Agent-Orchestrated Virtual Pop Star Music Video Showcase | [@sappyalien](https://x.com/sappyalien/status/2134331750922981432) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-112-agent-orchestrated-virtual-pop-star-music-video.md) |
| `mv2-113` | Runway: Paris Fashion Week Backstage Crisis Short Film | [@WorldEverett](https://x.com/WorldEverett/status/2134287944647139789) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-113-runway-paris-fashion-week-backstage-crisis-short.md) |
| `mv2-114` | Turkish Dialogue & Singing Text-to-Video Audio Test | [@ozansihay](https://x.com/ozansihay/status/2133335862767137186) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-114-turkish-dialogue-singing-text-to-video-audio.md) |
| `mv2-115` | Multi-Scene Extension & Native Audio Launch Walkthrough | [@intheworldofai](https://x.com/intheworldofai/status/2133325253489172608) | Multi-Shot | `16:9` · `30s` | [Details](./prompts/mv2-115-multi-scene-extension-native-audio-launch-walkthrough.md) |
| `mv2-116` | Launch Day Viral Short Clip Quality Test (10s) | [@thesoragirls](https://x.com/thesoragirls/status/2133323120572588151) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-116-launch-day-viral-short-clip-quality-test.md) |
| `mv2-117` | Persian Tech Media Feature: 30s Text-to-Video & Edit Demo | [@Digiato](https://x.com/Digiato/status/2133450054631367159) | Cinematic Audio | `4:3` · `30s` | [Details](./prompts/mv2-117-persian-tech-media-feature-30s-text-to.md) |
| `mv2-118` | Crypto & NFT Nostalgia Comedic Reaction Clip (10s) | [@Gratefulape](https://x.com/Gratefulape/status/2134399330215690473) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-118-crypto-nft-nostalgia-comedic-reaction-clip-10s.md) |
| `mv2-119` | French Hyper-Realistic Emotional Testimony Clip (30s) | [@SitgesFranck](https://x.com/SitgesFranck/status/2134305743540998328) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-119-french-hyper-realistic-emotional-testimony-clip-30s.md) |
| `mv2-120` | Vertical Side-by-Side Cost & Realism Evaluation (12s) | [@simonecanciello](https://x.com/simonecanciello/status/2134343104379629788) | Cinematic Audio | `9:16` · `12s` | [Details](./prompts/mv2-120-vertical-side-by-side-cost-realism-evaluation.md) |
| `mv2-121` | Seamless Looping Urban Mascot Brand Mark Animation (10s) | [@tibiboard](https://x.com/tibiboard/status/2134285978642919443) | Cinematic Audio | `9:16` · `10s` | [Details](./prompts/mv2-121-seamless-looping-urban-mascot-brand-mark-animation.md) |
| `mv2-122` | Muse Winter Olympics Figure Skating Fluid Camera Test (30s) | [@HeGuMeng](https://x.com/HeGuMeng/status/2133811550024581254) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-122-muse-winter-olympics-figure-skating-fluid-camera.md) |
| `mv2-123` | Jiangnan Water Town Hanfu Historical Realism Showcase (30s) | [@lxuao](https://x.com/lxuao/status/2133764581973737483) | Historical Realism | `16:9` · `30s` | [Details](./prompts/mv2-123-jiangnan-water-town-hanfu-historical-realism-showcase.md) |
| `mv2-124` | 20-Minute Rapid Technical Recreation With Seafood Scene | [@KevinRo90](https://x.com/KevinRo90/status/2133395123417575849) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-124-20-minute-rapid-technical-recreation-with-seafood.md) |
| `mv2-125` | 30-Second Continuous Mascot Adventure Travel Clip | [@Naittt](https://x.com/Naittt/status/2134337993175666767) | Cinematic Audio | `9:16` · `30s` | [Details](./prompts/mv2-125-30-second-continuous-mascot-adventure-travel-clip.md) |
| `mv2-126` | Quick Vertical Text-to-Video Motion & Lighting Test (10s) | [@Salmaaboukarr](https://x.com/Salmaaboukarr/status/2133661659725959263) | Cinematic Audio | `9:16` · `10s` | [Details](./prompts/mv2-126-quick-vertical-text-to-video-motion-lighting.md) |
| `mv2-127` | 720p Synced-Audio Character Identity Lock Showcase (16s) | [@HoneyBiu](https://x.com/HoneyBiu/status/2133385971836105157) | Character Consistency | `16:9` · `16s` | [Details](./prompts/mv2-127-720p-synced-audio-character-identity-lock-showcase.md) |
| `mv2-128` | Honest Stress Test: 3D Blockout vs Text-to-Video Boundaries | [@DerekAustin33](https://x.com/DerekAustin33/status/2133634514358255670) | Physics & VFX | `16:9` · `20s` | [Details](./prompts/mv2-128-honest-stress-test-3d-blockout-vs-text.md) |
| `mv2-129` | Teddy's Home Tour: Playful Character Walkthrough (28s) | [@RichSilver](https://x.com/RichSilver/status/2134328714905219306) | Cinematic Audio | `16:9` · `28s` | [Details](./prompts/mv2-129-teddy-s-home-tour-playful-character-walkthrough.md) |
| `mv2-130` | First-Person Stadium Penalty Kick Historic Moment (4:3) | [@gefeye](https://x.com/gefeye/status/2134272633063797149) | Cinematic Audio | `4:3` · `19s` | [Details](./prompts/mv2-130-first-person-stadium-penalty-kick-historic-moment.md) |
| `mv2-131` | Luxury Villa & Private Pool Whimsical Fish Showcase (22s) | [@Xiemaimai610](https://x.com/Xiemaimai610/status/2134292732034388184) | Cinematic Audio | `16:9` · `22s` | [Details](./prompts/mv2-131-luxury-villa-private-pool-whimsical-fish-showcase.md) |
| `mv2-132` | Japanese Creator Reaction: Single-Story Audio-Visual Continuity | [@niramayo2096](https://x.com/niramayo2096/status/2133344678405947459) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-132-japanese-creator-reaction-single-story-audio-visual.md) |
| `mv2-133` | One-Shot Viral Speed Dating Social Comedy Clip (30s) | [@Manto_ai](https://x.com/Manto_ai/status/2134275755572084770) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-133-one-shot-viral-speed-dating-social-comedy.md) |
| `mv2-134` | Character Detail & Motion Fidelity Side-by-Side Test (15s) | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133340326513250443) | Character Consistency | `3:4` · `15s` | [Details](./prompts/mv2-134-character-detail-motion-fidelity-side-by-side.md) |
| `mv2-135` | One-Shot Vertical Social Challenge Comedy Clip (15s) | [@Manto_ai](https://x.com/Manto_ai/status/2134276278115262501) | Cinematic Audio | `9:16` · `15s` | [Details](./prompts/mv2-135-one-shot-vertical-social-challenge-comedy-clip.md) |
| `mv2-136` | 90-Second Illustrated Visual Essay on Building Muse | [@ElaheDabir](https://x.com/ElaheDabir/status/2134323691123249317) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-136-90-second-illustrated-visual-essay-on-building.md) |
| `mv2-137` | Starry Night Meadow Run With Wind & Grass Audio (30s) | [@e382b7e3838e](https://x.com/e382b7e3838e/status/2134302469383741628) | Cinematic Audio | `16:9` · `30s` | [Details](./prompts/mv2-137-starry-night-meadow-run-with-wind-grass.md) |
| `mv2-138` | 30-Second Synchronized Audio & Multi-Scene Feature Review | [@MaoXuuwux](https://x.com/MaoXuuwux/status/2133434518006628627) | Cinematic Audio | `16:9` · `10s` | [Details](./prompts/mv2-138-30-second-synchronized-audio-multi-scene-feature.md) |
| `mv2-139` | The Fluffy Truth Podcast: Animated Tiny Host Comedy (29s) | [@MrDasCreates](https://x.com/MrDasCreates/status/2134275246668849199) | Anime & Stylized | `16:9` · `29s` | [Details](./prompts/mv2-139-the-fluffy-truth-podcast-animated-tiny-host.md) |
| `mv2-140` | 30-Second Portrait Format Realism Comparison Clip | [@codewithjerry01](https://x.com/codewithjerry01/status/2134454186817290372) | Cinematic Audio | `3:4` · `30s` | [Details](./prompts/mv2-140-30-second-portrait-format-realism-comparison-clip.md) |
| `mv2-141` | Nostalgic Childhood Car-Ride Pretending-to-Sleep Short (4:3) | [@harslan_ai](https://x.com/harslan_ai/status/2134365861750157461) | Cinematic Audio | `4:3` · `16s` | [Details](./prompts/mv2-141-nostalgic-childhood-car-ride-pretending-to-sleep.md) |
| `mv2-142` | Anime Character Recovery Behind Cargo Container (6s) | [@aoiro5079](https://x.com/aoiro5079/status/2134324502570172681) | Anime & Stylized | `3:4` · `6s` | [Details](./prompts/mv2-142-anime-character-recovery-behind-cargo-container-6s.md) |

</details>

<a name="muse-image-2-showcase"></a>

## Muse Image 2 Showcase (92 Cases · $0.008/img Flat Across All Aspect Ratios)

**12** curated high-resolution image showcases in a 3-column grid, followed by the full index of all **92** Muse Image 2 cases and individual detail pages.

<table>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-03-hjshah9-cd22de06ed6c.webp" alt="Official Launch Showcase: Muse Image 2 &amp; Video 2" width="100%" /></a><br>
<a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md"><strong>Official Launch Showcase: Muse Image 2 &amp; Video 2</strong></a><br>
<a href="https://x.com/hjshah9/status/2133344301606441077">@hjshah9</a> · <a href="./prompts/mi2-03-official-launch-showcase-muse-image-2.md">Details</a><br>
<sub>16:9 · Official Launch</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-05-tomlikesrobots-d741ce2ed73f.webp" alt="Precision Face Swap Preserving Natural Hairline" width="100%" /></a><br>
<a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md"><strong>Precision Face Swap Preserving Natural Hairline</strong></a><br>
<a href="https://x.com/TomLikesRobots/status/2133516805977055387">@TomLikesRobots</a> · <a href="./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md">Details</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-06-hinakelos-4b6e6bf354af.webp" alt="Warm Photorealistic Character Portrait Generation" width="100%" /></a><br>
<a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md"><strong>Warm Photorealistic Character Portrait Generation</strong></a><br>
<a href="https://x.com/hinakelos/status/2133543703654625528">@hinakelos</a> · <a href="./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md">Details</a><br>
<sub>16:9 · Photorealism</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-07-taa0802-69414e1c70fb.webp" alt="Snowy Shopping Street Crimson Coat Dual-Reference Edit" width="100%" /></a><br>
<a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md"><strong>Snowy Shopping Street Crimson Coat Dual-Reference Edit</strong></a><br>
<a href="https://x.com/taa0802/status/2133503721560748498">@taa0802</a> · <a href="./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md">Details</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-09-jinosabu1999-d0221705edc3.webp" alt="Text-to-Image Typography &amp; Detail Fidelity Test" width="100%" /></a><br>
<a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md"><strong>Text-to-Image Typography &amp; Detail Fidelity Test</strong></a><br>
<a href="https://x.com/JinoSabu1999/status/2133384197771571521">@JinoSabu1999</a> · <a href="./prompts/mi2-09-text-to-image-typography-detail-fidelity.md">Details</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-10-braintivity_x-1d864a1ce53d.webp" alt="Solving Multi-Shot Character Consistency for YouTube" width="100%" /></a><br>
<a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md"><strong>Solving Multi-Shot Character Consistency for YouTube</strong></a><br>
<a href="https://x.com/Braintivity_X/status/2133549166672458051">@Braintivity_X</a> · <a href="./prompts/mi2-10-solving-multi-shot-character-consistency-for.md">Details</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-11-timliu92-f554072a36c0.webp" alt="Chinese Poster, Hand Realism, Counting &amp; Infographic Test" width="100%" /></a><br>
<a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md"><strong>Chinese Poster, Hand Realism, Counting &amp; Infographic Test</strong></a><br>
<a href="https://x.com/timliu92/status/2133424287424164341">@timliu92</a> · <a href="./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md">Details</a><br>
<sub>16:9 · Photorealism</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-14-season-only-edit-while-locking-street.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-14-xxmanprompts-554154e5dc9f.webp" alt="Season-Only Edit While Locking Street Sign Text" width="100%" /></a><br>
<a href="./prompts/mi2-14-season-only-edit-while-locking-street.md"><strong>Season-Only Edit While Locking Street Sign Text</strong></a><br>
<a href="https://x.com/XXmanPrompts/status/2133444874309648871">@XXmanPrompts</a> · <a href="./prompts/mi2-14-season-only-edit-while-locking-street.md">Details</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-17-rishabhxai-6466d24632db.webp" alt="Hyper-Realistic Handwritten Note Typography Test" width="100%" /></a><br>
<a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md"><strong>Hyper-Realistic Handwritten Note Typography Test</strong></a><br>
<a href="https://x.com/rishabhxAi/status/2133334751096528979">@rishabhxAi</a> · <a href="./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md">Details</a><br>
<sub>16:9 · Infographic &amp; Text</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-18-jaidcel-46e643b47c7f.webp" alt="Editorial Visual Style &amp; Lighting Consistency Study" width="100%" /></a><br>
<a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md"><strong>Editorial Visual Style &amp; Lighting Consistency Study</strong></a><br>
<a href="https://x.com/Jaidcel/status/2133441843685917022">@Jaidcel</a> · <a href="./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md">Details</a><br>
<sub>16:9 · Photo Edit</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-39-uniyume-e09a8dc619f2.webp" alt="Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts" width="100%" /></a><br>
<a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md"><strong>Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts</strong></a><br>
<a href="https://x.com/uniyume/status/2133767198573244791">@uniyume</a> · <a href="./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md">Details</a><br>
<sub>3:4 · Stylized Art</sub>
</td>
<td width="33%" valign="top">
<a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-41-chrisonss-adc31385da32.webp" alt="Structured JSON Prompt: Candid 9:16 Smartphone Lifestyle Portrait" width="100%" /></a><br>
<a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md"><strong>Structured JSON Prompt: Candid 9:16 Smartphone Lifestyle Portrait</strong></a><br>
<a href="https://x.com/chrisonss/status/2134261702250156428">@chrisonss</a> · <a href="./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md">Details</a><br>
<sub>9:16 · Benchmark Leaderboard</sub>
</td>
</tr>
</table>

<details>
<summary><strong>Browse all 92 Muse Image 2 cases (full index table)</strong></summary>

| ID | Case | Author | Category | Aspect | Details |
| --- | --- | --- | --- | --- | --- |
| `mi2-01` | DesignArena #1 Multi-Image-to-Video & Benchmark Report | [@Intelligence_ai](https://x.com/Intelligence_ai/status/2133322075997983214) | Benchmark Leaderboard | `16:9` | [Details](./prompts/mi2-01-designarena-1-multi-image-to-video.md) |
| `mi2-02` | Arena.ai Video Arena Triple #1 Announcement | [@arena](https://x.com/arena/status/2133330905263702017) | Benchmark Leaderboard | `16:9` | [Details](./prompts/mi2-02-arena-ai-video-arena-triple-1.md) |
| `mi2-03` | Official Launch Showcase: Muse Image 2 & Video 2 | [@hjshah9](https://x.com/hjshah9/status/2133344301606441077) | Official Launch | `16:9` | [Details](./prompts/mi2-03-official-launch-showcase-muse-image-2.md) |
| `mi2-04` | Arena.ai Image Arena Top-Tier Ranking & Cost Report | [@arena](https://x.com/arena/status/2133339114162512208) | Benchmark Leaderboard | `16:9` | [Details](./prompts/mi2-04-arena-ai-image-arena-top-tier.md) |
| `mi2-05` | Precision Face Swap Preserving Natural Hairline | [@TomLikesRobots](https://x.com/TomLikesRobots/status/2133516805977055387) | Photo Edit | `16:9` | [Details](./prompts/mi2-05-precision-face-swap-preserving-natural-hairline.md) |
| `mi2-06` | Warm Photorealistic Character Portrait Generation | [@hinakelos](https://x.com/hinakelos/status/2133543703654625528) | Photorealism | `16:9` | [Details](./prompts/mi2-06-warm-photorealistic-character-portrait-generation.md) |
| `mi2-07` | Snowy Shopping Street Crimson Coat Dual-Reference Edit | [@taa0802](https://x.com/taa0802/status/2133503721560748498) | Infographic & Text | `16:9` | [Details](./prompts/mi2-07-snowy-shopping-street-crimson-coat-dual.md) |
| `mi2-08` | Closed-Loop AI Creative Workflow Analysis | [@U9gjt](https://x.com/U9gjt/status/2133383317089353898) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-08-closed-loop-ai-creative-workflow-analysis.md) |
| `mi2-09` | Text-to-Image Typography & Detail Fidelity Test | [@JinoSabu1999](https://x.com/JinoSabu1999/status/2133384197771571521) | Infographic & Text | `16:9` | [Details](./prompts/mi2-09-text-to-image-typography-detail-fidelity.md) |
| `mi2-10` | Solving Multi-Shot Character Consistency for YouTube | [@Braintivity_X](https://x.com/Braintivity_X/status/2133549166672458051) | Photo Edit | `16:9` | [Details](./prompts/mi2-10-solving-multi-shot-character-consistency-for.md) |
| `mi2-11` | Chinese Poster, Hand Realism, Counting & Infographic Test | [@timliu92](https://x.com/timliu92/status/2133424287424164341) | Photorealism | `16:9` | [Details](./prompts/mi2-11-chinese-poster-hand-realism-counting-infographic.md) |
| `mi2-12` | Rainy Convenience Store Multi-Clip Continuity Guide | [@Viho_Huangg](https://x.com/Viho_Huangg/status/2133496957859725430) | Infographic & Text | `16:9` | [Details](./prompts/mi2-12-rainy-convenience-store-multi-clip-continuity.md) |
| `mi2-13` | Rapid Iteration Economics at Sub-Cent Image Pricing | [@mhykhael](https://x.com/mhykhael/status/2133510015428473005) | Stylized Art | `16:9` | [Details](./prompts/mi2-13-rapid-iteration-economics-at-sub-cent.md) |
| `mi2-14` | Season-Only Edit While Locking Street Sign Text | [@XXmanPrompts](https://x.com/XXmanPrompts/status/2133444874309648871) | Infographic & Text | `16:9` | [Details](./prompts/mi2-14-season-only-edit-while-locking-street.md) |
| `mi2-15` | AI Media Release Roundup: Muse Video 2 & Image 2 | [@aiZttt__](https://x.com/aiZttt__/status/2133399154122764384) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-15-ai-media-release-roundup-muse-video.md) |
| `mi2-16` | Video Extension & Targeted Outfit Editing Breakdown | [@CrisSL0617](https://x.com/CrisSL0617/status/2133554484886265994) | Infographic & Text | `16:9` | [Details](./prompts/mi2-16-video-extension-targeted-outfit-editing-breakdown.md) |
| `mi2-17` | Hyper-Realistic Handwritten Note Typography Test | [@rishabhxAi](https://x.com/rishabhxAi/status/2133334751096528979) | Infographic & Text | `16:9` | [Details](./prompts/mi2-17-hyper-realistic-handwritten-note-typography-test.md) |
| `mi2-18` | Editorial Visual Style & Lighting Consistency Study | [@Jaidcel](https://x.com/Jaidcel/status/2133441843685917022) | Photo Edit | `16:9` | [Details](./prompts/mi2-18-editorial-visual-style-lighting-consistency-study.md) |
| `mi2-19` | Generational Leap: Same-Prompt Layout & Quality Upgrade | [@eiji_who](https://x.com/eiji_who/status/2133535242778780126) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-19-generational-leap-same-prompt-layout-quality.md) |
| `mi2-20` | Photorealistic Portrait Lighting & Texture Showcase | [@nxrskyz](https://x.com/nxrskyz/status/2133409275326410867) | Photorealism | `16:9` | [Details](./prompts/mi2-20-photorealistic-portrait-lighting-texture-showcase.md) |
| `mi2-21` | Multi-Turn Identity Lock & Natural-Language Edit Overview | [@Node_Park](https://x.com/Node_Park/status/2133356770060034391) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-21-multi-turn-identity-lock-natural-language.md) |
| `mi2-22` | Cross-Platform Image & Video Creation Rollout | [@AndruEdwards](https://x.com/AndruEdwards/status/2133384302071103743) | Photo Edit | `16:9` | [Details](./prompts/mi2-22-cross-platform-image-video-creation-rollout.md) |
| `mi2-23` | Arena.ai #7 Text-to-Image & High-Value Unit Cost | [@DavidAmal](https://x.com/DavidAmal/status/2133385969349128559) | Infographic & Text | `16:9` | [Details](./prompts/mi2-23-arena-ai-7-text-to-image.md) |
| `mi2-24` | Stylized Character Consistency Benchmark Pass | [@c4chaos](https://x.com/c4chaos/status/2133459952626975141) | Character Consistency | `16:9` | [Details](./prompts/mi2-24-stylized-character-consistency-benchmark-pass.md) |
| `mi2-25` | Major Realism & Editing Upgrade Highlights | [@thestherfaith](https://x.com/thestherfaith/status/2133451027730890825) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-25-major-realism-editing-upgrade-highlights.md) |
| `mi2-26` | API Cost Breakdown for Video & Image Production | [@lis1091fu](https://x.com/lis1091fu/status/2133527376583709067) | Photo Edit | `16:9` | [Details](./prompts/mi2-26-api-cost-breakdown-for-video-image.md) |
| `mi2-27` | 30-Second Short-Form Video & Image Pipeline Impact | [@xminipopo](https://x.com/xminipopo/status/2133353365388349457) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-27-30-second-short-form-video-image.md) |
| `mi2-28` | Photorealistic Portrait Composition Experiment | [@burakbuilds](https://x.com/burakbuilds/status/2133392150469689717) | Photorealism | `16:9` | [Details](./prompts/mi2-28-photorealistic-portrait-composition-experiment.md) |
| `mi2-29` | Stylized Illustration Polish & Color Harmony Test | [@AI_Akari_AI](https://x.com/AI_Akari_AI/status/2133488127935426813) | Stylized Art | `16:9` | [Details](./prompts/mi2-29-stylized-illustration-polish-color-harmony-test.md) |
| `mi2-30` | From Static Image Generation to Unified Video Stories | [@zabracloud](https://x.com/zabracloud/status/2133472737696026747) | Character Consistency | `16:9` | [Details](./prompts/mi2-30-from-static-image-generation-to-unified.md) |
| `mi2-31` | Dawnbird Character Posters & Animated Worldbuilding | [@Rundudu](https://x.com/Rundudu/status/2133446074903982566) | Infographic & Text | `16:9` | [Details](./prompts/mi2-31-dawnbird-character-posters-animated-worldbuilding.md) |
| `mi2-32` | Closed-Loop Marketing Pipeline: Image 2 to Video 2 | [@vadimchoi](https://x.com/vadimchoi/status/2133460380412444689) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-32-closed-loop-marketing-pipeline-image-2.md) |
| `mi2-33` | Arabic Infographic Layout Generated Inside Chat | [@Als3ditec](https://x.com/Als3ditec/status/2133458422544691363) | Infographic & Text | `16:9` | [Details](./prompts/mi2-33-arabic-infographic-layout-generated-inside-chat.md) |
| `mi2-34` | Triple Arena #1 Comeback & Sub-Cent Image Pricing | [@chlovelyn](https://x.com/chlovelyn/status/2133484846605345027) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-34-triple-arena-1-comeback-sub-cent.md) |
| `mi2-35` | Hands-On Dual Test of Muse Image 2 & Video 2 | [@dalao10944075](https://x.com/dalao10944075/status/2133372298120114402) | Photo Edit | `16:9` | [Details](./prompts/mi2-35-hands-on-dual-test-of-muse.md) |
| `mi2-36` | High-Clarity Photorealistic Render First Look | [@DylanBishopX](https://x.com/DylanBishopX/status/2133372877068226650) | Photorealism | `16:9` | [Details](./prompts/mi2-36-high-clarity-photorealistic-render-first-look.md) |
| `mi2-37` | Photorealism & Prompt Adherence Blind Evaluation | [@ImageGardener](https://x.com/ImageGardener/status/2133468912540954726) | Photorealism | `16:9` | [Details](./prompts/mi2-37-photorealism-prompt-adherence-blind-evaluation.md) |
| `mi2-38` | Release Summary: Specs, Benchmarks & API Pricing | [@qinmeng827](https://x.com/qinmeng827/status/2133416906832891904) | Infographic & Text | `16:9` | [Details](./prompts/mi2-38-release-summary-specs-benchmarks-api-pricing.md) |
| `mi2-39` | Encyclopedia of Light: 75 Curated Muse Image 2 Lighting Prompts | [@uniyume](https://x.com/uniyume/status/2133767198573244791) | Stylized Art | `3:4` | [Details](./prompts/mi2-39-encyclopedia-of-light-75-curated-muse-image.md) |
| `mi2-40` | Japanese One-Sheet Guide: Muse Image 2 & Video 2 Capabilities | [@_made_by_joy](https://x.com/_made_by_joy/status/2133370137608847865) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-40-japanese-one-sheet-guide-muse-image-2.md) |
| `mi2-41` | Structured JSON Prompt: Candid 9:16 Smartphone Lifestyle Portrait | [@chrisonss](https://x.com/chrisonss/status/2134261702250156428) | Benchmark Leaderboard | `9:16` | [Details](./prompts/mi2-41-structured-json-prompt-candid-9-16-smartphone.md) |
| `mi2-42` | Festive Holiday Scene Adaptation Portrait Study | [@glum_ai](https://x.com/glum_ai/status/2133917521170629022) | Photorealism | `9:16` | [Details](./prompts/mi2-42-festive-holiday-scene-adaptation-portrait-study.md) |
| `mi2-43` | One-Shot Phone Flash & Candid Framing Realism Study | [@mukuarchives](https://x.com/mukuarchives/status/2133779254353768881) | Infographic & Text | `9:16` | [Details](./prompts/mi2-43-one-shot-phone-flash-candid-framing-realism.md) |
| `mi2-44` | Ad Creative Unit Economics & Performance Media Breakdown | [@ArefBuilder](https://x.com/ArefBuilder/status/2133926255775093151) | Benchmark Leaderboard | `3:4` | [Details](./prompts/mi2-44-ad-creative-unit-economics-performance-media-breakdown.md) |
| `mi2-45` | December 2026 Text-to-Image Capability Matrix Overview | [@kanamilinda](https://x.com/kanamilinda/status/2134499447019282900) | Benchmark Leaderboard | `3:4` | [Details](./prompts/mi2-45-december-2026-text-to-image-capability-matrix.md) |
| `mi2-46` | Continuity-First Production Pipeline: Image Keyframes to 30s Video | [@vipxpf](https://x.com/vipxpf/status/2134250409451815149) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-46-continuity-first-production-pipeline-image-keyframes-to.md) |
| `mi2-47` | Same-Prompt Latency & Cost Study: Desk Robot Watering Plant | [@SAMHE2](https://x.com/SAMHE2/status/2133828094318567769) | Image -> Video Workflow | `1:1` | [Details](./prompts/mi2-47-same-prompt-latency-cost-study-desk-robot.md) |
| `mi2-48` | Muse Image 2 & Video 2 Unified Creative Agent Launch Brief | [@ApollonVisual](https://x.com/ApollonVisual/status/2133523044417110475) | Image -> Video Workflow | `4:3` | [Details](./prompts/mi2-48-muse-image-2-video-2-unified-creative.md) |
| `mi2-49` | Rainy-Night Cat Detective Storyboard Keyframe Prompt Workflow | [@QingZai46511](https://x.com/QingZai46511/status/2133962446293340430) | Image -> Video Workflow | `1:1` | [Details](./prompts/mi2-49-rainy-night-cat-detective-storyboard-keyframe-prompt.md) |
| `mi2-50` | Cross-Surface Distribution & 30s Synced Media Release Summary | [@MarcoCerux](https://x.com/MarcoCerux/status/2133688699460211017) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-50-cross-surface-distribution-30s-synced-media-release.md) |
| `mi2-51` | Low-Resolution Candid Nighttime Selfie Texture Study | [@CratePW](https://x.com/CratePW/status/2134421501801558022) | Photorealism | `9:16` | [Details](./prompts/mi2-51-low-resolution-candid-nighttime-selfie-texture-study.md) |
| `mi2-52` | JSON vs Prose Prompt A/B Evaluation on Muse Image 2 | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134468704759054753) | Benchmark Leaderboard | `9:16` | [Details](./prompts/mi2-52-json-vs-prose-prompt-a-b-evaluation.md) |
| `mi2-53` | Zero-Edit Straight-Out-of-Model Single-Prompt Portrait | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134412358013579629) | Photo Edit | `9:16` | [Details](./prompts/mi2-53-zero-edit-straight-out-of-model-single.md) |
| `mi2-54` | Rainforest Verbatim-JSON Structured Prompt Visual Proof | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134535703241638097) | Infographic & Text | `3:4` | [Details](./prompts/mi2-54-rainforest-verbatim-json-structured-prompt-visual-proof.md) |
| `mi2-55` | Levitating Sorceress Over Cloud Sea With Circling Cranes | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521053510807824) | Stylized Art | `9:16` | [Details](./prompts/mi2-55-levitating-sorceress-over-cloud-sea-with-circling.md) |
| `mi2-56` | Five-Character Coordinated Armor Lineup Single-Frame Test | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521955705667924) | Benchmark Leaderboard | `9:16` | [Details](./prompts/mi2-56-five-character-coordinated-armor-lineup-single-frame.md) |
| `mi2-57` | Poolside Verbatim-JSON Photorealism Proof | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134532919591137493) | Infographic & Text | `9:16` | [Details](./prompts/mi2-57-poolside-verbatim-json-photorealism-proof.md) |
| `mi2-58` | Official Character Sheet to Multi-Style Video Workflow | [@alexandr_wang](https://x.com/alexandr_wang/status/2133324285171421384) | Official Launch | `4:3` | [Details](./prompts/mi2-58-official-character-sheet-to-multi-style-video.md) |
| `mi2-59` | Japanese Technical Spec Summary: 10-Ref Synthesis & 4.6MP Output | [@old_pgmrs_will](https://x.com/old_pgmrs_will/status/2133354819482218509) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-59-japanese-technical-spec-summary-10-ref-synthesis.md) |
| `mi2-60` | Ultra-Detailed High-Resolution Photorealism First Look | [@ianmiles](https://x.com/ianmiles/status/2134085425291522211) | Photorealism | `16:9` | [Details](./prompts/mi2-60-ultra-detailed-high-resolution-photorealism-first-look.md) |
| `mi2-61` | Weekly Usage Quota & High-Volume API Cost Comparison Note | [@sep_is_heim](https://x.com/sep_is_heim/status/2133352391164809445) | Photorealism | `16:9` | [Details](./prompts/mi2-61-weekly-usage-quota-high-volume-api-cost.md) |
| `mi2-62` | Persian Creator Photorealism & Lighting Fidelity Showcase | [@itsavanik](https://x.com/itsavanik/status/2133834677639057615) | Photorealism | `1:1` | [Details](./prompts/mi2-62-persian-creator-photorealism-lighting-fidelity-showcase.md) |
| `mi2-63` | Japanese Leaderboard Summary: Dual #1 Quality & Cost-Efficiency | [@percell100](https://x.com/percell100/status/2133870487214133329) | Benchmark Leaderboard | `4:3` | [Details](./prompts/mi2-63-japanese-leaderboard-summary-dual-1-quality-cost.md) |
| `mi2-64` | Adventure Game 4-Character Keyframe Sheet for 10s Animation | [@emmyb0y](https://x.com/emmyb0y/status/2134078567789347102) | Image -> Video Workflow | `9:16` | [Details](./prompts/mi2-64-adventure-game-4-character-keyframe-sheet-for.md) |
| `mi2-65` | Chinese Editorial Breakdown: 720p Pricing & Edit Billing Nuances | [@willwang_xx](https://x.com/willwang_xx/status/2133895062643962042) | Benchmark Leaderboard | `16:9` | [Details](./prompts/mi2-65-chinese-editorial-breakdown-720p-pricing-edit-billing.md) |
| `mi2-66` | Winter Citrus Weather-Map Cozy Anime Illustration | [@riddi0908](https://x.com/riddi0908/status/2134235250352111617) | Stylized Art | `4:3` | [Details](./prompts/mi2-66-winter-citrus-weather-map-cozy-anime-illustration.md) |
| `mi2-67` | Honest Typography Stress Test: Rare Chinese Character Rendering | [@Ralfhe0408](https://x.com/Ralfhe0408/status/2133541498633453743) | Infographic & Text | `16:9` | [Details](./prompts/mi2-67-honest-typography-stress-test-rare-chinese-character.md) |
| `mi2-68` | Per-Second API Pricing Transparency & Workflow Cost Guide | [@AI_Wushuang](https://x.com/AI_Wushuang/status/2133570467529122075) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-68-per-second-api-pricing-transparency-workflow-cost.md) |
| `mi2-69` | Solo Creator Client Pitch: Storyboard Frame to Synced Video | [@nusagain](https://x.com/nusagain/status/2134109210409402432) | Image -> Video Workflow | `3:4` | [Details](./prompts/mi2-69-solo-creator-client-pitch-storyboard-frame-to.md) |
| `mi2-70` | Arena.ai Video Arena Sweep Editorial Summary Card | [@EugenioFierro3](https://x.com/EugenioFierro3/status/2133675742546239704) | Benchmark Leaderboard | `1:1` | [Details](./prompts/mi2-70-arena-ai-video-arena-sweep-editorial-summary.md) |
| `mi2-71` | Continuous Shot Extension & 10-Reference Image Editing Overview | [@langbenai](https://x.com/langbenai/status/2133595970030207226) | Image -> Video Workflow | `3:4` | [Details](./prompts/mi2-71-continuous-shot-extension-10-reference-image-editing.md) |
| `mi2-72` | Screenshot-to-Stylized Character Redesign Portrait Edit | [@gachopopo](https://x.com/gachopopo/status/2134265931606208539) | Photo Edit | `9:16` | [Details](./prompts/mi2-72-screenshot-to-stylized-character-redesign-portrait-edit.md) |
| `mi2-73` | High Value-to-Quality Photorealistic Portrait Showcase | [@largoRomance](https://x.com/largoRomance/status/2133422425862021512) | Photorealism | `3:4` | [Details](./prompts/mi2-73-high-value-to-quality-photorealistic-portrait-showcase.md) |
| `mi2-74` | Full-Body Anime Upscale Gym Mirror Selfie Character Study | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521499835129878) | Character Consistency | `9:16` | [Details](./prompts/mi2-74-full-body-anime-upscale-gym-mirror-selfie.md) |
| `mi2-75` | Coherent Tribal Tattoo Gamer Portrait (Best of 6 Rolls) | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134520526865670344) | Photorealism | `3:4` | [Details](./prompts/mi2-75-coherent-tribal-tattoo-gamer-portrait-best-of.md) |
| `mi2-76` | Autumn Extreme Close-Up Keyframe for Video Animation | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134523745125695518) | Image -> Video Workflow | `9:16` | [Details](./prompts/mi2-76-autumn-extreme-close-up-keyframe-for-video.md) |
| `mi2-77` | Anime Opening Keyframe: White-and-Gold Kimono With Bamboo Flute | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134524655465808214) | Benchmark Leaderboard | `3:4` | [Details](./prompts/mi2-77-anime-opening-keyframe-white-and-gold-kimono.md) |
| `mi2-78` | Stylized Pop-Culture Character Realism Render Test | [@r0b3r7jcr055](https://x.com/r0b3r7jcr055/status/2134404990139847036) | Photorealism | `3:4` | [Details](./prompts/mi2-78-stylized-pop-culture-character-realism-render-test.md) |
| `mi2-79` | Blind 3-Scene Studio Shoot Evaluation (Pilates, Magazine, Pool) | [@sands321_](https://x.com/sands321_/status/2134466359295975501) | Benchmark Leaderboard | `4:3` | [Details](./prompts/mi2-79-blind-3-scene-studio-shoot-evaluation-pilates.md) |
| `mi2-80` | Cozy Oversized Knit Sweater Anime Still With Three Kittens | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134522849176224209) | Stylized Art | `3:4` | [Details](./prompts/mi2-80-cozy-oversized-knit-sweater-anime-still-with.md) |
| `mi2-81` | Half-Human Half-Origami Paper Sculpture Portrait Replication | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134532026246328417) | Photo Edit | `3:4` | [Details](./prompts/mi2-81-half-human-half-origami-paper-sculpture-portrait.md) |
| `mi2-82` | The Cat and the Cheese: Six-Panel Claymation Storyboard Sheet | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134524201738686900) | Image -> Video Workflow | `3:4` | [Details](./prompts/mi2-82-the-cat-and-the-cheese-six-panel.md) |
| `mi2-83` | Collectible Resin Statue Mockup With Engraved Front Plaque | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134523299044749400) | Stylized Art | `3:4` | [Details](./prompts/mi2-83-collectible-resin-statue-mockup-with-engraved-front.md) |
| `mi2-84` | High-Contrast Editorial Typography Poster Portrait | [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134522403627970562) | Photo Edit | `9:16` | [Details](./prompts/mi2-84-high-contrast-editorial-typography-poster-portrait.md) |
| `mi2-85` | Production Workflow Guide: Separating AI Visuals From Post Titles | [@vipxpf](https://x.com/vipxpf/status/2133949425785688095) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-85-production-workflow-guide-separating-ai-visuals-from.md) |
| `mi2-86` | Arabic Creator Overview: Conversational Image & Video Studio | [@KareemM0hamed0](https://x.com/KareemM0hamed0/status/2133921182583787981) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-86-arabic-creator-overview-conversational-image-video-studio.md) |
| `mi2-87` | Winter Holiday Santa Cosplay Photorealism Comparison | [@misakin883](https://x.com/misakin883/status/2134472358421483655) | Photorealism | `9:16` | [Details](./prompts/mi2-87-winter-holiday-santa-cosplay-photorealism-comparison.md) |
| `mi2-88` | Designed Together: 10-Reference Image 2 to Synced Video 2 | [@_jayyy18_13k](https://x.com/_jayyy18_13k/status/2133345781310767560) | Image -> Video Workflow | `1:1` | [Details](./prompts/mi2-88-designed-together-10-reference-image-2-to.md) |
| `mi2-89` | Meta December 2026 Multimodal Release Timeline Summary | [@laopai1990](https://x.com/laopai1990/status/2133747975948321086) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-89-meta-december-2026-multimodal-release-timeline-summary.md) |
| `mi2-90` | Synchronized Visual & Audio Generation Developer Launch Post | [@PayalKumar89652](https://x.com/PayalKumar89652/status/2133814834781356156) | Image -> Video Workflow | `16:9` | [Details](./prompts/mi2-90-synchronized-visual-audio-generation-developer-launch-post.md) |
| `mi2-91` | Sub-Cent Image Trial Economics & 720p Delivery Assessment | [@chenYijl](https://x.com/chenYijl/status/2133825229302735319) | Image -> Video Workflow | `4:3` | [Details](./prompts/mi2-91-sub-cent-image-trial-economics-720p-delivery.md) |
| `mi2-92` | Clean Widescreen Photorealism & Lighting Coherence Sample | [@yash__patidar_](https://x.com/yash__patidar_/status/2133863791465304084) | Photorealism | `16:9` | [Details](./prompts/mi2-92-clean-widescreen-photorealism-lighting-coherence-sample.md) |

</details>

<a name="beatapi-official-resources"></a>

## BeatAPI Official Resources & 5-Repo Ecosystem

- **[Muse Video 2 API (Main Page)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-video-api)**
- **[Muse Image 2 API (Main Page)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-image-api)**
- [Muse Video 2 API Reference](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-video-docs)
- [Muse Image 2 API Reference](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-image-docs)
- [BeatAPI Live Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-pricing)
- [BeatAPI Docs Portal](https://docs.beatapi.io/quick-guide?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-docs)
- [BeatAPI Dashboard (Create API Key)](https://beatapi.io/dashboard?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-footer-dashboard)

- [`BeatAPI/awesome-muse-video-2-prompts`](https://github.com/BeatAPI/awesome-muse-video-2-prompts) — 234 X cases, permanent R2 visual gallery & cURL recipes
- [`BeatAPI/muse-video-2-api`](https://github.com/BeatAPI/muse-video-2-api) — Python, Node.js, TypeScript & cURL starter kit
- [`BeatAPI/muse-video-2-mcp`](https://github.com/BeatAPI/muse-video-2-mcp) — MCP server for AI coding & creative agents
- [`BeatAPI/n8n-nodes-muse-video-2`](https://github.com/BeatAPI/n8n-nodes-muse-video-2) — n8n community node & workflow templates
- [`BeatAPI/comfyui-muse-video-2`](https://github.com/BeatAPI/comfyui-muse-video-2) — ComfyUI custom nodes for Image 2 -> Video 2

## Also Available On

[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi)

- **RapidAPI Hub:** [Muse Video 2 & Muse Image 2 API on RapidAPI](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi) — official BeatAPI access channel on RapidAPI Hub
