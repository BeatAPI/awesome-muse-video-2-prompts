# Hands-On Dual Test of Muse Image 2 & Video 2

> **ID**: `mi2-35` · **Model**: `Muse Image 2` (`muse-image-2`) · **Category**: `Photo Edit` · **Aspect Ratio**: `16:9` · **Date**: `2026-12-17` · **Author**: [@dalao10944075](https://x.com/dalao10944075/status/2133372298120114402)

[Back to Gallery](../README.md) · [Run on BeatAPI ($0.008/img)](https://beatapi.io/muse-image-2-api?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mi2-35-hands-on-dual-test-of-muse) · [API Docs](https://docs.beatapi.io/api-reference/image-api/muse-image-2?utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mi2-35-hands-on-dual-test-of-muse) · [Original X Post](https://x.com/dalao10944075/status/2133372298120114402)

<a href="https://x.com/dalao10944075/status/2133372298120114402"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mi2-35-dalao10944075-73b3d891a00e.webp" alt="Hands-On Dual Test of Muse Image 2 &amp; Video 2" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-17, category: Photo Edit). Reproducible on BeatAPI `muse-image-2` (16:9) at $0.008/image flat across all aspect ratios (20% off Meta official $0.01/image). Pass 1-10 reference URLs via `images` for multi-turn editing at $0 surcharge.

## Reproducible Prompt

~~~~text
Precision 16:9 photo edit inspired by 'Hands-On Dual Test of Muse Image 2 & Video 2': apply the requested targeted visual change while strictly preserving the subject's identity, lighting continuity, background geometry, and fine textures from the input images.
~~~~

## Source Post Context

> @muse Just tested Muse Image 2 & Video 2. Only gave her one qipao portrait as reference and didn't ask for an outfit change—she proactively switched into a maid outfit to bring me breakfast with synced voice & rock-solid character consistency. Literally only missing a @UnitreeRobotics body now.

— [Buadinen (@dalao10944075) on X](https://x.com/dalao10944075/status/2133372298120114402), 2026-12-17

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
  "prompt": "Precision 16:9 photo edit inspired by '"'"'Hands-On Dual Test of Muse Image 2 & Video 2'"'"': apply the requested targeted visual change while strictly preserving the subject'"'"'s identity, lighting continuity, background geometry, and fine textures from the input images.",
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 5s). For `muse-image-2` (per-image billing), a failed task refunds that task's reserved amount; in chained workflows, already-succeeded steps are billed separately (reconcile final settlement via `data.usage`).
