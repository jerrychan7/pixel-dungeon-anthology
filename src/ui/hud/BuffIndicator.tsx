// 对应 [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#SIZE,texture,film,icons,ch,BuffIndicator,createChildren,layout)。
// 消失的图标原地放大淡出，哪些消失了由 fadedBuffs 算。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import type { BuffView } from '@logic/queries/hud';
import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';
import type { BuffSlot } from './hud-data';
import './hud.css';

const rect = (icon: number) => gridRect(Assets.BUFFS_SMALL, 7, icon);

export function BuffIndicator(props: { buffs: readonly BuffView[]; faded?: readonly BuffSlot[] }) {
  return (
    <div class="pd-buffs">
      <For each={props.buffs}>{(buff) => <Icon rect={rect(buff.icon)} label={buff.name} />}</For>
      <For each={props.faded ?? []}>
        {(slot) => (
          <span class="pd-buff-faded" style={{ '--index': String(slot.index) }}>
            <Icon rect={rect(slot.buff.icon)} />
          </span>
        )}
      </For>
    </div>
  );
}
