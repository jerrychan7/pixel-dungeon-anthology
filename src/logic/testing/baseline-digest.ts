// 把当时的游戏状态写成一行文字，并和 __baseline__/ 里存下的行比较。只给 original-baseline.test.ts 用。
//
// 一行是「标题 | 量=值 | 量=值 …」，同一个结果文件里标题不重复。怪物、物品、气体直接写出类名和数值，
// 看差异就知道是哪个东西变了。整张地图、物品的存档内容和发给画面的事件太长，只写散列值。

import type { Char } from '@logic/actors/Char';
import type { Item } from '@logic/items/Item';
import type { Bundlable } from '@logic/Bundlable';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { Dungeon } from '@logic/Dungeon';
import { Wand } from '@logic/items/wands/Wand';
import { files } from '@logic/outside';

// FNV-1a，32 位。
export function hash(value: unknown): string {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  let code = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    code = Math.imul(code ^ text.charCodeAt(i), 0x01000193);
  }
  return (code >>> 0).toString(16).padStart(8, '0');
}

// 一个对象存档时写下的全部内容。编号随加入行动者的先后变，不算结果。
function stored(object: Bundlable): string {
  const bundle = files.newBundle();
  bundle.put('o', object);
  files.write('baseline-digest', bundle);
  const read = files.read('baseline-digest')?.getBundle('o');
  files.delete('baseline-digest');
  return JSON.stringify(read).replace(/"id":\d+,?/g, '');
}

/** 类名、数量、等级、是否诅咒，法杖加上充能。 */
export function itemText(item: Item): string {
  return [
    item.constructor.name,
    item.quantity() === 1 ? '' : `x${item.quantity()}`,
    item.level() === 0 ? '' : `${item.level() > 0 ? '+' : ''}${item.level()}`,
    item.cursed ? '(咒)' : '',
    item instanceof Wand ? `[${item.curCharges}/${item.maxCharges}]` : '',
  ].join('');
}

// 按字符编码排，不受运行环境的语言设置影响。
function sorted(texts: readonly string[]): string[] {
  return texts.toSorted((a, b) => (a < b ? -1 : Number(a > b)));
}

function buffsText(ch: Char): string {
  const names = sorted([...ch.buffs()].map((buff) => buff.constructor.name));
  return names.length === 0 ? '' : `{${names.join(',')}}`;
}

// 集合里的先后不算结果，排序以后再写。
function list(texts: string[]): string {
  return texts.length === 0 ? '无' : sorted(texts).join(' ');
}

export function mobsText(): string {
  return list(
    [...Dungeon.level.mobs].map(
      (mob) =>
        `${mob.constructor.name}@${mob.pos}:${mob.HP}/${mob.HT}:${mob.state.constructor.name}${buffsText(mob)}`,
    ),
  );
}

function heapsText(): string {
  return list(
    [...Dungeon.level.heaps.values()].map(
      (heap) => `${heap.pos}:${heap.type}[${heap.items.map((item) => itemText(item)).join(',')}]`,
    ),
  );
}

function blobsText(): string {
  return list(
    [...Dungeon.level.blobs.values()]
      .filter((blob) => blob.volume > 0)
      .map((blob) => `${blob.constructor.name}:${blob.volume}#${hash(stored(blob))}`),
  );
}

/** 当前这一层上的东西。 */
export function levelFields(): string[] {
  const { level } = Dungeon;
  return [
    `怪物=${mobsText()}`,
    `物品堆=${heapsText()}`,
    `气体=${blobsText()}`,
    `植物=${list([...level.plants.values()].map((plant) => `${plant.constructor.name}@${plant.pos}`))}`,
    `地图=${hash(level.map)}`,
  ];
}

/** 每种地形有几格，格子值是 Terrain 里的编号。 */
export function terrainCounts(): string {
  const counts = new Map<number, number>();
  for (const tile of Dungeon.level.map) {
    counts.set(tile, (counts.get(tile) ?? 0) + 1);
  }
  return [...counts]
    .toSorted(([a], [b]) => a - b)
    .map(([tile, count]) => `${tile}:${count}`)
    .join(' ');
}

/** 英雄的数值和状态。 */
export function heroFields(): string[] {
  const { hero } = Dungeon;
  return [
    `层=${Dungeon.depth}`,
    `位置=${hero.pos}`,
    `血=${hero.HP}/${hero.HT}`,
    `等级=${hero.lvl}+${hero.exp}`,
    `力量=${hero.STRValue}`,
    `金币=${Dungeon.gold}`,
    `状态=${buffsText(hero) || '无'}#${hash(sorted([...hero.buffs()].map((buff) => stored(buff))))}`,
  ];
}

/** 英雄身上的物品。散列值包含耐久、鉴定进度等文字里看不到的量。 */
export function itemsField(): string {
  const { backpack, weapon, armor, ring1, ring2 } = Dungeon.hero.belongings;
  const items = [weapon, armor, ring1, ring2, ...backpack.items].filter((item) => item !== null);
  return `物品=${items.map((item) => itemText(item)).join(' ')}#${hash(items.map((item) => stored(item)))}`;
}

interface Line {
  readonly title: string;
  readonly fields: ReadonlyMap<string, string>;
  readonly text: string;
}

function parse(text: string): Line {
  const [title = '', ...fields] = text.split(' | ');
  return {
    title,
    text,
    fields: new Map(
      fields.map((field): [string, string] => {
        const at = field.indexOf('=');
        return [field.slice(0, at), field.slice(at + 1)];
      }),
    ),
  };
}

// 失败信息里最多写几行的细节。
const SHOWN = 8;

/** 按标题对上两份结果，说明哪些行的哪些量不同；两份完全相同时返回 null。 */
export function difference(before: readonly string[], now: readonly string[]): string | null {
  const old = new Map(before.map((text) => [parse(text).title, parse(text)]));
  const changed: string[] = [];
  const added: string[] = [];
  for (const line of now.map((text) => parse(text))) {
    const was = old.get(line.title);
    old.delete(line.title);
    if (was === undefined) {
      added.push(line.title);
    } else if (was.text !== line.text) {
      const keys = new Set([...was.fields.keys(), ...line.fields.keys()]);
      const fields = [...keys]
        .filter((key) => was.fields.get(key) !== line.fields.get(key))
        .map(
          (key) =>
            `    ${key}\n      原来 ${was.fields.get(key) ?? '（没有）'}\n      现在 ${line.fields.get(key) ?? '（没有）'}`,
        );
      changed.push(`  ${line.title}\n${fields.join('\n')}`);
    }
  }
  const removed = [...old.keys()];
  if (changed.length === 0 && added.length === 0 && removed.length === 0) {
    return before.join('\n') === now.join('\n') ? null : '各行内容相同，先后次序不同。';
  }
  return [
    `不同的行 ${changed.length}，多出的行 ${added.length}，缺少的行 ${removed.length}。`,
    ...changed.slice(0, SHOWN),
    ...(added.length > 0 ? [`多出：${added.slice(0, SHOWN).join('、')}`] : []),
    ...(removed.length > 0 ? [`缺少：${removed.slice(0, SHOWN).join('、')}`] : []),
  ].join('\n');
}

/** 和存下的结果比。只有设了环境变量 UPDATE_BASELINE=1 才写文件。 */
export function compareStored(path: string, lines: readonly string[]): string | null {
  if (process.env['UPDATE_BASELINE'] === '1') {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, `${lines.join('\n')}\n`);
  }
  if (!existsSync(path)) {
    return `没有结果文件 ${path}。`;
  }
  return difference(readFileSync(path, 'utf8').trimEnd().split('\n'), lines);
}
