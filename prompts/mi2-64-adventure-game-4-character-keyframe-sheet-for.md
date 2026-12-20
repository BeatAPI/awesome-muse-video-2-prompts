# Adventure Game 4-Character Keyframe Sheet for 10s Animation

> **ID**: `mi2-64` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Image -> Video Workflow` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-19` · **Author**: [@emmyb0y](https://x.com/emmyb0y/status/2134078567789347102)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-64-adventure-game-4-character-keyframe-sheet-for) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-64-adventure-game-4-character-keyframe-sheet-for) · [Original X Post](https://x.com/emmyb0y/status/2134078567789347102)

<a href="https://x.com/emmyb0y/status/2134078567789347102"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-64-emmyb0y-37ea5f89ead3.webp" alt="Adventure Game 4-Character Keyframe Sheet for 10s Animation" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Image -> Video Workflow). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'Adventure Game 4-Character Keyframe Sheet for 10s Animation': vertical stylized anime ensemble illustration depicting four distinct fantasy adventurers in vibrant cel-shaded outfits ready for downstream image-to-video animation. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> I used muse image 2 to create my characters for my 10s animation. I used characters from an adventure game “Genshin impact”: Lumine, Paimon, Venti and Amber. muse 2 recreated these characters so well

— [emmyboy (@emmyb0y) on X](https://x.com/emmyb0y/status/2134078567789347102), 2026-12-19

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'Adventure Game 4-Character Keyframe Sheet for 10s Animation'"'"': vertical stylized anime ensemble illustration depicting four distinct fantasy adventurers in vibrant cel-shaded outfits ready for downstream image-to-video animation. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
