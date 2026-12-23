// 用测试语言走一遍任务角色的每个分支：提问的标题、正文、选项和喊话里不带记号的字母就是没迁的。新写的。
// 喊话单独查传给 yell 的文字：日志整行带着记号，里面嵌的英文看不出来。

import type { Answer } from '@logic/questions';
import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Ghost, GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Wandmaker, WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Generator } from '@logic/items/Generator';
import { Item } from '@logic/items/Item';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DriedRose } from '@logic/items/quest/DriedRose';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { files } from '@logic/outside';
import { answerQuestion } from '@logic/questions';
import { putMob } from '@logic/testing/item-scene';
import { lastQuestion, openNpcScene } from '@logic/testing/npc-scene';
import { PhantomFish } from '@logic/items/quest/PhantomFish';
import { RotberrySeed } from '@logic/plants/Rotberry';
import { setLanguage } from '@shared/i18n';

let scene: ItemScene;
let seen: string[];

beforeEach(() => {
  scene = openNpcScene();
  Generator.reset();
  setLanguage('test');
  seen = [];
  const yell = vi.spyOn(Mob.prototype, 'yell');
  yell.mockImplementation((text: string) => {
    seen.push(text);
  });
});

afterEach(() => {
  setLanguage('en');
  vi.restoreAllMocks();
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

/** 和最后一个对话框打一次交道：记下文字，再按 answer 回答。 */
function read(answer: Answer = null): void {
  const question = lastQuestion(scene);
  if (question.kind === 'dialog') {
    seen.push(question.title, question.text, ...question.options.map((option) => option.label));
  }
  answerQuestion(question.id, answer);
}

function give<T extends Item>(item: T): T {
  item.collect(scene.hero.belongings.backpack);
  return item;
}

function place<T extends Mob>(mob: T): T {
  return putMob(mob, scene.center + 1);
}

function setGhost(type: 'ROSE' | 'RAT' | 'CURSE'): void {
  const node = files.newBundle();
  node.put('spawned', true);
  node.put('type', type);
  node.put('left2kill', 8);
  node.put('given', false);
  node.put('depth', 1);
  node.put('processed', false);
  node.put('weapon', new Dagger());
  node.put('armor', new ClothArmor());
  const bundle = files.newBundle();
  bundle.put('sadGhost', node);
  GhostQuest.restoreFromBundle(bundle);
}

function check(): void {
  expect(seen.length).toBeGreaterThan(0);
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
}

test.each([
  ['ROSE', DriedRose],
  ['RAT', RatSkull],
] as const)('幽灵的 %s 任务：交代、催促、领奖和道别', (type, Wanted) => {
  setGhost(type);
  const ghost = place(new Ghost());
  ghost.interact();
  read();
  ghost.interact();
  read();
  give(new Wanted());
  ghost.interact();
  read({ option: 0 });
  check();
});

test('幽灵的诅咒任务：拒绝、接受、领奖', () => {
  setGhost('CURSE');
  const ghost = place(new Ghost());
  ghost.interact();
  read({ option: 1 });
  ghost.interact();
  read({ option: 0 });
  GhostQuest.given = true;
  ghost.interact();
  read({ option: 1 });
  check();
});

test.each([false, true])('铁匠：任务种类 %s 的每个分支和重铸的拒绝理由', (alternative) => {
  const smith = place(new Blacksmith());
  BlacksmithQuest.alternative = alternative;
  smith.interact();
  read();
  BlacksmithQuest.given = true;
  // 镐子没带
  smith.interact();
  read();
  const pick = give(new Pickaxe());
  // 东西不够
  smith.interact();
  read();
  if (alternative) {
    pick.bloodStained = true;
  } else {
    give(new DarkGold()).setQuantity(15);
  }
  smith.interact();
  read();
  // 重铸的窗口
  smith.interact();
  read();
  BlacksmithQuest.reforged = true;
  smith.interact();
  read();

  const broken = new Dagger();
  broken.identify();
  broken.degrade();
  const cursed = new Dagger();
  cursed.identify();
  cursed.cursed = true;
  const good = new Dagger();
  good.identify();
  for (const [a, b] of [
    [good, good],
    [good, new ClothArmor()],
    [good, new Dagger()],
    [good, cursed],
    [good, broken],
  ] as const) {
    seen.push(Blacksmith.verify(a, b) ?? '');
  }
  check();
});

test.each([false, true])('小恶魔：任务种类 %s 的交代、催促、奖励和道别', (alternative) => {
  Dungeon.depth = 18;
  const imp = place(new Imp());
  ImpQuest.alternative = alternative;
  const reward = new RingOfHaggler();
  ImpQuest.reward = reward;
  // 看见英雄时打招呼
  imp.act();
  imp.interact();
  read();
  imp.interact();
  read();
  give(new DwarfToken()).setQuantity(8);
  imp.interact();
  // 奖励窗口的标题是任务物品的名字，物品的文字不在 actors 下，这里不查。
  const offer = lastQuestion(scene);
  if (offer.kind !== 'dialog') {
    throw new Error('没有奖励窗口。');
  }
  seen.push(offer.text, ...offer.options.map((option) => option.label));
  answerQuestion(offer.id, { option: 0 });
  check();
});

test.each(['BERRY', 'DUST', 'FISH'] as const)('法杖匠的 %s 任务：交代、催促、领奖', (type) => {
  const maker = place(new Wandmaker());
  const wanted = { BERRY: RotberrySeed, DUST: CorpseDust, FISH: PhantomFish }[type];
  WandmakerQuest.type = type;
  WandmakerQuest.wand1 = new WandOfLightning();
  WandmakerQuest.wand2 = new WandOfLightning();
  // 放任务物品要真的关卡，这里只看对话。
  vi.spyOn(WandmakerQuest, 'handler').mockReturnValue({
    ...WandmakerQuest.handler(),
    placeItem: () => {},
  });
  maker.interact();
  read();
  maker.interact();
  read();
  give(new wanted());
  maker.interact();
  read({ option: 0 });
  check();
});

test('鼠王被吵醒和再说话、恶魔店主打招呼', () => {
  const king = place(new RatKing());
  king.interact();
  king.interact();
  place(new ImpShopkeeper()).act();
  expect(seen.length).toBeGreaterThanOrEqual(3);
  check();
});
