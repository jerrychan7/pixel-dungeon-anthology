// 页面上的提示，从上到下排，同时出现时都看得见，每一条都能关掉。新写的。
// 平时在页面底部；地牢里放在状态栏下面，底部的工具栏和右下的攻击按钮才点得到，见 styles.css。
// 提示占的高度写在根元素的 --notices-height 上，标题页把这一段让出来，下排的按钮不被盖住，见
// pages/pages.css。提示的高度随语言、屏幕宽度和有没有界面字体变，所以要量，不能在样式里写一个数。
// 每一条的样子见 widgets/Notice.tsx。

import { onSettled } from 'solid-js';
import { t } from './i18n';
import { LanguageNotice } from './LanguageNotice';
import { reloadPage } from './language-session';
import { Button } from './widgets/Button';
import { Notice } from './widgets/Notice';

export function BottomNotices(props: {
  /** 离开地牢带回来的一句话，空字符串表示没有。 */
  notice: string;
  saveWarning: boolean;
  /** 没载到的语言自己的名字；null 表示不用提示。 */
  languageFailed: string | null;
  onCloseLanguage: () => void;
  onCloseNotice: () => void;
  /** 关掉只收起这一次；以后再写失败，调用方重新把 saveWarning 设成 true。 */
  onCloseSaveWarning: () => void;
  /** 新版本已经存好。只在标题页给 true：玩到一半不打扰。 */
  updateReady?: boolean;
}) {
  let element: HTMLDivElement;
  onSettled(() => {
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--notices-height', `${element.getBoundingClientRect().height}px`);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--notices-height');
    };
  });

  return (
    <div
      class="bottom-notices"
      ref={(div) => {
        element = div;
      }}
    >
      <Notice role="status" shown={props.updateReady === true} text={t('App.newVersion')}>
        <Button
          onClick={() => {
            void reloadPage();
          }}
        >
          {t('App.update')}
        </Button>
      </Notice>
      <Notice role="alert" shown={props.notice !== ''} text={props.notice}>
        <Button onClick={props.onCloseNotice}>{t('App.close')}</Button>
      </Notice>
      <Notice role="alert" shown={props.saveWarning} text={t('App.saveFailed')}>
        <Button onClick={props.onCloseSaveWarning}>{t('App.close')}</Button>
      </Notice>
      <LanguageNotice name={props.languageFailed} onClose={props.onCloseLanguage} />
    </div>
  );
}
