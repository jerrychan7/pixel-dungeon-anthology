// 地牢画布上面的那一层。数据和操作来自 hud-state.ts，要开窗口的地方只发回调。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#log,busy,toolbar,L208-L236) 里各部件的位置。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#prompt)、[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primary,secondary)、[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#danger,loot,resume,buffs,compass,layoutTags,tagDanger,tagLoot,tagResume)。

import type { JSX } from '@solidjs/web';
import type { CharLook } from '@logic/GameEvent';
import { Show } from 'solid-js';
import { clickOnPress } from '../widgets/click';
import { TopLayer } from '../widgets/TopLayer';
import { AttackIndicator } from './AttackIndicator';
import { BadgeBanner } from './BadgeBanner';
import { Banner } from './Banner';
import { BuffIndicator } from './BuffIndicator';
import { BusyIndicator } from './BusyIndicator';
import { Compass } from './Compass';
import { DangerIndicator } from './DangerIndicator';
import { GameLog } from './GameLog';
import { GoldIndicator } from './GoldIndicator';
import type { HudState } from './hud-state';
import { LootIndicator } from './LootIndicator';
import { PickedUpItem } from './PickedUpItem';
import { QuickSlot } from './QuickSlot';
import { ResumeButton } from './ResumeButton';
import { StatusPane } from './StatusPane';
import { Toast } from './Toast';
import { Toolbar } from './Toolbar';
import { heroIcon } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import './hud.css';

export interface HudProps {
  readonly hud: HudState;
  /** 窗口栈，横幅要盖在窗口上面 */
  readonly windows: { subscribe(listener: () => void): () => void };
  /** 选格子的提示；null 时不显示 */
  readonly prompt: string | null;
  readonly onPromptClose: () => void;
  readonly onHero: () => void;
  readonly onMenu: () => void;
  readonly onInventory: () => void;
  readonly onCatalogue: () => void;
  readonly onExamine: () => void;
  readonly onSelectQuickslot: (slot: 1 | 2) => void;
  readonly onRestart: () => void;
  readonly portrait?: ((look: CharLook) => JSX.Element) | undefined;
}

export function Hud(props: HudProps) {
  const view = () => props.hud.view();
  const actionsDisabled = () => !view().ready || !view().alive;
  const quickslot = (slot: 1 | 2) => (
    <QuickSlot
      view={slot === 1 ? props.hud.quickslots().first : props.hud.quickslots().second}
      disabled={actionsDisabled()}
      aiming={props.hud.aim() === slot}
      onUse={() => {
        props.hud.useQuickslot(slot);
      }}
      onSelect={() => {
        props.onSelectQuickslot(slot);
      }}
    />
  );
  return (
    <div class="pd-hud">
      <StatusPane
        view={view()}
        levelUps={props.hud.levelUps()}
        onHero={() => {
          props.hud.focusHero();
          props.onHero();
        }}
        onMenu={() => {
          props.onMenu();
        }}
        compass={
          <Show when={props.hud.compass() !== null}>
            <Compass angle={props.hud.compass() ?? 0} />
          </Show>
        }
        buffs={<BuffIndicator buffs={props.hud.buffs()} faded={props.hud.faded()} />}
      />
      <Show when={view().alive && !view().ready}>
        <BusyIndicator />
      </Show>
      <div class="pd-tags">
        <Show when={view().alive && view().visibleEnemies > 0}>
          <DangerIndicator count={view().visibleEnemies} onClick={props.hud.nextEnemy} />
        </Show>
        <Show when={props.hud.loot()}>
          {(loot) => (
            <LootIndicator loot={loot()} disabled={!view().ready} onClick={props.hud.pickUp} />
          )}
        </Show>
        <Show when={view().canResume}>
          <ResumeButton disabled={!view().ready} onClick={props.hud.resume} />
        </Show>
      </div>
      <Show when={props.prompt}>
        {(text) => <Toast text={text()} onClose={props.onPromptClose} />}
      </Show>
      <div class="pd-bottom">
        <div class="pd-above-toolbar">
          <GameLog />
          <Show when={view().alive ? props.hud.attack().target : null}>
            {(target) => (
              <AttackIndicator
                look={target().look}
                flashKey={target().char}
                disabled={!props.hud.attack().armed}
                portrait={props.portrait}
                onClick={props.hud.attackTarget}
              />
            )}
          </Show>
        </div>
        <Toolbar
          ready={view().ready}
          alive={view().alive}
          onWait={props.hud.wait}
          onRest={props.hud.rest}
          onSearch={props.hud.search}
          onInfo={props.onExamine}
          onInventory={props.onInventory}
          onCatalogue={props.onCatalogue}
          first={quickslot(1)}
          second={<Show when={props.hud.quickslots().secondShown}>{quickslot(2)}</Show>}
          overlay={
            <>
              <GoldIndicator gold={view().gold} />
              <PickedUpItem pickup={props.hud.pickup()} />
            </>
          }
        />
      </div>
      <TopLayer windows={props.windows}>
        <Banner banner={props.hud.banner()} />
        <BadgeBanner badge={props.hud.badge()} />
      </TopLayer>
      {/* 原版只能从菜单开新局；这里死了以后在横幅下面另放一个同样的按钮。 */}
      <Show when={props.hud.banner()?.kind === 'gameOver'}>
        <button
          type="button"
          class="pd-button pd-restart frame--button"
          {...clickOnPress(() => {
            props.onRestart();
          })}
        >
          <Icon rect={heroIcon(view().heroClass)} />
          Start New Game
        </button>
      </Show>
    </div>
  );
}
