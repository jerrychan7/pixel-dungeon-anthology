// 几样东西写成列表，或者连成一行。

import type { LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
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
}

const CHINESE: Marks = { comma: '、', colon: '：', semicolon: '；', brackets: ['（', '）'] };
const OTHERS: Marks = { comma: ', ', colon: ': ', semicolon: '; ', brackets: [' (', ')'] };

/**
 * 把名字、数连成一行用的标点：中文用全角的。繁体页的草稿还是英文，所以平常只有简体中文用；
 * traditional 为真时繁体中文也用，状态页和其他物品页一直是这样。见
 * docs/operations/writing-wiki.md 的「用组件写页面」。
 */
export function marksOf(language: LanguageCode, traditional = false): Marks {
  const chinese = traditional ? language.startsWith('zh') : language === 'zh-Hans';
  return chinese ? CHINESE : OTHERS;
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
