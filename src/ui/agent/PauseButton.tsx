// 地牢里常显的「暂停 / 继续」按钮。继续只认真人点击（isTrusted）。全新编写。

import { playClick } from '../widgets/click';
import { t } from './i18n';
import './agent.css';

export interface PauseButtonProps {
  readonly paused: boolean;
  readonly onChange: (paused: boolean) => void;
}

export function PauseButton(props: PauseButtonProps) {
  return (
    <button
      type="button"
      class={['pd-pause', { 'pd-paused': props.paused }]}
      onClick={(event: MouseEvent) => {
        // 脚本调 click() 派发的事件 isTrusted 是假：暂停可以，解除暂停不行。
        if (props.paused && !event.isTrusted) {
          return;
        }
        playClick();
        props.onChange(!props.paused);
      }}
    >
      {props.paused ? t('Agent.resume') : t('Agent.pause')}
    </button>
  );
}
