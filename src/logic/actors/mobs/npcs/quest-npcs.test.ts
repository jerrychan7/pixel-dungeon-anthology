// 覆盖：[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem,beckon)、[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact,spawn,processSewersKill,complete,storeInBundle,restoreFromBundle,reset,relocate)和 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#act,interact,flee,spawn,process,complete,storeInBundle,restoreFromBundle,reset)。

import type { RegularLevel } from '@logic/levels/RegularLevel';
import type { SmallScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { CharSprite } from '@logic/actors/CharSprite';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { Golem } from '@logic/actors/mobs/Golem';
import { Monk } from '@logic/actors/mobs/Monk';
import { Ghost, GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { Generator } from '@logic/items/Generator';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { DriedRose } from '@logic/items/quest/DriedRose';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { Journal } from '@logic/Journal';
import { answerQuestion } from '@logic/questions';
import { setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { HERO_POS, place } from '@logic/testing/small-level';
import { Bundle } from '@platform/Bundle';
import { present } from '@shared/at';

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
  Journal.reset();
  scene.hero.live();
});

// 任务用到的只是一层能放怪物和物品的关卡。
function level(cell: number): RegularLevel {
  scene.level.randomRespawnCell = () => cell;
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 任务只用到 Level 的成员。
  return scene.level as unknown as RegularLevel;
}

function lastQuestion(): { id: number; text: string } {
  const question = scene.view.questions.at(-1);
  if (question?.kind !== 'dialog') {
    throw new Error('没有对话框。');
  }
  return question;
}

function spawnGhost(depth: number, kind: number): Ghost {
  Dungeon.depth = depth;
  const real = level(HERO_POS + 3);
  // 只控制要不要出现和任务种类，之后的奖励用固定的随机数。
  const before = [...scene.level.mobs].length;
  let tries = 0;
  while ([...scene.level.mobs].length === before) {
    GhostQuest.reset();
    GhostQuest.spawn(real);
    tries += 1;
    if (tries > 200) {
      throw new Error('幽灵一直没出现。');
    }
    const ghost = [...scene.level.mobs].find((m) => m instanceof Ghost);
    if (ghost !== undefined && questType() !== kind) {
      scene.level.mobs.delete(ghost);
    }
  }
  const spawned = present(
    [...scene.level.mobs].find((m) => m instanceof Ghost),
    '幽灵',
  );
  // 真实的游戏里进入这一层时给它画面。
  spawned.spriteOrNull = new CharSprite(spawned);
  return spawned;
}

// 从存档里读出任务种类：0 玫瑰、1 老鼠、2 诅咒。
function questType(): number {
  const bundle = new Bundle();
  GhostQuest.storeInBundle(bundle);
  return ['ROSE', 'RAT', 'CURSE'].indexOf(bundle.getBundle('sadGhost').getString('type'));
}

function saved(): Bundle {
  const bundle = new Bundle();
  GhostQuest.storeInBundle(bundle);
  return bundle.getBundle('sadGhost');
}

describe('幽灵', () => {
  test('第一层不出现，第四层一定出现', () => {
    Dungeon.depth = 1;
    GhostQuest.spawn(level(HERO_POS + 3));
    expect(saved().getBoolean('spawned')).toBe(false);
    Dungeon.depth = 4;
    GhostQuest.spawn(level(HERO_POS + 3));
    expect(saved().getBoolean('spawned')).toBe(true);
    expect(saved().getInt('depth')).toBe(4);
    expect(GhostQuest.weapon?.isIdentified()).toBe(true);
    expect(GhostQuest.armor).not.toBeNull();
  });

  test('第一层不出现时不取随机数', () => {
    Dungeon.depth = 1;
    useRolls(scene.view, []);
    GhostQuest.spawn(level(HERO_POS + 3));
    expect(saved().getBoolean('spawned')).toBe(false);
  });

  test('玫瑰任务：没掉出来的一次杀怪让剩下的次数减一', () => {
    const ghost = spawnGhost(4, 0);
    ghost.interact();
    Dungeon.depth = 4;
    useRolls(scene.view, [pick(1, 8)]);
    GhostQuest.processSewersKill(HERO_POS + 6);
    expect(saved().getInt('left2kill')).toBe(7);
  });

  test('不会受伤，闪避很高，不理会状态和召唤', () => {
    const ghost = place(new Ghost(), HERO_POS + 3);
    ghost.damage(100, {});
    ghost.beckon(3);
    expect(ghost.HP).toBe(1);
    expect(ghost.target).toBe(-1);
    expect(ghost.defenseSkill(scene.hero)).toBe(1000);
    expect(ghost.speed()).toBe(0.5);
    expect(ghost.reset()).toBe(true);
    expect(ghost.state).toBe(ghost.WANDERING);
  });

  test('玫瑰任务：交代、催促、掉落、领奖', () => {
    const ghost = spawnGhost(4, 0);
    ghost.interact();
    expect(lastQuestion().text).toContain('_dried rose_');
    expect(saved().getBoolean('given')).toBe(true);
    ghost.interact();
    expect(lastQuestion().text).toContain('_Find the rose_');

    Dungeon.depth = 4;
    // 减到 1 时一定掉。
    for (let i = 0; i < 8; i += 1) {
      GhostQuest.processSewersKill(HERO_POS + 6);
    }
    expect(scene.level.heaps.get(HERO_POS + 6)?.peek()).toBeInstanceOf(DriedRose);

    new DriedRose().collect(scene.hero.belongings.backpack);
    ghost.interact();
    const weapon = GhostQuest.weapon;
    answerQuestion(lastQuestion().id, { option: 0 });
    expect(scene.hero.belongings.getItem(DriedRose)).toBeNull();
    expect([...scene.hero.belongings]).toContain(weapon);
    expect(scene.level.mobs.has(ghost)).toBe(false);
    expect(GhostQuest.weapon).toBeNull();
  });

  test('老鼠任务：杀怪时放出腐臭老鼠，带来头骨换护甲', () => {
    const ghost = spawnGhost(4, 1);
    ghost.interact();
    Dungeon.depth = 4;
    level(HERO_POS + 8);
    GhostQuest.processSewersKill(HERO_POS);
    expect([...scene.level.mobs].some((m) => m instanceof FetidRat)).toBe(true);
    new RatSkull().collect(scene.hero.belongings.backpack);
    ghost.interact();
    const armor = GhostQuest.armor;
    answerQuestion(lastQuestion().id, { option: 1 });
    expect([...scene.hero.belongings]).toContain(armor);
  });

  test('别的层杀怪不算', () => {
    const ghost = spawnGhost(4, 1);
    ghost.interact();
    Dungeon.depth = 3;
    GhostQuest.processSewersKill(HERO_POS);
    expect([...scene.level.mobs].some((m) => m instanceof FetidRat)).toBe(false);
  });

  test('诅咒任务：拒绝时换地方，接受时变成怪物', () => {
    const ghost = spawnGhost(4, 2);
    ghost.interact();
    level(HERO_POS + 9);
    answerQuestion(lastQuestion().id, { option: 1 });
    expect(ghost.pos).toBe(HERO_POS + 9);
    ghost.interact();
    answerQuestion(lastQuestion().id, { option: 0 });
    expect(saved().getBoolean('given')).toBe(true);
    expect([...scene.level.mobs].some((m) => m instanceof CursePersonification)).toBe(true);
    expect(scene.level.mobs.has(ghost)).toBe(false);
  });

  test('任务进存档，旧存档的 ILLEGAL 按 alternative 认', () => {
    spawnGhost(4, 0);
    const bundle = new Bundle();
    GhostQuest.storeInBundle(bundle);
    const weapon = GhostQuest.weapon?.constructor;
    GhostQuest.reset();
    GhostQuest.restoreFromBundle(bundle);
    expect(GhostQuest.weapon?.constructor).toBe(weapon);
    expect(saved().getInt('left2kill')).toBe(8);

    const old = bundle.getBundle('sadGhost');
    old.put('type', 'ILLEGAL');
    old.put('alternative', true);
    const wrapper = new Bundle();
    wrapper.put('sadGhost', old);
    GhostQuest.restoreFromBundle(wrapper);
    expect(saved().getString('type')).toBe('RAT');
  });
});

function spawnImp(alternative: boolean): Imp {
  Dungeon.depth = 19;
  for (;;) {
    ImpQuest.reset();
    ImpQuest.spawn(level(HERO_POS + 3));
    const imp = present(
      [...scene.level.mobs].find((m) => m instanceof Imp),
      '小恶魔',
    );
    if (ImpQuest.alternative === alternative) {
      imp.spriteOrNull = new CharSprite(imp);
      return imp;
    }
    scene.level.mobs.delete(imp);
  }
}

describe('小恶魔', () => {
  test('第 16 层不取随机数', () => {
    Dungeon.depth = 16;
    useRolls(scene.view, []);
    ImpQuest.spawn(level(HERO_POS + 3));
    expect([...scene.level.mobs]).toHaveLength(0);
  });

  test('奖励的戒指在生成出来的等级上再升两级', () => {
    const ring = new RingOfHaggler();
    vi.spyOn(Generator, 'randomOf').mockReturnValue(ring);
    spawnImp(false);
    expect([ImpQuest.reward, ring.level(), ring.cursed]).toEqual([ring, 2, true]);
  });

  test('16 层以内不出现；出现时带一个诅咒的 +2 戒指', () => {
    Dungeon.depth = 16;
    ImpQuest.spawn(level(HERO_POS + 3));
    expect([...scene.level.mobs]).toHaveLength(0);
    spawnImp(true);
    expect(ImpQuest.reward?.cursed).toBe(true);
    // 戒指生成时至少是 0 级，再升两级。
    expect(ImpQuest.reward?.level()).toBeGreaterThanOrEqual(2);
  });

  test('看见英雄时招呼一次', () => {
    const imp = place(new Imp(), HERO_POS + 3);
    imp.act();
    imp.act();
    expect(scene.log.filter((m) => m.text.includes('Psst'))).toHaveLength(1);
  });

  test('把脚下的物品扔到旁边', () => {
    const imp = place(new Imp(), HERO_POS + 3);
    scene.level.drop(new Food(), imp.pos);
    useRolls(scene.view, [pick(0, 8)]);
    imp.act();
    expect(scene.level.heaps.get(HERO_POS + 3)).toBeNull();
    expect(scene.level.heaps.size()).toBe(1);
  });

  test.each([
    [true, 8, Monk, Golem],
    [false, 6, Golem, Monk],
  ])('武僧任务 %s 要 %i 个信物', (alternative, need, target, other) => {
    const imp = spawnImp(alternative);
    ImpQuest.process(new target());
    expect(scene.level.heaps.size()).toBe(0);
    imp.interact();
    expect(lastQuestion().text).toContain(alternative ? '_monks_' : '_golems_');

    const miss = new other();
    miss.pos = HERO_POS + 7;
    ImpQuest.process(miss);
    expect(scene.level.heaps.size()).toBe(0);
    const hit = new target();
    hit.pos = HERO_POS + 7;
    ImpQuest.process(hit);
    expect(scene.level.heaps.get(HERO_POS + 7)?.peek()).toBeInstanceOf(DwarfToken);

    const tokens = new DwarfToken();
    tokens.setQuantity(need - 1);
    tokens.collect(scene.hero.belongings.backpack);
    imp.interact();
    expect(lastQuestion().text).not.toContain('heirloom');

    new DwarfToken().collect(scene.hero.belongings.backpack);
    imp.interact();
    expect(lastQuestion().text).toContain('heirloom');
    // 窗口和别的任务窗口一样，标题是小恶魔的图和名字。
    expect(lastQuestion()).toMatchObject({ icon: { char: imp.look() }, title: 'Ambitious imp' });
    const reward = ImpQuest.reward;
    answerQuestion(lastQuestion().id, { option: 0 });
    expect([...scene.hero.belongings]).toContain(reward);
    // 和 1.9.1 不同：1.9.1 把徽记全部拿走，1.9.2a 只拿走一个。
    expect(scene.hero.belongings.getItem(DwarfToken)?.quantity()).toBe(need - 1);
    expect(scene.level.mobs.has(imp)).toBe(false);
    expect(ImpQuest.isCompleted()).toBe(true);
    expect(ImpQuest.reward).toBeNull();
  });

  test('进存档；reset 不清 completed', () => {
    spawnImp(true);
    ImpQuest.complete();
    ImpQuest.reset();
    expect(ImpQuest.isCompleted()).toBe(true);
    spawnImp(true);
    const bundle = new Bundle();
    ImpQuest.storeInBundle(bundle);
    ImpQuest.reset();
    ImpQuest.restoreFromBundle(bundle);
    expect(ImpQuest.reward).not.toBeNull();
    ImpQuest.restoreFromBundle(new Bundle());
    expect(ImpQuest.reward).not.toBeNull();
  });
});
