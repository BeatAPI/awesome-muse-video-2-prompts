# Stop-Motion Toy Police Officer Kids Cartoon (20s Full Prompt)

> **ID**: `mv2-87` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `20s` · **Date**: `2026-12-19` · **Author**: [@heywiktor](https://x.com/heywiktor/status/2134309052721123512)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-87) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-87) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-87) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-87) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-87) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/heywiktor/status/2134309052721123512)

<a href="https://x.com/heywiktor/status/2134309052721123512"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-87-heywiktor-7828dec74dfd.webp" alt="Stop-Motion Toy Police Officer Kids Cartoon (20s Full Prompt)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 20s) with native synced audio for $0.20 (vs $1.60 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
A cheerful stop-motion style kids' cartoon, 16:9, 20 seconds. The main character is the toy police officer on a blue motorcycle from the attached reference photo. Keep his exact look: white helmet, light blue uniform, big friendly eyes, blue toy motorcycle with a star badge. He comes to life on a wooden table that looks like a tiny city street made of toy blocks.

0–5s: The officer starts the motorcycle with a cute "vroom vroom" sound, smiles at the camera and waves.
Officer (warm, playful voice): "Hi friends! I'm Officer Max, and today we're going on a patrol!"

5–12s: He rides slowly between toy blocks, stops at a tiny traffic light made of blocks, waits for green and gives a thumbs up.
Officer: "Red means stop. Green means go!"

12–20s: He parks next to a small toy excavator, taps his helmet and smiles at the camera.
Officer: "And always wear your helmet. See you next time, friends!"

Soft warm lighting, smooth toy-like movements, bright happy colors, gentle background music, child-friendly. Precise lip-sync. No text, no logos, no brand names.
~~~~

## Source Post Summary

> turned my son's toy into a cartoon with Muse Video 2 🏍️ one photo of his toy police officer + one prompt. didn't expect it to be this good. Prompt: A cheerful stop-motion style kids' cartoon, 16:9, 20 seconds. The main character is the toy police officer on a blue motorcycle from the attached reference photo. Keep his exact look: white helmet, light blue uniform, big friendly eyes, blue toy motorcycle with a star badge. He comes to life on a wooden table that looks like a tiny city street made of toy blocks. 0–5s: The officer starts the motorcycle with a cute "vroom vroom" sound, smiles at...

— [@heywiktor on X](https://x.com/heywiktor/status/2134309052721123512), 2026-12-19

## Reproduce via BeatAPI (cURL)

> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.

```bash
curl --request POST \
  --url https://api.beatapi.io/v1/videos/tasks \
  --header "Authorization: Bearer $BEATAPI_API_KEY" \
  --header "Content-Type: application/json" \
  --header "Idempotency-Key: $(uuidgen)" \
  --data '{
  "model": "muse-video-2",
  "prompt": "A cheerful stop-motion style kids'"'"' cartoon, 16:9, 20 seconds. The main character is the toy police officer on a blue motorcycle from the attached reference photo. Keep his exact look: white helmet, light blue uniform, big friendly eyes, blue toy motorcycle with a star badge. He comes to life on a wooden table that looks like a tiny city street made of toy blocks.\n\n0–5s: The officer starts the motorcycle with a cute \"vroom vroom\" sound, smiles at the camera and waves.\nOfficer (warm, playful voice): \"Hi friends! I'"'"'m Officer Max, and today we'"'"'re going on a patrol!\"\n\n5–12s: He rides slowly between toy blocks, stops at a tiny traffic light made of blocks, waits for green and gives a thumbs up.\nOfficer: \"Red means stop. Green means go!\"\n\n12–20s: He parks next to a small toy excavator, taps his helmet and smiles at the camera.\nOfficer: \"And always wear your helmet. See you next time, friends!\"\n\nSoft warm lighting, smooth toy-like movements, bright happy colors, gentle background music, child-friendly. Precise lip-sync. No text, no logos, no brand names.",
  "duration": 20,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
