// 图标、标题、正文、一列按钮。一个组件对应原版的这些窗口：
// [WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WndQuest)、[WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#WndSadGhost)、
// [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#WndWandmaker)、[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp)、
// [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay)、[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect)、
// [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem)、[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance)、
// [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#WndOptions)、[WndMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndMessage.java#WndMessage)、
// [WndTitledMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTitledMessage.java#WndTitledMessage)。
// 能不能关由打开窗口的地方决定；「先收起再回答」由 window-stack.ts 做，这里只发回调。

import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import './windows.css';

export interface WndDialogProps {
  /** 怪物或物品的图，由打开窗口的地方画好；物品图用 ItemIcon，发光才会闪 */
  readonly icon?: JSX.Element;
  /** 空字符串时不留标题的位置 */
  readonly title: string;
  readonly titleTone?: 'degraded' | 'upgraded' | 'broken' | undefined;
  readonly text: string;
  readonly options?: readonly { readonly label: string; readonly enabled: boolean }[];
  readonly onOption?: (index: number) => void;
}

export function WndDialog(props: WndDialogProps) {
  return (
    <>
      <Show when={props.title !== ''}>
        <IconTitle icon={props.icon} title={props.title} tone={props.titleTone} />
      </Show>
      <Show when={props.text !== ''}>
        <HighlightedText text={props.text} />
      </Show>
      <For each={props.options ?? []}>
        {(option, index) => (
          <Button
            disabled={!option.enabled}
            onClick={() => {
              props.onOption?.(index());
            }}
          >
            {option.label}
          </Button>
        )}
      </For>
    </>
  );
}
