// 把 game-session.ts 给的窗口数据画成窗口，和把地牢界面层接到它上面。
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith,onSelect)
// 里两格放什么、重铸按钮能不能点的部分。

import type { JSX } from '@solidjs/web';
import type { ItemView } from '@logic/queries/item-view';
import { createSignal, onSettled } from 'solid-js';
import type { Session, WindowData } from './game-session';
import { Hud } from './hud/Hud';
import type { HudState } from './hud/hud-state';
import { MobPortrait } from './hud/MobPortrait';
import type { SheetSize } from './hud/mob-frame';
import { ItemIcon } from './widgets/ItemIcon';
import { WndBag } from './windows/WndBag';
import { WndBlacksmith } from './windows/WndBlacksmith';
import { WndChallenges } from './windows/WndChallenges';
import { WndDialog } from './windows/WndDialog';
import { WndGame } from './windows/WndGame';
import { WndItem } from './windows/WndItem';
import { WndStory } from './windows/WndStory';
import './widgets/widgets.css';

export type WindowContent = () => JSX.Element;

type DataOf<K extends WindowData['kind']> = Extract<WindowData, { readonly kind: K }>;

function Reforge(props: { data: DataOf<'blacksmith'> }) {
  const [first, setFirst] = createSignal<ItemView | null>(null);
  const [second, setSecond] = createSignal<ItemView | null>(null);
  const [ready, setReady] = createSignal(false);
  const pick = (slot: 0 | 1) => {
    props.data.pick((item) => {
      const a = slot === 0 ? item : first();
      const b = slot === 1 ? item : second();
      (slot === 0 ? setFirst : setSecond)(() => item);
      setReady(a !== null && b !== null && props.data.verify(a.ref, b.ref));
    });
  };
  return (
    <WndBlacksmith
      first={first()}
      second={second()}
      canReforge={ready()}
      onPick={pick}
      onReforge={() => {
        const a = first();
        const b = second();
        if (a !== null && b !== null) {
          props.data.reforge(a.ref, b.ref);
        }
      }}
    />
  );
}

function dialog(data: DataOf<'dialog'>): JSX.Element {
  const { question } = data;
  const { icon } = question;
  return (
    <WndDialog
      icon={icon !== null && 'item' in icon ? <ItemIcon look={icon.item} /> : undefined}
      title={question.title}
      titleTone={question.titleTone}
      text={question.text}
      options={question.options}
      onOption={data.onOption}
    />
  );
}

export function windowContent(data: WindowData): WindowContent {
  switch (data.kind) {
    case 'dialog':
      return () => dialog(data);
    case 'bag':
      return () => (
        <WndBag
          view={data.view}
          title={data.title}
          initialBag={data.initialBag}
          wide={data.wide}
          isSelectable={data.isSelectable}
          goldSelectable={data.goldSelectable}
          onItem={data.onItem}
          onGold={data.onGold}
          {...(data.onLongPress === undefined ? {} : { onLongPress: data.onLongPress })}
          onBagChange={data.onBagChange}
        />
      );
    case 'item':
      return () => (
        <WndItem
          details={data.details}
          {...(data.onAction === undefined ? {} : { onAction: data.onAction })}
        />
      );
    case 'blacksmith':
      return () => <Reforge data={data} />;
    case 'menu':
      return () => (
        <WndGame
          heroClass={data.heroClass}
          challenged={data.challenged}
          alive={data.alive}
          onChallenges={data.onChallenges}
          onRestart={data.onRestart}
          onMainMenu={data.onMainMenu}
          onReturn={data.onReturn}
        />
      );
    case 'challenges':
      return () => <WndChallenges checked={data.checked} />;
    case 'message':
      return () => <WndDialog title="" text={data.text} />;
    case 'story':
      return () => <WndStory text={data.text} delayed onClose={data.onClose} />;
  }
}

// 还没有的窗口和页面点了不反应。
const notYet = () => {};

export function DungeonHud(props: {
  session: Session<WindowContent>;
  hud: HudState;
  /** 已经载入的图片的大小 */
  sheetSize: (name: string) => SheetSize | undefined;
}) {
  const [prompt, setPrompt] = createSignal<string | null>(null);
  onSettled(() =>
    props.session.subscribePrompt((text) => {
      setPrompt(() => text);
    }),
  );
  return (
    <Hud
      hud={props.hud}
      windows={props.session.stack}
      prompt={prompt()}
      onPromptClose={() => {
        props.session.closePrompt();
      }}
      onHero={notYet}
      onMenu={() => {
        props.session.openMenu();
      }}
      onCatalogue={notYet}
      onExamine={notYet}
      onInventory={() => {
        props.session.openBag();
      }}
      onSelectQuickslot={(slot) => {
        props.session.selectQuickslot(slot);
      }}
      portrait={(look) => <MobPortrait kind={look.kind} sheetSize={props.sheetSize} />}
      onRestart={() => {
        props.session.restart();
      }}
    />
  );
}
