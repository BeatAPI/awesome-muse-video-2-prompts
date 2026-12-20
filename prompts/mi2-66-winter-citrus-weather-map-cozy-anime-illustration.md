# Winter Citrus Weather-Map Cozy Anime Illustration

> **ID**: `mi2-66` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Stylized Art` · **Aspect Ratio**: `4:3` · **Date**: `2026-12-19` · **Author**: [@riddi0908](https://x.com/riddi0908/status/2134235250352111617)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-66-winter-citrus-weather-map-cozy-anime-illustration) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-66-winter-citrus-weather-map-cozy-anime-illustration) · [Original X Post](https://x.com/riddi0908/status/2134235250352111617)

<a href="https://x.com/riddi0908/status/2134235250352111617"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-66-riddi0908-10970bad1b59.webp" alt="Winter Citrus Weather-Map Cozy Anime Illustration" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Stylized Art). Reproducible on BeatAPI `muse-image-2` (4:3) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 4:3 visual inspired by 'Winter Citrus Weather-Map Cozy Anime Illustration': charming 4:3 cozy anime illustration of a cheerful streamer arranging bright tangerines into swirling weather-map spirals and star patterns on a warm winter desk. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Summary

> Creator showcase (2026-12-19, Stylized Art) demonstrating Muse Image 2 (4:3) — Winter Citrus Weather-Map Cozy Anime Illustration. Original non-English X post summarized in English for the BeatAPI catalog.

— [@riddi0908 on X](https://x.com/riddi0908/status/2134235250352111617), 2026-12-19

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
  "prompt": "High-resolution 4:3 visual inspired by '"'"'Winter Citrus Weather-Map Cozy Anime Illustration'"'"': charming 4:3 cozy anime illustration of a cheerful streamer arranging bright tangerines into swirling weather-map spirals and star patterns on a warm winter desk. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "4:3"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
