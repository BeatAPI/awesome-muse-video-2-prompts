# Rainy Convenience Store Multi-Clip Continuity Guide

> **ID**: `mi2-12` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Viho_Huangg](https://x.com/Viho_Huangg/status/2133496957859725430)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-12-rainy-convenience-store-multi-clip-continuity) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-12-rainy-convenience-store-multi-clip-continuity) · [Original X Post](https://x.com/Viho_Huangg/status/2133496957859725430)

<a href="https://x.com/Viho_Huangg/status/2133496957859725430"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-12-viho_huangg-4f3bd0264311.webp" alt="Rainy Convenience Store Multi-Clip Continuity Guide" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Same short-haired woman in a beige trench coat outside a convenience store on a rainy night, saying calmly, 'The door is still open, come in out of the rain.' Slow push-in, rain and warm store light unchanged.
~~~~

## Source Post Context

> Generating 30 seconds of video with dialogue in one shot doesn't mean you can finish a short film. What actually matters with Muse Video 2 is whether the same person, with the same voice, survives the cut into clip two. If that join breaks, no leaderboard saves you. Viewers check out in seconds. Meta shipped Muse Video 2 and Muse Image 2 on December 16. The video model makes 4 to 30 seconds at 720p, dialogue and sound effects included. It took all three Arena video boards and five of six on Artificial Analysis, while other leading video models tops out at 15 seconds a request. Single clips...

— [Viho Huang (@Viho_Huangg) on X](https://x.com/Viho_Huangg/status/2133496957859725430), 2026-12-17

## Reproduce via BeatAPI (cURL)

> Optional multi-reference editing: add `"images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Note the field name is `images`, not `reference_images`.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/images/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-image-2",
  "prompt": "Same short-haired woman in a beige trench coat outside a convenience store on a rainy night, saying calmly, '"'"'The door is still open, come in out of the rain.'"'"' Slow push-in, rain and warm store light unchanged.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
