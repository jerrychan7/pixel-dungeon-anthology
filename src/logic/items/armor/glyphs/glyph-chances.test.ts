// 覆盖：[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc)、[AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#proc)、[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc)、[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc)、[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc)、[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc)、[Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#proc)、[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#proc,DeferedDamage,act)。
// 各刻印按护甲等级算出的触发几率，和几个刻印害死英雄时的结算。

import type { Glyph } from '@logic/items/armor/Armor';
import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { Bones } from '@logic/Bones';
import { DungeonSaves } from '@logic/DungeonSaves';
import { Rankings } from '@logic/Rankings';
import { registerAll } from '@logic/register-all';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { openItemScene, putMob } from '@logic/testing/item-scene';
import { Dweller } from '@logic/testing/small-level';
import { useRolls } from '@logic/testing/rolls';
import { Affection } from './Affection';
import { AntiEntropy } from './AntiEntropy';
import { Bounce } from './Bounce';
import { Metabolism } from './Metabolism';
import { Multiplicity } from './Multiplicity';
import { Potential } from './Potential';
import { Stench } from './Stench';
import { DeferedDamage, Viscosity } from './Viscosity';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { Terrain } from '@logic/levels/Terrain';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  // 英雄死掉时身上的钱要记进这一局的结果。
  registerAll();
  Badges.loadGlobal();
  scene.hero.live();
  // 死亡时写的几份文件另有测试。
  vi.spyOn(Bones, 'leave').mockImplementation(() => {});
  vi.spyOn(DungeonSaves, 'deleteGame').mockImplementation(() => {});
  vi.spyOn(Rankings, 'submit').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

function armorOf(level: number): ClothArmor {
  const armor = new ClothArmor();
  armor.setLevel(level);
  return armor;
}

// 第一个随机数是给定的值，后面的都是 0.5。触发了的刻印会改伤害、发事件、再取随机数或者把攻击者弹开。
function triggers(glyph: Glyph, level: number, first: number): boolean {
  const attacker = putMob(new Dweller(), scene.center + 1);
  scene.hero.HP = Math.trunc(scene.hero.HT / 2);
  const rolls = useRolls(scene.view, [first, ...Array.from({ length: 30 }, () => 0.5)]);
  scene.view.events.length = 0;
  const damage = glyph.proc(armorOf(level), attacker, scene.hero, 7);
  return (
    damage !== 7 ||
    rolls.rest().length < 30 ||
    scene.view.events.length > 0 ||
    attacker.pos !== scene.center + 1
  );
}

// 原版都是 Random.Int(n) >= least。各行是刻印、至少掷到多少、按护甲等级算 n 的办法。
const half = (level: number) => Math.trunc(Math.max(0, level) / 2);
const whole = (level: number) => Math.max(0, level);
const chances: [string, new () => Glyph, number, (level: number) => number][] = [
  ['Affection', Affection, 4, (level) => Math.trunc(Math.min(6, whole(level)) / 2) + 5],
  ['AntiEntropy', AntiEntropy, 5, (level) => whole(level) + 6],
  ['Bounce', Bounce, 4, (level) => whole(level) + 5],
  ['Metabolism', Metabolism, 4, (level) => half(level) + 5],
  ['Multiplicity', Multiplicity, 5, (level) => half(level) + 6],
  ['Potential', Potential, 6, (level) => whole(level) + 7],
  ['Stench', Stench, 4, (level) => whole(level) + 5],
  ['Viscosity', Viscosity, 6, (level) => whole(level) + 7],
];

describe.each(chances)('%s 的触发几率', (_, Kind, least, sides) => {
  // 降过级按 0 级算；Affection 超过 6 级按 6 级算。
  test.each([-1, 0, 2, 8])('%i 级', (level) => {
    const n = sides(level);
    expect(triggers(new Kind(), level, (least - 0.01) / n)).toBe(false);
    scene = openItemScene();
    scene.hero.live();
    expect(triggers(new Kind(), level, (least + 0.01) / n)).toBe(true);
  });
});

test('Metabolism 只缺一点生命时也回', () => {
  const { hero } = scene;
  hero.HP = hero.HT - 1;
  useRolls(scene.view, [0.99, 0]);
  new Metabolism().proc(armorOf(0), putMob(new Dweller(), scene.center + 1), hero, 7);
  expect(hero.HP).toBe(hero.HT);
});

describe('积攒的伤害害死英雄', () => {
  function defer(target: typeof scene.hero | Dweller): DeferedDamage {
    const debuff = new DeferedDamage();
    debuff.attachTo(target);
    debuff.prolong(5);
    return debuff;
  }

  test('记下徽章，说一句话', () => {
    const { hero } = scene;
    hero.HP = 1;
    const badge = vi.spyOn(Badges, 'validateDeathFromGlyph');
    expect(defer(hero).act()).toBe(true);
    expect(hero.isAlive()).toBe(false);
    expect(badge).toHaveBeenCalled();
    expect(scene.logs.map((log) => log.kind)).toContain('negative');
  });

  test.each([
    ['怪物死了', () => putMob(new Dweller(), scene.center + 1), 1],
    ['英雄没死', () => scene.hero, 20],
  ])('%s时不记', (_, target, hp) => {
    const who = target();
    who.HP = hp;
    const badge = vi.spyOn(Badges, 'validateDeathFromGlyph');
    defer(who).act();
    expect(badge).not.toHaveBeenCalled();
  });
});

describe('繁殖', () => {
  test('周围只有一个空位时也放出镜像', () => {
    for (const offset of [-33, -32, -31, -1, 31, 32, 33]) {
      scene.level.set(scene.center + offset, Terrain.WALL);
    }
    useRolls(scene.view, [0.99, ...Array.from({ length: 30 }, () => 0.5)]);
    const duplicate = vi.spyOn(MirrorImage.prototype, 'duplicate');
    new Multiplicity().proc(armorOf(0), putMob(new Dweller(), scene.center - 2), scene.hero, 7);
    expect([...scene.level.mobs].filter((m) => m instanceof MirrorImage)).toHaveLength(1);
    expect(duplicate).toHaveBeenCalledWith(scene.hero);
  });
});

test.each([Multiplicity, Potential])('%o 害死英雄时记下是刻印害的', (Kind) => {
  scene.hero.HP = 1;
  const glyph = new Kind();
  const badge = vi.spyOn(Badges, 'validateDeathFromGlyph');
  useRolls(
    scene.view,
    Array.from({ length: 30 }, () => 0.99),
  );
  glyph.proc(armorOf(0), putMob(new Dweller(), scene.center + 1), scene.hero, 7);
  expect(scene.hero.isAlive()).toBe(false);
  expect(badge).toHaveBeenCalled();
});
