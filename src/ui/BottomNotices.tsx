// 页面上的提示，一次只显示最要紧的一条，关掉以后出现下一条。新写的。
// 次序：存档失败、离开地牢带回的话、语言没载到、有新版本（这一条没有关掉的按钮，排在最后）。
// 平时在页面底部；地牢里放在状态栏下面，底部的工具栏和右下的攻击按钮才点得到，见 styles.css。
// 提示占的高度写在根元素的 --notices-height 上，标题页把这一段让出来，下排的按钮不被盖住，见
// pages/pages.css。提示的高度随语言、屏幕宽度和有没有界面字体变，所以要量，不能在样式里写一个数。
// 每一条的样子见 widgets/Notice.tsx。

import { onSettled, Show } from 'solid-js';
import { t } from './i18n';
import { LanguageNotice } from './LanguageNotice';
import { reloadPage } from './language-session';
import { Button } from './widgets/Button';
import { Notice } from './widgets/Notice';

export function BottomNotices(props: {
  /** 标题和菜单页的测试局标识；进地牢后由地牢页自己显示。 */
  trialLabel?: string;
  /** 离开地牢带回来的一句话，空字符串表示没有。 */
  notice: string;
  saveWarning: boolean;
  /** 写失败是因为浏览器存储空间不够。 */
  saveFull?: boolean;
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

  const noticeShown = () => !props.saveWarning && props.notice !== '';
  const languageWaits = () => props.saveWarning || props.notice !== '';
  const updateShown = () =>
    props.updateReady === true && !languageWaits() && props.languageFailed === null;

  return (
    <div
      class="bottom-notices"
      ref={(div) => {
        element = div;
      }}
    >
      <Notice role="status" shown={updateShown()} text={t('App.newVersion')}>
        <Button
          onClick={() => {
            void reloadPage();
          }}
        >
          {t('App.update')}
        </Button>
      </Notice>
      <Notice role="alert" shown={noticeShown()} text={props.notice}>
        <Button onClick={props.onCloseNotice}>{t('App.close')}</Button>
      </Notice>
      <Notice
        role="alert"
        shown={props.saveWarning}
        text={props.saveFull === true ? t('App.saveFull') : t('App.saveFailed')}
      >
        <Button onClick={props.onCloseSaveWarning}>{t('App.close')}</Button>
      </Notice>
      <LanguageNotice
        name={props.languageFailed}
        waiting={languageWaits()}
        onClose={props.onCloseLanguage}
      />
      <Show when={props.trialLabel}>{(label) => <p class="pd-trial-notice">{label()}</p>}</Show>
    </div>
  );
}
