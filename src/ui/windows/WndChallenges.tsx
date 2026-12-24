// 对应 [WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#WndChallenges,TITLE,editable,boxes,onBackPressed)。
// 原版关窗口时合成一个数存进设置；这里每次勾选都把新的数交出去，什么时候存由打开窗口的地方定。

import { t } from '@ui/windows/i18n';
import { Challenges } from '@content/Challenges';
import { createSignal, For } from 'solid-js';
import { Checkbox } from '../widgets/Checkbox';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndChallenges(props: {
  checked: number;
  /** 不给时只读 */
  onChange?: (checked: number) => void;
}) {
  const [checked, setChecked] = createSignal(props.checked);
  return (
    <>
      <WindowSize of="WndChallenges" />
      <h2 class="pd-title pd-centered">{t('WndChallenges.title')}</h2>
      <div class="pd-list">
        <For each={Challenges.NAMES}>
          {(name, index) => {
            const mask = () => Challenges.MASKS[index()] ?? 0;
            return (
              <Checkbox
                label={name}
                checked={(checked() & mask()) !== 0}
                disabled={props.onChange === undefined}
                onChange={(on) => {
                  const next = on ? checked() | mask() : checked() & ~mask();
                  setChecked(next);
                  props.onChange?.(next);
                }}
              />
            );
          }}
        </For>
      </div>
    </>
  );
}
