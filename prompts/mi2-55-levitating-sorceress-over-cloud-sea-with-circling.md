# Levitating Sorceress Over Cloud Sea With Circling Cranes

> **ID**: `mi2-55` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Stylized Art` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-20` · **Author**: [@SSGREAPER_](https://x.com/SSGREAPER_/status/2134521053510807824)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-55-levitating-sorceress-over-cloud-sea-with-circling) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-55-levitating-sorceress-over-cloud-sea-with-circling) · [Original X Post](https://x.com/SSGREAPER_/status/2134521053510807824)

<a href="https://x.com/SSGREAPER_/status/2134521053510807824"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-55-ssgreaper_-28a05bed03ac.webp" alt="Levitating Sorceress Over Cloud Sea With Circling Cranes" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-20, category: Stylized Art). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Levitating Sorceress Over Cloud Sea With Circling Cranes': ethereal vertical fantasy illustration of a sorceress levitating calmly above a sunlit sea of clouds with white cranes circling in graceful formations and flowing embroidered robes. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> How did this do using Muse Image 2? Two takes on one verbatim prompt — a sorceress levitating over a sea of clouds, cranes circling.

— [SSG REAPER (@SSGREAPER_) on X](https://x.com/SSGREAPER_/status/2134521053510807824), 2026-12-20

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Levitating Sorceress Over Cloud Sea With Circling Cranes'"'"': ethereal vertical fantasy illustration of a sorceress levitating calmly above a sunlit sea of clouds with white cranes circling in graceful formations and flowing embroidered robes. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
