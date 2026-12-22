// 覆盖：[PotionOfLiquidFlame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLiquidFlame.java#shatter)、[PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter)、[PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#shatter)、[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#DISTANCE,shatter)、[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#TXT_FRESHNESS,TXT_NO_SMELL,DISTANCE,shatter,apply)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Potion } from '@logic/items/potions/Potion';
import type { ItemScene } from '@logic/testing/item-scene';
import { Assets } from '@content/Assets';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Frost } from '@logic/actors/buffs/Frost';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { PotionOfPurity } from '@logic/items/potions/PotionOfPurity';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { Terrain } from '@logic/levels/Terrain';
import { openItemScene, putMob, sounds, TestMob, use } from '@logic/testing/item-scene';

let scene: ItemScene;
// 离英雄够远的一格
let far: number;

beforeEach(() => {
  scene = openItemScene();
  far = scene.center + 8;
});

function logged(): [string, string][] {
  return scene.logs.map((log) => [log.kind, log.text]);
}

function splashes(): number {
  return scene.view.events.filter((event) => event.kind === 'splash').length;
}

test.each<[string, new () => Potion]>([
  ['液火', PotionOfLiquidFlame],
  ['毒气', PotionOfToxicGas],
  ['麻痹', PotionOfParalyticGas],
  ['冰冻', PotionOfFrost],
  ['净化', PotionOfPurity],
])('掉进坑里、没有地方落的%s药水，格子是 -1，抛错', (_name, PotionClass) => {
  expect(() => {
    new PotionClass().shatter(-1);
  }).toThrow(RangeError);
});

describe.each([
  ['液火', PotionOfLiquidFlame, Fire, 2],
  ['毒气', PotionOfToxicGas, ToxicGas, 1000],
  ['麻痹', PotionOfParalyticGas, ParalyticGas, 1000],
])('%s药水', (_name, PotionClass, BlobClass, amount) => {
  test('看得见时认识、溅射、放声音，放下气体', () => {
    const potion = new PotionClass();
    potion.shatter(far);
    const blob = scene.level.blobOf<Blob>(BlobClass);
    expect(blob?.cur[far]).toBe(amount);
    expect(blob?.volume).toBe(amount);
    expect(potion.isKnown()).toBe(true);
    expect(splashes()).toBe(1);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_SHATTER]);
    expect(scene.view.events.some((event) => event.kind === 'blobAdded')).toBe(true);
  });

  test('看不见时照样放气体，但不认识', () => {
    Dungeon.visible[far] = false;
    const potion = new PotionClass();
    potion.shatter(far);
    expect(scene.level.blobOf<Blob>(BlobClass)?.cur[far]).toBe(amount);
    expect(potion.isKnown()).toBe(false);
    expect(splashes()).toBe(0);
    expect(sounds(scene.view.events)).toEqual([]);
  });

  test('认识以后，喝之前要确认', () => {
    const potion = new PotionClass();
    potion.setKnown();
    use(scene.hero, potion, 'DRINK');
    expect(scene.view.questions).toMatchObject([{ kind: 'dialog', title: 'Harmful potion!' }]);
    expect(scene.hero.belongings.backpack.contains(potion)).toBe(true);
  });
});

describe('冰冻药水', () => {
  test('两步以内的冻住，灭掉那里的火', () => {
    const near = putMob(new TestMob(), far + 2);
    const outside = putMob(new TestMob(), far + 3);
    Blob.seed(far + 2, 2, Fire);
    Blob.seed(far + 3, 2, Fire);
    scene.view.events.length = 0;

    const potion = new PotionOfFrost();
    potion.shatter(far);

    expect(near.buff(Frost)).not.toBeNull();
    expect(outside.buff(Frost)).toBeNull();
    const fire = scene.level.blobOf(Fire);
    expect([fire?.cur[far + 2], fire?.cur[far + 3]]).toEqual([0, 2]);
    expect(potion.isKnown()).toBe(true);
    expect(splashes()).toBe(1);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_SHATTER]);
    // 5×5 格，每格一次
    expect(
      scene.view.events.filter((event) => event.kind === 'particles' && event.name === 'snow'),
    ).toHaveLength(25);
  });

  test('挡视线的格子后面冻不到', () => {
    const { level } = scene;
    for (const y of [-2, -1, 0, 1, 2]) {
      level.set(far + 1 + y * 32, Terrain.WALL);
    }
    const mob = putMob(new TestMob(), far + 2);
    new PotionOfFrost().shatter(far);
    expect(mob.buff(Frost)).toBeNull();
  });

  test('只看得见最先处理的一格，也算看见，后面的照样冻', () => {
    Dungeon.visible.fill(false);
    Dungeon.visible[far - 2 - 2 * 32] = true;
    const mob = putMob(new TestMob(), far + 2);
    const potion = new PotionOfFrost();
    potion.shatter(far);
    expect(potion.isKnown()).toBe(true);
    expect(mob.buff(Frost)).not.toBeNull();
  });

  test('完全看不见时照样冻，但不认识', () => {
    Dungeon.visible.fill(false);
    const mob = putMob(new TestMob(), far);
    const potion = new PotionOfFrost();
    potion.shatter(far);
    expect(mob.buff(Frost)).not.toBeNull();
    expect(potion.isKnown()).toBe(false);
    expect(splashes()).toBe(0);
    expect(sounds(scene.view.events)).toEqual([]);
  });

  test('喝下去冻住自己', () => {
    use(scene.hero, new PotionOfFrost(), 'DRINK');
    expect(scene.hero.buff(Frost)).not.toBeNull();
  });
});

describe('净化药水', () => {
  const freshness = 'You feel uncommon freshness in the air.';

  test('清掉两步以内的毒气和麻痹气，总和一起减', () => {
    Blob.seed(far, 10, ToxicGas);
    Blob.seed(far + 3, 7, ToxicGas);
    Blob.seed(far + 2, 5, ParalyticGas);
    Dungeon.visible[far + 2] = false;
    scene.view.events.length = 0;

    const potion = new PotionOfPurity();
    potion.shatter(far);

    const toxic = scene.level.blobOf(ToxicGas);
    const paralytic = scene.level.blobOf(ParalyticGas);
    expect([toxic?.cur[far], toxic?.cur[far + 3], toxic?.volume]).toEqual([0, 7, 7]);
    expect([paralytic?.cur[far + 2], paralytic?.volume]).toEqual([0, 0]);
    expect(scene.view.events.filter((event) => event.kind === 'particles')).toEqual([
      {
        kind: 'particles',
        at: { cell: far, part: 'area' },
        name: 'discover',
        count: 1,
        interval: 0,
      },
    ]);
    expect(potion.isKnown()).toBe(true);
    expect(splashes()).toBe(1);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_SHATTER]);
    // 英雄不在范围里
    expect(logged()).toEqual([]);
  });

  test('清掉过，落点看不见：没有声音，但认识；英雄在范围里就写日志', () => {
    const cell = scene.center + 2;
    Blob.seed(cell, 10, ToxicGas);
    Dungeon.visible[cell] = false;
    scene.view.events.length = 0;
    const potion = new PotionOfPurity();
    potion.shatter(cell);
    expect(potion.isKnown()).toBe(true);
    expect(splashes()).toBe(0);
    expect(sounds(scene.view.events)).toEqual([]);
    expect(logged()).toEqual([['positive', freshness]]);
  });

  test('没有气体，英雄在范围里：先写打碎，再写清新，认识', () => {
    const potion = new PotionOfPurity();
    potion.shatter(scene.center + 2);
    expect(logged()).toEqual([
      ['info', expect.stringContaining('The flask shatters')],
      ['info', freshness],
    ]);
    expect(potion.isKnown()).toBe(true);
  });

  test('没有气体，英雄不在范围里：仍然不认识', () => {
    const potion = new PotionOfPurity();
    potion.shatter(scene.center + 3);
    expect(scene.logs).toHaveLength(1);
    expect(potion.isKnown()).toBe(false);
  });

  test('喝下去免疫气体，重复喝不累加', () => {
    const potion = new PotionOfPurity();
    use(scene.hero, potion, 'DRINK');
    expect(logged()).toEqual([['warning', "You've stopped sensing any smells!"]]);
    expect(potion.isKnown()).toBe(true);
    use(scene.hero, new PotionOfPurity(), 'DRINK');
    expect(scene.hero.buff(GasesImmunity)?.cooldown()).toBe(GasesImmunity.DURATION);
  });

  test('认识以后，喝和扔都不确认', () => {
    const potion = new PotionOfPurity();
    potion.setKnown();
    const other = new PotionOfPurity();
    use(scene.hero, potion, 'DRINK');
    expect(scene.view.questions).toEqual([]);
    vi.spyOn(other, 'cast').mockImplementation(() => undefined);
    other.doThrow(scene.hero);
    expect(scene.view.questions.map((question) => question.kind)).toEqual(['cell']);
  });
});
