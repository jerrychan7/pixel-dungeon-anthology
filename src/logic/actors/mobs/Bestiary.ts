// 对应 [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#Bestiary,mob,mutable,mobClass)。表在 src/content/Bestiary.ts。
// 原版的 isBoss 写成角色自己的方法 Char.isBoss。

import type { MobChance } from '@content/Bestiary';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { mobChances, mobVariants, otherMobChances } from '@content/Bestiary';
import { at } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

type ChanceTable = typeof mobChances;
export type BestiaryId =
  | ChanceTable[keyof ChanceTable][number]['id']
  | (typeof otherMobChances)[number]['id']
  | (typeof mobVariants)[keyof typeof mobVariants];

interface Entry extends MobChance {
  readonly id: BestiaryId;
}

const byDepth: ReadonlyMap<number, readonly Entry[]> = new Map(
  Object.entries(mobChances).map(([depth, entries]) => [Number(depth), entries]),
);

// 键是普通怪物的编号。
const variants: ReadonlyMap<string, BestiaryId> = new Map(Object.entries(mobVariants));

let registered: Readonly<Record<BestiaryId, new () => Mob>> | null = null;

onReset(() => {
  registered = null;
});

function randomId(depth: number): BestiaryId {
  const entries = byDepth.get(depth) ?? otherMobChances;
  return at<Entry>(entries, Random.chances(entries.map((entry) => entry.chance))).id;
}

// 原版造不出来时返回 null，调用处马上抛空指针；这里直接让错误抛出去。
function create(id: BestiaryId): Mob {
  if (registered === null) {
    throw new NotRegisteredError('Bestiary：还没有登记怪物的类。');
  }
  return new registered[id]();
}

export class Bestiary {
  static register(classes: Readonly<Record<BestiaryId, new () => Mob>>): void {
    registered = classes;
  }

  static mob(depth: number): Mob {
    return create(randomId(depth));
  }

  // 有机会出稀有的变种。
  static mutable(depth: number): Mob {
    const id = randomId(depth);
    return create(Random.Int(30) === 0 ? (variants.get(id) ?? id) : id);
  }
}
