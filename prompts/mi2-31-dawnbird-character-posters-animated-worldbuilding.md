# Dawnbird Character Posters & Animated Worldbuilding

> **ID**: `mi2-31` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@Rundudu](https://x.com/Rundudu/status/2133446074903982566)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-31-dawnbird-character-posters-animated-worldbuilding) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-31-dawnbird-character-posters-animated-worldbuilding) · [Original X Post](https://x.com/Rundudu/status/2133446074903982566)

<a href="https://x.com/Rundudu/status/2133446074903982566"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-31-rundudu-179be41ca29b.webp" alt="Dawnbird Character Posters &amp; Animated Worldbuilding" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Editorial 16:9 high-resolution infographic and typography render inspired by 'Dawnbird Character Posters & Animated Worldbuilding': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.
~~~~

## Source Post Context

> Meet Dawnbird — a new character from Rundudu. We brought her to life with Muse: her posters by Muse Image 2, her little state animations by Muse Video 2. Building Rundudu in public with @Muse. #PersonalAI #AIAgent #MuseImage2 #MuseVideo2 #BuildInPublic #Dawnbird

— [Rundudu (@Rundudu) on X](https://x.com/Rundudu/status/2133446074903982566), 2026-12-17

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
  "prompt": "Editorial 16:9 high-resolution infographic and typography render inspired by '"'"'Dawnbird Character Posters & Animated Worldbuilding'"'"': razor-sharp legible lettering, structured visual hierarchy, accurate data labels, balanced margins, and crisp studio finish.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
