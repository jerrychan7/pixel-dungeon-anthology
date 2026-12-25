// 指到一个条目、一页的链接。

import { LANGUAGES } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { anchorOf } from '../core/anchors';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { usePage } from '../core/page-context';
import { type PageId, pageLanguage } from '../core/pages';
import type { EntryId } from '../core/types';

// 链到别的语言的页面时，在链接后面注明是哪种语言。
function OtherLanguage(props: { page: PageId }) {
  const { language } = usePage();
  const other = pageLanguage(props.page, language);
  return (
    other !== language && (
      <>
        {' ('}
        <span lang={other}>{LANGUAGES[other].name}</span>)
      </>
    )
  );
}

/** 指到一个条目的链接，不写内容时用它的名字。编号不在锚点表里时抛错。 */
export function EntryLink(props: { id: EntryId; children?: JSX.Element }) {
  const from = usePage();
  const target = anchorOf(props.id);
  const url = target.page === from.page ? '' : from.urlOf(target.page);
  return (
    <>
      <a href={`${url}#${target.anchor}`}>{props.children ?? from.title(props.id)}</a>
      <OtherLanguage page={target.page} />
    </>
  );
}

/** 指到一种状态的链接，name 是状态的类名，例如 Burning。 */
export function StatusLink(props: { name: string }) {
  return <EntryLink id={`actors.buffs.${props.name}`} />;
}

/**
 * 指到一页的链接，不写内容时用那一页的名字。那一页没有当前语言时指到退回的语言并注明。给了 anchor 时
 * 指到那一页的那一节（条目或带锚点的小标题）；那一页没有这个锚点时生成整站失败。
 */
export function PageLink(props: { page: PageId; anchor?: string; children?: JSX.Element }) {
  const from = usePage();
  const name = (): string =>
    draftText(common[`page.${props.page === '' ? 'home' : props.page}`], from.language);
  const hash = props.anchor === undefined ? '' : `#${props.anchor}`;
  const url = props.anchor !== undefined && props.page === from.page ? '' : from.urlOf(props.page);
  return (
    <>
      <a href={`${url}${hash}`}>{props.children ?? name()}</a>
      <OtherLanguage page={props.page} />
    </>
  );
}
