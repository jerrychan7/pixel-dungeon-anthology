// 扫描和走查用的阿拉伯语、希伯来语长句子：按英文词条逐词换成这两种语言的词，句子里词的个数
// 和英文一样。不是译文，只为让版面按真正的字母排。参数、强调记号、换行、数字和符号原样留着。新写的。

import type { Messages } from '@shared/i18n';

const WORDS = {
  ar: 'في أعماق الزنزانة المظلمة يبحث المغامر الشجاع عن التعويذة القديمة التي تحرسها الوحوش منذ زمن بعيد ولا يعود منها إلا من كان حذرا'.split(
    ' ',
  ),
  he: 'במעמקי המבוך האפל מחפש ההרפתקן האמיץ את הקמע העתיק אשר המפלצות שומרות עליו מזה זמן רב ורק מי שנזהר מצליח לחזור משם בשלום'.split(
    ' ',
  ),
};

const MARKS: Readonly<Record<'ar' | 'he', Readonly<Record<string, string>>>> = {
  ar: { ',': '،', ';': '؛', '?': '؟' },
  he: {},
};

const files = import.meta.glob<unknown>('/src/**/i18n/en.ts', { eager: true, import: 'en' });

function replaced(text: string, code: 'ar' | 'he'): string {
  const words = WORDS[code];
  // 从哪个词开始由原文定，不同的词条读起来不一样。
  let at = text.length;
  return text.replaceAll(/\{\w+\}|[A-Za-z][A-Za-z']*|[,;?]/g, (part) => {
    if (part.startsWith('{')) {
      return part;
    }
    const mark = /^[A-Za-z]/.test(part) ? undefined : (MARKS[code][part] ?? part);
    if (mark !== undefined) {
      return mark;
    }
    at += 1;
    return words[at % words.length] ?? '';
  });
}

function walk(node: unknown, code: 'ar' | 'he'): unknown {
  if (typeof node === 'string') {
    return replaced(node, code);
  }
  return Object.fromEntries(
    Object.entries(node ?? {}).map(([key, value]: [string, unknown]) => [key, walk(value, code)]),
  );
}

export function longMessages(code: 'ar' | 'he'): Messages {
  return Object.fromEntries(
    Object.entries(files).map(([file, table]) => [
      file.slice('/src/'.length, -'/i18n/en.ts'.length),
      walk(table, code),
    ]),
  );
}
