### Independent Video Leaderboard Performance (Dec 2026 Release Window)

- **Arena.ai Video Arena (blind human preference)**: **#1 Text-to-Video** (Elo `1,595` across 52 models), **#1 Image-to-Video** (Elo `1,580 ± 18`), and **#1 Video Edit** (Elo `1,451 ± 21`).
- **Artificial Analysis Video Arena (AA-Video v2.1, 720p)**: **#1 Text-to-Video with Audio** (Elo `1,260`, 95% CI `1,247–1,273`), **#1 Video Edit** (Elo `1,255`), and **#3 Image-to-Video** (Elo `1,185`).
- **DesignArena (Intelligence.ai multimodal blind eval)**: **#1 Multi-Image-to-Video** (Elo `~1,416`), leading second place by **more than 100 Elo points**.

### Why Build With Muse Video 2 on BeatAPI

| Capability | Meta Muse Video 2 (`muse-video-2`) on BeatAPI |
| --- | --- |
| **BeatAPI Endpoint** | `POST https://api.beatapi.io/v1/videos/tasks` |
| **BeatAPI List Price** | **`$0.01 / sec`** (`4s = $0.04`, `10s = $0.10`, `30s = $0.30`) — [Live Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-intro-pricing) |
| **vs Meta Official API** | **87.5% off / 8x cheaper** (Meta official `$0.08/sec`) |
| **Resolution & Output** | `4`–`30` whole seconds, `720p` / `24fps`, **always-on native synced spatial audio** |
| **Reference Inputs** | `reference_images`: `1`–`10` public HTTPS URLs (`≤40 MB` each, **`$0` surcharge**) |
| **Aspect Ratios** | `21:9`, `16:9` (default), `4:3`, `1:1`, `3:4`, `9:16` |
| **Failed Task Policy** | Per-second billing: a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows bill separately (final settlement in `data.usage`) |

### End-to-End Muse Image 2 -> Muse Video 2 Loop (`$0.108` for 10s)

1. Lock character, product, or layout keyframes first with **`muse-image-2`** (**`$0.008/img`** flat; see [`BeatAPI/awesome-muse-image-2-prompts`](https://github.com/BeatAPI/awesome-muse-image-2-prompts) and [Muse Image 2 API](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-intro-image-api)).
2. Pass the returned HTTPS image URL directly into **`muse-video-2`** via `reference_images` (`$0.01/s`, 4–30s 720p with native dialogue, SFX, and spatial audio — **87.5% cheaper** than Meta's `$0.08/s` list rate).
3. Upload local reference files via `POST https://api.beatapi.io/v1/files`, attach an `Idempotency-Key` header for 24h retry safety, and poll `GET https://api.beatapi.io/v1/tasks/{task_id}` (or use `callback_url` webhooks).

### Quickstart (`curl`)

Get an API key at [beatapi.io/dashboard](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-intro-dashboard) and review full schema in [Muse Video 2 API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=en-intro-docs):

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
    "model": "muse-video-2",
    "prompt": "Rainy Tokyo alley at midnight, steady handheld tracking shot behind a courier under neon signs, realistic footsteps and distant train audio.",
    "aspect_ratio": "16:9",
    "duration": 10
  }'
```
