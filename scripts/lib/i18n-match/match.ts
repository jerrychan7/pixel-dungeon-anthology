// 给一条英文词条在几个来源里找译文。不读文件，输入都由调用处给。新写的。

import type { LanguageCode } from '../../../src/shared/languages.ts';
import { type Repo, REPOS, sameEnglish, shape, tidy } from '../i18n/translations.ts';
import { flagsOf, HOLE } from './flags.ts';
import type { Source } from './variants.ts';

/** 要配译文的一条英文。 */
export interface Target {
  /** 词条目录从 src/ 起、不带 /i18n 的路径。 */
  readonly scope: string;
  /** 「类名.用途」。 */
  readonly key: string;
  readonly en: string;
}

/** 来源里的一条：它自己的英文和这种语言的译文。 */
export interface Candidate {
  readonly source: Source;
  readonly key: string;
  readonly en: string;
  readonly text: string;
  /** 只有 project 来源有：本项目给这条译文登记的出处，复用时原样抄过去。 */
  readonly origin?: unknown;
}

/** 已经看过、确认不能用的来源条目。key 以 * 结尾时按前缀算。 */
export interface Rejected {
  readonly repo: string;
  readonly key: string;
  readonly lang: string;
  readonly reason: string;
}

export interface Picked {
  readonly candidate: Candidate;
  /** 参数名换成本项目的、专名按表换过以后的译文。 */
  readonly text: string;
  /** 写进 <代码>.sources.ts 的出处。 */
  readonly origin: unknown;
  /** 只有 Remixed 有的句子：没有别家可对照，看的时候多留意。 */
  readonly remixedOnly: boolean;
}

export type Result =
  | { readonly status: 'auto'; readonly picked: Picked }
  | { readonly status: 'review'; readonly why: string; readonly candidates: readonly Candidate[] }
  | { readonly status: 'none' };

/** 占位写法统一，好比较英文。 */
export function canon(text: string): string {
  return text
    .replaceAll(HOLE, (hole) => (hole === '%%' ? '%' : '\u0001'))
    .replaceAll('\r', '')
    .trim();
}

/** 只忽略大小写、空白、引号写法和句末标点。 */
export function loose(text: string): string {
  return canon(text)
    .toLowerCase()
    .replaceAll(/[‘’]/g, "'")
    .replaceAll(/\s+/g, ' ')
    .replace(/[.!:]+$/, '');
}

/** 名字再忽略开头的冠词和连字符。 */
export function nameNorm(text: string): string {
  return loose(text)
    .replace(/^(a|an|the) /, '')
    .replaceAll('-', ' ');
}

/** 短而不带句末标点的当名字看。 */
export function isName(en: string): boolean {
  const text = en.trim();
  return (
    text.length <= 45 &&
    !/[.!?…\n]/.test(text) &&
    text.split(/\s+/).length <= 7 &&
    !text.startsWith('Select ')
  );
}

/** 来源键里的类名。安卓资源是 `Class_Member`，properties 是 `a.b.class.member`。 */
export function classOfKey(source: Source, key: string): string {
  if (source === 'project') {
    return (key.split(':')[1] ?? '').split('.')[0]?.toLowerCase() ?? '';
  }
  if (source === 'remixed') {
    return (key.split('_')[0] ?? '').toLowerCase();
  }
  return (key.split('.').at(-2)?.split('$').at(-1) ?? '').toLowerCase();
}

/** 来源键是不是一个名字条目。 */
export function isNameKey(source: Source, key: string): boolean {
  if (source === 'project') {
    return /(name|title)$/i.test(key) || key.startsWith('ui:ActionLabel.');
  }
  if (source === 'remixed') {
    return /_(Name|Title)$|_AC[A-Z_]?\w*$/.test(key);
  }
  return /(\.(name|title)|\.ac_\w+|_name)$/.test(key);
}

/**
 * 破碎版的 .exotic. 是另一套物品（秘卷、合剂），和原版的卷轴、药水同名不同物；圣物武器的 .typicaldmg
 * 把伤害上限写成了力量要求。移植哪个游戏，它自己仓库里的条目全部可用。
 */
function usable(candidate: Candidate, own: Source | undefined): boolean {
  return (
    candidate.source === own ||
    (!candidate.key.includes('.exotic.') && !candidate.key.endsWith('.typicaldmg'))
  );
}

export interface Index {
  readonly source: Source;
  /** 包括不拿来配的那些：出处核对照样看它们。 */
  readonly raw: readonly Candidate[];
  readonly all: readonly Candidate[];
  readonly exact: ReadonlyMap<string, readonly Candidate[]>;
  readonly loose: ReadonlyMap<string, readonly Candidate[]>;
  readonly names: ReadonlyMap<string, readonly Candidate[]>;
}

function group(
  list: readonly Candidate[],
  key: (candidate: Candidate) => string,
): Map<string, Candidate[]> {
  const found = new Map<string, Candidate[]>();
  for (const candidate of list) {
    const at = key(candidate);
    const same = found.get(at);
    if (same === undefined) {
      found.set(at, [candidate]);
    } else {
      same.push(candidate);
    }
  }
  return found;
}

export function indexOf(source: Source, list: readonly Candidate[], own?: Source): Index {
  const all = list.filter((one) => usable(one, own));
  const named = all.filter((one) => isNameKey(source, one.key));
  return {
    source,
    raw: list,
    all,
    exact: group(all, (one) => canon(one.en)),
    loose: group(all, (one) => loose(one.en)),
    names: group(named, (one) => nameNorm(one.en)),
  };
}

/** 这条词条是不是按名字配：名字、标题和日志簿里的条目。 */
function nameLike(target: Target): boolean {
  return (
    isName(target.en) && (/(name|title)$/i.test(target.key) || target.key.startsWith('Journal.'))
  );
}

/**
 * 名字（用途是 name）只认名字条目（窗口标签、徽章标题这些同样的词是另一样东西）；
 * 标题和日志簿有名字条目时用名字条目。枚举里的成员（combo$combomove.fury.name）不是那个类名的东西。
 */
function fitting(list: readonly Candidate[], target: Target): readonly Candidate[] {
  if (!nameLike(target)) {
    return list;
  }
  const named = list.filter(
    (one) => isNameKey(one.source, one.key) && one.key.split('.').at(-3)?.includes('$') !== true,
  );
  return target.key.endsWith('.name') || named.length > 0 ? named : list;
}

/**
 * 一个来源里英文对得上的条目：一字不差的优先，然后是只差大小写和标点的，名字再放宽。
 * 名字的大小写在各来源里写法不一，前两种放在一起挑。
 */
function hits(index: Index, target: Target): readonly Candidate[] {
  const exact = index.exact.get(canon(target.en)) ?? [];
  const near = index.loose.get(loose(target.en)) ?? [];
  const tiers = nameLike(target) ? [[...new Set([...exact, ...near])]] : [exact, near];
  if (isName(target.en)) {
    tiers.push([...(index.names.get(nameNorm(target.en)) ?? [])]);
  }
  return tiers.map((tier) => fitting(tier, target)).find((tier) => tier.length > 0) ?? [];
}

function narrow<T>(list: readonly T[], keep: (one: T) => boolean): readonly T[] {
  const found = list.filter(keep);
  return found.length > 0 ? found : list;
}

/** 同一句英文出现在几类东西上时：先要同一个类的，再要和本项目目录同类的。 */
function closest(list: readonly Candidate[], target: Target): readonly Candidate[] {
  const cls = target.key.split('.')[0]?.toLowerCase() ?? '';
  const category = /(buffs|mobs|blobs|items|levels|plants)/.exec(target.scope)?.[1];
  const own = narrow(list, (one) => classOfKey(one.source, one.key) === cls);
  return category === undefined ? own : narrow(own, (one) => one.key.includes(`${category}.`));
}

function holes(text: string): number[] {
  let next = 0;
  return [...text.matchAll(HOLE)]
    .filter((match) => match[0] !== '%%')
    .map((match) => {
      next += 1;
      const numbered = match[1] ?? '';
      return numbered === '' ? next : Number.parseInt(numbered, 10);
    });
}

/** project 的译文已经写着 {参数名}，按名字对应：语序和英文不同时按次序换会填反。 */
export function sameParams(en: string, text: string): string | null {
  const names = (value: string): string =>
    [...new Set([...value.matchAll(/\{\w+\}/g)].map((match) => match[0]))].toSorted().join();
  return names(en) === names(text) ? text : null;
}

/** 把来源译文的占位换成本项目英文里的 {参数名}。对不齐时返回 null。 */
export function toNamed(en: string, sourceEn: string, text: string): string | null {
  const mine = [...en.matchAll(/\{\w+\}/g)].map((match) => match[0]);
  const theirs = holes(sourceEn);
  const used = holes(text);
  if (theirs.length !== mine.length) {
    // 本项目没有参数时，百分号按字面处理。
    return mine.length === 0 && used.length === 0 ? text.replaceAll('%%', '%') : null;
  }
  const byArg = new Map(theirs.map((arg, at) => [arg, mine[at] ?? '']));
  if (used.some((arg) => !byArg.has(arg)) || theirs.some((arg) => !used.includes(arg))) {
    return null;
  }
  let at = 0;
  return text.replaceAll(HOLE, (hole) => {
    if (hole === '%%') {
      return '%';
    }
    const arg = used[at] ?? 0;
    at += 1;
    return byArg.get(arg) ?? hole;
  });
}

/** 首尾的空白和换行照本项目的英文。中文和日语的句子之间不加空格，只照换行。 */
export function keepSpace(code: LanguageCode, en: string, text: string): string {
  const framed = `${/^\s*/.exec(en)?.[0] ?? ''}${text.trim()}${/\s*$/.exec(en)?.[0] ?? ''}`;
  return /^(zh|ja)/.test(code) ? framed.replace(/ +$/, '') : framed;
}

function isRejectedKey(listed: string, key: string): boolean {
  return listed.endsWith('*') ? key.startsWith(listed.slice(0, -1)) : listed === key;
}

/** 一个专名：英文、定下来的译法、见过而不用的别的译法。 */
export interface Term {
  readonly en: string;
  readonly adopted: string;
  readonly others: readonly string[];
}

export function mentions(en: string, term: string): boolean {
  const words = term
    .toLowerCase()
    .split(/\s+/)
    .map((word) => `${word.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)}(e?s)?`);
  return new RegExp(`(^|[^a-z])${words.join(' ')}($|[^a-z])`).test(en.toLowerCase());
}

/** 一段里的别的译法换掉。定下的译法里包含它时（重生十字架、十字架），已经写对的那几处不动。 */
function swap(text: string, other: string, adopted: string): string {
  return adopted.includes(other)
    ? text
        .split(adopted)
        .map((part) => part.replaceAll(other, adopted))
        .join(adopted)
    : text.replaceAll(other, adopted);
}

/**
 * 句子里用了别的译法的专名换成定下来的那个。返回换过的每一处。
 * cls 是词条所属的类名：类自己的说明没写出类名，也按这个类的专名换。
 */
export function applyTerms(
  en: string,
  text: string,
  terms: readonly Term[],
  cls = '',
): { text: string; edits: [string, string][] } {
  let changed = text;
  const edits: [string, string][] = [];
  const about = (term: Term): boolean =>
    term.en.toLowerCase().replaceAll(/[^a-z]/g, '') === cls.toLowerCase();
  for (const term of terms.filter((one) => mentions(en, one.en) || about(one))) {
    for (const other of term.others.toSorted((a, b) => b.length - a.length)) {
      const next = swap(changed, other, term.adopted);
      if (next !== changed) {
        changed = next;
        edits.push([other, term.adopted]);
      }
    }
  }
  return { text: changed, edits };
}

export interface Options {
  readonly code: LanguageCode;
  readonly rejected: readonly Rejected[];
  /** 只给中文用：欧洲语言有词形变化，不能照表替换。 */
  readonly terms: readonly Term[];
  /** 来源仓库的先后次序，出处要不要写原因按它判断；不写时是核对测试用的次序。 */
  readonly ranking?: readonly Repo[];
}

interface Judged {
  readonly candidate: Candidate;
  readonly text: string;
  readonly problems: readonly string[];
}

function judge(target: Target, candidate: Candidate, options: Options): Judged {
  const named =
    candidate.source === 'project'
      ? sameParams(target.en, candidate.text)
      : toNamed(target.en, candidate.en, candidate.text);
  const known = options.rejected.filter(
    (one) =>
      (one.lang === '*' || one.lang === options.code) &&
      one.repo === candidate.source &&
      isRejectedKey(one.key, candidate.key),
  );
  // project 的译文已经人工看过，只查占位。
  const flags =
    candidate.source === 'project' ? [] : flagsOf(options.code, candidate.en, candidate.text);
  return {
    candidate,
    text: keepSpace(options.code, target.en, named ?? candidate.text),
    problems: [
      ...flags,
      ...(named === null ? ['占位和英文对不齐'] : []),
      ...known.map((one) => `已知有问题：${one.reason}`),
    ],
  };
}

/**
 * 出处核对要求：次序更高的仓库里有同一句英文、译法里又没有现在这一种时，要写明原因
 * （不论那一条是因为用在别的东西上被排除的，还是译文有问题）。
 */
function outranked(
  target: Target,
  picked: { source: unknown; text: string },
  all: readonly Index[],
  ranking: readonly Repo[],
): boolean {
  const rank = ranking.findIndex((repo) => repo === picked.source);
  return ranking.slice(0, Math.max(rank, 0)).some((repo) => {
    const same =
      all
        .find((index) => index.source === repo)
        ?.raw.filter((one) => sameEnglish(one.en, target.en)) ?? [];
    return same.length > 0 && same.every((one) => shape(one.text) !== shape(picked.text));
  });
}

function isPairs(value: unknown): value is [string, string][] {
  return Array.isArray(value) && value.every((one) => Array.isArray(one) && one.length === 2);
}

/**
 * 出处核对照 edits 依次只换第一处。照记下的几对词重放得不出结果时（同一个词出现几处、只换其中几处），
 * 改记成整段换整段。
 */
function replayable(base: string, edits: [string, string][], result: string): [string, string][] {
  const replayed = edits.reduce(
    (text, [before, after]) => text.replace(before, () => after),
    tidy(base),
  );
  return shape(tidy(replayed)) === shape(tidy(result)) ? edits : [[tidy(base), tidy(result)]];
}

/** 这条译文实际出自哪个来源仓库；复用本项目的译文时看它登记的出处。 */
function repoOf(candidate: Candidate): unknown {
  if (candidate.source !== 'project') {
    return candidate.source;
  }
  const origin = candidate.origin;
  if (Array.isArray(origin)) {
    return (origin as unknown[])[0];
  }
  const from: unknown =
    typeof origin === 'object' && origin !== null && Reflect.get(origin, 'from');
  return Array.isArray(from) ? (from as unknown[])[0] : undefined;
}

/** 复用本项目的译文：不用改字也不用另写原因时原样抄它的出处，否则在原出处上追加。 */
function reused(
  candidate: Candidate,
  text: string,
  edits: [string, string][],
  reasons: readonly string[],
): unknown {
  const origin = candidate.origin;
  const changes = replayable(candidate.text, edits, text);
  const added = [
    ...(edits.length > 0 ? ['专名照译名表'] : []),
    ...reasons,
    ...(shape(candidate.text) === shape(text) ? [] : ['首尾空白照英文']),
  ];
  if (origin !== undefined && added.length === 0) {
    return origin;
  }
  const reason = added.join('；');
  if (Array.isArray(origin)) {
    const [repo, key, drop] = origin as unknown[];
    const dropped: [string, string][] = typeof drop === 'string' ? [[drop, '']] : [];
    return { from: [repo, key], edits: [...dropped, ...changes], reason };
  }
  if (typeof origin === 'object' && origin !== null && 'from' in origin) {
    const before: unknown = Reflect.get(origin, 'edits');
    return {
      from: origin.from,
      edits: [...(isPairs(before) ? before : []), ...changes],
      reason: [String(Reflect.get(origin, 'reason')), ...added].join('；'),
    };
  }
  const own: unknown = typeof origin === 'object' && origin !== null && Reflect.get(origin, 'own');
  return { own: typeof own === 'string' ? own : `复用本项目 ${candidate.key}` };
}

/** [仓库, 键] 只用在译文和来源一字不差的时候；差一点的写 { from, edits, reason }。 */
function originOf(
  candidate: Candidate,
  text: string,
  edits: [string, string][],
  reasons: readonly string[],
): unknown {
  if (candidate.source === 'project') {
    return reused(candidate, text, edits, reasons);
  }
  const listed = [
    ...(edits.length > 0 ? ['专名照译名表'] : []),
    ...reasons,
    ...(shape(candidate.text) === shape(text) ? [] : ['首尾空白照英文']),
  ];
  const from = [candidate.source, candidate.key];
  return listed.length === 0
    ? from
    : { from, edits: replayable(candidate.text, edits, text), reason: listed.join('；') };
}

function pick(
  target: Target,
  judged: Judged,
  skipped: readonly string[],
  indexes: readonly Index[],
  options: Options,
): Result {
  const zh = options.code.startsWith('zh');
  // 名字只认整个名字就是这个专名的那一条，句子认点到它的每一条和它所属类的专名。
  const named = isName(target.en);
  const wanted = named
    ? options.terms.filter((term) => nameNorm(term.en) === nameNorm(target.en))
    : options.terms;
  const cls = named ? '' : (target.key.split('.')[0] ?? '');
  const replaced = applyTerms(target.en, judged.text, zh ? wanted : [], cls);
  const chosen = { source: repoOf(judged.candidate), text: replaced.text };
  const reasons = [
    ...(skipped.length > 0 ? [`次序更高的译文不能用：${[...new Set(skipped)].join('、')}`] : []),
    ...(outranked(target, chosen, indexes, options.ranking ?? REPOS)
      ? ['次序更高的仓库里同一句英文用在别的东西上，不套用']
      : []),
  ];
  const elsewhere = indexes.some(
    (index) => index.source !== 'remixed' && hits(index, target).length > 0,
  );
  return {
    status: 'auto',
    picked: {
      candidate: judged.candidate,
      text: replaced.text,
      origin: originOf(judged.candidate, replaced.text, replaced.edits, reasons),
      remixedOnly: judged.candidate.source === 'remixed' && !named && !elsewhere,
    },
  };
}

function words(text: string): Set<string> {
  return new Set(
    canon(text)
      .toLowerCase()
      .match(/[a-z']+|\p{Cc}|\d+/gu) ?? [],
  );
}

/** 英文不一样、值得人看一眼的条目：同一个类的同一种名字，或者用词大半相同的句子。 */
function near(target: Target, index: Index): Candidate | undefined {
  const [cls = '', use = ''] = target.key.split('.');
  if (use === 'name') {
    const same = index.all.find(
      (one) =>
        classOfKey(index.source, one.key) === cls.toLowerCase() && /[._]name$/i.test(one.key),
    );
    if (same !== undefined) {
      return same;
    }
  }
  const mine = words(target.en);
  if (mine.size < 3) {
    return undefined;
  }
  let best = 0.55;
  let found: Candidate | undefined;
  for (const one of index.all) {
    const theirs = words(one.en);
    const shared = [...mine].filter((word) => theirs.has(word)).length;
    const ratio = shared / (mine.size + theirs.size - shared);
    if (ratio > best) {
      best = ratio;
      found = one;
    }
  }
  return found;
}

/** 各来源里对得上的和接近的全部条目，决定不了时列给人看。 */
function everything(target: Target, indexes: readonly Index[]): Candidate[] {
  const matched = indexes.flatMap((index) => hits(index, target));
  return matched.length > 0 ? matched : indexes.flatMap((index) => near(target, index) ?? []);
}

/** 这些英文是样式标识或拼句用的词，和减益状态同名，一律交给人。 */
const BY_HAND = new Set(['degraded', 'upgraded']);

/**
 * indexes 按取用次序排。先只看各来源里类名相同的条目，再看全部；每一轮里第一个给出干净译文的来源决定结果，
 * 它有几种译法时交给人。
 */
export function match(target: Target, indexes: readonly Index[], options: Options): Result {
  const cls = target.key.split('.')[0]?.toLowerCase() ?? '';
  const sameClass = (one: Candidate): boolean => classOfKey(one.source, one.key) === cls;
  const skipped: string[] = [];
  // 物品、怪物的名字在不同的类上多半是不同的东西；句子和带参数的句式各类通用，仍按来源次序。
  const thing = target.key.endsWith('.name') && !target.en.includes('{');
  const passes = thing ? [sameClass, () => true] : [() => true];
  for (const only of BY_HAND.has(target.en) ? [] : passes) {
    for (const index of indexes) {
      const judged = closest(hits(index, target).filter(only), target).map((one) =>
        judge(target, one, options),
      );
      const clean = judged.filter((one) => one.problems.length === 0);
      const [first] = clean;
      if (first !== undefined) {
        return new Set(clean.map((one) => one.text.toLowerCase())).size === 1
          ? pick(target, first, skipped, indexes, options)
          : {
              status: 'review',
              why: `${index.source} 里同一句英文有几种译法`,
              candidates: everything(target, indexes),
            };
      }
      skipped.push(...judged.flatMap((one) => one.problems));
    }
  }
  const candidates = everything(target, indexes);
  if (candidates.length === 0) {
    return { status: 'none' };
  }
  const why = [...new Set(skipped)].join('、') || '来源的英文不是一字不差';
  return { status: 'review', why, candidates };
}
