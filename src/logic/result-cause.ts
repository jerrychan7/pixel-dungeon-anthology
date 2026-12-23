// 死因和通关语。写进排行榜的 reason 照旧是英文整句；另记死因、层数和主语的类编号，显示时按当前语言拼。
// 新写的，做法见 [存档](/docs/architecture/i18n.md#存档)。记进存档的死因和编号定下以后不能改。

import { ResultDescriptions } from '@content/ResultDescriptions';
import { t as contentText } from '@content/i18n';
import { en as contentEnglish } from '@content/i18n/en';
import { idOfClass } from '@logic/class-ids';
import { t as wandText } from '@logic/items/wands/i18n';
import { t as mobText } from '@logic/actors/mobs/i18n';
import { en as mobs } from '@logic/actors/mobs/i18n/en';
import { t as npcText } from '@logic/actors/mobs/npcs/i18n';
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
  ['actors.mobs.Acidic', () => mobText('Acidic.name')],
  ['actors.mobs.Albino', () => mobText('Albino.name')],
  ['actors.mobs.Bandit', () => mobText('Bandit.name')],
  ['actors.mobs.Bat', () => mobText('Bat.name')],
  ['actors.mobs.Brute', () => mobText('Brute.name')],
  ['actors.mobs.Crab', () => mobText('Crab.name')],
  ['actors.mobs.CursePersonification', () => mobText('CursePersonification.name')],
  ['actors.mobs.DM300', () => mobText('DM300.name')],
  ['actors.mobs.Elemental', () => mobText('Elemental.name')],
  ['actors.mobs.Eye', () => mobText('Eye.name')],
  ['actors.mobs.FetidRat', () => mobText('FetidRat.name')],
  ['actors.mobs.Gnoll', () => mobText('Gnoll.name')],
  ['actors.mobs.Golem', () => mobText('Golem.name')],
  ['actors.mobs.Goo', () => mobText('Goo.name')],
  ['actors.mobs.King', () => mobText('King.name')],
  ['actors.mobs.King.Undead', () => mobText('Undead.name')],
  ['actors.mobs.Mimic', () => mobText('Mimic.name')],
  ['actors.mobs.Monk', () => mobText('Monk.name')],
  ['actors.mobs.Piranha', () => mobText('Piranha.name')],
  ['actors.mobs.Rat', () => mobText('Rat.name')],
  ['actors.mobs.Scorpio', () => mobText('Scorpio.name')],
  ['actors.mobs.Senior', () => mobText('Senior.name')],
  ['actors.mobs.Shaman', () => mobText('Shaman.name')],
  ['actors.mobs.Shielded', () => mobText('Shielded.name')],
  ['actors.mobs.Skeleton', () => mobText('Skeleton.name')],
  ['actors.mobs.Spinner', () => mobText('Spinner.name')],
  ['actors.mobs.Statue', () => mobText('Statue.name')],
  ['actors.mobs.Succubus', () => mobText('Succubus.name')],
  ['actors.mobs.Swarm', () => mobText('Swarm.name')],
  ['actors.mobs.Tengu', () => mobText('Tengu.name')],
  ['actors.mobs.Thief', () => mobText('Thief.name')],
  ['actors.mobs.Warlock', () => mobText('Warlock.name')],
  ['actors.mobs.Wraith', () => mobText('Wraith.name')],
  ['actors.mobs.Yog.RottingFist', () => mobText('RottingFist.name')],
  ['actors.mobs.Yog.BurningFist', () => mobText('BurningFist.name')],
  ['actors.mobs.Yog.Larva', () => mobText('Larva.name')],
  ['actors.mobs.npcs.Bee', () => npcText('Bee.name')],
  ['items.wands.WandOfMagicMissile', () => wandText('WandOfMagicMissile.name')],
  ['items.wands.WandOfLightning', () => wandText('WandOfLightning.name')],
  ['items.wands.WandOfAvalanche', () => wandText('WandOfAvalanche.name')],
  ['items.wands.WandOfFirebolt', () => wandText('WandOfFirebolt.name')],
]);

interface OtherName {
  readonly english: string;
  readonly name: () => string;
}

// 有两个名字的首领：类编号 → 另一个名字。
export const OTHER_NAMES: ReadonlyMap<string, OtherName> = new Map([
  ['actors.mobs.Goo', { english: mobs.Goo.spawnName, name: () => mobText('Goo.spawnName') }],
  ['actors.mobs.Tengu', { english: mobs.Tengu.otherName, name: () => mobText('Tengu.otherName') }],
  ['actors.mobs.DM300', { english: mobs.DM300.otherName, name: () => mobText('DM300.otherName') }],
  ['actors.mobs.King', { english: mobs.King.otherName, name: () => mobText('King.otherName') }],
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
