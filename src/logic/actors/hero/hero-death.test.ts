// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie)、[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#causeOfDeath)。

import type { SmallScene } from '@logic/testing/small-level';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { abandonResurrect, forgetResurrect, reallyDie } from '@logic/actors/hero/HeroDeath';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameScene } from '@logic/GameScene';
import { Ankh } from '@logic/items/Ankh';
import { Food } from '@logic/items/food/Food';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { answerQuestion } from '@logic/questions';
import { Rankings } from '@logic/Rankings';
import { registerAll } from '@logic/register-all';
import { HERO_POS, setScene } from '@logic/testing/small-level';
import { present } from '@shared/at';

let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
  registerAll();
  // 死亡时写的几份文件另有测试。
  vi.spyOn(Bones, 'leave').mockImplementation(() => {});
  vi.spyOn(DungeonSaves, 'deleteGame').mockImplementation(() => {});
  vi.spyOn(Rankings, 'submit').mockImplementation(() => {});
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('彻底死去', () => {
  test('能发现的格子都记成看过，暗门显形；不能发现的不动', () => {
    writableGrid.discoverable.fill(true);
    writableGrid.discoverable[7] = false;
    scene.level.map[0] = Terrain.SECRET_DOOR;
    scene.level.map[1] = Terrain.SECRET_DOOR;
    scene.level.map[7] = Terrain.SECRET_DOOR;
    const update = vi.spyOn(GameScene, 'updateMap');
    const observe = vi.spyOn(Dungeon, 'observe');
    reallyDie(null);
    expect([scene.level.map[0], scene.level.map[1], scene.level.map[7]]).toEqual([
      Terrain.DOOR,
      Terrain.DOOR,
      Terrain.SECRET_DOOR,
    ]);
    expect(update.mock.calls).toEqual([[0], [1]]);
    expect(scene.level.visited.filter((seen) => !seen)).toHaveLength(1);
    expect(scene.level.visited[7]).toBe(false);
    expect(observe).toHaveBeenCalled();
  });

  test('背包里的东西认出来，每件掉到周围一格，已经有东西的格子不用', () => {
    const { belongings } = scene.hero;
    const items = [new Dagger(), new Food(), new Dagger()];
    for (const item of items) {
      item.collect(belongings.backpack);
    }
    writableGrid.passable.fill(true);
    scene.level.drop(new Food(), HERO_POS + 1);
    const before = new Set(scene.level.heaps.keyArray());
    reallyDie(null);
    const cells = [...scene.level.heaps.keyArray()].filter((cell) => !before.has(cell));
    expect(cells).toHaveLength(3);
    expect(new Set(cells.map((cell) => scene.level.heaps.get(cell)?.peek()))).toEqual(
      new Set(items),
    );
    expect(items.every((item) => item.isIdentified())).toBe(true);
    // 背包本身不变。
    expect(belongings.backpack.items).toHaveLength(3);
  });
});

describe('带着护身十字架死去', () => {
  function die(): void {
    new Ankh().collect(scene.hero.belongings.backpack);
    scene.hero.damage(100, {});
  }
  const question = () => present(scene.view.questions.at(-1), '问题');
  const gameOvers = () => scene.view.events.filter((e) => e.kind === 'gameOver');

  test('放弃：按没赢记进排行榜，彻底死去一次，之后退出菜单不会再死', () => {
    const submit = vi.spyOn(Rankings, 'submit');
    die();
    answerQuestion(question().id, { option: 1 });
    abandonResurrect();
    expect(submit).toHaveBeenCalledExactlyOnceWith(false);
    expect(gameOvers()).toHaveLength(1);
  });

  // 原版把死因记在复活窗口上，放弃时交给 reallyDie，由死因自己记下死亡原因。
  test.each<[string, () => void]>([
    [
      '按放弃',
      () => {
        answerQuestion(question().id, { option: 1 });
      },
    ],
    ['从菜单退出', abandonResurrect],
  ])('%s时死因照样记下', (_name, giveUp) => {
    const onDeath = vi.fn();
    new Ankh().collect(scene.hero.belongings.backpack);
    scene.hero.damage(100, { onDeath });
    expect(onDeath).not.toHaveBeenCalled();
    giveUp();
    expect(onDeath).toHaveBeenCalled();
  });

  test('接受以后退出菜单不会死', () => {
    die();
    answerQuestion(question().id, { option: 0 });
    abandonResurrect();
    expect(gameOvers()).toEqual([]);
    expect(scene.view.withdrawn).toEqual([]);
  });

  test('没回答就退出菜单，只死一次', () => {
    die();
    abandonResurrect();
    abandonResurrect();
    expect(gameOvers()).toHaveLength(1);
  });

  test('离开这一层以后忘掉这个问题', () => {
    die();
    forgetResurrect();
    abandonResurrect();
    expect(gameOvers()).toEqual([]);
  });
});
