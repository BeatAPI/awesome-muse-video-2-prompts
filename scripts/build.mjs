import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CHECK_MODE = process.argv.includes('--check');

// Flip to true after beatapi.io PR #292 merges and /muse-video-2-prompts returns HTTP 200.
const SITE_GALLERY_LIVE = true;

const REPO_SLUG = 'awesome-muse-video-2-prompts';
const SITE_API_URL = 'https://beatapi.io/muse-video-2-api';
const SITE_GALLERY_URL = 'https://beatapi.io/muse-video-2-prompts';
const SITE_DOCS_URL = 'https://docs.beatapi.io/api-reference/video-api/muse-video-2';
const SITE_QUICK_GUIDE_URL = 'https://docs.beatapi.io/quick-guide';
const SITE_PRICING_URL = 'https://beatapi.io/pricing';
const SITE_DASHBOARD_URL = 'https://beatapi.io/dashboard';
const RAPIDAPI_URL = 'https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi';
const SISTER_REPO_URL = 'https://github.com/BeatAPI/awesome-muse-image-2-prompts';

const VALID_RATIOS = new Set(['21:9', '16:9', '4:3', '1:1', '3:4', '9:16']);
const VALID_TIERS = new Set(['featured-visual', 'chart-or-duplicate', 'text-indexed']);

// Curated 5-section showcase with strictly matched per-row real pixel aspect ratios:
// Every row of 3 cards shares the same aspect bucket (spread <= 0.03) for crisp horizontal alignment.
const SHOWCASE_SECTIONS = [
  {
    id: 'cinematic-storytelling',
    titleEn: 'Cinematic & Storytelling',
    titleZh: '电影叙事与长镜头',
    ctaEn: 'Try Cinematic Video API ($0.01/s)',
    ctaZh: '调用电影视频 API（$0.01/秒）',
    ids: ['mv2-02', 'mv2-03', 'mv2-04', 'mv2-10', 'mv2-30', 'mv2-32'],
  },
  {
    id: 'commercial-product',
    titleEn: 'Commercial & Product',
    titleZh: '商业广告与产品实拍',
    ctaEn: 'Try Product Ad Video API ($0.01/s)',
    ctaZh: '调用商业广告视频 API（$0.01/秒）',
    ids: ['mv2-76', 'mv2-87', 'mv2-164', 'mv2-14', 'mv2-71', 'mv2-37'],
  },
  {
    id: 'character-consistency',
    titleEn: 'Character & Multi-Reference',
    titleZh: '角色一致性与多图参考',
    ctaEn: 'Try Multi-Ref Video API ($0 surcharge)',
    ctaZh: '调用多图参考视频 API（0 加价）',
    ids: ['mv2-18', 'mv2-08', 'mv2-11', 'mv2-191', 'mv2-20', 'mv2-45'],
  },
  {
    id: 'anime-stylized',
    titleEn: 'Anime & Stylized Worlds',
    titleZh: '动漫与风格化世界',
    ctaEn: 'Try Stylized Video API ($0.01/s)',
    ctaZh: '调用风格化视频 API（$0.01/秒）',
    ids: ['mv2-147', 'mv2-166', 'mv2-41', 'mv2-101', 'mv2-177', 'mv2-49'],
  },
  {
    id: 'vfx-audio',
    titleEn: 'VFX, Action & Native Audio',
    titleZh: '特效动作与原生空间音频',
    ctaEn: 'Try Native-Audio Video API ($0.01/s)',
    ctaZh: '调用原生音频视频 API（$0.01/秒）',
    ids: ['mv2-55', 'mv2-125', 'mv2-135', 'mv2-27', 'mv2-190', 'mv2-58'],
  },
];

const ECOSYSTEM_REPOS = [
  ['BeatAPI/awesome-muse-video-2-prompts', 'https://github.com/BeatAPI/awesome-muse-video-2-prompts', 'This repo — 214 verified Muse Video 2 X cases, permanent R2 visual wall & copy-ready cURL pages', '本仓 — 214 条纯 Muse Video 2 X 案例、永久 R2 视觉画廊与 cURL 详情页'],
  ['BeatAPI/awesome-muse-image-2-prompts', SISTER_REPO_URL, 'Sister gallery — 213 verified Muse Image 2 X cases ($0.008/img, 10-image edit $0 surcharge)', '姊妹仓 — 213 条纯 Muse Image 2 X 案例（$0.008/张，10 图编辑 0 加价）'],
  ['BeatAPI/muse-video-2-api', 'https://github.com/BeatAPI/muse-video-2-api', 'Production API starter kit (Python, Node.js, TypeScript, cURL)', '生产级 API 起步包（Python / Node.js / TypeScript / cURL）'],
  ['BeatAPI/muse-video-2-mcp', 'https://github.com/BeatAPI/muse-video-2-mcp', 'Model Context Protocol (MCP) server for AI coding & creative agents', '面向 AI Agent 的 MCP Server'],
  ['BeatAPI/n8n-nodes-muse-video-2', 'https://github.com/BeatAPI/n8n-nodes-muse-video-2', 'Native n8n workflow templates & community node', 'n8n 自动化节点与工作流模板'],
  ['BeatAPI/comfyui-muse-video-2', 'https://github.com/BeatAPI/comfyui-muse-video-2', 'ComfyUI custom nodes for Muse Image 2 -> Muse Video 2 graphs', 'ComfyUI 自定义节点（图转视频链路）'],
];

// Base64-encoded denylists (zero plaintext restricted terms in source)
const FORBIDDEN_URL_PATTERNS_B64 = [
  'cmVkZGl0LmNvbQ==', 'cmVkZGl0', 'ZmFsLmFp', 'cmVwbGljYXRlLmNvbQ==',
  'a2llLmFp', 'b3BlbnJvdXRlci5haQ==', 'b3BlbnJvdXRlcg==', 'aGlnZ3NmaWVsZC5haQ==',
  'aGlnZ3NmaWVsZA==', 'bXVhcGk=', 'd2F2ZXNwZWVkLmFp', 'd2F2ZXNwZWVk',
  'YXRsYXNjbG91ZC5haQ==', 'YXRsYXNjbG91ZA==', 'ZnJlZXBpay5jb20=', 'ZnJlZXBpaw==',
  'YWltbGFwaS5jb20=', 'a3JlYS5haQ==', 'bG92YXJ0LmFp', 'bG92YXJ0',
  'cG9lLmNvbQ==', 'Y2l2aXRhaS5jb20=', 'cHJvbXB0aGVyby5jb20=', 'b3BlbmFydC5haQ==',
  'b3BlbmFydA==', 'bGVvbmFyZG8uYWk=', 'cGJzLnR3aW1nLmNvbQ==', 'dmlkZW8udHdpbWcuY29t',
  'dHdpbWcuY29t', 'YXBpbWFydA==', 'YXBpeWk=', 'cG9sbG8uYWk=',
  'cGlhcGkuYWk=', 'YWlnY2FwaQ==', 'YWlwaXBl', 'eXVud3UuYWk=',
];
const EXTRA_TEXT_FORBIDDEN_B64 = [
  'YWlodWJtaXg=', 'ZWFjaGxhYnM=', 'bWFnbmlmaWM=', 'dW50YWJsbw==',
  'bWFuZ2Fub3c=', 'dmVuaWNlYWk=', 'dG9wdmlld2Fp', 'cGludGVyZXN0',
];
const RIVAL_MODELS_B64 = [
  'c2VlZGFuY2U=', 'a2xpbmc=', 'c29yYQ==', 'dmVv', 'bWlkam91cm5leQ==',
  'aGFwcHl3YW4=', 'aGFwcHkgd2Fu', 'd2FuMy4w', 'bWluaW1heA==', 'bHVtYQ==',
  'Zmx1eA==', 'cGl4dmVyc2U=', 'c2VlZHJlYW0=', 'bmFubyBiYW5hbmE=',
  'Z3Jvaw==', 'Y2hhdGdwdA==', 'bG1hcmVuYQ==', 'Z2VtaW5p', 'cXdlbi1pbWFnZQ==',
  'cnVud2F5', 'a3JlYQ==', 'b3BlbmFp', 'aHVueXVhbg==', 'aGFpbHVv',
  'cGlrYQ==', 'aWRlb2dyYW0=', 'cmVjcmFmdA==', 'Ynl0ZWRhbmNl', 'ZWxldmVubGFicw==',
  'bWlzdHJhbA==', 'Z3B0IGltYWdl',
];
const PROMO_PHRASES_B64 = [
  'dHJ5IGl0IG91dA==', 'dHJ5IHRoZW0gb24=', 'dHJ5IGl0IG9u',
  'c2lnbiB1cA==', 'ZnJlZSBjcmVkaXRz', 'cHJvbW8gY29kZQ==',
  'c3Vic2NyaWJl', 'Y2hlY2sgb3V0', 'bGluayBpbiBiaW8=',
  'aW52aXRlIGNvZGU=', 'ZG0gbWU=',
];

const decodeB64 = (b) => Buffer.from(b, 'base64').toString('utf8');
const FORBIDDEN_URL_TERMS = FORBIDDEN_URL_PATTERNS_B64.map(decodeB64);
const FORBIDDEN_TEXT_TERMS = [...FORBIDDEN_URL_TERMS, ...EXTRA_TEXT_FORBIDDEN_B64.map(decodeB64)];
const RIVAL_MODEL_REGEXES = RIVAL_MODELS_B64.map((b) => {
  const term = decodeB64(b).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![a-z])${term}(?![a-z])`, 'i');
});
const PROMO_PHRASE_RE = new RegExp(
  `\\b(${PROMO_PHRASES_B64.map((b) => decodeB64(b).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'i',
);
const REDIRECT_DOCS_URL = decodeB64('aHR0cHM6Ly9iZWF0YXBpLmlvL2RvY3M=');

function tracked(url, content, medium = 'readme') {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}utm_source=github&utm_medium=${medium}&utm_campaign=${REPO_SLUG}&utm_content=${encodeURIComponent(content)}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeMdCell(value) {
  return String(value ?? '')
    .replaceAll('|', '\\|')
    .replace(/\r?\n+/g, ' ')
    .trim();
}

function isVerifiedXUrl(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return parsed.protocol === 'https:' && (host === 'x.com' || host === 'www.x.com' || host === 'twitter.com');
  } catch {
    return false;
  }
}

function validateCases(cases) {
  if (!Array.isArray(cases) || cases.length === 0) {
    throw new Error('data/cases.json must be a non-empty JSON array.');
  }
  const seenSlugs = new Set();
  const seenIds = new Set();

  for (const item of cases) {
    if (!item || typeof item !== 'object') throw new Error('Every case entry must be an object.');
    if (!item.id || typeof item.id !== 'string') throw new Error(`Missing id: ${item.slug}`);
    if (seenIds.has(item.id)) throw new Error(`Duplicate id: ${item.id}`);
    seenIds.add(item.id);

    if (!/^[a-z0-9-]+$/.test(String(item.slug || ''))) {
      throw new Error(`Invalid slug: ${item.slug}`);
    }
    if (seenSlugs.has(item.slug)) throw new Error(`Duplicate slug: ${item.slug}`);
    seenSlugs.add(item.slug);

    if (item.modelTag !== 'Muse Video 2' || item.model_family !== 'muse-video-2') {
      throw new Error(`Video gallery requires pure Muse Video 2 entry: ${item.slug}`);
    }
    if (typeof item.title !== 'string' || !item.title.trim() || /\p{Script=Han}/u.test(item.title)) {
      throw new Error(`English title must be non-empty and contain no Han characters: ${item.slug}`);
    }
    if (typeof item.titleZh !== 'string' || !item.titleZh.trim()) {
      throw new Error(`Missing titleZh: ${item.slug}`);
    }
    if (typeof item.prompt !== 'string' || item.prompt.length < 1 || item.prompt.length > 5000) {
      throw new Error(`Prompt must be 1-5000 chars: ${item.slug}`);
    }
    if (item.prompt.includes('\\n') || (item.originalText || '').includes('\\n')) {
      throw new Error(`Literal backslash-n detected in ${item.slug}`);
    }
    if (typeof item.mediaUrl !== 'string' || !item.mediaUrl.startsWith('https://cdn.beatapi.io/')) {
      throw new Error(`mediaUrl must be a permanent https://cdn.beatapi.io/ URL: ${item.slug}`);
    }
    if (!VALID_TIERS.has(item.visualQualityTier)) {
      throw new Error(`Invalid visualQualityTier for ${item.slug}: ${item.visualQualityTier}`);
    }
    if (!VALID_RATIOS.has(item.aspectRatio)) {
      throw new Error(`Invalid Muse Video 2 aspectRatio for ${item.slug}: ${item.aspectRatio}`);
    }
    const dur = Number.parseInt(String(item.duration || '10'), 10);
    if (!Number.isInteger(dur) || dur < 4 || dur > 30) {
      throw new Error(`Muse Video 2 duration must be 4-30s for ${item.slug}: ${item.duration}`);
    }
    if (!Number.isInteger(item.duration_sec) || item.duration_sec !== dur || `${item.duration_sec}s` !== item.duration) {
      throw new Error(`Muse Video 2 duration_sec mismatch for ${item.slug}: ${item.duration_sec}`);
    }

    if (item.referenceImages !== undefined) {
      if (!Array.isArray(item.referenceImages) || item.referenceImages.length > 10) {
        throw new Error(`referenceImages must be an array of at most 10 items: ${item.slug}`);
      }
      for (const ref of item.referenceImages) {
        if (typeof ref !== 'string' || !ref.startsWith('https://')) {
          throw new Error(`Every referenceImages entry must be an https:// URL: ${item.slug}`);
        }
      }
    }

    if (!item.source || item.source.kind !== 'x' || typeof item.source.url !== 'string' || !isVerifiedXUrl(item.source.url)) {
      throw new Error(`source must be { kind: "x", url: "https://x.com/..." }: ${item.slug}`);
    }
    const englishFields = [item.title, item.prompt, item.originalText || '', item.notes || ''].join(' ');
    if (/\p{Script=Han}/u.test(englishFields)) {
      throw new Error(`English fields must not contain Han characters: ${item.slug}`);
    }
    const lowEditorial = `${englishFields} ${item.titleZh}`.toLowerCase();
    for (const term of FORBIDDEN_TEXT_TERMS) {
      if (lowEditorial.includes(term)) {
        throw new Error(`Forbidden third-party term matched in editorial text: ${item.slug}`);
      }
    }
    const lowUrls = `${item.source.url} ${item.mediaUrl}`.toLowerCase();
    for (const term of FORBIDDEN_URL_TERMS) {
      if (lowUrls.includes(term)) {
        throw new Error(`Forbidden domain matched in URLs: ${item.slug}`);
      }
    }
    for (const rx of RIVAL_MODEL_REGEXES) {
      if (rx.test(englishFields)) {
        throw new Error(`Rival model mention matched in ${item.slug}`);
      }
    }
    const displayName = String(item.authorDisplayName || '');
    const handleNorm = String(item.author || '').replace(/^@/, '').toLowerCase();
    for (const rawB64 of RIVAL_MODELS_B64) {
      const term = decodeB64(rawB64);
      const rx = new RegExp(`(?<![a-z])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z])`, 'i');
      if (rx.test(displayName) && !handleNorm.includes(term.replace(/\s+/g, '')) && !handleNorm.includes(term)) {
        throw new Error(`Non-handle rival promo tail detected in authorDisplayName: ${item.slug}`);
      }
    }
    if (PROMO_PHRASE_RE.test(englishFields)) {
      throw new Error(`Promotional call-to-action phrase matched in ${item.slug}`);
    }
  }
}

function renderCard(item, zh) {
  const title = escapeHtml(zh ? item.titleZh : item.title);
  const detail = `./prompts/${item.slug}.md`;
  const apiTarget = SITE_GALLERY_LIVE ? SITE_GALLERY_URL : SITE_API_URL;
  const apiLabel = SITE_GALLERY_LIVE ? (zh ? '在线画廊 →' : 'Gallery →') : (zh ? '调用 API →' : 'Try API →');
  const apiHref = tracked(apiTarget, `${zh ? 'zh' : 'en'}-card-${item.id}`, 'card');
  const metaParts = [item.aspectRatio, item.duration, item.category].filter(Boolean).map(escapeHtml);

  return [
    '<td width="33%" valign="top">',
    `<a href="${detail}"><img src="${escapeHtml(item.mediaUrl)}" alt="${title}" width="100%" /></a><br>`,
    `<a href="${detail}"><strong>${title}</strong></a><br>`,
    `<a href="${escapeHtml(item.source.url)}">${escapeHtml(item.author)}</a><br>`,
    `<sub><a href="${detail}">${zh ? '提示词' : 'Prompt'}</a> · <a href="${apiHref}">${apiLabel}</a> · ${metaParts.join(' · ')}</sub>`,
    '</td>',
  ].join('\n');
}

function renderGrid(entries, zh) {
  if (entries.length % 3 !== 0) {
    throw new Error(`Section grid must be a multiple of 3 for full rows, got ${entries.length}`);
  }
  const rows = [];
  for (let i = 0; i < entries.length; i += 3) {
    const cells = entries.slice(i, i + 3).map((entry) => renderCard(entry, zh));
    rows.push(['<tr>', ...cells, '</tr>'].join('\n'));
  }
  return ['<table>', ...rows, '</table>'].join('\n');
}

function renderIndexTable(entries, zh) {
  const header = zh
    ? '| ID | 案例标题 | 原作者 | 分类 | 画幅 · 时长 | 详情 |\n| --- | --- | --- | --- | --- | --- |'
    : '| ID | Case | Author | Category | Specs | Details |\n| --- | --- | --- | --- | --- | --- |';

  const rows = entries.map((item) => {
    const title = escapeMdCell(zh ? item.titleZh : item.title);
    const authorLink = `[${escapeMdCell(item.author)}](${item.source.url})`;
    const cat = escapeMdCell(item.category);
    const spec = `\`${item.aspectRatio}\` · \`${item.duration}\``;
    const details = `[${zh ? '详情' : 'Details'}](./prompts/${item.slug}.md)`;
    return `| \`${item.id}\` | ${title} | ${authorLink} | ${cat} | ${spec} | ${details} |`;
  });

  const summary = zh
    ? `展开查看全部 ${entries.length} 条 Muse Video 2 完整索引表`
    : `Browse all ${entries.length} Muse Video 2 cases (full index table)`;

  return [
    '<a id="all-prompts"></a>',
    '',
    '<details>',
    `<summary><strong>${summary}</strong></summary>`,
    '',
    header,
    ...rows,
    '',
    '</details>',
  ].join('\n');
}

function renderDetailPage(item) {
  const endpoint = 'https://api.beatapi.io/v1/videos/tasks';
  const modelId = 'muse-video-2';
  const refs = Array.isArray(item.referenceImages) ? item.referenceImages : [];
  const payload = {
    model: modelId,
    prompt: item.prompt,
    duration: item.duration_sec,
    aspect_ratio: item.aspectRatio,
    ...(refs.length ? { reference_images: refs } : {}),
  };

  const singleQuoteSafeJson = JSON.stringify(payload, null, 2).replaceAll("'", "'\"'\"'");
  const fence = '~'.repeat(Math.max(4, ...(item.prompt.match(/~+/g) || []).map((s) => s.length + 1)));

  const navLinks = [
    '[Back to Gallery](../README.md)',
    ...(SITE_GALLERY_LIVE ? [`[Live Prompt Gallery](${tracked(SITE_GALLERY_URL, `detail-gallery-${item.id}`, 'detail')})`] : []),
    `[Run on BeatAPI ($0.01/s)](${tracked(SITE_API_URL, `detail-${item.id}`, 'detail')})`,
    `[Pricing](${tracked(SITE_PRICING_URL, `detail-pricing-${item.id}`, 'detail')})`,
    `[API Docs](${tracked(SITE_DOCS_URL, `detail-docs-${item.id}`, 'detail')})`,
    `[Get API Key](${tracked(SITE_DASHBOARD_URL, `detail-dash-${item.id}`, 'detail')})`,
    `[Sister Gallery: Muse Image 2](${SISTER_REPO_URL})`,
    `[Original X Post](${item.source.url})`,
  ].join(' · ');

  const lines = [
    `# ${item.title}`,
    '',
    `> **ID**: \`${item.id}\` · **Model**: \`Muse Video 2\` (\`${modelId}\`) · **Category**: \`${item.category}\` · **Aspect Ratio**: \`${item.aspectRatio}\` · **Duration**: \`${item.duration}\` · **Date**: \`${item.sourceDateUtc}\` · **Author**: [${item.author}](${item.source.url})`,
    '',
    navLinks,
    '',
    `<a href="${escapeHtml(item.source.url)}"><img src="${escapeHtml(item.mediaUrl)}" alt="${escapeHtml(item.title)}" width="100%" /></a>`,
    '',
  ];

  if (item.notes) {
    lines.push('## Technical Notes', '', item.notes.trim(), '');
  }

  lines.push('## Reproducible Prompt', '', `${fence}text`, item.prompt, fence, '');

  if (item.originalText) {
    lines.push('## Source Post Summary', '', `> ${item.originalText.replace(/\r?\n+/g, ' ').trim()}`, '', `— [${item.author} on X](${item.source.url}), ${item.sourceDateUtc}`, '');
  }

  if (refs.length > 0) {
    lines.push(`## Reference Images (${refs.length})`, '');
    refs.forEach((url, idx) => {
      lines.push(`- Reference ${idx + 1}: ${url}`);
    });
    lines.push('');
  }

  lines.push(
    '## Reproduce via BeatAPI (cURL)',
    '',
    '> Optional multi-reference conditioning: add `"reference_images": ["https://..."]` (1–10 public HTTPS URLs, ≤40 MB each, `$0` surcharge). Output is `720p` with native synchronized spatial audio.',
    '',
    '```bash',
    `curl --request POST \\`,
    `  --url ${endpoint} \\`,
    `  --header "Authorization: Bearer $BEATAPI_API_KEY" \\`,
    `  --header "Content-Type: application/json" \\`,
    `  --header "Idempotency-Key: $(uuidgen)" \\`,
    `  --data '${singleQuoteSafeJson}'`,
    '```',
    '',
    'Poll task status at `GET https://api.beatapi.io/v1/tasks/{task_id}` (default poll interval: 8s). For `muse-video-2` (per-second billing), a failed task refunds that task\'s reserved amount; shorter delivered clips bill by actual seconds; already-succeeded steps in chained workflows are billed separately (reconcile final settlement via `data.usage`).',
    '',
  );

  return `${lines.join('\n').trimEnd()}\n`;
}

function renderReadme({ lang, intro, cases }) {
  const zh = lang === 'zh';
  const byId = new Map(cases.map((c) => [c.id, c]));

  const heroTarget = SITE_API_URL;
  const heroUrl = tracked(heroTarget, `${lang}-hero`);

  const ctaParts = [
    `[**${zh ? '调用 Muse Video 2（$0.01/秒）' : 'Try Muse Video 2 ($0.01/s)'}**](${tracked(SITE_API_URL, `${lang}-nav-video-api`)})`,
    ...(SITE_GALLERY_LIVE ? [`[**Live Prompt Gallery**](${tracked(SITE_GALLERY_URL, `${lang}-nav-gallery`)})`] : []),
    `[**${zh ? '价格表（省 87.5%）' : 'Pricing (87.5% Off)'}**](${tracked(SITE_PRICING_URL, `${lang}-nav-pricing`)})`,
    `[**${zh ? 'API 文档' : 'API Docs'}**](${tracked(SITE_DOCS_URL, `${lang}-nav-video-docs`)})`,
    `[**${zh ? '获取 Key' : 'Get API Key'}**](${tracked(SITE_DASHBOARD_URL, `${lang}-nav-dashboard`)})`,
    `[**RapidAPI**](${RAPIDAPI_URL})`,
    `[${zh ? `全部 ${cases.length} 条索引` : `Browse all ${cases.length}`}](#all-prompts)`,
    `[${zh ? '姊妹仓：Muse Image 2 (213)' : 'Sister Repo: Muse Image 2 (213)'}](${SISTER_REPO_URL})`,
    zh ? '[English](./README.md)' : '[Simplified Chinese](./README.zh-CN.md)',
  ];

  const perfumeDemo = zh
    ? '用 Midjourney V9 + Muse Video 2 制作 8 秒香水广告 · 33 秒演示'
    : 'Make an 8-second perfume ad with Midjourney V9 + Muse Video 2 · 33s demo';

  const ytLine = zh
    ? '**YouTube 实测与算账：** [Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [125 Clips for $10?](https://www.youtube.com/watch?v=l9SFnLskI_A) · [125 clips for 833.20 RUB (RU)](https://www.youtube.com/watch?v=Ugxzk2jEmuI)'
    : '**Watch Walkthroughs (YouTube):** [Pricing & Live Test](https://www.youtube.com/watch?v=2aDvG3wCizQ) · [125 Clips for $10? Real Costs at $0.01/s](https://www.youtube.com/watch?v=l9SFnLskI_A) · [125 clips for 833.20 RUB (RU)](https://www.youtube.com/watch?v=Ugxzk2jEmuI)';

  const catNav = SHOWCASE_SECTIONS.map(
    (s) => `[${zh ? s.titleZh : s.titleEn} (${s.ids.length})](#${s.id})`,
  ).join(' · ');

  const lines = [
    `<p align="center"><a href="${heroUrl}"><img src="./assets/readme-hero.webp" alt="Awesome Muse Video 2 Prompts by BeatAPI" width="100%" /></a></p>`,
    zh ? '# Awesome Muse Video 2 Prompts（中文版）' : '# Awesome Muse Video 2 Prompts',
    zh
      ? `由 [BeatAPI](${tracked(SITE_API_URL, `${lang}-lead-brand`)}) 维护的 **Meta Muse Video 2** 开源提示词画廊（**${cases.length} 条核验 X 案例 · 永久 R2 WebP 预览**）— **\`$0.01/秒\`**（比 Meta 官方 \`$0.08/秒\` **直省 87.5%**），720p / 4–30 秒 / 原生同步空间音频 / 10 图参考 0 加价。`
      : `**Meta Muse Video 2** prompt gallery curated by [BeatAPI](${tracked(SITE_API_URL, `${lang}-lead-brand`)}) (**${cases.length} verified X cases · permanent R2 previews**) — **\`$0.01/s\`**, **87.5% off** Meta's \`$0.08/s\` list price, 720p / 4–30s / native synced audio / 10-ref \`$0\` surcharge.`,
    ctaParts.join(' · '),
    "[YouTube · REST](https://www.youtube.com/watch?v=hC2K2Mi1SKA) · [日本語](https://www.youtube.com/watch?v=NMXSH49ry20) · [한국어](https://www.youtube.com/watch?v=XeqUflSUJVY) · [Русский](https://www.youtube.com/watch?v=ZuYoNF8W6_s)\\\n[vs Seedance 2.6](https://www.youtube.com/watch?v=3VsSGC-UBGY) · [日本語](https://www.youtube.com/watch?v=j4DKXfq4Mqg) · [한국어](https://www.youtube.com/watch?v=I5EDhvlm8tw) · [Русский](https://www.youtube.com/watch?v=hZEbmk3MnJY) · [Spotify · EP09](https://open.spotify.com/episode/0BfkxP916YtdZ44YA953vz)",
    `${perfumeDemo} · [EN](https://www.youtube.com/watch?v=wB1NMQN6gpM) · [日本語](https://www.youtube.com/watch?v=3fBQXzbSYwE) · [한국어](https://www.youtube.com/watch?v=ZvniR7jg7zM) · [Русский](https://www.youtube.com/watch?v=QTDXC9Zh-2M)`,
    ytLine,
    `**${zh ? '按场景浏览：' : 'Browse by category:'}** ${catNav}`,
  ];

  // Start visual showcase sections immediately above the fold (line ~17 in Markdown!)
  const usedIds = new Set();
  for (const sec of SHOWCASE_SECTIONS) {
    const entries = sec.ids.map((id) => {
      const found = byId.get(id);
      if (!found) throw new Error(`Showcase section ${sec.id} references missing id: ${id}`);
      if (usedIds.has(id)) throw new Error(`Duplicate showcase id across sections: ${id}`);
      usedIds.add(id);
      return found;
    });
    const secCta = `[${zh ? sec.ctaZh : sec.ctaEn} →](${tracked(SITE_API_URL, `${lang}-sec-${sec.id}`, 'section')})`;
    lines.push(
      `<a id="${sec.id}"></a>`,
      `## ${zh ? sec.titleZh : sec.titleEn} (${entries.length}) · ${secCta}`,
      renderGrid(entries, zh),
    );
  }

  lines.push(
    zh
      ? `上方精选 **${usedIds.size}** 张高清实测帧（同行纵横比严格对齐），点击任意卡片直达完整提示词与 cURL；下方可展开全部 **${cases.length}** 条索引表（[下载 data/cases.json](./data/cases.json)）。`
      : `Showing **${usedIds.size}** curated showcases (matched row aspect ratios) above the full index of **${cases.length}** verified Muse Video 2 cases ([download data/cases.json](./data/cases.json)).`,
    renderIndexTable(cases, zh),
    '<details>',
    `<summary><strong>${zh ? '展开查看排行榜成绩、规格对比、Muse Image 2 → Video 2 闭环与接入示例' : 'Leaderboards, Specs, Image-to-Video Loop & Quickstart'}</strong></summary>\n\n${intro.trim()}\n\n</details>`,
    '<a id="beatapi-official-resources"></a>',
    zh ? '## 官方资源、开发生态与快速通道' : '## Official Resources & 6-Repo Ecosystem',
    [
      `- **[${zh ? 'Muse Video 2 API 商业页（$0.01/秒 · 省 87.5%）' : 'Muse Video 2 API ($0.01/s · 87.5% Off)'}](${tracked(SITE_API_URL, `${lang}-footer-video-api`)})** · [${zh ? '快速上手文档' : 'Quick Guide'}](${tracked(SITE_QUICK_GUIDE_URL, `${lang}-footer-quick-guide`)}) · [${zh ? 'API 参考文档' : 'API Reference'}](${tracked(SITE_DOCS_URL, `${lang}-footer-video-docs`)}) · [${zh ? '实时价格表' : 'Live Pricing'}](${tracked(SITE_PRICING_URL, `${lang}-footer-pricing`)}) · [${zh ? '控制台获取 Key' : 'Get API Key'}](${tracked(SITE_DASHBOARD_URL, `${lang}-footer-dashboard`)})`,
      ...(SITE_GALLERY_LIVE ? [`- **[${zh ? 'BeatAPI 在线 Muse Video 2 提示词画廊' : 'BeatAPI Live Muse Video 2 Prompt Gallery'}](${tracked(SITE_GALLERY_URL, `${lang}-footer-gallery`)})**`] : []),
      `- **[RapidAPI Hub](${RAPIDAPI_URL})** — ${zh ? 'BeatAPI 官方 RapidAPI 接入通道' : 'official BeatAPI access channel on RapidAPI Hub'}`,
      '',
      ...ECOSYSTEM_REPOS.map(([name, url, enDesc, zhDesc]) => `- [\`${name}\`](${url}) — ${zh ? zhDesc : enDesc}`),
      '',
      `[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](${RAPIDAPI_URL})`,
    ].join('\n'),
  );

  return `${lines.join('\n\n').trimEnd()}\n`;
}

async function syncFile(relPath, expectedContent) {
  const fullPath = path.join(ROOT, relPath);
  if (CHECK_MODE) {
    let existing = '';
    try {
      existing = await readFile(fullPath, 'utf8');
    } catch {
      throw new Error(`Missing generated file in --check mode: ${relPath}`);
    }
    if (existing !== expectedContent) {
      throw new Error(`Generated file out of sync: ${relPath}. Run "node scripts/build.mjs".`);
    }
    return;
  }
  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, expectedContent, 'utf8');
}

async function main() {
  const cases = JSON.parse(await readFile(path.join(ROOT, 'data/cases.json'), 'utf8'));
  validateCases(cases);

  const [introEn, introZh] = await Promise.all([
    readFile(path.join(ROOT, 'scripts/introduction.en.md'), 'utf8'),
    readFile(path.join(ROOT, 'scripts/introduction.zh.md'), 'utf8'),
  ]);

  const expectedPrompts = new Set();
  for (const item of cases) {
    const rel = path.join('prompts', `${item.slug}.md`);
    expectedPrompts.add(`${item.slug}.md`);
    const detailContent = renderDetailPage(item);
    if (/\p{Script=Han}/u.test(detailContent)) {
      throw new Error(`Generated English detail page contains Han characters: ${rel}`);
    }
    await syncFile(rel, detailContent);
  }

  const promptsDir = path.join(ROOT, 'prompts');
  try {
    const existingFiles = await readdir(promptsDir);
    for (const fname of existingFiles) {
      if (fname.endsWith('.md') && !expectedPrompts.has(fname)) {
        if (CHECK_MODE) {
          throw new Error(`Stale generated file found in --check mode: prompts/${fname}`);
        }
        await rm(path.join(promptsDir, fname));
      }
    }
  } catch (err) {
    if (err && err.code !== 'ENOENT') throw err;
  }

  const readmeEn = renderReadme({ lang: 'en', intro: introEn, cases });
  const readmeZh = renderReadme({ lang: 'zh', intro: introZh, cases });
  // Only the three reviewed Japanese video labels may contain Han in the English README.
  let englishCopy = readmeEn;
  for (const id of ['NMXSH49ry20', 'j4DKXfq4Mqg', '3fBQXzbSYwE']) {
    const link = `[日本語](https://www.youtube.com/watch?v=${id})`;
    if (englishCopy.split(link).length !== 2) throw new Error(`Expected one Japanese link for ${id}`);
    englishCopy = englishCopy.replace(link, '');
  }
  if (/\p{Script=Han}/u.test(englishCopy)) {
    throw new Error('Unexpected Han characters outside Japanese video links in README.md.');
  }
  if (readmeEn.includes(REDIRECT_DOCS_URL) || readmeZh.includes(REDIRECT_DOCS_URL)) {
    throw new Error('Redirecting docs portal URL found; use https://docs.beatapi.io/quick-guide instead.');
  }
  if (!SITE_GALLERY_LIVE && (readmeEn.includes('/muse-video-2-prompts') || readmeZh.includes('/muse-video-2-prompts'))) {
    // Allow GitHub repo slug awesome-muse-video-2-prompts; forbid beatapi.io/muse-video-2-prompts
    if (readmeEn.includes('beatapi.io/muse-video-2-prompts') || readmeZh.includes('beatapi.io/muse-video-2-prompts')) {
      throw new Error('SITE_GALLERY_LIVE is false; beatapi.io/muse-video-2-prompts must not appear in README.');
    }
  }
  await syncFile('README.md', readmeEn);
  await syncFile('README.zh-CN.md', readmeZh);

  const fvCount = SHOWCASE_SECTIONS.reduce((sum, s) => sum + s.ids.length, 0);
  console.log(
    `${CHECK_MODE ? '[check PASS]' : '[build OK]'} muse-video-2 total=${cases.length} (showcase=${fvCount}, galleryLive=${SITE_GALLERY_LIVE}) -> README.md, README.zh-CN.md, prompts/*.md`,
  );
}

await main();
