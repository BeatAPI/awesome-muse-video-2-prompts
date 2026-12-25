# Consistent AI Character Vertical Parking Garage Selfie UGC

> **ID**: `mv2-72` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `9:16` · **Duration**: `11s` · **Date**: `2026-12-18` · **Author**: [@chrisonss](https://x.com/chrisonss/status/2133991893981671463)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-72) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-72) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-72) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-72) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-72) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/chrisonss/status/2133991893981671463)

<a href="https://x.com/chrisonss/status/2133991893981671463"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-72-chrisonss-c5d8342bec85.webp" alt="Consistent AI Character Vertical Parking Garage Selfie UGC" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-18, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (9:16, 11s) with native synced audio for $0.11 (vs $0.88 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
=== VIDEO & REFERENCE CONSISTENCY ===

Vertical 9:16 ultra-realistic iPhone front-camera selfie video, 11.33 seconds, 30 FPS, single continuous take. Use the attached image as the exact starting frame and visual reference. Preserve the woman's facial identity, facial proportions, skin texture, body shape, hairstyle, clothing, red shoulder bag, heart-shaped pendant and all accessories throughout the entire video. Do not redesign, beautify or modify her appearance.

=== ACTION & NATURAL MOVEMENT ===

She casually walks forward through the underground parking garage while filming herself at arm's length, as if recording a spontaneous TikTok.

0–2s: She looks into the phone camera with a relaxed, slightly pouty expression, raises her free hand behind her head and gently pushes her hair backward.

2–4s: She releases her hair, slightly turns her head and briefly looks off to the side. Loose strands naturally sweep across her cheeks and lips as she continues walking.

4–6s: She brings her free hand across her forehead, runs her fingers through the roots of her hair and pushes the front layers backward. She returns her gaze toward the camera, forming a subtle playful pout.

6–8s: She maintains a relaxed, confident expression, briefly lowers her eyelids, parts her lips and makes small, spontaneous facial movements.

8–10s: She playfully tilts her head, moves slightly closer to the camera, then straightens her head and relaxes her lips.

10–11.33s: Her expression naturally transitions into a genuine, cheerful smile, showing her teeth as she briefly looks to the side. The video ends abruptly while she is still walking and smiling.

=== CAMERA REALISM ===

Authentic handheld iPhone selfie recording. Subtle irregular vertical bouncing synchronized with her footsteps, tiny wrist rotations, slight framing drift and occasional natural motion blur. The camera remains at arm's length, maintaining approximately the same framing as the reference image, with small spontaneous changes in distance and angle.

No cinematic camera movements, artificial zoom, perfect stabilization or exaggerated shaking. The background moves naturally with realistic spatial parallax as she walks.

=== HUMAN REALISM & PHYSICS ===

Natural, irregular blinking, subtle eye movements, realistic lip compression, tiny eyebrow adjustments and smooth, slightly asymmetrical facial expressions. Every gesture feels spontaneous and unplanned, never robotic or rehearsed.

Her hair reacts realistically to gravity, footsteps, head turns and hand movements. Individual strands move independently, with natural weight, momentum and delayed secondary motion. Her fingers physically interact with her hair without clipping. The heart pendant gently swings against her chest, and the red bag strap shifts subtly with her shoulder movements.

=== LIGHTING & IMAGE QUALITY ===

Preserve the exact warm, slightly dim underground parking garage atmosphere from the reference image. Overhead lights create naturally shifting highlights and shadows across her face, hair and clothing as she walks. Include subtle iPhone automatic exposure adjustments, mild digital noise, realistic smartphone sharpening and occasional motion softness.

Maintain authentic skin texture, visible pores, freckles and natural imperfections. No beauty filters, skin smoothing, cinematic color grading, artificial background blur or studio lighting.

=== AUDIO LAYER (COMPLETELY SILENT) ===

Generate the entire video with no audio. No dialogue, singing, lip-syncing, footsteps, breathing, clothing rustle, environmental sounds or background music. Her facial expressions and lip movements are completely silent and spontaneous. Music will be added separately in post-production.

=== STRICT CONSISTENCY & NEGATIVE CONSTRAINTS ===

No facial identity drift, face morphing, body deformation, changing clothes, disappearing accessories, unnatural fingers, distorted teeth, robotic expressions, repetitive movements, floating hair, background warping or flickering textures. No cuts, transitions, slow motion, text, watermarks or overlays.

The final result must look indistinguishable from a genuine, unedited iPhone selfie video of the exact woman in the attached image, casually walking through a parking garage, playing with her hair and smiling at the camera.
~~~~

## Source Post Summary

> f**k it, i'm leaking my AI UGC prompts. Muse Image 2 + Muse Video 2. consistent AI characters turned into hyperrealistic videos. everything you see is 100% AI. here's the exact video prompt: === VIDEO & REFERENCE CONSISTENCY === Vertical 9:16 ultra-realistic iPhone front-camera selfie video, 11.33 seconds, 30 FPS, single continuous take. Use the attached image as the exact starting frame and visual reference. Preserve the woman's facial identity, facial proportions, skin texture, body shape, hairstyle, clothing, red shoulder bag, heart-shaped pendant and all accessories throughout the entir...

— [@chrisonss on X](https://x.com/chrisonss/status/2133991893981671463), 2026-12-18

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
  "prompt": "=== VIDEO & REFERENCE CONSISTENCY ===\n\nVertical 9:16 ultra-realistic iPhone front-camera selfie video, 11.33 seconds, 30 FPS, single continuous take. Use the attached image as the exact starting frame and visual reference. Preserve the woman'"'"'s facial identity, facial proportions, skin texture, body shape, hairstyle, clothing, red shoulder bag, heart-shaped pendant and all accessories throughout the entire video. Do not redesign, beautify or modify her appearance.\n\n=== ACTION & NATURAL MOVEMENT ===\n\nShe casually walks forward through the underground parking garage while filming herself at arm'"'"'s length, as if recording a spontaneous TikTok.\n\n0–2s: She looks into the phone camera with a relaxed, slightly pouty expression, raises her free hand behind her head and gently pushes her hair backward.\n\n2–4s: She releases her hair, slightly turns her head and briefly looks off to the side. Loose strands naturally sweep across her cheeks and lips as she continues walking.\n\n4–6s: She brings her free hand across her forehead, runs her fingers through the roots of her hair and pushes the front layers backward. She returns her gaze toward the camera, forming a subtle playful pout.\n\n6–8s: She maintains a relaxed, confident expression, briefly lowers her eyelids, parts her lips and makes small, spontaneous facial movements.\n\n8–10s: She playfully tilts her head, moves slightly closer to the camera, then straightens her head and relaxes her lips.\n\n10–11.33s: Her expression naturally transitions into a genuine, cheerful smile, showing her teeth as she briefly looks to the side. The video ends abruptly while she is still walking and smiling.\n\n=== CAMERA REALISM ===\n\nAuthentic handheld iPhone selfie recording. Subtle irregular vertical bouncing synchronized with her footsteps, tiny wrist rotations, slight framing drift and occasional natural motion blur. The camera remains at arm'"'"'s length, maintaining approximately the same framing as the reference image, with small spontaneous changes in distance and angle.\n\nNo cinematic camera movements, artificial zoom, perfect stabilization or exaggerated shaking. The background moves naturally with realistic spatial parallax as she walks.\n\n=== HUMAN REALISM & PHYSICS ===\n\nNatural, irregular blinking, subtle eye movements, realistic lip compression, tiny eyebrow adjustments and smooth, slightly asymmetrical facial expressions. Every gesture feels spontaneous and unplanned, never robotic or rehearsed.\n\nHer hair reacts realistically to gravity, footsteps, head turns and hand movements. Individual strands move independently, with natural weight, momentum and delayed secondary motion. Her fingers physically interact with her hair without clipping. The heart pendant gently swings against her chest, and the red bag strap shifts subtly with her shoulder movements.\n\n=== LIGHTING & IMAGE QUALITY ===\n\nPreserve the exact warm, slightly dim underground parking garage atmosphere from the reference image. Overhead lights create naturally shifting highlights and shadows across her face, hair and clothing as she walks. Include subtle iPhone automatic exposure adjustments, mild digital noise, realistic smartphone sharpening and occasional motion softness.\n\nMaintain authentic skin texture, visible pores, freckles and natural imperfections. No beauty filters, skin smoothing, cinematic color grading, artificial background blur or studio lighting.\n\n=== AUDIO LAYER (COMPLETELY SILENT) ===\n\nGenerate the entire video with no audio. No dialogue, singing, lip-syncing, footsteps, breathing, clothing rustle, environmental sounds or background music. Her facial expressions and lip movements are completely silent and spontaneous. Music will be added separately in post-production.\n\n=== STRICT CONSISTENCY & NEGATIVE CONSTRAINTS ===\n\nNo facial identity drift, face morphing, body deformation, changing clothes, disappearing accessories, unnatural fingers, distorted teeth, robotic expressions, repetitive movements, floating hair, background warping or flickering textures. No cuts, transitions, slow motion, text, watermarks or overlays.\n\nThe final result must look indistinguishable from a genuine, unedited iPhone selfie video of the exact woman in the attached image, casually walking through a parking garage, playing with her hair and smiling at the camera.",
  "duration": 11,
  "aspect_ratio": "9:16"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
