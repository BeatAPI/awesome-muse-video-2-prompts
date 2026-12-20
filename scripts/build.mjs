import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CHECK_MODE = process.argv.includes('--check');

const VALID_RATIOS = new Set(['21:9', '16:9', '4:3', '1:1', '3:4', '9:16']);
const VALID_TIERS = new Set(['featured-visual', 'chart-or-duplicate', 'text-indexed']);

const OFFICIAL_LINKS = [
  ['video-api', 'Muse Video 2 API ($0.01/s)', 'Muse Video 2 API（$0.01/秒）', 'https://beatapi.io/muse-video-2-api'],
  ['video-docs', 'Muse Video 2 Docs', 'Muse Video 2 文档', 'https://docs.beatapi.io/api-reference/video-api/muse-video-2'],
  ['quick-guide', 'Quick Guide', '快速上手文档', 'https://docs.beatapi.io/quick-guide'],
  ['pricing', 'Pricing (87.5% Off)', '价格表（省 87.5%）', 'https://beatapi.io/pricing'],
  ['dashboard', 'Get API Key', '获取 API Key', 'https://beatapi.io/dashboard'],
];

const SISTER_REPO_URL = 'https://github.com/BeatAPI/awesome-muse-image-2-prompts';

const ECOSYSTEM_REPOS = [
  ['BeatAPI/awesome-muse-video-2-prompts', 'https://github.com/BeatAPI/awesome-muse-video-2-prompts', '214 Muse Video 2 X cases, permanent R2 visual gallery & cURL recipes', '214 条 Muse Video 2 X 案例、永久 R2 视觉画廊与 cURL 详情页'],
  ['BeatAPI/awesome-muse-image-2-prompts', SISTER_REPO_URL, 'Sister gallery — 213 Muse Image 2 X cases ($0.008/img, 10-image edit)', '姊妹仓 — 213 条 Muse Image 2 X 案例（$0.008/张，10 图编辑）'],
  ['BeatAPI/muse-video-2-api', 'https://github.com/BeatAPI/muse-video-2-api', 'Python, Node.js, TypeScript & cURL starter kit', 'Python / Node.js / TypeScript / cURL 起步包'],
  ['BeatAPI/muse-video-2-mcp', 'https://github.com/BeatAPI/muse-video-2-mcp', 'MCP server for AI coding & creative agents', '面向 AI Agent 的 MCP Server'],
  ['BeatAPI/n8n-nodes-muse-video-2', 'https://github.com/BeatAPI/n8n-nodes-muse-video-2', 'n8n community node & workflow templates', 'n8n 自动化节点与工作流模板'],
  ['BeatAPI/comfyui-muse-video-2', 'https://github.com/BeatAPI/comfyui-muse-video-2', 'ComfyUI custom nodes for Image 2 -> Video 2', 'ComfyUI 自定义节点（图转视频链路）'],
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

function tracked(url, content) {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}utm_source=github&utm_medium=readme&utm_campaign=awesome-muse-video-2-prompts&utm_content=${encodeURIComponent(content)}`;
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
  const metaParts = [item.aspectRatio, item.duration, item.category].filter(Boolean).map(escapeHtml);

  return [
    '<td width="33%" valign="top">',
    `<a href="${detail}"><img src="${escapeHtml(item.mediaUrl)}" alt="${title}" width="100%" /></a><br>`,
    `<a href="${detail}"><strong>${title}</strong></a><br>`,
    `<a href="${escapeHtml(item.source.url)}">${escapeHtml(item.author)}</a> · <a href="${detail}">${zh ? '详情' : 'Details'}</a><br>`,
    `<sub>${metaParts.join(' · ')}</sub>`,
    '</td>',
  ].join('\n');
}

function renderGrid(entries, zh) {
  const rows = [];
  for (let i = 0; i < entries.length; i += 3) {
    const cells = entries.slice(i, i + 3).map((entry) => renderCard(entry, zh));
    while (cells.length < 3) cells.push('<td width="33%"></td>');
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
  const productUrl = 'https://beatapi.io/muse-video-2-api';
  const docsUrl = 'https://docs.beatapi.io/api-reference/video-api/muse-video-2';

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

  const lines = [
    `# ${item.title}`,
    '',
    `> **ID**: \`${item.id}\` · **Model**: \`Muse Video 2\` (\`${modelId}\`) · **Category**: \`${item.category}\` · **Aspect Ratio**: \`${item.aspectRatio}\` · **Duration**: \`${item.duration}\` · **Date**: \`${item.sourceDateUtc}\` · **Author**: [${item.author}](${item.source.url})`,
    '',
    `[Back to Gallery](../README.md) · [Run on BeatAPI ($0.01/s)](${tracked(productUrl, `detail-${item.slug}`)}) · [API Docs](${tracked(docsUrl, `detail-docs-${item.slug}`)}) · [Sister Gallery: Muse Image 2](${SISTER_REPO_URL}) · [Original X Post](${item.source.url})`,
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
  const heroUrl = tracked('https://beatapi.io/muse-video-2-api', `${lang}-hero`);
  const navParts = OFFICIAL_LINKS.map(
    ([key, enLabel, zhLabel, url]) => `[${zh ? zhLabel : enLabel}](${tracked(url, `${lang}-nav-${key}`)})`,
  );
  navParts.push(`[${zh ? '姊妹仓：Muse Image 2 (213 条)' : 'Sister Gallery: Muse Image 2 (213)'}](${SISTER_REPO_URL})`);
  if (!zh) {
    navParts.push('[RapidAPI](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi)');
  }
  const nav = navParts.join(' · ');

  const featuredVideo = cases.filter((c) => c.visualQualityTier === 'featured-visual');
  if (featuredVideo.length % 3 !== 0) {
    throw new Error(`Featured visual wall must be a multiple of 3 for full rows, got ${featuredVideo.length}`);
  }

  const sections = [
    `<p align="center"><a href="${heroUrl}"><img src="./assets/readme-hero.webp" alt="Awesome Muse Video 2 Prompts" width="100%" /></a></p>`,
    zh ? '# Awesome Muse Video 2 Prompts（中文版）' : '# Awesome Muse Video 2 Prompts',
    `> **${nav}**`,
    zh ? '[English](./README.md)' : '[Simplified Chinese](./README.zh-CN.md)',
    intro.trim(),
  ];

  const toc = [
    `- [${zh ? `Muse Video 2 精选画廊 (${cases.length} 条案例 · ${featuredVideo.length} 张精选大图)` : `Muse Video 2 Showcase (${cases.length} Cases · ${featuredVideo.length} Featured Visuals)`}](#muse-video-2-showcase)`,
    `- [${zh ? 'BeatAPI 官方资源与 6 仓开发生态' : 'BeatAPI Official Resources & 6-Repo Ecosystem'}](#beatapi-official-resources)`,
  ];

  sections.push(zh ? '## 目录' : '## Contents', toc.join('\n'));
  sections.push(
    zh
      ? `本目录共收录 **${cases.length}** 条经核验的纯 Muse Video 2 公开 X 视频案例（全部 **${cases.length}/${cases.length}** 均已托管永久 R2 WebP 缩略图，上方展示 **${featuredVideo.length}** 张满行 3 列电影级精选视觉墙；[下载完整结构化目录 data/cases.json](./data/cases.json)）。`
      : `Cataloging **${cases.length}** verified Muse Video 2 X creator sightings (all **${cases.length}/${cases.length}** backed by permanent R2 WebP thumbnails, with **${featuredVideo.length}** curated full-row 3-column showcase cards above the complete index; [download structured catalog data/cases.json](./data/cases.json)).`,
  );

  sections.push(
    '<a name="muse-video-2-showcase"></a>',
    zh
      ? `## Muse Video 2 精选案例（${cases.length} 条 · $0.01/秒 · 720p + 原生同步音频）`
      : `## Muse Video 2 Showcase (${cases.length} Cases · $0.01/s · 720p + Native Synced Audio)`,
    zh
      ? `精选 **${featuredVideo.length}** 张高清电影感实测帧（3 列 × ${featuredVideo.length / 3} 行等宽满行视觉墙），点击任意卡片查看完整提示词与一键复现 cURL；下方折叠表包含全部 **${cases.length}** 条视频案例。`
      : `**${featuredVideo.length}** curated high-resolution visual showcases in a 3-column × ${featuredVideo.length / 3}-row grid. Click any card for the full reproducible prompt and BeatAPI cURL snippet, or expand the table below for all **${cases.length}** video cases.`,
    renderGrid(featuredVideo, zh),
    renderIndexTable(cases, zh),
  );

  sections.push(
    '<a name="beatapi-official-resources"></a>',
    zh ? '## BeatAPI 官方资源与 6 仓开发生态' : '## BeatAPI Official Resources & 6-Repo Ecosystem',
    [
      `- **[${zh ? 'Muse Video 2 API 官网商业页（$0.01/秒 · 省 87.5%）' : 'Muse Video 2 API Main Page ($0.01/s · 87.5% Off)'}](${tracked('https://beatapi.io/muse-video-2-api', `${lang}-footer-video-api`)})**`,
      `- [${zh ? 'Muse Video 2 API 文档' : 'Muse Video 2 API Reference'}](${tracked('https://docs.beatapi.io/api-reference/video-api/muse-video-2', `${lang}-footer-video-docs`)})`,
      `- [${zh ? 'BeatAPI 快速上手文档' : 'BeatAPI Quick Guide'}](${tracked('https://docs.beatapi.io/quick-guide', `${lang}-footer-quick-guide`)})`,
      `- [${zh ? 'BeatAPI 实时价格表' : 'BeatAPI Live Pricing'}](${tracked('https://beatapi.io/pricing', `${lang}-footer-pricing`)})`,
      `- [${zh ? 'BeatAPI 控制台（创建 API Key）' : 'BeatAPI Dashboard (Create API Key)'}](${tracked('https://beatapi.io/dashboard', `${lang}-footer-dashboard`)})`,
      '',
      ...ECOSYSTEM_REPOS.map(([name, url, enDesc, zhDesc]) => `- [\`${name}\`](${url}) — ${zh ? zhDesc : enDesc}`),
    ].join('\n'),
  );

  if (!zh) {
    sections.push(
      '## Also Available On',
      '[![Try on RapidAPI](https://img.shields.io/badge/Try%20on-RapidAPI-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi)',
      '- **RapidAPI Hub:** [Muse Video 2 & Muse Image 2 API on RapidAPI](https://rapidapi.com/kh844257437/api/muse-video-2-muse-image-2-api-by-beatapi) — official BeatAPI access channel on RapidAPI Hub',
    );
  }

  return `${sections.join('\n\n').trimEnd()}\n`;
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
  if (/\p{Script=Han}/u.test(readmeEn)) {
    throw new Error('Generated English README.md must not contain Han characters.');
  }
  if (readmeEn.includes(REDIRECT_DOCS_URL) || readmeZh.includes(REDIRECT_DOCS_URL)) {
    throw new Error('Redirecting docs portal URL found; use https://docs.beatapi.io/quick-guide instead.');
  }
  await syncFile('README.md', readmeEn);
  await syncFile('README.zh-CN.md', readmeZh);

  const fvCount = cases.filter((c) => c.visualQualityTier === 'featured-visual').length;
  console.log(
    `${CHECK_MODE ? '[check PASS]' : '[build OK]'} muse-video-2 total=${cases.length} (featured=${fvCount}) -> README.md, README.zh-CN.md, prompts/*.md`,
  );
}

await main();
