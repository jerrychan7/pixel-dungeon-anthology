// 把结构化结果写成短文字，格式见方案第 3 节。固定部分用英文，名字和日志随界面语言。全新编写。

import type {
  ActResult,
  BagItem,
  Enemy,
  Exit,
  Gas,
  ItemAt,
  Kinds,
  LookResult,
  MapView,
  MenuView,
  Place,
  Pos,
  QuestionView,
  Snapshot,
  Status,
} from './types';

/** look status 整段的字符上限 */
const STATUS_LIMIT = 500;
/** act 返回里 items 行最多几个字符；look status 里剩下的位置不够时，至少留这么多 */
const ACT_ITEMS_LIMIT = 300;
const MIN_ITEMS_LIMIT = 40;
/** exits 行只写走这么多步以内的 */
const NEAR_EXIT_STEPS = 20;
/** gas 行最多列几个格子 */
const GAS_CELLS_SHOWN = 6;

const at = ([x, y]: Pos): string => `@${x},${y}`;

function keysText({ iron, golden, skeleton }: Status['keys']): string {
  const held = Object.entries({ iron, golden, skeleton }).filter(([, count]) => count > 0);
  return held.length === 0 ? '0' : held.map(([name, count]) => `${name}:${count}`).join(' ');
}

/** 只有状态的一行 */
export function statusLine(s: Status): string {
  const buffs = s.buffs.length === 0 ? '' : ` buffs: ${s.buffs.join(', ')}`;
  return (
    `rev ${s.rev} depth ${s.depth} at ${s.pos.join(',')} hp ${s.hp}/${s.maxHp} str ${s.str}` +
    ` lv ${s.level} xp ${s.xp}/${s.maxXp} gold ${s.gold} keys ${keysText(s.keys)}${buffs}`
  );
}

function shotText(shot: Enemy['shot']): string {
  if (shot === undefined) {
    return '';
  }
  if (shot === 'clear') {
    return ' clear';
  }
  return shot.blockedBy === null ? ' no shot' : ` no shot (behind ${shot.blockedBy})`;
}

function enemyText(e: Enemy): string {
  const word = e.state === 'sleeping' ? 'asleep' : e.state;
  const state = word === undefined ? '' : ` ${word}`;
  const health = e.hpPct === null ? 'sensed' : `${e.hpPct}%`;
  return `${e.id} ${e.name} ${at(e.pos)} ${health} d${e.dist}${shotText(e.shot)}${state}`;
}

/** 气体的名字是一整段说明（「这里有……。进来的生物会……」），只取第一句。 */
function firstSentence(text: string): string {
  return /^.*?(?:[。！？]|[.!?](?=\s|$))/u.exec(text)?.[0] ?? text;
}

function gasText({ name, cells, here }: Gas): string {
  const rest = cells.length - GAS_CELLS_SHOWN;
  const shown = cells.slice(0, GAS_CELLS_SHOWN).map(at).join(' ');
  const inside = here ? ' (you are in it)' : '';
  return `${firstSentence(name)}${inside} ${shown}${rest > 0 ? ` (+${rest})` : ''}`;
}

/** 看得见的在前，记住的另起一段；超过字符预算的只写个数。 */
function itemsLine(items: readonly ItemAt[], limit: number): string {
  const ordered = [...items].sort((a, b) => Number(b.seenNow) - Number(a.seenNow));
  let text = 'items:';
  let old = false;
  for (const [index, item] of ordered.entries()) {
    let separator = index === 0 ? ' ' : '; ';
    if (!item.seenNow && !old) {
      separator = index === 0 ? ' old: ' : ' | old: ';
    }
    const next = `${text}${separator}${item.name} ${at(item.pos)}`;
    // 后面还有的话，要给「 (+N)」留位置。
    const rest = ordered.length - index - 1;
    if (next.length + (rest > 0 ? ` (+${rest})`.length : 0) > limit) {
      return `${text} (+${ordered.length - index})`;
    }
    text = next;
    old ||= !item.seenNow;
  }
  return text;
}

const PLACE_NAMES: Readonly<Record<Place['kind'], string>> = {
  stairsDown: 'down',
  stairsUp: 'up',
  lockedDoor: 'locked',
  npc: 'npc',
  sign: 'sign',
  well: 'well',
  alchemy: 'alchemy',
};

function placeText({ kind, pos, name }: Place): string {
  return `${name ?? PLACE_NAMES[kind]} ${at(pos)}`;
}

function stepsText(steps: number): string {
  return `${steps} ${steps === 1 ? 'step' : 'steps'}`;
}

function exitText({ door, pos, dir, steps }: Exit): string {
  return `${door ? 'door' : 'path'} ${at(pos)} ${dir} ${stepsText(steps)}`;
}

function markText({ mark }: BagItem): string {
  if (mark === null) {
    return '';
  }
  return mark === 'cursed' ? ' cursed' : ' ?';
}

function options(items: readonly BagItem[]): string {
  return items.map((item) => `${item.id}=${item.name}${markText(item)}`).join('; ');
}

function questionLines(q: QuestionView): string[] {
  switch (q.kind) {
    case 'cell':
      return [`question target: ${q.prompt} (target X Y / choose 0)`];
    case 'item':
      return [`question item: ${q.title}`, `choose: ${options(q.items)}; 0=none`];
    case 'reforge':
      return [`question reforge: choose N M`, `choose: ${options(q.items)}; 0=none`];
    case 'dialog': {
      const list = q.options.map(
        ({ label, enabled }, index) => `${index + 1}=${label}${enabled ? '' : ' (disabled)'}`,
      );
      return [
        `question dialog: ${q.text}`,
        `choose: ${[...list, ...(q.closable ? ['0=close'] : [])].join('  ')}`,
      ];
    }
  }
}

function line(label: string, parts: readonly string[]): string[] {
  return parts.length === 0 ? [] : [`${label}: ${parts.join('; ')}`];
}

/** 相同的日志合并计数，按第一次出现的次序。 */
function logText(log: readonly string[]): string[] {
  const merged = new Map<string, number>();
  for (const text of log) {
    merged.set(text, (merged.get(text) ?? 0) + 1);
  }
  const parts = [...merged].map(([text, count]) => (count > 1 ? `${text} ×${count}` : text));
  return parts.length === 0 ? [] : [`log: ${parts.join(' / ')}`];
}

interface Lines {
  readonly items: boolean;
  readonly places: boolean;
  readonly exits: boolean;
}

/** used 是这一段前面已经用掉的字符数；null 表示整段不限长。 */
function surroundings(s: Omit<Snapshot, 'status'>, show: Lines, used: number | null): string[] {
  // 只写走得不远的；一个都没有时写最近的那个，其余并进 (+N)
  const close = s.exits.filter((exit) => exit.steps <= NEAR_EXIT_STEPS);
  const shown = close.length > 0 ? close : s.exits.slice(0, 1);
  const exits = show.exits ? shown.map(exitText) : [];
  const dropped = s.moreExits + s.exits.length - shown.length;
  const more = dropped > 0 ? ` (+${dropped})` : '';
  const before = [...line('enemies', s.enemies.map(enemyText)), ...line('gas', s.gas.map(gasText))];
  const after = [
    ...(show.places ? line('places', s.places.map(placeText)) : []),
    ...(exits.length === 0 ? [] : [`exits: ${exits.join('; ')}${more}`]),
    ...(s.question === null ? [] : questionLines(s.question)),
  ];
  if (!show.items || s.items.length === 0) {
    return [...before, ...after];
  }
  // 每行连同换行符算进去。
  const others = [...before, ...after].reduce((sum, one) => sum + one.length + 1, 0);
  const limit =
    used === null ? ACT_ITEMS_LIMIT : Math.max(STATUS_LIMIT - used - others - 1, MIN_ITEMS_LIMIT);
  return [...before, itemsLine(s.items, limit), ...after];
}

/** 上面两行是列号（十位、个位），行首是 y。 */
function mapLines({ x0, y0, rows, notes }: MapView): string[] {
  const width = Math.max(0, ...rows.map((row) => row.length));
  const columns = Array.from({ length: width }, (_column, dx) => x0 + dx);
  const header = (digit: (x: number) => number): string => `   ${columns.map(digit).join('')}`;
  return [
    header((x) => Math.floor(x / 10)),
    header((x) => x % 10),
    ...rows.map((row, dy) => `${String(y0 + dy).padStart(2)} ${row}`.trimEnd()),
    ...(notes.length === 0 ? [] : [`also: ${notes.join(', ')}`]),
  ];
}

function bagLines(items: readonly BagItem[], gold: number): string[] {
  const groups = new Map<string, string[]>();
  for (const item of items) {
    const key = item.bag ?? 'equipped';
    const actions = item.actions.length === 0 ? '' : ` [${item.actions.join(' ')}]`;
    const group = groups.get(key) ?? [];
    group.push(`${item.id} ${item.name}${markText(item)}${actions}`);
    groups.set(key, group);
  }
  return [...[...groups].map(([name, list]) => `${name}: ${list.join('; ')}`), `gold ${gold}`];
}

function described(name: string, desc: string, separator: string): string {
  return desc === '' ? name : `${name}${separator}${desc}`;
}

function atLines(r: Extract<LookResult, { view: 'at' }>): string[] {
  const where = `${at(r.pos)} ${r.seen ?? 'unexplored'}`;
  return [
    r.terrain === null ? where : `${where}: ${described(r.terrain.name, r.terrain.desc, ' - ')}`,
    ...r.things.map((thing) => `${thing.kind} ${described(thing.name, thing.desc, ': ')}`),
  ];
}

function menuLines({ rev, page, classes }: MenuView): string[] {
  const head =
    page === 'title' || page === 'start'
      ? `rev ${rev} at ${page} page (act: new CLASS [replace] or continue CLASS)`
      : `rev ${rev} ${page === 'loading' ? 'loading, try again' : 'needs player'}`;
  const saves = classes.map(({ heroClass, locked, saved, damaged }) => {
    let state = damaged === true ? 'damaged save' : 'no save';
    if (saved !== null) {
      state = `depth ${saved.depth} level ${saved.level}`;
    }
    return `${heroClass.toLowerCase()} ${locked ? 'locked' : state}`;
  });
  return [head, ...line('saves', saves.length === 0 ? ['not readable yet'] : saves)];
}

function kindsLine(label: string, { identified, unidentified }: Kinds): string {
  const known = identified.map(({ name, quantity }) =>
    quantity > 0 ? `${name} ×${quantity}` : name,
  );
  const rest = unidentified.length === 0 ? '' : `. not yet: ${unidentified.join(', ')}`;
  return `${label} identified: ${known.length === 0 ? 'none' : known.join(', ')}${rest}`;
}

function journalText(notes: Extract<LookResult, { view: 'journal' }>['notes']): string {
  const entries = notes.map(
    ({ name, depth, here }) => `depth ${depth}${here ? ' (here)' : ''} ${name}`,
  );
  return `journal: ${entries.length === 0 ? 'nothing noted yet' : entries.join('; ')}`;
}

export function formatLook(result: LookResult): string {
  switch (result.view) {
    case 'menu':
      return menuLines(result).join('\n');
    case 'status': {
      const head = statusLine(result.status);
      return [
        head,
        ...surroundings(result, { items: true, places: true, exits: true }, head.length),
      ].join('\n');
    }
    case 'map':
      return mapLines(result.map).join('\n');
    case 'nearest': {
      const hits = result.hits.map(
        ({ pos, steps }) => `${at(pos)} ${steps === null ? 'unreachable' : stepsText(steps)}`,
      );
      return `${result.only}: ${hits.length === 0 ? 'none known' : hits.join('; ')}`;
    }
    case 'at':
      return atLines(result).join('\n');
    case 'bag':
      return bagLines(result.items, result.gold).join('\n');
    case 'item': {
      const { item } = result;
      const fallback = item.defaultAction === null ? '' : ` (default ${item.defaultAction})`;
      return [
        `item ${item.id}: ${item.name}`,
        result.info,
        ...(item.actions.length === 0 ? [] : [`actions: ${item.actions.join(' ')}${fallback}`]),
      ].join('\n');
    }
    case 'journal':
      return journalText(result.notes);
    case 'catalogue':
      return [kindsLine('potions', result.potions), kindsLine('scrolls', result.scrolls)].join(
        '\n',
      );
    case 'error':
      return result.message;
  }
}

/** 一次调用有几条命令时，每条停在哪、走了几步 */
function commandsText(commands: NonNullable<ActResult['commands']>): string {
  return commands
    .map(({ command, outcome, steps }, index) => {
      const moved = steps === 0 ? '' : `, ${stepsText(steps)}`;
      return `${index + 1} ${command}: ${outcome}${moved}`;
    })
    .join('; ');
}

/** 走了几步、过了几回合、掉和回了多少生命 */
function countsText(r: ActResult): string[] {
  const { commands } = r;
  const total = commands === undefined ? '' : ' total';
  return [
    ...(r.steps === 0 || commands !== undefined ? [] : [`steps ${r.steps}`]),
    ...(r.turns === 0 ? [] : [`turns ${r.turns}${total}`]),
  ];
}

function stopLines(r: ActResult): string[] {
  const { commands } = r;
  const counts = countsText(r);
  const tail = counts.length === 0 ? '' : `, ${counts.join(', ')}`;
  if (commands !== undefined) {
    const label = r.stop === null ? 'done' : 'stop';
    const by = r.stop?.by === undefined ? '' : ` (by ${r.stop.by})`;
    return [`${label}: ${commandsText(commands)}${by}${tail}`];
  }
  if (r.stop === null) {
    return [counts.length === 0 ? 'done' : `done: ${counts.join(', ')}`];
  }
  const { reason, by } = r.stop;
  const what = by === undefined ? reason : `${reason} by ${by}`;
  const nth = r.stop.command > 0 ? ` (command ${r.stop.command + 1})` : '';
  return [`stop: ${what}${nth}${tail}`];
}

export function formatAct(result: ActResult): string {
  const { status, rejected, message, map, menu, warnings = [], question } = result;
  const reason = message === undefined ? '' : `: ${message}`;
  // 被拒绝时只回原因、状态行和还没回答的问题
  if (rejected !== undefined) {
    return [
      `rejected: ${rejected}${reason}`,
      ...(status === null ? [] : [statusLine(status)]),
      ...(menu === undefined ? [] : menuLines(menu)),
      ...(question === null ? [] : questionLines(question)),
    ].join('\n');
  }
  const shown = { ...result.changed, exits: result.changed.exits ?? true };
  return [
    ...warnings,
    ...(status === null ? [] : [statusLine(status)]),
    ...(menu === undefined ? [] : menuLines(menu)),
    ...stopLines(result),
    ...(message === undefined ? [] : [message]),
    ...line(
      'seen',
      (result.floating ?? []).map(({ who, texts }) => `${who} ${texts.join(', ')}`),
    ),
    ...logText(result.log),
    ...surroundings(result, shown, null),
    ...(map === undefined ? [] : mapLines(map)),
  ].join('\n');
}
