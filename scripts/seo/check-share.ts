// 打包后检查结构化数据、分享标签和预览图。新写的。规则见 docs/architecture/wiki-seo.md。

import { PREVIEW_IMAGE } from '../../src/shared/preview-image.ts';
import {
  type Page,
  type Report,
  type Context,
  metas,
  titleOf,
  urlOfFile,
  fileOfUrl,
  breadcrumbsOf,
  type Item,
  itemsOf,
  descriptionOf,
  headingOf,
} from './page.ts';

/** 面包屑各项的名字和网址和生成页面时应当写的一样。 */
function checkTrail(page: Page, items: readonly Item[], context: Context): void {
  const { expected, report } = context;
  const { siteUrl } = expected;
  const { file, document, parent } = page;
  // 本页之前的各项：网站首页，分类页再加同一种语言的 wiki 首页。
  const above = [
    { level: 'root', name: page.rootName, url: siteUrl } as const,
    ...(parent === null
      ? []
      : [{ level: 'wiki', name: page.siteName, url: urlOfFile(siteUrl, parent) } as const]),
  ];
  if (items.length !== above.length + 1) {
    report('breadcrumb-items', 'length', file, `应当有 ${above.length + 1} 项`);
  }
  if (!items.every((item, index) => item['position'] === index + 1)) {
    report('breadcrumb-items', 'position', file, 'position 要从 1 起连续');
  }
  above.forEach(({ level, name, url }, index) => {
    const item = items[index];
    if (item?.['name'] !== name) {
      report('breadcrumb-names', level, file, `第 ${index + 1} 项的名字应当是「${name}」`);
    }
    if (item?.['item'] !== url) {
      report('breadcrumb-urls', level, file, `第 ${index + 1} 项应当指到 ${url}`);
    }
  });
  const last = items.at(-1);
  if (last?.['item'] !== urlOfFile(siteUrl, file)) {
    report('breadcrumb-urls', 'self', file, '最后一项要是本页');
  }
  if (!items.every((item) => item['item'] === item['url'])) {
    report('breadcrumb-urls', 'item-url', file, '每项的 item 和 url 要相同');
  }
  if (last?.['name'] !== headingOf(document)) {
    report(
      'breadcrumb-heading',
      'differs',
      file,
      `最后一项「${String(last?.['name'])}」和 <h1> 不同`,
    );
  }
}

export function checkBreadcrumb(page: Page, context: Context): void {
  const { report } = context;
  const { file, document } = page;
  const all = breadcrumbsOf(document);
  if (!page.indexed || page.kind !== 'wiki') {
    if (all.length > 0) {
      const condition = page.indexed ? 'not-wiki' : 'not-indexed';
      report('breadcrumb-none', condition, file, '这一页不写结构化数据');
    }
    return;
  }
  if (all.length !== 1) {
    report('breadcrumb-single', 'count', file, `结构化数据有 ${all.length} 段`);
    return;
  }
  const items = itemsOf(all[0] ?? '');
  if (typeof items === 'string') {
    report('breadcrumb-single', items, file, '要是一段能解析的 BreadcrumbList');
    return;
  }
  checkTrail(page, items, context);
}

const SHARE_TAGS = [
  'og:type',
  'og:site_name',
  'og:title',
  'og:description',
  'og:url',
  'og:image',
  'og:image:type',
  'og:image:width',
  'og:image:height',
  'og:image:alt',
  'twitter:card',
] as const;

/** 无损 WebP 文件头里的宽和高；不是这种文件时是 null。 */
function webpSize(bytes: Buffer): { width: number; height: number } | null {
  const tag = (from: number, to: number): string => bytes.toString('latin1', from, to);
  if (bytes.length < 25 || tag(0, 4) !== 'RIFF' || tag(8, 16) !== 'WEBPVP8L') return null;
  // 第 21 字节起的 28 位：宽减一占低 14 位，高减一占接下来的 14 位。
  const bits = bytes.readUInt32LE(21);
  return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
}

export function checkShare(page: Page, context: Context): void {
  const { report } = context;
  const { file, document } = page;
  for (const tag of SHARE_TAGS) {
    const all = metas(document, tag);
    const condition =
      all.length === 0
        ? 'missing'
        : all.length > 1
          ? 'duplicate'
          : all[0]?.trim() === ''
            ? 'empty'
            : null;
    if (condition !== null) {
      report('share-tags', condition, file, `${tag} 要正好一个且不空`);
    }
  }
  for (const [condition, tag, wanted] of [
    ['title', 'og:title', titleOf(document)],
    ['description', 'og:description', descriptionOf(document)],
    ['site-name', 'og:site_name', page.siteName],
    ['card', 'twitter:card', 'summary_large_image'],
  ] as const) {
    const [found] = metas(document, tag);
    if (found !== undefined && found !== wanted) {
      report('share-same', condition, file, `${tag} 应当是「${wanted}」，实际是「${found}」`);
    }
  }
  checkPreview(page, context);
}

/** 分享时显示的那张图。 */
function checkPreview(page: Page, context: Context): void {
  const { expected, files, report } = context;
  const { file, document } = page;
  const [url] = metas(document, 'og:image');
  if (url === undefined) return;
  const name = fileOfUrl(expected.siteUrl, url);
  if (name === null) {
    report('image-file', 'url', file, `预览图要写完整网址：${url}`);
    return;
  }
  if (!files.names.has(name)) {
    report('image-file', 'missing', file, `预览图不在产物里：${url}`);
    return;
  }
  const [type = PREVIEW_IMAGE.type] = metas(document, 'og:image:type');
  if (type !== PREVIEW_IMAGE.type) {
    report('image-file', 'type', file, `og:image:type 要是 ${PREVIEW_IMAGE.type}`);
  }
  const bytes = files.read(name);
  const size = webpSize(bytes);
  if (size === null) {
    report('image-file', 'format', file, '预览图要是无损 WebP');
    return;
  }
  const written = [metas(document, 'og:image:width')[0], metas(document, 'og:image:height')[0]];
  if (written[0] !== String(size.width) || written[1] !== String(size.height)) {
    report('image-file', 'size', file, `写的宽高和图的真实宽高不同：${written.join('×')}`);
  }
  checkSize(page, size, bytes.length, report);
}

function checkSize(
  { file }: Page,
  { width, height }: { width: number; height: number },
  bytes: number,
  report: Report,
): void {
  for (const [condition, wrong] of [
    ['width', width < PREVIEW_IMAGE.width],
    ['height', height < PREVIEW_IMAGE.height],
    ['bytes', bytes < 5000],
    ['wide', width > height * 3],
    ['tall', height > width * 3],
  ] as const) {
    if (wrong) report('image-size', condition, file, `预览图 ${width}×${height}，${bytes} 字节`);
  }
}
