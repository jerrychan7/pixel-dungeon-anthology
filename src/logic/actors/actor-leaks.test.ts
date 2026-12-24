// 用测试语言走一遍角色和植物：玩家看到的每段文字都要带记号，没带记号的字母就是没迁的。新写的。

import { afterEach, beforeEach, expect, test } from 'vitest';
import type { Plant } from '@logic/plants/Plant';
import type { ItemScene } from '@logic/testing/item-scene';
import { setLanguage } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { SUBJECTS } from '@logic/result-cause';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOfId } from '@logic/class-ids';
import { Item } from '@logic/items/Item';
import { storedClasses } from '@logic/register-all';
import { openNpcScene } from '@logic/testing/npc-scene';
import { putMob } from '@logic/testing/item-scene';
import { Generator } from '@logic/items/Generator';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { PlantSeed } from '@logic/plants/Plant';

let scene: ItemScene;

beforeEach(() => {
  scene = openNpcScene();
  Generator.reset();
  setLanguage('test');
});

afterEach(() => {
  setLanguage('en');
});

/** 去掉记号里面的部分以后还剩字母，就是漏了。记号可以套着记号。 */
function leaked(text: string): boolean {
  let rest = text;
  let before = '';
  while (rest !== before) {
    before = rest;
    rest = rest.replaceAll(/\[\[[^[\]]*\]\]/g, '');
  }
  return /[A-Za-z]/.test(rest);
}

// 能打到英雄的怪物，法杖不算。
const MOB_IDS = [...SUBJECTS.keys()].filter((id) => id.startsWith('actors.'));

function makeMob(id: string): Mob {
  const cl: unknown = classOfId(id);
  const made: unknown = typeof cl === 'function' ? Reflect.construct(cl, []) : null;
  if (!(made instanceof Mob)) {
    throw new TypeError(`${id} 不是怪物`);
  }
  return made;
}

function ofType<T>(type: abstract new (...args: never[]) => T, prefix: string): T[] {
  return storedClasses().flatMap((entry) => {
    if (!entry.restorable || !entry.id.startsWith(prefix)) {
      return [];
    }
    const made: unknown = new entry.cl();
    return made instanceof type ? [made] : [];
  });
}

test('怪物的名字、说明、格挡说法和状态里没有漏迁的文字', () => {
  const seen: string[] = [];
  for (const id of MOB_IDS) {
    const mob = makeMob(id);
    seen.push(mob.name, mob.description(), mob.defenseVerb(), mob.state.status());
    seen.push(SUBJECTS.get(id)?.() ?? '');
  }
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
});

test('状态、气体、植物、种子、职业里没有漏迁的文字', () => {
  const seen: string[] = [];
  // 没有自己名字的状态显示类名，原版返回空串或不上状态栏。
  for (const buff of ofType(Buff, 'actors.buffs.')) {
    const named: { toString(): string } = buff;
    const name = named.toString();
    if (buff.icon() >= 0) {
      seen.push(name);
    }
  }
  for (const blob of ofType(Blob, 'actors.blobs.')) {
    seen.push(blob.tileDesc() ?? '');
  }
  for (const seed of ofType(PlantSeed, 'plants.')) {
    const plant: Plant = seed.couch(scene.hero.pos);
    seen.push(seed.name(), seed.info(), plant.plantName, plant.desc() ?? '');
    expect(seed).toBeInstanceOf(Item);
  }
  for (const cl of HeroClass.values) {
    seen.push(HeroClass.title(cl), ...HeroClass.perks(cl));
  }
  for (const sub of HeroSubClass.values) {
    seen.push(HeroSubClass.title(sub) ?? '', HeroSubClass.desc(sub) ?? '');
  }
  expect(seen.length).toBeGreaterThan(100);
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
});

test('打斗、上状态、任务角色说话里没有漏迁的文字', () => {
  const seen: string[] = [];
  const { hero } = scene;
  for (const id of MOB_IDS) {
    const mob = makeMob(id);
    putMob(mob, scene.center + 1);
    if (id.includes('npcs')) {
      continue;
    }
    hero.HP = hero.HT = 10000;
    mob.attack(hero);
    mob.HP = mob.HT = 10000;
    hero.attack(mob);
    mob.yell(() => '');
    scene.level.mobs.delete(mob);
  }
  for (const id of ['Ghost', 'Blacksmith', 'Imp', 'RatKing', 'Wandmaker', 'ImpShopkeeper']) {
    const npc = makeMob(`actors.mobs.npcs.${id}`);
    putMob(npc, scene.center + 1);
    seen.push(npc.name, npc.description(), npc.defenseVerb());
  }
  for (const event of scene.view.events) {
    if (event.kind === 'text' && !/^[^A-Za-z]*$/.test(event.text)) {
      seen.push(event.text);
    }
  }
  seen.push(...scene.logs.map((log) => log.text).filter((text) => !/badge/i.test(text)));
  expect(seen.length).toBeGreaterThan(30);
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
});
