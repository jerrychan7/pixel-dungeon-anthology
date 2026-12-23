// 死因和通关语。写进排行榜的 reason 照旧是英文整句；另记死因、层数和主语的类编号，显示时按当前语言拼。
// 新写的，做法见 [存档](/docs/architecture/i18n.md#存档)。记进存档的死因和编号定下以后不能改。

import { ResultDescriptions } from '@content/ResultDescriptions';
import { t as contentText } from '@content/i18n';
import { en as contentEnglish } from '@content/i18n/en';
import { idOfClass } from '@logic/class-ids';
import { t } from '@logic/i18n';
import { en as subjects } from '@logic/i18n/en';
import { t as trapText } from '@logic/levels/traps/i18n';
import { en as trapEnglish } from '@logic/levels/traps/i18n/en';
import { onReset } from '@logic/reset';
import { fullyTranslated, language, withEnglish } from '@shared/i18n';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { Utils } from '@shared/Utils';

const KINDS = [
  'mob',
  'boss',
  'wand',
  'glyph',
  'bomb',
  'trap',
  'burning',
  'hunger',
  'poison',
  'gas',
  'bleeding',
  'ooze',
  'fall',
  'win',
] as const;

export type ResultKind = (typeof KINDS)[number];

export interface ResultCause {
  readonly kind: ResultKind;
  readonly depth: number;
  // 主语的类编号。死因本身已经说明主语的（陷阱、炸弹、中毒这些）是空字符串。
  readonly subject: string;
  // 首领不在到过的最深层生成时用另一个名字，类编号相同，所以另记用的是哪一个。
  readonly otherName: boolean;
}

export function isResultKind(value: string): value is ResultKind {
  return (KINDS as readonly string[]).includes(value);
}

// 能杀死英雄的主语：类编号 → 当前语言的名字。造对象要先分配好物品外观，读排行榜时还没有，所以名字在这里另记。
export const SUBJECTS: ReadonlyMap<string, () => string> = new Map([
  ['actors.mobs.Acidic', () => t('DeathSubject.acidic')],
  ['actors.mobs.Albino', () => t('DeathSubject.albino')],
  ['actors.mobs.Bandit', () => t('DeathSubject.bandit')],
  ['actors.mobs.Bat', () => t('DeathSubject.bat')],
  ['actors.mobs.Brute', () => t('DeathSubject.brute')],
  ['actors.mobs.Crab', () => t('DeathSubject.crab')],
  ['actors.mobs.CursePersonification', () => t('DeathSubject.cursePersonification')],
  ['actors.mobs.DM300', () => t('DeathSubject.dm300')],
  ['actors.mobs.Elemental', () => t('DeathSubject.elemental')],
  ['actors.mobs.Eye', () => t('DeathSubject.eye')],
  ['actors.mobs.FetidRat', () => t('DeathSubject.fetidRat')],
  ['actors.mobs.Gnoll', () => t('DeathSubject.gnoll')],
  ['actors.mobs.Golem', () => t('DeathSubject.golem')],
  ['actors.mobs.Goo', () => t('DeathSubject.goo')],
  ['actors.mobs.King', () => t('DeathSubject.king')],
  ['actors.mobs.King.Undead', () => t('DeathSubject.undeadDwarf')],
  ['actors.mobs.Mimic', () => t('DeathSubject.mimic')],
  ['actors.mobs.Monk', () => t('DeathSubject.monk')],
  ['actors.mobs.Piranha', () => t('DeathSubject.piranha')],
  ['actors.mobs.Rat', () => t('DeathSubject.rat')],
  ['actors.mobs.Scorpio', () => t('DeathSubject.scorpio')],
  ['actors.mobs.Senior', () => t('DeathSubject.senior')],
  ['actors.mobs.Shaman', () => t('DeathSubject.shaman')],
  ['actors.mobs.Shielded', () => t('DeathSubject.shielded')],
  ['actors.mobs.Skeleton', () => t('DeathSubject.skeleton')],
  ['actors.mobs.Spinner', () => t('DeathSubject.spinner')],
  ['actors.mobs.Statue', () => t('DeathSubject.statue')],
  ['actors.mobs.Succubus', () => t('DeathSubject.succubus')],
  ['actors.mobs.Swarm', () => t('DeathSubject.swarm')],
  ['actors.mobs.Tengu', () => t('DeathSubject.tengu')],
  ['actors.mobs.Thief', () => t('DeathSubject.thief')],
  ['actors.mobs.Warlock', () => t('DeathSubject.warlock')],
  ['actors.mobs.Wraith', () => t('DeathSubject.wraith')],
  ['actors.mobs.Yog.RottingFist', () => t('DeathSubject.rottingFist')],
  ['actors.mobs.Yog.BurningFist', () => t('DeathSubject.burningFist')],
  ['actors.mobs.Yog.Larva', () => t('DeathSubject.larva')],
  ['actors.mobs.npcs.Bee', () => t('DeathSubject.bee')],
  ['items.wands.WandOfMagicMissile', () => t('DeathSubject.wandOfMagicMissile')],
  ['items.wands.WandOfLightning', () => t('DeathSubject.wandOfLightning')],
  ['items.wands.WandOfAvalanche', () => t('DeathSubject.wandOfAvalanche')],
  ['items.wands.WandOfFirebolt', () => t('DeathSubject.wandOfFirebolt')],
]);

interface OtherName {
  readonly english: string;
  readonly name: () => string;
}

// 有两个名字的首领：类编号 → 另一个名字。
export const OTHER_NAMES: ReadonlyMap<string, OtherName> = new Map([
  [
    'actors.mobs.Goo',
    { english: subjects.DeathSubject.spawnOfGoo, name: () => t('DeathSubject.spawnOfGoo') },
  ],
  [
    'actors.mobs.Tengu',
    { english: subjects.DeathSubject.memoryOfTengu, name: () => t('DeathSubject.memoryOfTengu') },
  ],
  [
    'actors.mobs.DM300',
    { english: subjects.DeathSubject.dm350, name: () => t('DeathSubject.dm350') },
  ],
  [
    'actors.mobs.King',
    { english: subjects.DeathSubject.undeadKing, name: () => t('DeathSubject.undeadKing') },
  ],
]);

const VISCOSITY = 'items.armor.glyphs.Viscosity';

// 最近一次带主语的死因，等 Dungeon.fail 收到同一句话时认领。
let pending: { readonly reason: string; readonly cause: ResultCause } | null = null;

onReset(() => {
  pending = null;
});

// 测试用的、没有编号的类认不出来，只留英文整句。
function classId(subject: object): string | null {
  try {
    return idOfClass(subject.constructor);
  } catch (error) {
    if (error instanceof NotRegisteredError) {
      return null;
    }
    throw error;
  }
}

function withSubject(
  kind: ResultKind,
  template: string,
  subject: object,
  name: () => string,
  depth: number,
): string {
  const english = withEnglish(name);
  const reason = Utils.format(template, english, depth);
  const id = classId(subject);
  if (id === null) {
    pending = null;
    return reason;
  }
  const otherName = OTHER_NAMES.get(id)?.english === english;
  pending = { reason, cause: { kind, depth, subject: id, otherName } };
  return reason;
}

// 下面三个返回写进 reason 的英文整句，直接传给 Dungeon.fail。
export function killedByMob(mob: { readonly name: string }, depth: number): string {
  const name = (): string => Utils.indefinite(mob.name);
  return withSubject('mob', ResultDescriptions.MOB, mob, name, depth);
}

export function killedByBoss(mob: { readonly name: string }, depth: number): string {
  return withSubject('boss', ResultDescriptions.BOSS, mob, () => mob.name, depth);
}

export function killedByWand(wand: { trueName(): string }, depth: number): string {
  return withSubject('wand', ResultDescriptions.WAND, wand, () => wand.trueName(), depth);
}

// 没有主语的几种，按整句认。
function fixedCause(reason: string, depth: number): ResultCause | null {
  const { ResultDescriptions: text } = contentEnglish;
  const sentences: readonly (readonly [ResultKind, string, string?])[] = [
    ['bomb', Utils.format(ResultDescriptions.BOMB, depth)],
    ['trap', Utils.format(ResultDescriptions.TRAP, trapEnglish.LightningTrap.name, depth)],
    ['glyph', Utils.format(ResultDescriptions.GLYPH, text.viscosity, depth), VISCOSITY],
    ['burning', Utils.format(ResultDescriptions.BURNING, depth)],
    ['hunger', Utils.format(ResultDescriptions.HUNGER, depth)],
    ['poison', Utils.format(ResultDescriptions.POISON, depth)],
    ['gas', Utils.format(ResultDescriptions.GAS, depth)],
    ['bleeding', Utils.format(ResultDescriptions.BLEEDING, depth)],
    ['ooze', Utils.format(ResultDescriptions.OOZE, depth)],
    ['fall', Utils.format(ResultDescriptions.FALL, depth)],
    ['win', ResultDescriptions.WIN],
  ];
  const found = sentences.find(([, sentence]) => sentence === reason);
  if (found === undefined) {
    return null;
  }
  return { kind: found[0], depth, subject: found[2] ?? '', otherName: false };
}

// reason 是这次死亡或胜利的英文整句。认不出来时返回 null，以后原样显示它。
export function causeOf(reason: string, depth: number): ResultCause | null {
  const cause = pending?.reason === reason ? pending.cause : fixedCause(reason, depth);
  pending = null;
  return cause;
}

function subjectName({ subject, otherName }: ResultCause): string | null {
  const name = otherName ? OTHER_NAMES.get(subject)?.name : SUBJECTS.get(subject);
  return name?.() ?? null;
}

// 主语是怪物或法杖的几种。编号不认识时返回 null。
function composeWithSubject(kind: 'mob' | 'boss' | 'wand', cause: ResultCause): string | null {
  const { depth } = cause;
  const name = subjectName(cause);
  if (name === null) {
    return null;
  }
  if (kind === 'mob') {
    return contentText('ResultDescriptions.mob', { mob: name, depth });
  }
  return kind === 'boss'
    ? contentText('ResultDescriptions.boss', { boss: name, depth })
    : contentText('ResultDescriptions.wand', { wand: name, depth });
}

function composeGlyph({ depth, subject }: ResultCause): string | null {
  if (subject !== VISCOSITY) {
    return null;
  }
  const glyph = contentText('ResultDescriptions.viscosity');
  return contentText('ResultDescriptions.glyph', { glyph, depth });
}

function compose(cause: ResultCause): string | null {
  const { kind, depth } = cause;
  switch (kind) {
    case 'mob':
    case 'boss':
    case 'wand':
      return composeWithSubject(kind, cause);
    case 'glyph':
      return composeGlyph(cause);
    case 'trap':
      return contentText('ResultDescriptions.trap', {
        trap: trapText('LightningTrap.name'),
        depth,
      });
    case 'win':
      return contentText('ResultDescriptions.win');
    case 'bomb':
    case 'burning':
    case 'hunger':
    case 'poison':
    case 'gas':
    case 'bleeding':
    case 'ooze':
    case 'fall':
      return contentText(`ResultDescriptions.${kind}`, { depth });
  }
}

// 按当前语言写一条记录的死因。英文、旧记录（cause 是 null）、不认识的编号，
// 以及模板或名字在当前语言里缺译文时，都原样用 reason。
export function describeResult(reason: string, cause: ResultCause | null): string {
  if (cause === null || language() === 'en') {
    return reason;
  }
  return fullyTranslated(() => compose(cause)) ?? reason;
}
