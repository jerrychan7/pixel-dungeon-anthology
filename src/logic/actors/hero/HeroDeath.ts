// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie,Doom,onDeath) 和 [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#instance,causeOfDeath,TXT_MESSAGE,TXT_YES,TXT_NO)：窗口两个按钮里的规则。
// 原版的 Hero.die 打开复活窗口那一步在这里是 askToResurrect，窗口记的死因和「还没有回答」也存在这里。
// 对应 [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#onBackPressed)。

import type { QuestionId } from '@logic/GameEvent';
import type { Ankh } from '@logic/items/Ankh';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameScene } from '@logic/GameScene';
import { leaveLevel } from '@logic/leaving';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { ask, withdraw } from '@logic/questions';
import { Rankings } from '@logic/Rankings';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { at, present } from '@shared/at';

// 原版的 Hero.Doom：死因自己负责记下死亡原因的，实现这个接口。
export interface Doom {
  onDeath(): void;
}

export function isDoom(cause: object | null): cause is Doom {
  return cause !== null && 'onDeath' in cause && typeof cause.onDeath === 'function';
}

const TXT_MESSAGE =
  'You died, but you were given another chance to win this dungeon. Will you take it?';
const TXT_YES = 'Yes, I will fight!';
const TXT_NO = 'No, I give up';

// 正在问要不要复活时，记着问题的编号和死因。
let pending: { readonly question: QuestionId; readonly cause: object | null } | null = null;

onReset(() => {
  pending = null;
});

export function askToResurrect(ankh: Ankh, cause: object | null): void {
  const question = ask(
    {
      kind: 'dialog',
      icon: { item: { image: ankh.image(), glowing: null } },
      title: ankh.name(),
      text: TXT_MESSAGE,
      options: [
        { label: TXT_YES, enabled: true },
        { label: TXT_NO, enabled: true },
      ],
      closable: false,
    },
    (answer) => {
      pending = null;
      if (answer === null || !('option' in answer)) {
        throw new TypeError('复活的问题要回答选了哪个按钮。');
      }
      if (answer.option === 0) {
        acceptResurrect();
      } else {
        declineResurrect(cause);
      }
    },
  );
  pending = { question, cause };
}

function acceptResurrect(): void {
  Statistics.ankhsUsed += 1;

  leaveLevel('resurrect');
}

function declineResurrect(cause: object | null): void {
  Rankings.submit(false);
  reallyDie(cause);
}

// 从菜单退出时用：正在问要不要复活，就收回问题，直接死去，不进排行榜；没在问时什么也不做。
export function abandonResurrect(): void {
  if (pending !== null) {
    const { question, cause } = pending;
    pending = null;
    withdraw(question);
    reallyDie(cause);
  }
}

// 离开一层时用：问题表整个清空，这里跟着忘掉，不执行死亡的流程。
export function forgetResurrect(): void {
  pending = null;
}

export function reallyDie(cause: object | null): void {
  const level = Dungeon.level;
  const hero = Dungeon.hero;

  for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
    const terr = at(level.map, i);

    if (at(LevelGrid.discoverable, i)) {
      level.visited[i] = true;
      if ((Terrain.flags(terr) & Terrain.SECRET) !== 0) {
        level.set(i, Terrain.discover(terr));
        GameScene.updateMap(i);
      }
    }
  }

  Bones.leave();

  Dungeon.observe();

  hero.belongings.identify();

  const { pos } = hero;

  const passable: number[] = [];
  for (const ofs of LevelGrid.NEIGHBOURS8) {
    const cell = pos + ofs;
    if (
      (at(LevelGrid.passable, cell) || at(LevelGrid.avoid, cell)) &&
      level.heaps.get(cell) === null
    ) {
      passable.push(cell);
    }
  }
  Random.shuffle(passable);

  // 从副本里挑，背包本身不变，排行榜里存的英雄仍然带着它们。
  const items = [...hero.belongings.backpack.items];
  for (const cell of passable) {
    if (items.length === 0) {
      break;
    }

    const item = present(Random.elementOfCollection(items), '背包里随机的一件物品');
    level.drop(item, cell).dropped(pos);
    items.splice(items.indexOf(item), 1);
  }

  GameScene.gameOver();

  if (isDoom(cause)) {
    cause.onDeath();
  }

  DungeonSaves.deleteGame(hero.heroClass, true);
}
