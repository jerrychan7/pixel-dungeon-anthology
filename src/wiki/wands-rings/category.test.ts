// 期望值照原版 1.9.2a 的算法写，不从取数结果推。随机的部分用固定种子真的做很多次来核对。

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { Dungeon } from '@logic/Dungeon';
import { Burning } from '@logic/actors/buffs/Burning';
import { Dewdrop } from '@logic/items/Dewdrop';
import { type Wand } from '@logic/items/wands/Wand';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfTeleportation } from '@logic/items/wands/WandOfTeleportation';
import { RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Terrain } from '@logic/levels/Terrain';
import { PlantSeed } from '@logic/plants/Plant';
import { present } from '@shared/at';
import { castWand, cellAt, putTarget, Target, upgradeTo } from '../core/measure';
import { ChoiceRandom, seededRandom, withRandom } from '../core/random';
import { openScene, place } from '../core/scene';
import { ruleFiles } from '../core/scan';
import { testCategory, NO_SHARED, TEST_ATLAS, entryOf, rowsOf, cellsOf } from '../core/testing';
import { collectRings, wearing } from './collect-rings';
import { collectWands } from './collect-wands';
import { RESISTED, SHORTENED } from './Rings';
import { THROUGH } from './Wands';
import { wandsRings } from '.';
import { setLanguage } from '@shared/i18n';
import { elementsOf } from '../core/body';
import { textOfMarkup } from '../core/markup';
import { createPageInfo } from '../core/page-info';
import { anchorOf } from '../core/anchors';

testCategory(wandsRings);

const wands = collectWands().entries;
const rings = collectRings();

function rowAt(entry: string, level: number): object {
  return present(wands[entry]?.levels[level], `${entry} +${level}`);
}

const seen = (values: Iterable<number>): [number, number] => {
  const all = [...values];
  return [Math.min(...all), Math.max(...all)];
};

describe('朝紧挨着自己的墙施放', () => {
  const zapWall = (wand: Wand) => {
    const scene = openScene();
    scene.hero.HP = scene.hero.HT = 1000;
    scene.level.set(cellAt(scene, 1), Terrain.WALL);
    // 传送只挑看不见的格子；这个场地整个看得见时它会一直找不到。
    Dungeon.visible.fill(false);
    castWand(scene, wand, cellAt(scene, 1));
    return scene;
  };

  it('打中自己的几种', () => {
    for (const wand of [new WandOfMagicMissile(), new WandOfLightning(), new WandOfFirebolt()]) {
      expect(zapWall(wand).hero.HP).toBeLessThan(1000);
    }
  });

  it('解离和取物没有效果', () => {
    for (const wand of [new WandOfDisintegration(), new WandOfReach()]) {
      const scene = zapWall(wand);
      expect([scene.hero.HP, scene.hero.pos]).toEqual([1000, scene.center]);
    }
  });

  it('闪现留在原地，传送把自己送走', () => {
    const blink = zapWall(new WandOfBlink());
    expect(blink.hero.pos).toBe(blink.center);
    const teleport = zapWall(new WandOfTeleportation());
    expect(teleport.hero.pos).not.toBe(teleport.center);
  });
});

describe('法杖的数和真的施放很多次相符', () => {
  it('闪电：直接打中和跳到旁边', () => {
    const random = seededRandom(3);
    const direct: number[] = [];
    const jumped: number[] = [];
    for (let i = 0; i < 300; i += 1) {
      const scene = openScene();
      const target = putTarget(scene, 3);
      const next = putTarget(scene, 4);
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfLightning(), 4), target.pos);
      });
      direct.push(target.taken());
      jumped.push(next.taken());
    }
    // Int(5 + 4/2, 10 + 4) 是 7 到 13；跳过去是 Int(d/2, d)，即 3 到 12。
    expect(seen(direct)).toEqual([7, 13]);
    expect(seen(jumped)).toEqual([3, 12]);
    expect(rowAt('items.wands.WandOfLightning', 4)).toMatchObject({
      damage: { min: 7, max: 13 },
      jump: { min: 3, max: 12 },
      water: { min: 14, max: 26 },
    });
  });

  it('解离：三个目标排成一线，射程是等级加三格', () => {
    const random = seededRandom(5);
    const damage: number[] = [];
    for (let i = 0; i < 1000; i += 1) {
      const scene = openScene();
      const targets = [1, 2, 3].map((d) => putTarget(scene, d));
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfDisintegration(), 1), cellAt(scene, 15));
      });
      damage.push(...targets.map((target) => target.taken()));
    }
    // lvl = 1 + 3，NormalIntRange(4, 8 + 16 / 3)。
    expect(seen(damage)).toEqual([4, 13]);
    expect(rowAt('items.wands.WandOfDisintegration', 1)).toMatchObject({
      reach: 4,
      three: { min: 4, max: 13 },
    });
  });

  it('雪崩：中心的伤害和麻痹概率', () => {
    const random = seededRandom(7);
    const runs = 1000;
    const damage: number[] = [];
    let paralysed = 0;
    for (let i = 0; i < runs; i += 1) {
      const scene = openScene();
      scene.level.set(cellAt(scene, 7), Terrain.WALL);
      const target = place(new Target(), cellAt(scene, 6));
      withRandom(random, () => {
        castWand(scene, upgradeTo(new WandOfAvalanche(), 3), cellAt(scene, 3));
      });
      damage.push(target.taken());
      paralysed += target.paralysed ? 1 : 0;
    }
    // 瞄准第 3 格的空地，飞弹仍停在墙前。size = 2，Int(2, 6 * 4)，概率 4 / 5。
    expect(seen(damage)).toEqual([2, 23]);
    expect(paralysed / runs).toBeCloseTo(0.8, 1);
    expect(rowAt('items.wands.WandOfAvalanche', 3)).toMatchObject({
      radius: 2,
      center: { damage: { min: 2, max: 23 }, chance: 0.8 },
      turns: { min: 3, max: 5 },
    });
  });

  it('羊群的只数是 (等级 + 5) / 2 取整', () => {
    expect([0, 1, 5, 10].map((level) => rowAt('items.wands.WandOfFlock', level))).toMatchObject(
      [2, 3, 5, 7].map((count) => ({ count })),
    );
  });
});

describe('再生长出的高草', () => {
  // 期望值是按原版 Blob.average 和 Regrowth.evolve 另外算的。
  it('打在整面墙前和打中空旷处的角色', () => {
    const rows = [0, 1, 2, 3, 4, 5, 10].map((level) => rowAt('items.wands.WandOfRegrowth', level));
    expect(rows).toMatchObject(
      [
        [7, 8],
        [8, 12],
        [8, 12],
        [10, 12],
        [12, 20],
        [12, 20],
        [14, 20],
      ].map(([wall, target]) => ({ wall, target })),
    );
  });
});

describe('手写的名单没有漏', () => {
  const read = (file: string): string =>
    readFileSync(new URL(`../../logic/${file}`, import.meta.url), 'utf8');
  const filesWith = (pattern: RegExp): string[] =>
    ruleFiles()
      .filter((file) => pattern.test(read(file)))
      .map((file) => file.replace(/\.ts$/, '').replaceAll('/', '.'));

  it('飞弹穿过角色的法杖', () => {
    expect(filesWith(/this\.hitChars = false/).toSorted((a, b) => a.localeCompare(b))).toEqual(
      THROUGH.toSorted((a, b) => a.localeCompare(b)),
    );
  });

  it('时长按元素戒指打折的状态', () => {
    const found = filesWith(/static (override )?duration(Factor)?\(/).filter(
      (id) => id.startsWith('actors.buffs.') && !/\.(Buff|FlavourBuff)$/.test(id),
    );
    // 借另一个状态的时长算自己的，也跟着缩短。
    const borrowed = ruleFiles().flatMap((file) =>
      [...read(file).matchAll(/(?:prolong|affect)\(\w+, (\w+), (\w+)\.duration/g)]
        .filter(([, buff, source]) => buff !== source)
        .map(([, buff]) => `actors.buffs.${buff}`),
    );
    found.push(...new Set(borrowed));
    expect(found.toSorted((a, b) => a.localeCompare(b))).toEqual(
      SHORTENED.toSorted((a, b) => a.localeCompare(b)),
    );
  });

  it('元素戒指抵抗的来源', () => {
    const full = /const FULL = classSet\(\(\) => \[([^\]]+)\]/.exec(
      read('items/rings/RingOfElements.ts'),
    )?.[1];
    for (const name of present(full, '抵抗名单').split(',')) {
      const id = name.trim();
      // 毒气和闪电类伤害的来源没有条目，闪电类的逐个文件查。
      if (id !== 'ToxicGas' && id !== 'Electricity') {
        expect(RESISTED.some((entry) => entry.endsWith(`.${id}`))).toBe(true);
      }
    }
    const electric = filesWith(/LightningTrap\.LIGHTNING/).filter(
      (id) => !id.startsWith('levels.'),
    );
    expect(RESISTED).toEqual(expect.arrayContaining(electric));
  });
});

describe('传送法杖', () => {
  it('取不到落脚点的层', () => {
    expect(wands['items.wands.WandOfTeleportation']).toMatchObject({
      noTeleport: [5, 10, 15, 20, 21, 25, 26],
    });
  });
});

describe('戒指的数', () => {
  it('侦测戒指：走动时的范围和主动搜索一样大', () => {
    const found = (distance: number): boolean => {
      const scene = wearing(RingOfDetection, [3]);
      const cell = cellAt(scene, distance);
      scene.level.set(cell, Terrain.SECRET_DOOR);
      withRandom(new ChoiceRandom(() => 0, [0.5], 'low'), () => scene.hero.search(false));
      return scene.level.map[cell] !== Terrain.SECRET_DOOR;
    };
    expect([found(4), found(5)]).toEqual([true, false]);
  });

  it('两枚力量戒指：起作用的那枚强化以后换成另一枚', () => {
    const scene = wearing(RingOfPower, [1, 3]);
    const wand = upgradeTo(new WandOfMagicMissile(), 0);
    wand.collect(scene.hero.belongings.backpack);
    expect(wand.power()).toBe(1);
    scene.hero.belongings.ring1?.upgrade();
    expect(wand.power()).toBe(3);
  });

  it('倍率照原版的乘方', () => {
    expect(rings.entries['items.rings.RingOfAccuracy']).toMatchObject({ pair: 1.96 });
    const levels: unknown = Reflect.get(
      present(rings.entries['items.rings.RingOfHaste'], '疾速'),
      'levels',
    );
    expect(levels).toContainEqual({ level: -2, time: 1.21 });
  });

  it('掉种子和露水的概率和踩很多次相符', () => {
    const scene = wearing(RingOfHerbalism, [3]);
    const cell = cellAt(scene, 1);
    const random = seededRandom(9);
    const runs = 4000;
    let seeds = 0;
    let dew = 0;
    for (let i = 0; i < runs; i += 1) {
      scene.level.heaps.delete(cell);
      scene.level.set(cell, Terrain.HIGH_GRASS);
      withRandom(random, () => {
        HighGrass.trample(scene.level, cell, scene.hero);
      });
      const items = [...(scene.level.heaps.get(cell)?.items ?? [])];
      seeds += items.some((item) => item instanceof PlantSeed) ? 1 : 0;
      dew += items.some((item) => item instanceof Dewdrop) ? 1 : 0;
    }
    // Int(18) <= Int(4)：10 / 72；Int(6) <= Int(4)：10 / 24。
    expect(seeds / runs).toBeCloseTo(10 / 72, 1);
    expect(dew / runs).toBeCloseTo(10 / 24, 1);
  });

  it('元素戒指：抵抗每次随机，抵抗住时伤害在零到原值之间', () => {
    const scene = wearing(RingOfElements, [3]);
    const random = seededRandom(2);
    let resisted = 0;
    withRandom(random, () => {
      for (let i = 0; i < 4000; i += 1) {
        resisted += scene.hero.resistances().has(Burning) ? 1 : 0;
      }
    });
    expect(resisted / 4000).toBeCloseTo(0.5, 1);
    expect(rings.entries['items.rings.RingOfElements']).toMatchObject({
      resisted: { min: 0, max: 10 },
    });
  });
});

// 一个条目开头数值表的各行，每行是名称和值的文字。
function factsIn(anchor: string): string[][] {
  openScene();
  setLanguage('en');
  const info = createPageInfo({
    language: 'en',
    page: 'wands',
    shared: NO_SHARED,
    category: 'wands-rings',
    drafts: new Map([['wands-rings', wandsRings.draft]]),
    atlas: TEST_ATLAS,
  });
  const html = wandsRings
    .restore({ wands: collectWands(), rings: collectRings() })
    .render('wands', info);
  const table = elementsOf(entryOf(html, anchor), 'table').find(({ tag }) =>
    tag.includes('class="facts"'),
  );
  return rowsOf(table?.inside ?? '').map((row) => cellsOf(row).map(textOfMarkup));
}

describe('条目开头的数值表', () => {
  it('火球法杖的随机占比', () => {
    expect(factsIn(anchorOf('items.wands.WandOfFirebolt').anchor)).toEqual([
      ['Share of random wands', '13.3%'],
    ]);
  });
});
