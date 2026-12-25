# 1962 Montana Farmhouse Documentary Interview (30s Full Prompt)

> **ID**: `mv2-76` · **Model**: `Muse Video 2` (`muse-video-2`) · **Category**: `Product Ad` · **Aspect Ratio**: `16:9` · **Duration**: `30s` · **Date**: `2026-12-19` · **Author**: [@oggii_0](https://x.com/oggii_0/status/2134290736325529717)

[Back to Gallery](../README.md) · [Live Prompt Gallery](https://beatapi.io/muse-video-2-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-gallery-mv2-76) · [Run on BeatAPI ($0.01/s)](https://beatapi.io/muse-video-2-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-mv2-76) · [Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-pricing-mv2-76) · [API Docs](https://beatapi.io/docs/api-reference/video-api/muse-video-2?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-docs-mv2-76) · [Get API Key](https://beatapi.io/dashboard?utm_source=github&utm_medium=referral&utm_campaign=awesome-muse-video-2-prompts&utm_content=detail-dash-mv2-76) · [Sister Gallery: Muse Image 2](https://github.com/BeatAPI/awesome-muse-image-2-prompts) · [Original X Post](https://x.com/oggii_0/status/2134290736325529717)

<a href="https://x.com/oggii_0/status/2134290736325529717"><img src="https://cdn.beatapi.io/prompt-gallery/muse-video-2/thumbs/mv2-76-oggii_0-71ed60620d06.webp" alt="1962 Montana Farmhouse Documentary Interview (30s Full Prompt)" width="100%" /></a>

## Technical Notes

Verified X sighting (2026-12-19, category: Product Ad). Reproducible on BeatAPI `muse-video-2` at 720p (16:9, 30s) with native synced audio for $0.30 (vs $2.40 on Meta official API — 87.5% savings). Supports 1-10 `reference_images` at $0 surcharge.

## Reproducible Prompt

~~~~text
A photorealistic, 30-second excerpt from a documentary interview with an American man around 79 years old, recalling an unsettling experience from the summer of 1962 involving a small rural Montana settlement he remembers visiting.

The man is sitting in an old armchair inside his modest farmhouse. He wears a faded brown cardigan over a white undershirt. His face is deeply lined, with sun-weathered skin, uneven stubble and tired blue eyes. Behind him are dark wooden walls, an old wall clock, framed family photographs, a dusty bookshelf and a window overlooking an empty rural landscape.

He looks slightly off-camera toward an unseen interviewer. Natural afternoon light falls across one side of his face. His posture is relaxed, but his expression becomes increasingly uneasy as he remembers the event.

The camera is stationary, framing him from the chest up at eye level. One continuous uninterrupted shot.

00–05 s
The interviewer, off-camera, asks:
"You said you saw something strange on that road in 1962. What happened?"

05–13 s
The man takes a breath and looks toward the floor.
"I was driving back from Helena. I passed through this little place called Mill Creek. There were houses, a diner, a gas station. People everywhere."

13–21 s
He pauses. His eyes narrow slightly.
"Three days later, I took the same road. Nothing. No diner, no houses. Just empty land. Like somebody had picked the whole town up and moved it."

21–30 s
He looks toward the interviewer for a moment, then looks away.
"I asked the county about it years later. They told me there'd never been a town there. But I've still got a photograph of my wife standing outside that diner."

Natural, restrained acting. He speaks conversational American English with a subtle rural Montana accent and an older-generation speaking style. His voice is slightly hoarse and aged, with natural breathing, small pauses, realistic blinking and understated gestures. No theatrical horror expressions or exaggerated suspense.

The performance should feel like an authentic archival documentary interview discovered in an old documentary collection. Muted colors, subtle analog broadcast softness, realistic skin detail, natural indoor lighting and imperfect white balance. The room feels lived-in and ordinary.

Precise, natural lip synchronization for every spoken line. Dialogue must be spoken exactly as written, in order, with no additional words or voices. The interviewer is heard only during the opening question and remains off-camera.

One continuous shot for the full 30 seconds. No flashbacks, reenactments, cutaways, camera movements, music, subtitles, captions, text overlays or visual effects. The entire scene should feel like genuine documentary footage, not a glossy film scene.
~~~~

## Source Post Summary

> Muse Video 2 looks ridiculously realistic Prompt: A photorealistic, 30-second excerpt from a documentary interview with an American man around 79 years old, recalling an unsettling experience from the summer of 1962 involving a small rural Montana settlement he remembers visiting. The man is sitting in an old armchair inside his modest farmhouse. He wears a faded brown cardigan over a white undershirt. His face is deeply lined, with sun-weathered skin, uneven stubble and tired blue eyes. Behind him are dark wooden walls, an old wall clock, framed family photographs, a dusty bookshelf and a...

— [@oggii_0 on X](https://x.com/oggii_0/status/2134290736325529717), 2026-12-19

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
  "prompt": "A photorealistic, 30-second excerpt from a documentary interview with an American man around 79 years old, recalling an unsettling experience from the summer of 1962 involving a small rural Montana settlement he remembers visiting.\n\nThe man is sitting in an old armchair inside his modest farmhouse. He wears a faded brown cardigan over a white undershirt. His face is deeply lined, with sun-weathered skin, uneven stubble and tired blue eyes. Behind him are dark wooden walls, an old wall clock, framed family photographs, a dusty bookshelf and a window overlooking an empty rural landscape.\n\nHe looks slightly off-camera toward an unseen interviewer. Natural afternoon light falls across one side of his face. His posture is relaxed, but his expression becomes increasingly uneasy as he remembers the event.\n\nThe camera is stationary, framing him from the chest up at eye level. One continuous uninterrupted shot.\n\n00–05 s\nThe interviewer, off-camera, asks:\n\"You said you saw something strange on that road in 1962. What happened?\"\n\n05–13 s\nThe man takes a breath and looks toward the floor.\n\"I was driving back from Helena. I passed through this little place called Mill Creek. There were houses, a diner, a gas station. People everywhere.\"\n\n13–21 s\nHe pauses. His eyes narrow slightly.\n\"Three days later, I took the same road. Nothing. No diner, no houses. Just empty land. Like somebody had picked the whole town up and moved it.\"\n\n21–30 s\nHe looks toward the interviewer for a moment, then looks away.\n\"I asked the county about it years later. They told me there'"'"'d never been a town there. But I'"'"'ve still got a photograph of my wife standing outside that diner.\"\n\nNatural, restrained acting. He speaks conversational American English with a subtle rural Montana accent and an older-generation speaking style. His voice is slightly hoarse and aged, with natural breathing, small pauses, realistic blinking and understated gestures. No theatrical horror expressions or exaggerated suspense.\n\nThe performance should feel like an authentic archival documentary interview discovered in an old documentary collection. Muted colors, subtle analog broadcast softness, realistic skin detail, natural indoor lighting and imperfect white balance. The room feels lived-in and ordinary.\n\nPrecise, natural lip synchronization for every spoken line. Dialogue must be spoken exactly as written, in order, with no additional words or voices. The interviewer is heard only during the opening question and remains off-camera.\n\nOne continuous shot for the full 30 seconds. No flashbacks, reenactments, cutaways, camera movements, music, subtitles, captions, text overlays or visual effects. The entire scene should feel like genuine documentary footage, not a glossy film scene.",
  "duration": 30,
  "aspect_ratio": "16:9"
}'
```

Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task's reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).
