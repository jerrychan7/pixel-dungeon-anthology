// 徽章的门槛、挑战换掉哪些物品、视野和得分。全部调用规则代码试出来。

import { Badge } from '@content/Badge';
import { Challenges } from '@content/Challenges';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Light } from '@logic/actors/buffs/Light';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { Item } from '@logic/items/Item';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { clock } from '@logic/outside';
import { Rankings } from '@logic/Rankings';
import { storedClasses } from '@logic/register-all';
import { Statistics } from '@logic/Statistics';
import { ANCHORS } from '../core/anchors';
import { objectOf } from '../core/game';
import { upgradeTo } from '../core/measure';
import { openScene } from '../core/scene';
import type { EntryId } from '../core/types';

export interface Threshold {
  readonly badge: Badge;
  readonly n: number;
}

const DEPTHS = Array.from({ length: 26 }, (_, i) => i + 1);

/** 从 1 往上试，记下每个徽章第一次得到时的值。 */
function thresholds(
  badges: readonly Badge[],
  max: number,
  check: (n: number) => void,
): Threshold[] {
  const found: Threshold[] = [];
  for (let n = 1; n <= max && found.length < badges.length; n += 1) {
    check(n);
    for (const badge of badges) {
      if (Badges.isUnlocked(badge) && !found.some((one) => one.badge === badge)) {
        found.push({ badge, n });
      }
    }
  }
  if (found.length < badges.length) {
    throw new Error(`试到 ${max} 还没有得到 ${badges.join('、')}。`);
  }
  return found;
}

function tiers(prefix: string): Badge[] {
  return Badge.values.filter((badge) => new RegExp(`^${prefix}_\\d$`).test(badge));
}

function counters() {
  openScene();
  const { hero } = Dungeon;
  return {
    monsters: thresholds(tiers('MONSTERS_SLAIN'), 1000, (n) => {
      Statistics.enemiesSlain = n;
      Badges.validateMonstersSlain();
    }),
    gold: thresholds(tiers('GOLD_COLLECTED'), 100_000, (n) => {
      Statistics.goldCollected = n;
      Badges.validateGoldCollected();
    }),
    level: thresholds(tiers('LEVEL_REACHED'), 100, (n) => {
      hero.lvl = n;
      Badges.validateLevelReached();
    }),
    strength: thresholds(tiers('STRENGTH_ATTAINED'), 100, (n) => {
      hero.STRValue = n;
      Badges.validateStrengthAttained();
    }),
    food: thresholds(tiers('FOOD_EATEN'), 1000, (n) => {
      Statistics.foodEaten = n;
      Badges.validateFoodEaten();
    }),
    cooked: thresholds(tiers('POTIONS_COOKED'), 1000, (n) => {
      Statistics.potionsCooked = n;
      Badges.validatePotionsCooked();
    }),
    item: thresholds(tiers('ITEM_LEVEL'), 100, (n) => {
      const sword = upgradeTo(new ShortSword(), n);
      sword.identify();
      Badges.validateItemLevelAquired(sword);
    }),
    games: thresholds(tiers('GAMES_PLAYED'), 10_000, (n) => {
      Rankings.totalNumber = n;
      Badges.validateGamesPlayed();
    }),
    piranhas: thresholds(['PIRANHAS'], 100, (n) => {
      Statistics.piranhasKilled = n;
      Badges.validatePiranhasKilled();
    }),
    night: thresholds(['NIGHT_HUNTER'], 100, (n) => {
      Statistics.nightHunt = n;
      Badges.validateNightHunter();
    }),
    combo: thresholds(['MASTERY_COMBO'], 100, (n) => {
      Badges.validateMasteryCombo(n);
    }),
  };
}

// 一种一种地认识，看认识到几种时得到徽章。开局就认识的也算在内。
function identification(badge: Badge, category: 'potions' | 'scrolls' | 'rings' | 'wands') {
  openScene();
  const items = storedClasses()
    .map(({ id }) => id)
    // 魔弹法杖没有随机外观，总是认识的，不算在内。
    .filter((id) => id.startsWith(`items.${category}.`) && id !== 'items.wands.WandOfMagicMissile')
    .filter((id) => ANCHORS[id] !== undefined)
    .map((id) => objectOf(id))
    .filter(
      (item) =>
        item instanceof Potion ||
        item instanceof Scroll ||
        item instanceof Ring ||
        item instanceof Wand,
    );
  for (const item of items) {
    const before = items.filter((one) => one.isKnown()).length;
    item.setKnown();
    if (Badges.isUnlocked(badge)) {
      return { n: before + 1, total: items.length };
    }
  }
  throw new Error(`认识了全部 ${category} 还没有得到 ${badge}。`);
}

/** 每个首领层打死首领时得到的那个按层分的徽章。 */
function bosses() {
  return DEPTHS.flatMap((depth) => {
    openScene({ depth });
    Badges.validateBossSlain();
    return Badges.filtered(false).map((badge) => ({ depth, badge }));
  });
}

/** 地上放得下的每种物品，开着某一项挑战时放下去变成金币的那些。 */
function replaced(mask: number): EntryId[] {
  const scene = openScene();
  Dungeon.challenges = mask;
  const items = storedClasses()
    .map(({ id }) => id)
    .filter((id) => id.startsWith('items.') && ANCHORS[id] !== undefined);
  return items.filter((id) => {
    const item = objectOf(id);
    if (!(item instanceof Item) || item instanceof Gold) {
      return false;
    }
    const heap = scene.level.drop(item, scene.center + 1);
    const gold = heap.peek() instanceof Gold;
    heap.destroy();
    return gold;
  });
}

function viewDistance(depth: number, mask: number): number {
  openScene({ depth: depth - 1 });
  Dungeon.challenges = mask;
  GameScene.isOpen = false;
  Generator.reset();
  return DungeonSetup.newLevel().viewDistance;
}

/** 视野相同的相邻楼层并成一行。 */
function darkness() {
  const rows: { from: number; to: number; normal: number; dark: number }[] = [];
  for (const depth of DEPTHS) {
    const normal = viewDistance(depth, 0);
    const dark = viewDistance(depth, Challenges.DARKNESS);
    const last = rows.at(-1);
    if (last !== undefined && last.normal === normal && last.dark === dark) {
      last.to = depth;
    } else {
      rows.push({ from: depth, to: depth, normal, dark });
    }
  }
  return rows;
}

/** 本地时间早于几点进入一层算夜里。 */
function nightEnds(): number {
  const scene = openScene();
  for (let hour = 0; hour < 24; hour += 1) {
    clock.hour = () => hour;
    DungeonSetup.switchLevel(scene.level, scene.center);
    if (!Dungeon.nightMode) {
      return hour;
    }
  }
  throw new Error('整天都算夜里。');
}

// 开着信念护体生成下水道的最后一个普通层，幽灵一定出现，读它备好的护甲奖励。
function ghostArmorLevel(): number {
  openScene({ depth: 3 });
  Dungeon.challenges = Challenges.NO_ARMOR;
  GameScene.isOpen = false;
  Generator.reset();
  DungeonSetup.newLevel();
  const { armor } = GhostQuest;
  if (armor === null) {
    throw new Error('幽灵没有备好护甲奖励。');
  }
  return armor.level();
}

/** 商店层里最深的那一层：从它下楼时不判定不杀怪徽章。 */
function lastShopDepth(): number {
  const depth = DEPTHS.findLast((one) => {
    openScene({ depth: one - 1 });
    GameScene.isOpen = false;
    Generator.reset();
    return DungeonSetup.newLevel() instanceof LastShopLevel;
  });
  if (depth === undefined) {
    throw new Error('没有找到最后一个商店层。');
  }
  return depth;
}

function scoreOf(gold: number, level: number, floor: number, win: boolean): number {
  openScene({ depth: floor });
  Dungeon.hero.lvl = level;
  Statistics.goldCollected = gold;
  Statistics.deepestFloor = floor;
  // 只要分数，不存这一局和排行榜文件：存档要先把类登记给平台服务。
  // 只是先记下原来的函数，之后放回原处，不单独调用。
  // oxlint-disable-next-line typescript/unbound-method
  const { save } = Rankings;
  // oxlint-disable-next-line typescript/unbound-method
  const { saveGame } = DungeonSaves;
  Rankings.save = () => {};
  DungeonSaves.saveGame = () => {};
  try {
    Rankings.submit(win);
  } finally {
    Rankings.save = save;
    DungeonSaves.saveGame = saveGame;
  }
  const record = Rankings.records[Rankings.lastRecord];
  if (record === undefined) {
    throw new Error('排行榜里没有刚交上去的记录。');
  }
  return record.score;
}

function score() {
  const base = scoreOf(0, 1, 1, false);
  return {
    perLevelAndFloor: base,
    perGold: (scoreOf(1000, 1, 1, false) - base) / 1000,
    win: scoreOf(0, 1, 1, true) / base,
    kept: Rankings.TABLE_SIZE,
  };
}

export function collect() {
  const counted = counters();
  return {
    ...counted,
    identified: {
      potions: identification('ALL_POTIONS_IDENTIFIED', 'potions'),
      scrolls: identification('ALL_SCROLLS_IDENTIFIED', 'scrolls'),
      rings: identification('ALL_RINGS_IDENTIFIED', 'rings'),
      wands: identification('ALL_WANDS_IDENTIFIED', 'wands'),
    },
    bosses: bosses(),
    nightEnds: nightEnds(),
    torchView: Light.DISTANCE,
    challenges: Challenges.MASKS.map((mask) => ({ mask, replaced: replaced(mask) })),
    darkness: darkness(),
    ghostArmorLevel: ghostArmorLevel(),
    lastShopDepth: lastShopDepth(),
    score: score(),
  };
}
