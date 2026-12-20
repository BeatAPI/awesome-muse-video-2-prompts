# Persian Tech Media Feature: 30s Text-to-Video & Edit Demo

> **ID**: `mv2-117` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Cinematic Audio` · **Aspect Ratio**: `4:3` · **Duration**: `30s` · **Date**: `2026-12-17` · **Author**: [@Digiato](https://x.com/Digiato/status/2133450054631367159)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-117-persian-tech-media-feature-30s-text-to) · [API Docs](https://docs.beatapi.io/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-117-persian-tech-media-feature-30s-text-to) · [Original X Post](https://x.com/Digiato/status/2133450054631367159)

<a href="https://x.com/Digiato/status/2133450054631367159"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-117-digiato-a3aa09540f15.webp" alt="Persian Tech Media Feature: 30s Text-to-Video &amp; Edit Demo" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Cinematic Audio). Reproducible on BeatAPI `muse-video-2` at 720p (4:3, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
Cinematic 30s 4:3 720p sequence inspired by 'Persian Tech Media Feature: 30s Text-to-Video & Edit Demo': 4:3 editorial demo highlighting prompt-driven video creation, smooth subject transitions, and synchronized audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.
~~~~

## Source Post Context

> ♨️ هوش مصنوعی Muse متا به قابلیت تولید و ویرایش ویدیو و تصویر مجهز شد متا دو مدل جدید Muse Video 2 و Muse Image 2 را به اپلیکیشن Muse اضافه کرد تا کاربران بتوانند مستقیماً از طریق نوشتن پرامپت تصویر و ویدیوهای تا سقف ۳۰ ثانیه بسازند. علاوه‌بر تولید محتوا، کاربران امکان ویرایش پرامپت‌محور ویدیوهای ساخته‌شده را هم دارند؛ به‌طوری که می‌توانند عناصری مانند اشیا یا پس‌زمینه را در صحنه تغییر دهند و آن‌ها را به‌سرعت در پلتفرم‌ها و پیام‌رسان‌های متا به اشتراک بگذارند.

— [Digiato | دیجیاتو (@Digiato) on X](https://x.com/Digiato/status/2133450054631367159), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Video output is 720p with native synced audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "Cinematic 30s 4:3 720p sequence inspired by '"'"'Persian Tech Media Feature: 30s Text-to-Video & Edit Demo'"'"': 4:3 editorial demo highlighting prompt-driven video creation, smooth subject transitions, and synchronized audio. Cohesive lighting, realistic motion physics, and native synchronized spatial audio.",
  "duration": 30,
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
