// 界面测试里换语言：用到哪种语言才载入它的词条。真的 Chrome 要逐个请求这些文件，一开始就载入全部语言
// 的话，每个测试文件都要多等很久。新写的。

import { setLanguage, type Messages } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';

// 英文随代码打进来，不在这里收；它和 index.ts、出处文件都没有默认导出。
const files = import.meta.glob<unknown>(
  ['/src/**/i18n/*.ts', '!/src/**/i18n/{en,index,sources,*.sources}.ts'],
  { import: 'default' },
);

/** 这种语言的全部词条，英文除外。 */
export async function testMessages(code: LanguageCode): Promise<Messages> {
  const suffix = `/i18n/${code}.ts`;
  const tables = await Promise.all(
    Object.entries(files)
      .filter(([file]) => file.endsWith(suffix))
      .map(async ([file, load]): Promise<[string, unknown]> => [
        file.slice('/src/'.length, -suffix.length),
        await load(),
      ]),
  );
  return Object.fromEntries(tables);
}

export async function loadTestLanguage(code: LanguageCode): Promise<void> {
  setLanguage(code, await testMessages(code));
}
