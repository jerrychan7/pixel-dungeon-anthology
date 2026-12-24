// 读一种语言在各目录里的词条，合成要发给浏览器的 JSON。打包插件和测试用。新写的。

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { runnerImport } from 'vite';
import { LANGUAGE_CODES, type LanguageCode } from '../../../src/shared/languages.ts';
import { isSeparate } from './separate-dirs.ts';
import { i18nDirs, keys, missingKeys, scopeOf } from './tables.ts';

export interface BuiltLanguage {
  readonly code: LanguageCode;
  /** 词条目录 → 这种语言在那个目录的词条。 */
  readonly json: string;
  readonly translated: number;
  /** 英文一共多少键。 */
  readonly total: number;
}

export async function defaultExport(file: string): Promise<unknown> {
  const { module } = await runnerImport<{ default: unknown }>(file);
  return module.default;
}

export async function english(root: string, dir: string): Promise<unknown> {
  const { module } = await runnerImport<{ en: unknown }>(join(root, dir, 'en.ts'));
  return module.en;
}

/** 游戏用的词条目录。 */
export function gameI18nDirs(root: string): string[] {
  return i18nDirs(root).filter((dir) => !isSeparate(dir));
}

/** 有译文的语言，按语言表的次序。 */
export async function buildLanguages(root: string): Promise<BuiltLanguage[]> {
  // 英文每个目录只读一次，各语言共用。
  const dirs = await Promise.all(
    gameI18nDirs(root).map(async (dir) => ({ dir, en: await english(root, dir) })),
  );
  const built: BuiltLanguage[] = [];
  for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
    const table: Record<string, unknown> = {};
    let translated = 0;
    let total = 0;
    for (const { dir, en } of dirs) {
      const count = keys(en).length;
      total += count;
      const file = join(root, dir, `${code}.ts`);
      if (existsSync(file)) {
        const messages = await defaultExport(file);
        table[scopeOf(dir)] = messages;
        translated += count - missingKeys(en, messages).length;
      }
    }
    if (translated > 0) {
      built.push({ code, json: JSON.stringify(table), translated, total });
    }
  }
  return built;
}

/** 这些模块里哪些是不该打进脚本的译文或者译文出处的源文件。单独打包的目录除外。 */
export function translationModules(ids: readonly string[]): string[] {
  const codes = LANGUAGE_CODES.filter((code) => code !== 'en').join('|');
  const pattern = new RegExp(`[/\\\\]i18n[/\\\\](${codes})(\\.sources)?\\.ts$`);
  return ids.filter((id) => pattern.test(id) && !isSeparate(id));
}
