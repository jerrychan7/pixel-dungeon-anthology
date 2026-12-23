// 页面底部的提示，从上到下排，同时出现时都看得见。新写的。

import { t } from './i18n';
import { LanguageNotice } from './LanguageNotice';

export function BottomNotices(props: {
  /** 离开地牢带回来的一句话，空字符串表示没有。 */
  notice: string;
  saveWarning: boolean;
  /** 没载到的语言自己的名字；null 表示不用提示。 */
  languageFailed: string | null;
  onCloseLanguage: () => void;
}) {
  return (
    <div class="bottom-notices">
      <p class="save-warning" role="alert" hidden={props.notice === ''}>
        {props.notice}
      </p>
      <p class="save-warning" role="alert" hidden={!props.saveWarning}>
        {t('App.saveFailed')}
      </p>
      <LanguageNotice name={props.languageFailed} onClose={props.onCloseLanguage} />
    </div>
  );
}
