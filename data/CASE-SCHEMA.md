# Case Schema (`data/cases.json`)

Every showcase entry in `data/cases.json` follows this schema so `node scripts/build.mjs` can validate all 234 entries, generate `prompts/<slug>.md`, and render both `README.md` and `README.zh-CN.md`.

## Fields

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique stable sighting ID (`mv2-01`..`mv2-142`, `mi2-01`..`mi2-92`). |
| `slug` | `string` | Yes | Unique lowercase URL slug matching `^[a-z0-9-]+$`. |
| `title` | `string` | Yes | Clean English display title (no Han characters). |
| `titleZh` | `string` | Yes | Simplified Chinese display title for `README.zh-CN.md`. |
| `modelTag` | `"Muse Video 2" \| "Muse Image 2"` | Yes | Exact model label grouping the two main README showcases. |
| `category` | `string` | Yes | Concise category label (e.g., `Cinematic Audio`, `Multi-Shot`, `Infographic & Text`, `Photo Edit`). |
| `author` | `string` | Yes | Original creator handle on X (e.g., `@finkd`). |
| `authorDisplayName` | `string` | Yes | Original creator display name. |
| `source` | `object` | Yes | `{ "kind": "x", "name": "X (@handle)", "url": "https://x.com/<handle>/status/<id>" }` — original `x.com` post URL only. |
| `sourceDateUtc` | `string` | Yes | UTC post date (`YYYY-MM-DD`). |
| `duration` | `string` | Yes | Display duration: `"4s"`–`"30s"` for `Muse Video 2`; `""` for `Muse Image 2`. |
| `duration_sec` | `integer \| null` | Yes | Machine-readable duration: integer `4`–`30` for `Muse Video 2`; `null` for `Muse Image 2` (aligned 1:1 with `sightings.jsonl`). |
| `aspectRatio` | `string` | Yes | Video 2: `21:9\|16:9\|4:3\|1:1\|3:4\|9:16`. Image 2: `auto\|1:1\|16:9\|9:16\|4:3\|3:4`. |
| `mediaUrl` | `string` | Yes | Permanent R2 WebP thumbnail URL (`https://cdn.beatapi.io/...`), required for all 234 entries. |
| `prompt` | `string` | Yes | Reproducible prompt text (1–5000 chars) compatible with BeatAPI live endpoints. |
| `originalText` | `string` | Yes | Cleaned source post context without third-party aggregator links or rival platform mentions. |
| `notes` | `string` | No | Concise English technical note rendered on `prompts/<slug>.md`. |
| `visualQualityTier` | `"featured-visual" \| "chart-or-duplicate" \| "text-indexed"` | Yes | Controls whether the entry renders in the 3-column featured visual wall (`"featured-visual"`) or only in the full index table + detail page. |

## Strict Content & Parameter Rules
- **X primary sources only**: `source.url` points directly to the creator's original `https://x.com/...` post. Zero third-party aggregator links.
- **Exact BeatAPI API contract**: `muse-video-2` uses `POST /v1/videos/tasks` with `reference_images` and `duration` (`4`–`30`); `muse-image-2` uses `POST /v1/images/tasks` with `images` (never `reference_images` or `duration`).
- **Clean detail pages**: All 234 `prompts/<slug>.md` pages are clean English with zero literal `\n` escape artifacts.
