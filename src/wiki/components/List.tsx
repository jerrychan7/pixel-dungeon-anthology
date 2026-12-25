// 几样东西写成列表，或者连成一行。

import type { LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { EntryLink } from './links';

/** 项目列表，一项一行。 */
export function List(props: { items: readonly JSX.Element[] }) {
  return (
    <ul>
      {props.items.map((item) => (
        <li>{item}</li>
      ))}
    </ul>
  );
}

/** 几样东西写在一行里，中间用 separator 隔开。 */
export function joined(items: readonly JSX.Element[], separator: string): JSX.Element {
  return items.map((item, i) => (i === 0 ? item : [separator, item]));
}

export interface Marks {
  /** 几个名字之间。 */
  readonly comma: string;
  readonly colon: string;
  readonly semicolon: string;
  /** 一对括号，前半个带着它前面的空格。 */
  readonly brackets: readonly [open: string, close: string];
  /** 两个句子之间。不用空格的语言是空串。 */
  readonly space: string;
}

/**
 * 把名字、数连成一行用的标点，每种语言在词条里写自己的。繁体中文没译这几条时：traditional 为真的页面
 * （状态页和其他物品页一直是这样）用简体中文的全角标点，别的页面和英文一样。见
 * docs/operations/writing-wiki.md 的「用组件写页面」。
 */
export function marksOf(language: LanguageCode, traditional = false): Marks {
  const untranslated = common['marks.comma'][language] === undefined;
  const source = traditional && language === 'zh-Hant' && untranslated ? 'zh-Hans' : language;
  const mark = (key: 'comma' | 'colon' | 'semicolon' | 'open' | 'close' | 'space'): string =>
    draftText(common[`marks.${key}`], source);
  return {
    comma: mark('comma'),
    colon: mark('colon'),
    semicolon: mark('semicolon'),
    brackets: [mark('open'), mark('close')],
    space: mark('space'),
  };
}

/** 几个名字连成一行，按语言用顿号或逗号隔开。traditional 见 marksOf。 */
export function Names(props: { items: readonly JSX.Element[]; traditional?: boolean }) {
  return joined(props.items, marksOf(usePage().language, props.traditional).comma);
}

/** 指到几个条目的链接连成一行。traditional 见 marksOf。 */
export function EntryLinks(props: { ids: readonly EntryId[]; traditional?: boolean }) {
  return (
    <Names
      items={props.ids.map((id) => (
        <EntryLink id={id} />
      ))}
      traditional={props.traditional}
    />
  );
}
