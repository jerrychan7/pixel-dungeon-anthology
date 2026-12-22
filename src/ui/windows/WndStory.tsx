// 对应 [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#WndStory,tf,delay,update)。羊皮纸外框（打开时 frame 给 'scroll'），点哪里都关。
// 章节文字由打开窗口的地方给。

import { onSettled } from 'solid-js';
import { HighlightedText } from '../widgets/HighlightedText';
import './windows.css';

export function WndStory(props: {
  text: string;
  /** 进入新一章时先藏 0.6 秒，等画面淡入；介绍页不藏 */
  delayed?: boolean;
  onClose: () => void;
}) {
  let button: HTMLButtonElement | undefined;

  onSettled(() => {
    // 点击听在外框上：按钮盖不到羊皮纸的边框。按钮的点击和回车也会冒泡到这里。
    const frame = button?.closest('.pd-window-frame');
    const close = () => {
      props.onClose();
    };
    // 延迟出现时打开那一刻按钮还看不见，接不到焦点，等外框出现后再给。
    const focus = () => {
      button?.focus();
    };
    frame?.addEventListener('click', close);
    frame?.addEventListener('animationend', focus);
    return () => {
      frame?.removeEventListener('click', close);
      frame?.removeEventListener('animationend', focus);
    };
  });

  return (
    <button
      type="button"
      class={['pd-story', { 'pd-story-delayed': props.delayed === true }]}
      autofocus
      ref={(element) => {
        button = element;
      }}
    >
      <HighlightedText text={props.text} />
    </button>
  );
}
