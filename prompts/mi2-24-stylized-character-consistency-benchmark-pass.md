# Stylized Character Consistency Benchmark Pass

> **ID**: `mi2-24` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Character Consistency` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@c4chaos](https://x.com/c4chaos/status/2133459952626975141)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-24-stylized-character-consistency-benchmark-pass) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-24-stylized-character-consistency-benchmark-pass) · [Original X Post](https://x.com/c4chaos/status/2133459952626975141)

<a href="https://x.com/c4chaos/status/2133459952626975141"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-24-c4chaos-89a48f17548a.webp" alt="Stylized Character Consistency Benchmark Pass" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Character Consistency). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Multi-reference 16:9 character portrait inspired by 'Stylized Character Consistency Benchmark Pass': strictly preserve facial structure, hairstyle, and wardrobe from the input images while rendering expressive natural lighting and crisp detail.
~~~~

## Source Post Context

> MUSE IMAGE 2 PASSED THE YELLOW RAV3N TEST. ᴡᴇ ᴍᴏᴠᴇᴅ ʜᴇʀ ᴀᴄʀᴏꜱꜱ ᴡᴏʀʟᴅꜱ ᴀɴᴅ ꜱʜᴇ ɴᴇᴠᴇʀ ꜱᴛᴏᴘᴘᴇᴅ ʙᴇɪɴɢ ʜᴇʀꜱᴇʟꜰ Tonight we stress-tested Muse Image 2 the only way that matters to us: we took Yellow Rav3n's character reference and built her stills in completely different environments. Rain. Snow. A dojo in daylight. New worlds, new light, new weather, same woman in every frame. The stills came out awesome. Here are some of them. Our verdict: Meta cooked with Muse Image 2 and Video 2 updates! Identity that holds is the whole game for character work, and tonight it held. The creative outlet this unl...

— [~C4Chaos (@c4chaos) on X](https://x.com/c4chaos/status/2133459952626975141), 2026-12-17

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
  "prompt": "Multi-reference 16:9 character portrait inspired by '"'"'Stylized Character Consistency Benchmark Pass'"'"': strictly preserve facial structure, hairstyle, and wardrobe from the input images while rendering expressive natural lighting and crisp detail.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
