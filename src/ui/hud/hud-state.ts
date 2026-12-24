// 地牢界面要显示的东西：每帧读一次 hud()，事件来了再读对应的查询；点界面件做什么。
// 对应 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#lastTarget,candidates,checkEnemies,target,updateState,update,enabled,enable)、
// 对应 [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#enemyIndex,onClick)、
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#L74-L83)。
// 建一次地牢画面建一个。窗口不在这里开，见 Hud.tsx 的回调。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#showBanner,pickUp)、[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#showBadge)、[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#refreshHero)。

import type { CharLook, CharRef, GameEvent, ItemLook } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';
import { Badge } from '@content/Badge';
import type { GameQueries } from '@logic/GameQueries';
import type { HudView } from '@logic/queries/hud';
import { createSignal } from 'solid-js';
import type { BadgeShown } from './BadgeBanner';
import type { BannerShown } from './Banner';
import { compassAngle, fadedBuffs, pickTarget, type BuffSlot } from './hud-data';
import { newLogLine } from './log-store';

interface Point {
  readonly x: number;
  readonly y: number;
}

/** 画面给界面的入口。 */
export interface HudScene {
  focusHeroIfHidden(): void;
  focusOnChar(char: CharRef): void;
  readonly targetChar: CharRef | null;
  setTargetChar(char: CharRef | null): void;
  cameraCenter(): Point;
  /** 一格中心的位置，和 cameraCenter 用同一套坐标 */
  cellCenter(cell: number): Point;
}

export interface HudDeps {
  readonly queries: Pick<
    typeof GameQueries,
    'hud' | 'heroBuffs' | 'quickslots' | 'adjacentEnemies' | 'visibleEnemy'
  >;
  readonly input: Pick<GameInput, 'rest' | 'search' | 'resume' | 'tapCell' | 'tapQuickslot'>;
  readonly scene: HudScene;
  /** 界面自己的随机数，返回 [0, 1)。不能用逻辑的，否则固定种子的结果会变。 */
  readonly random: () => number;
}

interface Target {
  readonly char: CharRef;
  readonly look: CharLook;
  readonly cell: number;
}

// 目标跨楼层保留。角色编号在一次页面运行里不重复。
let lastTarget: CharRef | null = null;

// 不显示的徽章和不认识的名字返回 null。
export function badgeShown(name: string): BadgeShown | null {
  const badge = Badge.values.find((value) => value === name);
  return badge === undefined || Badge.image(badge) < 0
    ? null
    : { image: Badge.image(badge), description: Badge.description(badge) };
}

export function createHud(deps: HudDeps) {
  const { queries, input, scene } = deps;
  let current: HudView = queries.hud();
  let buffList = queries.heroBuffs();
  let loot = current.loot;
  let target: Target | null = null;
  let armed = false;
  let enemyIndex = 0;
  let exitKnown = current.exit.known;
  let level = current.level;

  const [view, setView] = createSignal(current);
  const [shownLoot, setLoot] = createSignal(loot);
  const [buffs, setBuffs] = createSignal(buffList);
  const [faded, setFaded] = createSignal<readonly BuffSlot[]>([]);
  const [quickslots, setQuickslots] = createSignal(queries.quickslots());
  const [attack, setAttack] = createSignal<{ target: Target | null; armed: boolean }>({
    target: null,
    armed: false,
  });
  const [compass, setCompass] = createSignal<number | null>(null);
  const [aim, setAim] = createSignal<1 | 2 | null>(null);
  const [pickup, setPickup] = createSignal<{ readonly look: ItemLook } | null>(null);
  const [banner, setBanner] = createSignal<BannerShown | null>(null);
  const [badge, setBadge] = createSignal<BadgeShown | null>(null);
  const [levelUps, setLevelUps] = createSignal(0);

  const showAttack = () => {
    setAttack(() => ({ target, armed }));
  };

  const showBanners = (event: GameEvent) => {
    if (event.kind === 'bossSlain' || event.kind === 'gameOver') {
      const { kind } = event;
      setBanner(() => ({ kind }));
    } else if (event.kind === 'badge') {
      const shown = badgeShown(event.badge);
      if (shown !== null) {
        setBadge(() => shown);
      }
    }
  };

  return {
    view,
    loot: shownLoot,
    buffs,
    faded,
    quickslots,
    attack,
    compass,
    aim,
    pickup,
    banner,
    badge,
    levelUps,

    /**
     * 画面循环每帧用它包住推进逻辑的那一步（process 里调用 GameInput.process()），然后读 hud()。
     * 点按钮是在两帧之间生效的：英雄当场变成没准备好，下一帧推进完可能已经又准备好了，
     * 所以推进之前也要看一次。原版的工具栏在 Actor.process 前面更新，看得到这次变化。
     * 原版见 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)。
     */
    frame(process: () => void): void {
      const wasBusy = !queries.hud().ready;
      process();
      const next = queries.hud();
      // 原版每次从没准备好变成准备好，都重算快捷栏能不能用。穿上、丢掉装备以后靠这一步跟上。
      // 原版见 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update,enable:316-319)。
      if (next.ready && (wasBusy || !current.ready)) {
        setQuickslots(() => queries.quickslots());
      }
      const changed = JSON.stringify(next) !== JSON.stringify(current);
      current = next;
      if (next.ready && !next.paralysed) {
        newLogLine();
      }
      exitKnown ||= next.exit.known;
      if (exitKnown) {
        setCompass(compassAngle(scene.cameraCenter(), scene.cellCenter(next.exit.cell)));
      }
      if (next.level !== level) {
        level = next.level;
        setLevelUps((count) => count + 1);
      }
      // 英雄没准备好时，脚下的物品保持原样。
      if (next.ready) {
        loot = next.loot;
        setLoot(() => loot);
      } else if (armed) {
        armed = false;
        showAttack();
      }
      if (changed) {
        setView(() => next);
      }
    },

    /**
     * 换了语言：重新读查询给的文字。拾取、徽章、升级和首领横幅清掉，界面件重建时不再放一遍。
     * 游戏结束的横幅留着，重新开局的按钮跟着它。
     */
    retranslate(): void {
      current = queries.hud();
      buffList = queries.heroBuffs();
      setView(() => current);
      setBuffs(() => buffList);
      setFaded(() => []);
      setQuickslots(() => queries.quickslots());
      setPickup(null);
      setBadge(null);
      setLevelUps(0);
      setBanner((shown) => (shown?.kind === 'gameOver' ? shown : null));
    },

    /** notify 里调用。这里只读查询，不调用 GameInput。 */
    handle(event: GameEvent): void {
      if (event.kind === 'heroTurn') {
        target = pickTarget(lastTarget, queries.adjacentEnemies(), deps.random);
        // 没有相邻敌人时忘掉旧目标，它再走过来时和别的敌人一样随机挑。
        lastTarget = target?.char ?? null;
        armed = target !== null;
        showAttack();
      } else if (event.kind === 'target') {
        if (event.by === 'attack' && event.char !== null) {
          lastTarget = event.char;
          const found = queries.adjacentEnemies().find((enemy) => enemy.char === event.char);
          if (found !== undefined) {
            target = found;
            showAttack();
          }
        }
      } else if (event.kind === 'heroBuffsChanged') {
        const next = queries.heroBuffs();
        const gone = fadedBuffs(buffList, next);
        buffList = next;
        setBuffs(() => next);
        setFaded(() => gone);
      } else if (event.kind === 'quickslotChanged') {
        setQuickslots(() => queries.quickslots());
      } else if (event.kind === 'aim') {
        setAim(event.char === null ? null : event.slot);
      } else if (event.kind === 'pickedUp') {
        setPickup(() => ({ look: event.look }));
      } else {
        showBanners(event);
      }
    },

    /** showSecondQuickslot 不发事件，调用它的地方之后调这个。 */
    reloadQuickslots(): void {
      setQuickslots(() => queries.quickslots());
    },

    /** 离开这一层时调用。 */
    clearAim(): void {
      setAim(null);
    },

    wait: () => {
      input.rest(false);
    },
    rest: () => {
      input.rest(true);
    },
    search: () => {
      input.search();
    },
    resume: () => {
      input.resume();
    },
    pickUp: () => {
      input.tapCell(current.pos);
    },
    attackTarget: () => {
      if (target !== null) {
        input.tapCell(target.cell);
      }
    },
    useQuickslot: (slot: 1 | 2) => {
      input.tapQuickslot(slot);
    },
    /** 轮到下一个敌人，敌人变少了也不从头数。 */
    nextEnemy: () => {
      const char = queries.visibleEnemy(enemyIndex);
      enemyIndex += 1;
      if (char === null) {
        return;
      }
      scene.setTargetChar(scene.targetChar === char ? null : char);
      scene.focusOnChar(char);
    },
    focusHero: () => {
      scene.focusHeroIfHidden();
    },
  };
}

export type HudState = ReturnType<typeof createHud>;
