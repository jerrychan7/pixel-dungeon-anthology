// 页面上的提示，从上到下排，同时出现时都看得见，每一条都能关掉。新写的。
// 平时在页面底部；地牢里放在状态栏下面，底部的工具栏和右下的攻击按钮才点得到，见 styles.css。
// 提示占的高度写在根元素的 --notices-height 上，标题页把这一段让出来，下排的按钮不被盖住，见
// pages/pages.css。提示用系统字体，折成几行随操作系统变，所以要量，不能在样式里写一个数。

import { onSettled, Show } from 'solid-js';
import { t } from './i18n';
import { LanguageNotice } from './LanguageNotice';
import { reloadPage } from './language-session';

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
      {/* 容器一直在，读屏软件才会播报后加进来的字。 */}
      <div role="status">
        <Show when={props.updateReady}>
          <p class="save-warning">
            {t('App.newVersion')}{' '}
            <button
              type="button"
              onClick={() => {
                void reloadPage();
              }}
            >
              {t('App.update')}
            </button>
          </p>
        </Show>
      </div>
      <p class="save-warning" role="alert" hidden={props.notice === ''}>
        {props.notice}{' '}
        <button type="button" onClick={props.onCloseNotice}>
          {t('App.close')}
        </button>
      </p>
      <p class="save-warning" role="alert" hidden={!props.saveWarning}>
        {t('App.saveFailed')}{' '}
        <button type="button" onClick={props.onCloseSaveWarning}>
          {t('App.close')}
        </button>
      </p>
      <LanguageNotice name={props.languageFailed} onClose={props.onCloseLanguage} />
    </div>
  );
}
