// 测试里换语言：直接从源文件收这种语言的全部词条，不下载 JSON。新写的。

import { setLanguage, type Messages } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';

const files = import.meta.glob<unknown>('/src/**/i18n/*.ts', { eager: true, import: 'default' });

export function messagesOf(code: LanguageCode): Messages {
  const suffix = `/i18n/${code}.ts`;
  return Object.fromEntries(
    Object.entries(files).flatMap(([file, table]) =>
      file.endsWith(suffix) ? [[file.slice('/src/'.length, -suffix.length), table]] : [],
    ),
  );
}

export function useTestLanguage(code: LanguageCode): void {
  setLanguage(code, messagesOf(code));
}
