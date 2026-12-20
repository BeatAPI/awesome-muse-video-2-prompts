# One-Shot Phone Flash & Candid Framing Realism Study

> **ID**: `mi2-43` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Infographic & Text` · **Aspect Ratio**: `9:16` · **Date**: `2026-12-18` · **Author**: [@mukuarchives](https://x.com/mukuarchives/status/2133779254353768881)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-43-one-shot-phone-flash-candid-framing-realism) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-43-one-shot-phone-flash-candid-framing-realism) · [Original X Post](https://x.com/mukuarchives/status/2133779254353768881)

<a href="https://x.com/mukuarchives/status/2133779254353768881"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-43-mukuarchives-32fb3f213b44.webp" alt="One-Shot Phone Flash &amp; Candid Framing Realism Study" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Infographic & Text). Reproducible on BeatAPI `muse-image-2` (9:16) for $0.008/image flat across all aspect ratios (vs $0.01/image on Meta official API — 20% savings). Supports 1-10 `images` references at $0 surcharge.

## Reproducible Prompt

~~~~text
High-resolution 9:16 visual inspired by 'One-Shot Phone Flash & Candid Framing Realism Study': unposed vertical candid nighttime smartphone snapshot with authentic direct phone flash falloff, natural skin pores, and slightly tilted real-world framing. Crisp fine texture, faithful composition, and balanced natural lighting.
~~~~

## Source Post Context

> muse image 2 is seriously insane at realism one shotted all of these with just a text prompt TLDR: > it nails real skin, phone flash, crooked framing > so obvious zuck trained this on huge fb/ insta data > prompts are king again, no reference needed prompts below 👇

— [muku (@mukuarchives) on X](https://x.com/mukuarchives/status/2133779254353768881), 2026-12-18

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
  "prompt": "High-resolution 9:16 visual inspired by '"'"'One-Shot Phone Flash & Candid Framing Realism Study'"'"': unposed vertical candid nighttime smartphone snapshot with authentic direct phone flash falloff, natural skin pores, and slightly tilted real-world framing. Crisp fine texture, faithful composition, and balanced natural lighting.",
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
