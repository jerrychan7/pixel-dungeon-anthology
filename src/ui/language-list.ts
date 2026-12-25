// 语言列表里的内容：每种语言按钮上的名字和星号、读屏软件用的属性、列表最后解释星号的那一句。当前语言
// 的 aria-current 由各页面自己标。样式（包括当前语言的颜色和列数怎样随宽度变）在 language-list.css。
// 首页和游戏的语言列表都用这一份。
// 这里只用 DOM，不用 Solid：首页的脚本不带 Solid，单是 Solid 运行时就有压缩后十几 KB。按钮本身由各页面
// 自己建，游戏里的按钮按下时出声、换语言时转忙的图标，首页的没有。新写的。

import { LANGUAGES, type LanguageCode, shownName } from '@shared/languages';
import { isUnreviewed, languageLabel } from './windows/language-label';
import './language-list.css';

/** 按钮上的属性。没有的项不写。 */
export interface LanguageAttributes {
  /** 读屏软件念按钮的名称时按这种语言念。 */
  readonly lang: LanguageCode;
  /** 画出来的字和名字不一样时（阿拉伯语用展示形式），给读屏软件念的名字。 */
  readonly label: string | undefined;
  /** 星号的解释那一句的 id。 */
  readonly describedBy: string | undefined;
}

/** percent 是这种语言译了百分之几，不给时只写名字。noteId 是 languageNote 的 id。 */
export function languageAttributes(
  code: LanguageCode,
  noteId: string,
  percent?: number,
): LanguageAttributes {
  const { name } = LANGUAGES[code];
  return {
    lang: code,
    label:
      shownName(code) === name
        ? undefined
        : percent === undefined
          ? name
          : languageLabel(code, percent),
    describedBy: isUnreviewed(code) ? noteId : undefined,
  };
}

function starSpan(): HTMLSpanElement {
  const star = document.createElement('span');
  // 读屏软件不念星号，念按钮的说明，也就是列表最后那一句。
  star.setAttribute('aria-hidden', 'true');
  return star;
}

/** 按钮里的内容：用语言名字的小字体画的名字，没有母语者审校过的后面跟一个星号。 */
export function languageContent(code: LanguageCode, percent?: number): Node[] {
  const name = document.createElement('bdi');
  name.className = 'pd-language-name';
  name.lang = code;
  name.textContent =
    percent === undefined
      ? shownName(code)
      : languageLabel(code, percent, { ...LANGUAGES[code], name: shownName(code) });
  if (!isUnreviewed(code)) {
    return [name];
  }
  // 星号放在 <bdi> 外面，跟着界面的方向排在名字后面。U+2060 让它不单独换到下一行。
  const star = starSpan();
  star.className = 'pd-language-name';
  star.textContent = '\u2060*';
  return [name, star];
}

/** 列表最后解释星号的一句。text 是当前界面语言的那一句。 */
export function languageNote(id: string, text: string): HTMLParagraphElement {
  const note = document.createElement('p');
  note.className = 'pd-languages-note';
  note.id = id;
  const star = starSpan();
  star.textContent = '* ';
  note.append(star, text);
  return note;
}
