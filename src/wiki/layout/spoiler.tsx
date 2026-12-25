// 含剧透的页面：读者选“显示内容”以前只看到标题、提示和两个选择。新写的。
//
// 内容一直写在 HTML 里，用样式不显示。不用 <details>：地址带锚点或用浏览器的页内查找时，一些浏览器会
// 自己把它展开，读者还没选就看到了内容。
// - 没有脚本时“显示内容”是一个复选框，勾上由样式显示内容。
// - 有脚本时换成按钮，并记住选过的页面，见 spoiler-inline.js。
// 不显示内容的样式写在页面里，样式表没有载入时内容也不会露出来。

import { readFileSync } from 'node:fs';
import type { LanguageCode } from '@shared/languages';
import { gameKey } from '@shared/storage-names';
import type { JSX } from '@solidjs/web';
import { draftText } from '../core/draft-format';
import { scriptCode } from '../core/markup';
import { GAME, type PageId } from '../core/pages';
import { draft } from './draft';

const SCRIPT = scriptCode(readFileSync(new URL('./spoiler-inline.js', import.meta.url), 'utf8'));

const STYLE = `
.spoiler-content { display: none; }
.spoiler[data-shown] > .spoiler-content, .spoiler-check:checked ~ .spoiler-content { display: block; }
.spoiler[data-shown] > .spoiler-notice, .spoiler-check:checked ~ .spoiler-notice { display: none; }
.spoiler [hidden] { display: none; }
.spoiler-content:focus { outline: none; }
.spoiler-check { position: absolute; opacity: 0; }
/* 没有脚本时显示内容以后复选框还能走到：得到焦点时让它看得见。 */
.spoiler-check:checked:focus-visible { position: static; opacity: 1; }
.spoiler-choices { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.spoiler label, .spoiler button {
  display: inline-block;
  font: inherit;
  cursor: pointer;
  color: var(--link);
  background: var(--shade);
  border: 2px solid var(--light);
  outline: 2px solid #000;
  padding: 0.5rem 1rem;
}
.spoiler-check:focus-visible ~ .spoiler-notice label, .spoiler button:focus-visible {
  outline: 3px solid #fff;
}
.spoiler-back { display: inline-block; padding-block: 0.5rem; }
.spoiler-remember { color: var(--muted); font-size: 0.875rem; }
.spoiler .spoiler-again { display: none; margin-block-end: 12px; font-size: 0.875rem; }
.spoiler[data-remembers] > .spoiler-content > .spoiler-again { display: inline-block; }
@media print {
  .spoiler-choices, .spoiler-remember,
  .spoiler[data-remembers] > .spoiler-content > .spoiler-again { display: none; }
}
`;

/** 放进 <head>。搜索结果和链接预览用提示的那句话，不从内容里摘。 */
export function SpoilerHead(props: { kind: string }) {
  return (
    <>
      <meta name="description" content={props.kind} />
      <style innerHTML={STYLE} />
    </>
  );
}

/** 提示、选择和被挡住的内容。内容里的东西照常写在这个标签里面。 */
export function Spoiler(props: {
  language: LanguageCode;
  page: PageId;
  /** 这一页会透露哪一类内容。 */
  kind: string;
  /** 本语言 wiki 首页的相对地址：没有上一页时“返回”去这里。 */
  homeUrl: string;
  children: JSX.Element;
}) {
  const own = (key: keyof typeof draft): string => draftText(draft[key], props.language);
  return (
    // 各语言的版本共用一个名字：在一种语言里选过，换语言不再问。
    <div class="spoiler" data-key={gameKey(GAME, `wiki-spoiler:${props.page}`)}>
      <input type="checkbox" class="spoiler-check" id="spoiler-check" autocomplete="off" />
      <div class="spoiler-notice frame">
        <p>
          <strong>{own('spoilerWarning')}</strong>
        </p>
        <p>{props.kind}</p>
        <p class="spoiler-choices">
          <label for="spoiler-check">{own('spoilerShow')}</label>
          <button type="button" class="spoiler-show" hidden>
            {own('spoilerShow')}
          </button>
          <a class="spoiler-back" href={props.homeUrl} data-back={own('spoilerBack')}>
            {own('spoilerHome')}
          </a>
        </p>
        <p class="spoiler-remember" hidden>
          {own('spoilerRemember')}
        </p>
      </div>
      <script innerHTML={`${SCRIPT};`} />
      <div class="spoiler-content" data-nosnippet>
        <button type="button" class="spoiler-again">
          {own('spoilerAgain')}
        </button>
        {props.children}
      </div>
    </div>
  );
}
