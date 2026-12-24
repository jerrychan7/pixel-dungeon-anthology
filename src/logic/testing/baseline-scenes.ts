// 为固定种子比对摆好的场面：每个场面自己开一局，只做一件事，记下每一步之后的状态。
// 只给 original-baseline.test.ts 用。
//
// 多数场面用一块手工铺的方形房间代替生成出来的关卡，这样改了关卡生成，这些场面的结果不跟着变。

import type { Armor, Glyph } from '@logic/items/armor/Armor';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Item } from '@logic/items/Item';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Enchantment } from '@logic/items/weapon/Weapon';
import type { Wand } from '@logic/items/wands/Wand';
import { vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Buff } from '@logic/actors/buffs/Buff';
import { Slow as SlowBuff } from '@logic/actors/buffs/Slow';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Brute } from '@logic/actors/mobs/Brute';
import { Eye } from '@logic/actors/mobs/Eye';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Golem } from '@logic/actors/mobs/Golem';
import { Monk } from '@logic/actors/mobs/Monk';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Rat } from '@logic/actors/mobs/Rat';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Yog } from '@logic/actors/mobs/Yog';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Affection } from '@logic/items/armor/glyphs/Affection';
import { AntiEntropy } from '@logic/items/armor/glyphs/AntiEntropy';
import { AutoRepair } from '@logic/items/armor/glyphs/AutoRepair';
import { Bounce } from '@logic/items/armor/glyphs/Bounce';
import { Displacement } from '@logic/items/armor/glyphs/Displacement';
import { Entanglement } from '@logic/items/armor/glyphs/Entanglement';
import { Metabolism } from '@logic/items/armor/glyphs/Metabolism';
import { Multiplicity } from '@logic/items/armor/glyphs/Multiplicity';
import { Potential } from '@logic/items/armor/glyphs/Potential';
import { Stench } from '@logic/items/armor/glyphs/Stench';
import { Viscosity } from '@logic/items/armor/glyphs/Viscosity';
import { HeapType } from '@logic/items/HeapType';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { WandOfTeleportation } from '@logic/items/wands/WandOfTeleportation';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { Horror } from '@logic/items/weapon/enchantments/Horror';
import { Instability } from '@logic/items/weapon/enchantments/Instability';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { Paralysis } from '@logic/items/weapon/enchantments/Paralysis';
import { Poison } from '@logic/items/weapon/enchantments/Poison';
import { Shock } from '@logic/items/weapon/enchantments/Shock';
import { Slowness } from '@logic/items/weapon/enchantments/Slowness';
import { Tempering } from '@logic/items/weapon/enchantments/Tempering';
import { BattleAxe } from '@logic/items/weapon/melee/BattleAxe';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Glaive } from '@logic/items/weapon/melee/Glaive';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import { Mace } from '@logic/items/weapon/melee/Mace';
import { Quarterstaff } from '@logic/items/weapon/melee/Quarterstaff';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { WarHammer } from '@logic/items/weapon/melee/WarHammer';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { isLeaving, leaveLevel } from '@logic/leaving';
import { FirebloomSeed } from '@logic/plants/Firebloom';
import { Statistics } from '@logic/Statistics';
import { itemText, levelFields, terrainCounts } from '@logic/testing/baseline-digest';
import { Run } from '@logic/testing/baseline-script';
import { at, present } from '@shared/at';

class Arena extends Level {
  protected build(): boolean {
    return true;
  }
  protected decorate(): void {}
  protected createMobs(): void {}
  protected createItems(): void {}

  // 不定时补充怪物。
  override respawner(): Actor | null {
    return null;
  }
}

// 房间中间的格子，英雄开始时站在这里。
const CENTER = 16 * LevelGrid.WIDTH + 16;
const RADIUS = 6;

// 中心往右 dx 格、往下 dy 格。
function cell(dx: number, dy = 0): number {
  return CENTER + dx + dy * LevelGrid.WIDTH;
}

// 四面是墙、里面全是空地的房间。
function room(): Level {
  const level = new Arena();
  level.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.WALL);
  level.visited = level.map.map(() => false);
  level.mapped = level.map.map(() => true);
  level.entrance = CENTER;
  level.exit = cell(RADIUS);
  for (let at_ = 0; at_ < LevelGrid.LENGTH; at_ += 1) {
    const inside =
      Math.abs((at_ % LevelGrid.WIDTH) - 16) <= RADIUS &&
      Math.abs(Math.trunc(at_ / LevelGrid.WIDTH) - 16) <= RADIUS;
    // 左上角另有一间看不见的小屋。传送要挑一个看不见的格子，没有的话会一直挑下去。
    const hidden =
      at_ % LevelGrid.WIDTH >= 1 &&
      at_ % LevelGrid.WIDTH <= 5 &&
      at_ >= LevelGrid.WIDTH &&
      at_ < 6 * LevelGrid.WIDTH;
    level.set(at_, inside || hidden ? Terrain.EMPTY : Terrain.WALL);
  }
  return level;
}

// 开一局，第 depth 层是上面的房间，英雄站在中间。
function arena(seed: number, heroClass: HeroClass, depth = 1): Run {
  // 进入一层时游戏会存档，这个房间的类没有登记编号，存不了。
  const save = vi.spyOn(DungeonSaves, 'saveAll').mockImplementation(() => {});
  const run = new Run(seed, heroClass, () => {
    Dungeon.depth = depth;
    return room();
  });
  save.mockRestore();
  return run;
}

// 开一局，直接生成第 depth 层，不经过前面的层。
function generated(seed: number, heroClass: HeroClass, depth: number): Run {
  return new Run(seed, heroClass, () => {
    Dungeon.depth = depth - 1;
    return DungeonSetup.newLevel();
  });
}

// 按平常下楼的步骤走到第 depth 层。
function descendTo(run: Run, depth: number): void {
  Dungeon.depth = depth - 1;
  Statistics.deepestFloor = depth - 1;
  leaveLevel('descend');
  run.play.change();
}

// 放一只怪。给了 hp 时血量改成它，让怪撑得过整个场面。
function spawn(mob: Mob, pos: number, hp?: number): Mob {
  if (hp !== undefined) {
    mob.HP = mob.HT = hp;
  }
  mob.pos = pos;
  mob.state = mob.HUNTING;
  GameScene.addMob(mob);
  mob.sprite.place(pos);
  mob.beckon(Dungeon.hero.pos);
  return mob;
}

function give<T extends Item>(item: T): T {
  item.identify();
  item.collect(Dungeon.hero.belongings.backpack);
  return item;
}

function heroAs(hp: number, str = 20): void {
  const { hero } = Dungeon;
  hero.HP = hero.HT = hp;
  hero.STRValue = str;
  // 命中和闪避随等级涨，打高层的怪时要有打中的机会。
  hero['attackSkillValue'] = 25;
  hero['defenseSkillValue'] = 10;
  Dungeon.observe();
}

// 写成函数：加载文件时就读这些类会违反 logic-imports 的检查。
function wandClasses(): readonly (new () => Wand)[] {
  return [
    WandOfMagicMissile,
    WandOfTeleportation,
    WandOfSlowness,
    WandOfFirebolt,
    WandOfPoison,
    WandOfRegrowth,
    WandOfBlink,
    WandOfLightning,
    WandOfAmok,
    WandOfReach,
    WandOfFlock,
    WandOfDisintegration,
    WandOfAvalanche,
  ];
}

// 每根法杖升两级，对着一只怪放四次，再休息几回合看充能和留下的状态。后一半是战斗法师拿它打完再放。
export function wands(): string[] {
  return wandClasses().flatMap((Kind, index) => {
    const run = arena(1000 + index, 'MAGE', 12);
    heroAs(200);
    const wand = new Kind();
    wand.upgradeBy(2);
    give(wand);
    const target = spawn(new Brute(), cell(3), 400);
    spawn(new Gnoll(), cell(4), 200);
    spawn(new Gnoll(), cell(3, 2), 200);
    const name = Kind.name;
    for (let i = 1; i <= 4; i += 1) {
      run.aimAt = Kind === WandOfBlink ? cell(-3, i - 2) : target.pos;
      run.act(wand, 'ZAP');
      run.record(`${name} 第${i}次施放`);
    }
    for (let i = 1; i <= 4; i += 1) {
      run.rest();
      run.record(`${name} 休息${i}`);
    }
    Dungeon.hero.subClass = HeroSubClass.BATTLEMAGE;
    run.act(wand, 'ZAP');
    run.record(`${name} 战斗法师施放`);
    return run.lines;
  });
}

// 写成函数：加载文件时就读这些类会违反 logic-imports 的检查。
function enchantmentClasses(): readonly (new () => Enchantment)[] {
  return [
    Death,
    Fire,
    Horror,
    Instability,
    Leech,
    Luck,
    Paralysis,
    Poison,
    Shock,
    Slowness,
    Tempering,
  ];
}

// 每种附魔用升三级的剑打同一只怪。
export function enchantments(): string[] {
  return enchantmentClasses().flatMap((Kind, index) => {
    const run = arena(1100 + index, 'WARRIOR', 12);
    heroAs(500);
    const sword = new Sword();
    sword.upgradeBy(3);
    sword.identify();
    sword.enchantWith(new Kind());
    Dungeon.hero.belongings.weapon = sword;
    // 吸血要在英雄掉了血时才看得出来。
    Dungeon.hero.HP = 300;
    // 不用豺狼蛮兵：它不会害怕，看不出恐惧附魔。
    const target = spawn(new Gnoll(), cell(1), 2000);
    for (let i = 1; i <= 20 && target.isAlive(); i += 1) {
      run.tap(target.pos);
      run.record(`${Kind.name} 第${i}下`);
    }
    return run.lines;
  });
}

// 写成函数：加载文件时就读这些类会违反 logic-imports 的检查。
function glyphClasses(): readonly (new () => Glyph)[] {
  return [
    Affection,
    AntiEntropy,
    AutoRepair,
    Bounce,
    Displacement,
    Entanglement,
    Metabolism,
    Multiplicity,
    Potential,
    Stench,
    Viscosity,
  ];
}

// 每种刻印穿在身上，站着挨一只怪打。
export function glyphs(): string[] {
  return glyphClasses().flatMap((Kind, index) => {
    const run = arena(1200 + index, 'WARRIOR', 8);
    heroAs(500);
    const armor: Armor = new ClothArmor();
    armor.upgrade();
    armor.identify();
    armor.inscribeWith(new Kind());
    Dungeon.hero.belongings.armor = armor;
    // 闪避归零，每次都打得到。
    Dungeon.hero['defenseSkillValue'] = 0;
    Dungeon.gold = 100;
    spawn(new Brute(), cell(1), 2000);
    for (let i = 1; i <= 10; i += 1) {
      run.rest();
      run.record(`${Kind.name} 第${i}回合`);
    }
    return run.lines;
  });
}

// 英雄和怪带着减速状态时各自走几步、打几下。
export function slowed(): string[] {
  return (['英雄减速', '怪物减速', '都减速'] as const).flatMap((title, index) => {
    const run = arena(1300 + index, 'ROGUE', 3);
    heroAs(300);
    const mob = spawn(new Gnoll(), cell(4), 300);
    if (title !== '怪物减速') {
      Buff.prolong(Dungeon.hero, SlowBuff, 8);
    }
    if (title !== '英雄减速') {
      Buff.prolong(mob, SlowBuff, 8);
    }
    for (let i = 1; i <= 14; i += 1) {
      if (i <= 5) {
        run.tap(cell(-i));
      } else {
        run.tap(mob.pos);
      }
      run.record(`${title} 第${i}步`);
    }
    return run.lines;
  });
}

// 狂战士从血量高于四成打到低于四成，再回到高处。
export function berserker(): string[] {
  const run = arena(1400, 'WARRIOR', 8);
  heroAs(1000);
  Dungeon.hero.subClass = HeroSubClass.BERSERKER;
  const mob = spawn(new Brute(), cell(1), 3000);
  const fight = (title: string, turns: number): void => {
    for (let i = 1; i <= turns; i += 1) {
      run.tap(mob.pos);
      run.record(`${title} 第${i}下`);
    }
  };
  Dungeon.hero.HP = 900;
  fight('血多', 3);
  // 一下打不掉这么多血，这几回合血量一直高于四成。
  Dungeon.hero.HP = 480;
  fight('四成以上', 3);
  Dungeon.hero.HP = 410;
  fight('四成上下', 6);
  Dungeon.hero.HP = 350;
  fight('血少', 6);
  Dungeon.hero.HP = 1000;
  fight('回血以后', 3);
  return run.lines;
}

// 狂战士身边除了挨打的那只怪，另外站着 0、1、3 只，记下每一下花的时间。
export function surrounded(): string[] {
  const others = [cell(0, -1), cell(-1), cell(0, 1)];
  return [0, 1, 3].flatMap((count) =>
    (['血多', '血少'] as const).flatMap((health) => {
      const run = arena(1450 + count, 'WARRIOR', 8);
      heroAs(1000);
      Dungeon.hero.subClass = HeroSubClass.BERSERKER;
      Dungeon.hero.HP = health === '血多' ? 900 : 300;
      const target = spawn(new Brute(), cell(1), 3000);
      for (const pos of others.slice(0, count)) {
        spawn(new Brute(), pos, 3000);
      }
      // 第一次点怪时英雄刚发现敌人，动作被打断，不花时间。先点掉这一次。
      run.tap(target.pos);
      for (let i = 1; i <= 6; i += 1) {
        const before = Actor['now'];
        run.tap(target.pos);
        // 第一下之前英雄的时间是比 0 小一点点的数，按 0 算。
        const spent = Actor['now'] - Math.max(before, 0);
        run.record(`另有${count}只 ${health} 第${i}下`, [`耗时=${spent.toFixed(3)}`]);
      }
      return run.lines;
    }),
  );
}

// 在献祭之火上接连杀怪直到给出奖励，再让英雄自己死在火上。
export function sacrifice(): string[] {
  const run = arena(1500, 'WARRIOR', 3);
  heroAs(200, 25);
  const fire = new SacrificialFire();
  fire.seed(cell(1), 20);
  Dungeon.level.blobs.set(SacrificialFire, fire);
  Actor.add(fire);
  const kinds = [Rat, Gnoll, Brute];
  for (const [index, Kind] of kinds.entries()) {
    const mob = spawn(new Kind(), cell(1));
    // 先过一回合，让火给它加上标记。
    run.rest();
    run.record(`第${index + 1}只${Kind.name} 站到火上`);
    for (let i = 1; i <= 8 && mob.isAlive(); i += 1) {
      run.tap(mob.pos);
      run.record(`第${index + 1}只${Kind.name} 第${i}下`);
    }
  }
  fire.seed(cell(1), 500);
  run.tap(cell(1));
  run.rest();
  run.record('英雄走到火上');
  Dungeon.hero.HP = 1;
  Dungeon.hero['defenseSkillValue'] = 0;
  spawn(new Brute(), cell(2));
  for (let i = 1; i <= 6 && Dungeon.hero.isAlive(); i += 1) {
    run.rest();
    run.record(`英雄在火上 第${i}回合`);
  }
  return [...run.lines, ...emptyFire()];
}

// 火上没有角色，旁边站着不动的怪。
function emptyFire(): string[] {
  const run = arena(1501, 'WARRIOR', 3);
  heroAs(200, 25);
  const fire = new SacrificialFire();
  fire.seed(cell(3), 20);
  Dungeon.level.blobs.set(SacrificialFire, fire);
  Actor.add(fire);
  for (const pos of [cell(4), cell(3, 1), cell(2, -1), cell(5)]) {
    const mob = spawn(new Gnoll(), pos);
    mob.state = mob.PASSIVE;
  }
  for (let i = 1; i <= 8; i += 1) {
    run.rest();
    run.record(`火上没有角色 第${i}回合`);
  }
  return run.lines;
}

export function mirrorImages(): string[] {
  const run = arena(1600, 'ROGUE', 8);
  heroAs(200);
  const sword = new Sword();
  sword.identify();
  Dungeon.hero.belongings.weapon = sword;
  spawn(new Brute(), cell(4));
  spawn(new Gnoll(), cell(-4));
  spawn(new Gnoll(), cell(0, 4), 60);
  run.act(give(new ScrollOfMirrorImage()), 'READ');
  run.record('读镜像卷轴');
  for (let i = 1; i <= 12; i += 1) {
    run.rest();
    run.record(`镜像 第${i}回合`);
  }
  return run.lines;
}

export function wipeOut(): string[] {
  const run = arena(1700, 'HUNTRESS', 22);
  heroAs(200);
  spawn(new Succubus(), cell(3));
  spawn(new Scorpio(), cell(-3));
  spawn(new Golem(), cell(0, 5));
  spawn(new Yog(), cell(0, -5));
  Dungeon.level.drop(new PotionOfHealing(), cell(2, 2)).type = HeapType.FOR_SALE;
  Dungeon.level.drop(new PotionOfHealing(), cell(-2, 2)).type = HeapType.MIMIC;
  run.act(give(new ScrollOfWipeOut()), 'READ');
  run.record('读灭绝卷轴');
  for (let i = 1; i <= 3; i += 1) {
    run.rest();
    run.record(`读完以后 第${i}回合`);
  }
  return run.lines;
}

// 依次把各类物品放进嬗变井。
export function transmutation(): string[] {
  const items: readonly [string, () => Item][] = [
    ...[
      Knuckles,
      Dagger,
      Spear,
      Quarterstaff,
      Sword,
      Mace,
      Longsword,
      BattleAxe,
      Glaive,
      WarHammer,
      ShortSword,
    ].map((Kind): [string, () => Item] => [Kind.name, () => new Kind()]),
    ['附魔的剑+2', () => new Sword().enchantWith(new Fire()).upgradeBy(2)],
    ['降级的锤', () => new WarHammer().degradeBy(1)],
    ['升级卷轴', () => new ScrollOfUpgrade()],
    ['附魔卷轴', () => new ScrollOfEnchantment()],
    ['鉴定卷轴', () => new ScrollOfIdentify()],
    ['力量药水', () => new PotionOfStrength()],
    ['神力药水', () => new PotionOfMight()],
    ['治疗药水', () => new PotionOfHealing()],
    ['诅咒戒指+2', () => Object.assign(new RingOfPower().upgradeBy(2), { cursed: true })],
    ['法杖+3', () => new WandOfMagicMissile().upgradeBy(3)],
    ['降级法杖', () => new WandOfFirebolt().degradeBy(1)],
    ['种子', () => new FirebloomSeed()],
    ['布甲', () => new ClothArmor()],
    ['飞镖', () => new Dart()],
  ];
  const run = arena(1800, 'WARRIOR', 8);
  const well = cell(3);
  return items.map(([title, make]) => {
    Dungeon.level.heaps.clear();
    Dungeon.level.set(well, Terrain.WELL);
    const water = Dungeon.level.blobOf(WaterOfTransmutation) ?? new WaterOfTransmutation();
    water.seed(well, 1);
    Dungeon.level.blobs.set(WaterOfTransmutation, water);
    const item = make();
    const before = itemText(item);
    Dungeon.level.drop(item, well);
    WellWater.affectCell(well);
    return [`${title}`, `放进=${before}`, ...levelFields(), `随机数=${run.rolls}`].join(' | ');
  });
}

// 生成一层出现小恶魔的城市层，接任务、杀目标、交任务，再看任务完成后的商店层。
export function impQuest(): string[] {
  // 两个种子分别抽到杀武僧和杀魔像。
  return [1900, 1902].flatMap((seed, index) => {
    // 第 19 层一定出现小恶魔。
    const run = generated(seed, 'WARRIOR', 19);
    const name = `任务${index + 1}`;
    const imp = at(
      [...Dungeon.level.mobs].filter((mob) => mob instanceof Imp),
      0,
    );
    // 别的怪会打断交谈。
    // 杀怪会改这个集合，遍历原来的那一份。
    for (const mob of new Set(Dungeon.level.mobs)) {
      if (mob !== imp) {
        mob.die(run);
      }
    }
    Dungeon.level.heaps.clear();
    heroAs(500, 25);
    const visit = (title: string): void => {
      const { hero } = Dungeon;
      const near = at(
        LevelGrid.NEIGHBOURS8.map((ofs) => imp.pos + ofs).filter(
          (pos) => LevelGrid.passable[pos] === true && Actor.findChar(pos) === null,
        ),
        0,
      );
      hero.pos = near;
      hero.sprite.place(near);
      Dungeon.observe();
      run.tap(imp.pos);
      run.record(`${name} ${title}`);
    };
    visit('接任务');
    const Target = ImpQuest.alternative ? Monk : Golem;
    const tokens = ImpQuest.alternative ? 8 : 6;
    for (let i = 0; i < tokens; i += 1) {
      const mob = new Target();
      mob.pos = Dungeon.hero.pos;
      GameScene.addMob(mob);
      mob.die(run);
      const heap = Dungeon.level.heaps.get(mob.pos);
      if (heap !== null) {
        heap.pickUp().collect(Dungeon.hero.belongings.backpack);
      }
    }
    run.record(`${name} 杀了${tokens}只${Target.name}`);
    // 领奖的对话框选第一项。
    run.choose = 0;
    visit('交任务领奖励');
    run.choose = null;
    // 第 19 层里打怪取了几次随机数，不影响第 21 层。
    run.reseed(seed + 1);
    descendTo(run, 21);
    run.lines.push(
      [
        `${name} 完成后的第21层`,
        ...levelFields(),
        `地形=${terrainCounts()}`,
        `随机数=${run.rolls}`,
      ].join(' | '),
    );
    return run.lines;
  });
}

// 恶魔大厅的怪各自和英雄打几回合，最后是 Yog 和它的两只手。
export function hallsMobs(): string[] {
  const fights = [Succubus, Eye, Scorpio].flatMap((Kind, index) => {
    const run = arena(2000 + index, 'WARRIOR', 23);
    heroAs(1000, 25);
    const sword = new Sword();
    sword.upgradeBy(5);
    sword.identify();
    Dungeon.hero.belongings.weapon = sword;
    const mob = spawn(new Kind(), cell(5), 300);
    for (let i = 1; i <= 25 && mob.isAlive(); i += 1) {
      // 前面站着不动，让远处的怪先出手。
      if (i <= 10) {
        run.rest();
      } else {
        run.tap(mob.pos);
      }
      run.record(`${Kind.name} 第${i}回合`);
    }
    return run.lines;
  });
  const run = arena(2100, 'WARRIOR', 25);
  heroAs(2000, 25);
  const sword = new Sword();
  sword.upgradeBy(15);
  sword.identify();
  Dungeon.hero.belongings.weapon = sword;
  const yog = new Yog();
  spawn(yog, cell(4));
  yog.spawnFists();
  for (let i = 1; i <= 60 && yog.isAlive(); i += 1) {
    const others = [...Dungeon.level.mobs].filter((mob) => mob !== yog);
    const target =
      others.find((mob) => LevelGrid.adjacent(Dungeon.hero.pos, mob.pos)) ?? others[0] ?? yog;
    run.tap(target.pos);
    run.record(`Yog 第${i}回合`);
  }
  return [...fights, ...run.lines];
}

// 在生成出来的第 22 到 26 层里走动。第 25 层先离开入口那一格让 Yog 出现；第 26 层走向护身符，
// 拿到以后游戏离开地牢，不再记。
export function hallsFloors(): string[] {
  const floors = [
    [22, 'WARRIOR'],
    [23, 'MAGE'],
    [24, 'ROGUE'],
    [25, 'HUNTRESS'],
    [26, 'WARRIOR'],
  ] as const;
  return floors.flatMap(([depth, heroClass]) => {
    const run = generated(2200 + depth, heroClass, depth);
    // 生成这一层取了几次随机数，不影响后面的行动。
    run.reseed(2300 + depth);
    heroAs(1000, 25);
    Dungeon.level.mapped.fill(true);
    for (let step = 0; step < 30 && Dungeon.hero.isAlive() && Dungeon.depth === depth; step += 1) {
      const amulet = [...Dungeon.level.heaps.values()][0];
      if (depth === 25 && step === 0) {
        const { pos } = Dungeon.hero;
        const next = LevelGrid.NEIGHBOURS8.map((ofs) => pos + ofs).find(
          (one) => LevelGrid.passable[one] === true,
        );
        run.tap(present(next, '入口旁边能走的格子'));
      } else if (depth === 26 && amulet !== undefined) {
        run.tap(amulet.pos);
      } else {
        run.explore(step);
      }
      run.record(`${heroClass}-第${depth}层 第${step + 1}步`);
      if (isLeaving()) {
        break;
      }
    }
    return run.lines;
  });
}
