// 规则代码里给角色挂状态的调用处，和状态分类自己交出的来源。
// 调用处用扫描工具从源码找出，不手写清单：页面用它注明重复挂上时时间怎样算、元素戒指是否缩短，
// 测试用它查有没有分类漏交来源。

import { readFileSync } from 'node:fs';
import { Fury } from '@logic/actors/buffs/Fury';
import { Marked } from '@logic/actors/blobs/SacrificialFire';
import { entryOfSite, findSites, ownerOf, ruleFiles } from '../core/scan';
import type { BuffSource, CategoryName, EntryId, TextRef } from '../core/types';

/** 重复挂上时剩下的时间怎样算。 */
export type Stacking =
  /** 在剩下的时间上再加。 */
  | 'adds'
  /** 剩下的时间不够才补到这么长。 */
  | 'atLeast'
  /** 换成新的值，新值更小也换。 */
  | 'replaces'
  /** 只有新值更大时才换。 */
  | 'larger'
  /** 时长不由来源决定。 */
  | 'none';

export interface AttachSite {
  readonly file: string;
  readonly key: string;
  readonly owner: CategoryName;
  readonly buff: EntryId;
  /** 这一处所在的类对应的条目；陷阱、气体这类没有条目的是 null。 */
  readonly from: EntryId | null;
  readonly stacking: Stacking;
  /** 时长是否按元素戒指缩短。 */
  readonly ring: boolean;
}

const LOGIC = new URL('../../logic/', import.meta.url);

/** 规则代码里状态类的写法和条目编号不同的几个。 */
const OTHER_IDS: Readonly<Record<string, EntryId>> = {
  ParalysisBuff: 'actors.buffs.Paralysis',
  PoisonBuff: 'actors.buffs.Poison',
  SlowBuff: 'actors.buffs.Slow',
  EarthrootArmor: 'plants.Earthroot.Armor',
  SungrassHealth: 'plants.Sungrass.Health',
  Marked: 'actors.blobs.SacrificialFire.Marked',
};

/** 没有条目的状态。 */
const NO_ENTRY: ReadonlySet<string> = new Set(['Sleep', 'Awareness', 'Regeneration']);

/** 不算来源的调用处和原因。 */
const NOT_SOURCES: Readonly<Record<string, string>> = {
  'actors/mobs/Swarm.ts': '分裂出的怪带走原来身上的状态',
  'items/Heap.ts': '火和寒气作用在还没现形的宝箱怪身上，来源是火和寒气本身',
};

/** 这些文件里的状态只挂给怪物，英雄戴的元素戒指用不上。 */
const MONSTERS_ONLY = /^items\/(weapon\/missiles\/|armor\/MageArmor\.ts)/;

// 从调用开始到分号为止的整句，后面接着的 .set(...) 之类也在里面。
function statementOf(source: string, call: string): string {
  const flat = source.replaceAll(/\s+/g, ' ');
  const start = flat.indexOf(call);
  if (start === -1) {
    throw new Error(`源码里找不到 ${call}。`);
  }
  const end = flat.indexOf(';', start);
  return flat.slice(start, end === -1 ? flat.length : end);
}

// 只看这一句里怎样写：挂上以后接着调用什么，或者用的是哪个静态方法。
function stackingOf(statement: string): Stacking {
  if (/\)\.(set|reignite|prolong)\(|\)\.levelValue =/.test(statement)) {
    return 'replaces';
  }
  if (statement.includes(').raiseLevel(')) {
    return 'larger';
  }
  if (statement.startsWith('Buff.prolong')) {
    return 'atLeast';
  }
  // Buff.affect(目标, 类, 时长) 有第三个参数时累加。
  return /^Buff\.affect\(\s*[\w.]+,\s*(classOf\('\w+'\)|\w+),/.test(statement) ? 'adds' : 'none';
}

// 元素戒指是否缩短这一处挂上的时长。reignite 里用的是 Burning.duration，它按戒指缩短。
function ringOf(file: string, statement: string): boolean {
  const target = /\(\s*([\w.]+),/.exec(statement)?.[1];
  const monster =
    MONSTERS_ONLY.test(file) ||
    target === 'mob' ||
    (target === 'attacker' && file.startsWith('items/armor/glyphs/'));
  return !monster && /duration(Factor)?\(|\.reignite\(/.test(statement);
}

const CALL =
  /: (Buff\.(?:affect|prolong)\(\s*[\w.]+,\s*(?:classOf\('(\w+)'\)|(\w+)).*?)(?: #\d+)?$/;

function sitesIn(file: string): AttachSite[] {
  const row = ownerOf(file);
  if (row === null || NOT_SOURCES[file] !== undefined || file === 'actors/buffs/Buff.ts') {
    return [];
  }
  const text = readFileSync(new URL(file, LOGIC), 'utf8');
  return findSites(file, text).flatMap(({ key, kind }) => {
    if (kind !== 'attach') {
      return [];
    }
    const match = CALL.exec(key);
    const place = { file, key, owner: row[1], from: entryOfSite(file, key) };
    if (match === null) {
      // 延迟伤害不经 Buff 的静态方法挂上；挂着时新的伤害累加上去。
      const buff = 'items.armor.glyphs.Viscosity.DeferedDamage';
      return key.endsWith('debuff.attachTo(defender)')
        ? [{ ...place, buff, stacking: 'adds' as const, ring: false }]
        : [];
    }
    const name = match[2] ?? match[3] ?? '';
    if (NO_ENTRY.has(name)) {
      return [];
    }
    const statement = statementOf(text, match[1] ?? '');
    const buff = OTHER_IDS[name] ?? `actors.buffs.${name}`;
    return [{ ...place, buff, stacking: stackingOf(statement), ring: ringOf(file, statement) }];
  });
}

/**
 * 子类继承来的调用处：父类挂状态的方法子类没有改，或者改了以后仍然调用父类的。父类本身没有条目的
 * 不算，例如各种植物共用的 Plant.activate 交一条就够。
 */
function inherited(sites: readonly AttachSite[]): AttachSite[] {
  const children = ruleFiles().flatMap((file) => {
    const text = readFileSync(new URL(file, LOGIC), 'utf8');
    return [...text.matchAll(/class (\w+) extends (\w+)/g)].map((found) => ({
      file,
      text,
      name: found[1] ?? '',
      parent: found[2] ?? '',
    }));
  });
  const from = (parents: readonly AttachSite[]): AttachSite[] => {
    const found = parents
      .filter((site) => site.from !== null)
      .flatMap((site) => {
        const [parent = '', method = ''] = (site.key.split(':')[0] ?? '').split('.');
        return children
          .filter((child) => child.parent === parent)
          .flatMap((child) => {
            const own = new RegExp(`^  (override |protected |private |static )*${method}\\(`, 'm');
            const entry = entryOfSite(child.file, `${child.name}.${method}`);
            const owner = ownerOf(child.file)?.[1];
            const kept = !own.test(child.text) || child.text.includes(`super.${method}(`);
            return kept && entry !== null && entry !== site.from && owner !== undefined
              ? [{ ...site, file: child.file, key: `${child.name}.${method}`, owner, from: entry }]
              : [];
          });
      });
    return found.length === 0 ? [] : [...found, ...from(found)];
  };
  return from(sites);
}

export function attachSites(): AttachSite[] {
  const own = ruleFiles().flatMap(sitesIn);
  return [...own, ...inherited(own)];
}

// 一个来源是不是这一处交出来的：有条目的看 from，没有条目的看这句话出自哪个分类的词条。
function covers(source: BuffSource, site: AttachSite): boolean {
  if (source.buff !== site.buff) {
    return false;
  }
  return typeof source.from === 'string'
    ? source.from === site.from
    : site.from === null && source.from.draft === site.owner;
}

/**
 * 交得不够的来源。只查 owners 里的分类。同一个状态、同一个出处有几处调用，就要有几条来源：
 * 有条目的出处是那个条目，没有条目的是负责分类的词条里的一句话。
 */
export function missingSources(
  sources: readonly BuffSource[],
  owners: ReadonlySet<CategoryName>,
): string[] {
  const groups = new Map<string, AttachSite[]>();
  for (const site of attachSites().filter((one) => owners.has(one.owner))) {
    const key = `${site.owner} ${site.buff} ${site.from ?? ''}`;
    groups.set(key, [...(groups.get(key) ?? []), site]);
  }
  return [...groups.values()].flatMap((sites) => {
    const [first] = sites;
    const got = first === undefined ? 0 : sources.filter((s) => covers(s, first)).length;
    return first === undefined || got >= sites.length
      ? []
      : [
          `${first.owner} 的来源不够：${first.buff}，要 ${sites.length} 条，交了 ${got} 条。` +
            sites.map((site) => `${site.file} ${site.key}`).join('；'),
        ];
  });
}

/**
 * 一个来源重复挂上时怎样算、元素戒指是否缩短。对不上调用处时返回 null。同一出处的几处说法不一时
 * 不说怎样累加；只要有一处会缩短就标出来，页面写的是「挂在你身上时」。
 */
export function howOf(
  sites: readonly AttachSite[],
  source: BuffSource,
): Pick<AttachSite, 'stacking' | 'ring'> | null {
  const candidates = sites.filter((site) => covers(source, site));
  const [first] = candidates;
  if (first === undefined) {
    return null;
  }
  const agree = candidates.every((site) => site.stacking === first.stacking);
  return {
    stacking: agree ? first.stacking : 'none',
    ring: candidates.some((site) => site.ring),
  };
}

/** 这些来源不直接挂状态，而是放出气体、火或寒气；重复挂上和元素之戒按后者算。 */
export const THROUGH_BLOB: Readonly<Record<string, string>> = {
  'items.potions.PotionOfFrost': 'from.freezing',
  'items.potions.PotionOfLiquidFlame': 'from.fire',
  'items.potions.PotionOfParalyticGas': 'from.paralyticGas',
  'from.fireTrap': 'from.fire',
  'from.paralyticTrap': 'from.paralyticGas',
  'plants.Icecap.Seed': 'from.freezing',
  'plants.Firebloom.Seed': 'from.fire',
  'plants.Dreamweed.Seed': 'from.confusionGas',
};

const keyOf = (from: BuffSource['from']): string => (typeof from === 'string' ? from : from.key);

export function howFor(
  sites: readonly AttachSite[],
  source: BuffSource,
  all: readonly BuffSource[],
): ReturnType<typeof howOf> {
  const via = THROUGH_BLOB[keyOf(source.from)];
  const blob =
    via === undefined
      ? undefined
      : all.find((one) => one.buff === source.buff && keyOf(one.from) === via);
  return howOf(sites, blob ?? source);
}

// 气体、火和寒气不单独成行，页面上列的是放出它们的东西。药剂、种子、法杖和陷阱由各分类交出
// 自己的一行；怪物放的没有别的分类交，借气体那一行的时长，换成怪物的名字。
const BLOB_MOBS: Readonly<Record<string, readonly EntryId[]>> = {
  'from.fire': ['actors.mobs.Yog.BurningFist'],
  'from.paralyticGas': ['actors.mobs.FetidRat'],
  'from.confusionGas': [],
  'from.freezing': [],
};

export interface Row {
  /** 页面上列出的来源。 */
  readonly shown: BuffSource;
  /** 重复挂上和元素之戒按它查。 */
  readonly basis: BuffSource;
}

export function rowsOf(buff: EntryId, all: readonly BuffSource[]): Row[] {
  const own = all.filter((one) => one.buff === buff);
  return own.flatMap((basis) => {
    const mobs = BLOB_MOBS[keyOf(basis.from)];
    if (mobs === undefined) {
      return [{ shown: basis, basis }];
    }
    return mobs
      .filter((mob) => !own.some((one) => keyOf(one.from) === mob))
      .map((mob) => ({ shown: { ...basis, from: mob }, basis }));
  });
}

const text = (key: string, params?: TextRef['params']): TextRef => ({
  draft: 'effects',
  key,
  ...(params === undefined ? {} : { params }),
});

function source(
  buff: EntryId,
  from: BuffSource['from'],
  turns: number | null,
  condition: TextRef | null = null,
): BuffSource {
  return {
    buff,
    from,
    turns: turns === null ? null : { min: turns, max: turns },
    chance: 1,
    sampled: false,
    condition,
    strength: null,
    byLevel: null,
  };
}

/** 英雄自身和状态之间造成的状态：这些规则文件归状态分类。 */
export function ownSources(markFactor: number): BuffSource[] {
  return [
    source('actors.buffs.Hunger', text('from.always'), null),
    source(
      'actors.buffs.Fury',
      text('from.berserker', { percent: Math.round(Fury.LEVEL * 100) }),
      null,
    ),
    source('actors.buffs.Combo', text('from.gladiator'), null),
    source(
      'actors.buffs.SnipersMark',
      text('from.sniper'),
      null,
      text('condition.sniperTime', { factor: markFactor }),
    ),
    source('actors.blobs.SacrificialFire.Marked', text('from.markedHero'), Marked.DURATION),
    source('actors.buffs.Light', 'actors.buffs.Burning', 1, text('condition.heroOnly')),
  ];
}
