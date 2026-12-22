// 对应 [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mobClass) 里的表，和 mutable 里变种的对照。

// 编号和存档里用的是同一套，见 [类表和编号](/docs/architecture/logic-core.md#类表和编号)。
export interface MobChance {
  readonly id: string;
  readonly chance: number;
}

// 每一层出什么怪，权重不用加起来等于 1。
export const mobChances = {
  1: [{ id: 'actors.mobs.Rat', chance: 1 }],
  2: [
    { id: 'actors.mobs.Rat', chance: 1 },
    { id: 'actors.mobs.Gnoll', chance: 1 },
  ],
  3: [
    { id: 'actors.mobs.Rat', chance: 1 },
    { id: 'actors.mobs.Gnoll', chance: 2 },
    { id: 'actors.mobs.Crab', chance: 1 },
    { id: 'actors.mobs.Swarm', chance: 0.02 },
  ],
  4: [
    { id: 'actors.mobs.Rat', chance: 1 },
    { id: 'actors.mobs.Gnoll', chance: 2 },
    { id: 'actors.mobs.Crab', chance: 3 },
    { id: 'actors.mobs.Swarm', chance: 0.02 },
    { id: 'actors.mobs.Skeleton', chance: 0.01 },
    { id: 'actors.mobs.Thief', chance: 0.01 },
  ],
  5: [{ id: 'actors.mobs.Goo', chance: 1 }],
  6: [
    { id: 'actors.mobs.Skeleton', chance: 4 },
    { id: 'actors.mobs.Thief', chance: 2 },
    { id: 'actors.mobs.Swarm', chance: 1 },
    { id: 'actors.mobs.Shaman', chance: 0.2 },
  ],
  7: [
    { id: 'actors.mobs.Skeleton', chance: 3 },
    { id: 'actors.mobs.Shaman', chance: 1 },
    { id: 'actors.mobs.Thief', chance: 1 },
    { id: 'actors.mobs.Swarm', chance: 1 },
  ],
  8: [
    { id: 'actors.mobs.Skeleton', chance: 3 },
    { id: 'actors.mobs.Shaman', chance: 2 },
    { id: 'actors.mobs.Gnoll', chance: 1 },
    { id: 'actors.mobs.Thief', chance: 1 },
    { id: 'actors.mobs.Swarm', chance: 1 },
    { id: 'actors.mobs.Bat', chance: 0.02 },
  ],
  9: [
    { id: 'actors.mobs.Skeleton', chance: 3 },
    { id: 'actors.mobs.Shaman', chance: 3 },
    { id: 'actors.mobs.Thief', chance: 1 },
    { id: 'actors.mobs.Swarm', chance: 1 },
    { id: 'actors.mobs.Bat', chance: 0.02 },
    { id: 'actors.mobs.Brute', chance: 0.01 },
  ],
  10: [{ id: 'actors.mobs.Tengu', chance: 1 }],
  11: [
    { id: 'actors.mobs.Bat', chance: 1 },
    { id: 'actors.mobs.Brute', chance: 0.2 },
  ],
  12: [
    { id: 'actors.mobs.Bat', chance: 1 },
    { id: 'actors.mobs.Brute', chance: 1 },
    { id: 'actors.mobs.Spinner', chance: 0.2 },
  ],
  13: [
    { id: 'actors.mobs.Bat', chance: 1 },
    { id: 'actors.mobs.Brute', chance: 3 },
    { id: 'actors.mobs.Shaman', chance: 1 },
    { id: 'actors.mobs.Spinner', chance: 1 },
    { id: 'actors.mobs.Elemental', chance: 0.02 },
  ],
  14: [
    { id: 'actors.mobs.Bat', chance: 1 },
    { id: 'actors.mobs.Brute', chance: 3 },
    { id: 'actors.mobs.Shaman', chance: 1 },
    { id: 'actors.mobs.Spinner', chance: 4 },
    { id: 'actors.mobs.Elemental', chance: 0.02 },
    { id: 'actors.mobs.Monk', chance: 0.01 },
  ],
  15: [{ id: 'actors.mobs.DM300', chance: 1 }],
  16: [
    { id: 'actors.mobs.Elemental', chance: 1 },
    { id: 'actors.mobs.Warlock', chance: 1 },
    { id: 'actors.mobs.Monk', chance: 0.2 },
  ],
  17: [
    { id: 'actors.mobs.Elemental', chance: 1 },
    { id: 'actors.mobs.Monk', chance: 1 },
    { id: 'actors.mobs.Warlock', chance: 1 },
  ],
  18: [
    { id: 'actors.mobs.Elemental', chance: 1 },
    { id: 'actors.mobs.Monk', chance: 2 },
    { id: 'actors.mobs.Golem', chance: 1 },
    { id: 'actors.mobs.Warlock', chance: 1 },
  ],
  19: [
    { id: 'actors.mobs.Elemental', chance: 1 },
    { id: 'actors.mobs.Monk', chance: 2 },
    { id: 'actors.mobs.Golem', chance: 3 },
    { id: 'actors.mobs.Warlock', chance: 1 },
    { id: 'actors.mobs.Succubus', chance: 0.02 },
  ],
  20: [{ id: 'actors.mobs.King', chance: 1 }],
  22: [
    { id: 'actors.mobs.Succubus', chance: 1 },
    { id: 'actors.mobs.Eye', chance: 1 },
  ],
  23: [
    { id: 'actors.mobs.Succubus', chance: 1 },
    { id: 'actors.mobs.Eye', chance: 2 },
    { id: 'actors.mobs.Scorpio', chance: 1 },
  ],
  24: [
    { id: 'actors.mobs.Succubus', chance: 1 },
    { id: 'actors.mobs.Eye', chance: 2 },
    { id: 'actors.mobs.Scorpio', chance: 3 },
  ],
  25: [{ id: 'actors.mobs.Yog', chance: 1 }],
} as const satisfies Readonly<Record<number, readonly MobChance[]>>;

// 上面没有列出的层。
export const otherMobChances = [
  { id: 'actors.mobs.Eye', chance: 1 },
] as const satisfies readonly MobChance[];

// 定时刷新的怪物有三十分之一的机会换成右边的变种。
export const mobVariants = {
  'actors.mobs.Rat': 'actors.mobs.Albino',
  'actors.mobs.Thief': 'actors.mobs.Bandit',
  'actors.mobs.Brute': 'actors.mobs.Shielded',
  'actors.mobs.Monk': 'actors.mobs.Senior',
  'actors.mobs.Scorpio': 'actors.mobs.Acidic',
} as const;
