// 把 game-session.ts 给的窗口数据画成窗口，和把地牢界面层接到它上面。
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith,itemSelector)
// 里两格放什么、重铸按钮能不能点的部分。
// 查看怪物时的图。
// 对应 [WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#MobTitle)。
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#btnPressed,itemSelector)。

import type { JSX } from '@solidjs/web';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { CharLook } from '@logic/GameEvent';
import type { ItemView } from '@logic/queries/item-view';
import { createSignal, onSettled } from 'solid-js';
import { appSettings } from './app-settings';
import { fitPageScale } from './page-scale';
import type { Session, WindowData } from './game-session';
import { Hud } from './hud/Hud';
import type { HudState } from './hud/hud-state';
import { MobPortrait } from './hud/MobPortrait';
import type { SheetSize } from './hud/mob-frame';
import { ItemIcon } from './widgets/ItemIcon';
import { WndBag } from './windows/WndBag';
import { WndBlacksmith } from './windows/WndBlacksmith';
import { WndCatalogus } from './windows/WndCatalogus';
import { WndChallenges } from './windows/WndChallenges';
import { WndDialog } from './windows/WndDialog';
import { WndGame } from './windows/WndGame';
import { WndHero } from './windows/WndHero';
import { WndInfoCell } from './windows/WndInfoCell';
import { WndInfoItem } from './windows/WndInfoItem';
import { WndInfoMob } from './windows/WndInfoMob';
import { WndInfoPlant } from './windows/WndInfoPlant';
import { WndItem } from './windows/WndItem';
import { WndJournal } from './windows/WndJournal';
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
      icon={portraitOf(props.data.question.char)}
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

// 窗口标题左边的角色或物品的图。
function dialogIcon(icon: DataOf<'dialog'>['question']['icon']): JSX.Element {
  if (icon === null) {
    return undefined;
  }
  return 'item' in icon ? <ItemIcon look={icon.item} /> : portraitOf(icon.char);
}

function dialog(data: DataOf<'dialog'>): JSX.Element {
  const { question } = data;
  return (
    <WndDialog
      icon={dialogIcon(question.icon)}
      // 带角色图的问题只有任务角色问，原版都是 WndQuest 一类。
      from={question.icon !== null && 'char' in question.icon ? 'WndQuest' : undefined}
      title={question.title}
      titleTone={question.titleTone}
      text={question.text}
      largeText={question.largeText}
      options={question.options}
      onOption={data.onOption}
    />
  );
}

// 查看怪物和对话的窗口也要图片大小。窗口内容的函数在页面建起来以前就交给了会话，建界面层时记下来。
let loadedSheetSize: (name: string) => SheetSize | undefined = () => undefined;
// 查看镜像分身时画英雄职业的图，职业同样在建界面层时记下来。
let currentHeroClass: () => HeroClass = () => 'WARRIOR';

function portraitOf(look: CharLook): JSX.Element {
  return <MobPortrait look={look} heroClass={currentHeroClass()} sheetSize={loadedSheetSize} />;
}

const INFO_KINDS = [
  'hero',
  'catalogue',
  'journal',
  'cellInfo',
  'mobInfo',
  'plantInfo',
  'itemInfo',
] as const;

type InfoData = DataOf<(typeof INFO_KINDS)[number]>;

const isInfo = (data: WindowData): data is InfoData =>
  INFO_KINDS.some((kind) => kind === data.kind);

function infoContent(data: InfoData): WindowContent {
  switch (data.kind) {
    case 'hero':
      return () => (
        <WndHero
          sheet={data.sheet}
          buffs={data.buffs}
          onCatalogue={data.onCatalogue}
          onJournal={data.onJournal}
        />
      );
    case 'catalogue':
      return () => (
        <WndCatalogus potions={data.potions} scrolls={data.scrolls} onSelect={data.onSelect} />
      );
    case 'journal':
      return () => <WndJournal entries={data.entries} />;
    case 'cellInfo':
      return () => <WndInfoCell view={data.view} />;
    case 'mobInfo':
      return () => <WndInfoMob view={data.view} icon={portraitOf(data.view.look)} />;
    case 'plantInfo':
      return () => (
        <WndInfoPlant
          image={data.view.image}
          title={data.view.title}
          text={data.view.text}
          subject={data.view.subject}
        />
      );
    case 'itemInfo':
      return () => (
        <WndInfoItem
          look={data.look}
          title={data.title}
          titleTone={data.titleTone}
          text={data.text}
          subject={data.subject}
        />
      );
  }
}

export function windowContent(data: WindowData): WindowContent {
  if (isInfo(data)) {
    return infoContent(data);
  }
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
          onRankings={data.onRankings}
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

export function DungeonHud(props: {
  session: Session<WindowContent>;
  hud: HudState;
  /** 已经载入的图片的大小 */
  sheetSize: (name: string) => SheetSize | undefined;
}) {
  loadedSheetSize = (name) => props.sheetSize(name);
  currentHeroClass = () => props.hud.view().heroClass;
  const [prompt, setPrompt] = createSignal<string | null>(null);
  onSettled(() =>
    props.session.subscribePrompt((text) => {
      setPrompt(() => text);
    }),
  );
  // 改了窗口大小或者转了屏幕，画面会换默认倍数，界面的像素要跟着换。
  // 不换的话，窄屏上状态栏右边的层数、钥匙和菜单按钮会挤在一起。
  onSettled(() => {
    const fit = () => {
      fitPageScale(appSettings.scaleUp());
    };
    window.addEventListener('resize', fit);
    return () => {
      window.removeEventListener('resize', fit);
    };
  });
  return (
    <Hud
      hud={props.hud}
      prompt={prompt()}
      onPromptClose={() => {
        props.session.closePrompt();
      }}
      onHero={() => {
        props.session.openHero();
      }}
      onMenu={() => {
        props.session.openMenu();
      }}
      onCatalogue={() => {
        props.session.openCatalogue();
      }}
      onExamine={() => {
        props.session.examine();
      }}
      // 背包按钮固定打开主背包，只有菜单键接着看上次的包。
      // 原版见 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:98-101)。
      onInventory={() => {
        props.session.openBag('backpack');
      }}
      onSelectQuickslot={(slot) => {
        props.session.selectQuickslot(slot);
      }}
      portrait={(look) => (
        <MobPortrait look={look} heroClass={currentHeroClass()} sheetSize={props.sheetSize} />
      )}
      onRestart={() => {
        props.session.restart();
      }}
    />
  );
}
