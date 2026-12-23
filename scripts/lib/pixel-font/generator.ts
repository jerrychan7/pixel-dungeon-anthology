// 像素字体的生成器：按现在的词条从版本库里的源字体切出页面取的 fonts/语言-字号.woff2。新写的。
// 接口和缓存见 [cache.ts](/scripts/lib/generated-assets/cache.ts)。每种语言的每个字号一个生成器：改了一种语言的
// 译文只重新生成它，开发服务器只生成页面要的那几个，各自在工作线程里切，不堵住服务器。

import { existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { LANGUAGE_CODES } from '../../../src/shared/languages.ts';
import {
  type PixelLanguage,
  pixelFontFile,
  type PixelSize,
  pixelLanguage,
} from '../../../src/shared/pixel-font.ts';
import type { AssetGenerator } from '../generated-assets/cache.ts';
import { codeFiles } from '../generated-assets/code-files.ts';
import { defaultExport } from '../i18n/bundle.ts';
import { i18nDirs } from '../i18n/tables.ts';
import { missingProblems, planSubset, planSubsets, sizesFor, type Subset } from './subsets.ts';
import { sourceFile } from './vendor.ts';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url)).replace(/[/\\]$/, '');

// 改了这两个文件或它们引用的任何文件，字体都可能变。工作线程的入口不经 import 引用，单独写上。
const CODE = codeFiles(
  join(ROOT, 'scripts/lib/pixel-font/generator.ts'),
  join(ROOT, 'scripts/lib/pixel-font/worker.ts'),
);

/** 要用像素字体的语言。有没有译文不在这里管：没有时生成器什么也不给。 */
export const PIXEL_LANGUAGES: readonly PixelLanguage[] = LANGUAGE_CODES.flatMap(
  (code) => pixelLanguage(code) ?? [],
);

/** 这种语言的词条文件，绝对路径。 */
export function translationFiles({ id }: PixelLanguage, root = ROOT): string[] {
  return i18nDirs(root)
    .map((dir) => join(root, dir, `${id}.ts`))
    .filter((file) => existsSync(file));
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : [];
}

async function translationTextsOf(language: PixelLanguage, root: string): Promise<string[]> {
  const files = translationFiles(language, root);
  const texts = await Promise.all(files.map(async (file) => strings(await defaultExport(file))));
  return texts.flat();
}

/** 这种语言现在要切出的字体；没有译文时是空的。 */
export async function plannedSubsets(language: PixelLanguage, root = ROOT): Promise<Subset[]> {
  const texts = await translationTextsOf(language, root);
  return texts.length === 0 ? [] : planSubsets(root, language, texts);
}

/** 同时开的工作线程不超过这么多。 */
const THREADS = Math.max(1, availableParallelism() - 1);
let busy = 0;
const queue: (() => void)[] = [];

async function inWorker(root: string, subset: Subset): Promise<Buffer> {
  while (busy >= THREADS) {
    await new Promise<void>((resolve) => {
      queue.push(resolve);
    });
  }
  busy += 1;
  try {
    return await new Promise((resolve, reject) => {
      const worker = new Worker(new URL('./worker.ts', import.meta.url), {
        workerData: { root, subset },
      });
      worker.once('message', (font: Uint8Array) => {
        resolve(Buffer.from(font));
      });
      worker.once('error', reject);
      worker.once('exit', (code) => {
        // 正常结束时消息已经先到了，这里的拒绝没有作用。
        reject(new Error(`切字体的工作线程退出了（${code}）。`));
      });
    });
  } finally {
    busy -= 1;
    queue.shift()?.();
  }
}

function sizeGenerator(language: PixelLanguage, size: PixelSize, root: string): AssetGenerator {
  const file = pixelFontFile(language, size);
  const sources = sizesFor(language, size).map((s) => sourceFile(language.variant, s));
  return {
    name: `pixel-font-${language.id}-${size}`,
    owns: (path) => path === file,
    // 没有这种语言的译文时不产出文件，网址清单里也不列。
    hashed: () => (translationFiles(language, root).length === 0 ? [] : [file]),
    inputs: () => [
      ...CODE,
      ...sources.map((path) => join(root, path)),
      ...translationFiles(language, root),
    ],
    salt: `brotli ${process.versions['brotli']}`,
    generate: async () => {
      const texts = await translationTextsOf(language, root);
      if (texts.length === 0) return new Map();
      const subset = planSubset(root, language, size, texts);
      const problems = missingProblems([subset]);
      if (problems.length > 0) {
        throw new Error(problems.join('\n'));
      }
      return new Map([[file, await inWorker(root, subset)]]);
    },
  };
}

/** 这种语言每个像素字号一个生成器。root 是项目根目录。 */
export function pixelFontGenerators(language: PixelLanguage, root = ROOT): AssetGenerator[] {
  return language.sizes.map((size) => sizeGenerator(language, size, root));
}
