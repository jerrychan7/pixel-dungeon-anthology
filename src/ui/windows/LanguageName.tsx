// 一种语言的名字，用语言名字自己的小字体画。语言列表和设置里的语言按钮用。新写的。

import { LANGUAGES, type LanguageCode, shownName } from '@shared/languages';
import { languageLabel } from './language-label';

export function LanguageName(props: { code: LanguageCode; percent: number }) {
  return (
    <bdi class="pd-language-name" lang={props.code}>
      {languageLabel(props.code, props.percent, {
        ...LANGUAGES[props.code],
        name: shownName(props.code),
      })}
    </bdi>
  );
}

/** 画出来的字和名字不一样时（阿拉伯语用展示形式），给读屏软件念的名字；一样时不用给。 */
export function spokenName(code: LanguageCode, percent: number): string | undefined {
  return shownName(code) === LANGUAGES[code].name ? undefined : languageLabel(code, percent);
}
