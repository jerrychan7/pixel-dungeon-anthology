// 图标、标题、正文、一列按钮。一个组件对应原版的这些窗口：
// 对应 [WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WndQuest)、[WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#WndSadGhost)、
// 对应 [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#WndWandmaker)、[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp)、
// 对应 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay)、[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect)、
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem)、[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance)、
// 对应 [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#WndOptions)、[WndMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndMessage.java#WndMessage)、
// 对应 [WndTitledMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTitledMessage.java#WndTitledMessage)。
// 1.9.2a 的改动见 [WndImp.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp)：小恶魔的窗口改成任务窗口的样子。
// 能不能关由打开窗口的地方决定；「先收起再回答」由 window-stack.ts 做，这里只发回调。
// 对应 [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#onSelect)、[WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#onSelect)。

import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { type SizedAs, WindowSize } from './WindowSize';
import './windows.css';

export interface WndDialogProps {
  /** 怪物或物品的图，由打开窗口的地方画好；物品图用 ItemIcon，发光才会闪 */
  readonly icon?: JSX.Element;
  /** 原版是 WndQuest 一类或 WndError 时写，横屏的窗口比别的问题宽 */
  readonly from?: 'WndQuest' | 'WndError';
  /** 空字符串时不留标题的位置 */
  readonly title: string;
  readonly titleTone?: 'degraded' | 'upgraded' | 'broken' | undefined;
  readonly text: string;
  /** 正文那一段的 id，给窗口的 describedBy 用 */
  readonly textId?: string;
  /** 配重石的问题有图标，正文也用大字 */
  readonly largeText?: boolean | undefined;
  readonly options?: readonly { readonly label: string; readonly enabled: boolean }[];
  readonly onOption?: (index: number) => void;
}

/** 原版这个问题的正文是不是字号 8：没有图标、有标题的是 WndOptions；配重石的另外标明。 */
export function largeText(props: {
  readonly title: string;
  readonly icon?: unknown;
  readonly largeText?: boolean | undefined;
}): boolean {
  return props.largeText === true || (props.title !== '' && props.icon === undefined);
}

// 没有图标、没有标题的是原版的 WndMessage。
const sizedAs = (props: WndDialogProps): SizedAs =>
  props.from ?? (props.title === '' && props.icon === undefined ? 'WndMessage' : 'WndOptions');

export function WndDialog(props: WndDialogProps) {
  return (
    <>
      <WindowSize of={sizedAs(props)} />
      <Show when={props.title !== ''}>
        <IconTitle icon={props.icon} title={props.title} tone={props.titleTone} />
      </Show>
      <Show when={props.text !== ''}>
        {/* 没有图标、有标题的是原版的 WndOptions，它的正文大两号。 */}
        <HighlightedText id={props.textId} text={props.text} large={largeText(props)} />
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
