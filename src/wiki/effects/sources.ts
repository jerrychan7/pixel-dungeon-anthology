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

function buffId(name: string): EntryId | null {
  const bare = name === 'ParalysisBuff' || name === 'PoisonBuff' || name === 'SlowBuff';
  const plain = bare ? name.slice(0, -'Buff'.length) : name;
  return NO_ENTRY.has(plain) ? null : (OTHER_IDS[plain] ?? `actors.buffs.${plain}`);
}

function stackingOf(file: string, buff: string, call: string): Stacking {
  if (buff === 'Poison' || buff === 'Bleeding' || buff === 'Shadows') {
    return 'replaces';
  }
  if (buff === 'Burning') {
    return 'replaces';
  }
  if (buff === 'Barkskin') {
    return 'larger';
  }
  if (buff === 'EarthrootArmor') {
    return file.startsWith('plants/') ? 'replaces' : 'larger';
  }
  if (call.startsWith('Buff.prolong')) {
    return 'atLeast';
  }
  // Buff.affect(目标, 类, 时长) 有第三个参数时累加。
  return /^Buff\.affect\(\s*[\w.]+,\s*(classOf\('\w+'\)|\w+),/.test(call) ? 'adds' : 'none';
}

const CALL =
  /: (Buff\.(?:affect|prolong)\(\s*[\w.]+,\s*(?:classOf\('(\w+)'\)|(\w+)).*?)(?: #\d+)?$/;

function sitesIn(file: string): AttachSite[] {
  const row = ownerOf(file);
  if (row === null || NOT_SOURCES[file] !== undefined || file === 'actors/buffs/Buff.ts') {
    return [];
  }
  return findSites(file, readFileSync(new URL(file, LOGIC), 'utf8')).flatMap(({ key, kind }) => {
    if (kind !== 'attach') {
      return [];
    }
    let found: { buff: string; call: string } | null = null;
    const match = CALL.exec(key);
    if (match !== null) {
      found = { call: match[1] ?? '', buff: match[2] ?? match[3] ?? '' };
    } else if (key.endsWith('debuff.attachTo(defender)')) {
      // 延迟伤害不经 Buff 的静态方法挂上。
      found = { call: key, buff: 'items.armor.glyphs.Viscosity.DeferedDamage' };
    }
    if (found === null) {
      return [];
    }
    const { buff, call } = found;
    const id = buff.includes('.') ? buff : buffId(buff);
    if (id === null) {
      return [];
    }
    const stacking = buff.includes('.') ? 'adds' : stackingOf(file, buff, call);
    // 燃烧的时长总是按戒指缩短（reignite）；中毒的缩短写在 set 的参数里，各来源都有。
    const ring = buff === 'Burning' || buff === 'Poison' || /duration(Factor)?\(/.test(call);
    return [{ file, key, owner: row[1], buff: id, from: entryOfSite(file, key), stacking, ring }];
  });
}

export function attachSites(): AttachSite[] {
  return ruleFiles().flatMap(sitesIn);
}

/**
 * 找不到对应来源的调用处。只查 owners 里的分类。有条目的来源要用那个条目作 from，
 * 没有条目的用一句话作 from。
 */
export function missingSources(
  sources: readonly BuffSource[],
  owners: ReadonlySet<CategoryName>,
): string[] {
  return attachSites()
    .filter((site) => owners.has(site.owner))
    .filter(
      (site) =>
        !sources.some(
          (source) =>
            source.buff === site.buff &&
            (site.from === null ? typeof source.from !== 'string' : source.from === site.from),
        ),
    )
    .map((site) => `${site.owner} 没有交出来源：${site.file} ${site.key}`);
}

/**
 * 一个来源重复挂上时怎样算、元素戒指是否缩短。对不上唯一的调用处、几处又说法不一时返回 null。
 */
export function howOf(
  sites: readonly AttachSite[],
  source: BuffSource,
): Pick<AttachSite, 'stacking' | 'ring'> | null {
  const same = sites.filter((site) => site.buff === source.buff);
  const exact = same.filter((site) => site.from === source.from);
  const candidates = exact.length > 0 ? exact : same.filter((site) => site.from === null);
  const [first] = candidates;
  if (first === undefined) {
    return null;
  }
  const agree = candidates.every((s) => s.stacking === first.stacking && s.ring === first.ring);
  return agree ? { stacking: first.stacking, ring: first.ring } : null;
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
export function ownSources(): BuffSource[] {
  return [
    source('actors.buffs.Hunger', text('from.always'), null),
    source(
      'actors.buffs.Fury',
      text('from.berserker', { percent: Math.round(Fury.LEVEL * 100) }),
      null,
    ),
    source('actors.buffs.Combo', text('from.gladiator'), null),
    source('actors.buffs.SnipersMark', text('from.sniper'), null),
    source('actors.blobs.SacrificialFire.Marked', text('from.markedHero'), Marked.DURATION),
    source('actors.buffs.Light', 'actors.buffs.Burning', 1, text('condition.heroOnly')),
  ];
}
