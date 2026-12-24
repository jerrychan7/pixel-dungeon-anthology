// 地牢日志换语言：A 语言写下的句子换到 B 语言重新拼，要和直接用 B 语言写一样。新写的。

import { parseSync } from 'vite';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { Badge } from '@content/Badge';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Crab } from '@logic/actors/mobs/Crab';
import { Goo } from '@logic/actors/mobs/Goo';
import { Rat } from '@logic/actors/mobs/Rat';
import { King } from '@logic/actors/mobs/King';
import { DewVial } from '@logic/items/DewVial';
import { Ring } from '@logic/items/rings/Ring';
import { Wand } from '@logic/items/wands/Wand';
import type { Item } from '@logic/items/Item';
import { IronKey } from '@logic/items/keys/IronKey';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { Affection } from '@logic/items/armor/glyphs/Affection';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { SungrassSeed } from '@logic/plants/Sungrass';
import { GLog, type LogMessage } from './GLog';
import { registerAll } from './register-all';
import { Random } from './outside';
import { openItemScene } from './testing/item-scene';
import { useTestLanguage } from './testing/use-language';
import {
  capitalizeInEnglish,
  capitalizeShown,
  indefinite,
  setLanguage,
  upperShown,
} from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { present } from '@shared/at';

const LANGUAGES_CHECKED = ['en', 'zh-Hans', 'ar', 'de', 'ru'] as const satisfies LanguageCode[];

const sources = import.meta.glob<string>(['/src/logic/**/*.ts', '!/src/**/*.test.ts'], {
  eager: true,
  query: '?raw',
  import: 'default',
});
type Translate = (key: string, params?: Readonly<Record<string, string | number>>) => string;

const translators = import.meta.glob<Translate>('/src/logic/**/i18n/index.ts', {
  eager: true,
  import: 't',
});
const english = import.meta.glob<unknown>('/src/logic/**/i18n/en.ts', {
  eager: true,
  import: 'en',
});

// 语法树的节点。这里只按字段名往下走，不需要更细的类型。
type Node = Readonly<Record<string, unknown>>;

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null;
}

/** 节点的子节点字段；不是节点时当作空节点。 */
function child(node: unknown, key: string): unknown {
  return isNode(node) ? node[key] : undefined;
}

function list(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? value : [];
}

function walk(value: unknown, visit: (node: Node) => void): void {
  if (Array.isArray(value)) {
    for (const one of list(value)) {
      walk(one, visit);
    }
  } else if (isNode(value)) {
    visit(value);
    for (const one of Object.values(value)) {
      walk(one, visit);
    }
  }
}

function source(code: string, node: unknown): string {
  const [start, end] = [child(node, 'start'), child(node, 'end')];
  return typeof start === 'number' && typeof end === 'number' ? code.slice(start, end) : '';
}

/** 文件里引入的取词函数：本地的名字 → 词条目录。 */
function translatorImports(program: unknown): ReadonlyMap<string, string> {
  const scopes = new Map<string, string>();
  walk(program, (node) => {
    const from = String(child(node['source'], 'value'));
    const scope = /^@logic\/(?:(.*)\/)?i18n$/.exec(from);
    if (node['type'] !== 'ImportDeclaration' || scope === null) {
      return;
    }
    for (const one of list(node['specifiers'])) {
      const name = String(child(child(one, 'local'), 'name'));
      scopes.set(name, scope[1] === undefined ? 'logic' : `logic/${scope[1]}`);
    }
  });
  return scopes;
}

/** 一个源文件里 GLog 和 yell 的参数：用到的词条（目录和键），和每个参数的源码。 */
function logCalls(file: string, code: string): { keys: string[]; written: string[] } {
  const program: unknown = parseSync(file, code).program;
  const scopes = translatorImports(program);
  const calls: unknown[] = [];
  walk(program, (node) => {
    const name = source(code, node['callee']);
    if (node['type'] === 'CallExpression' && /^GLog\.[inpwh]$|\.yell$/.test(name)) {
      calls.push(present(list(node['arguments'])[0], 'GLog 的第一个参数'));
    }
  });
  const keys: string[] = [];
  walk(calls, (node) => {
    const scope = scopes.get(String(child(node['callee'], 'name')));
    if (node['type'] !== 'CallExpression' || scope === undefined) {
      return;
    }
    walk(list(node['arguments'])[0], (literal) => {
      const value = literal['value'];
      if (literal['type'] === 'Literal' && typeof value === 'string' && value.includes('.')) {
        keys.push(`${scope} ${value}`);
      }
    });
  });
  return { keys, written: calls.map((one) => source(code, one)) };
}

/** node 里所有像词条键的字符串。 */
function keyLiterals(node: unknown): string[] {
  const found: string[] = [];
  walk(node, (literal) => {
    const value = literal['value'];
    if (literal['type'] === 'Literal' && typeof value === 'string' && /^\w+(\.\w+)+$/.test(value)) {
      found.push(value);
    }
  });
  return found;
}

/**
 * 键不直接写在 GLog 参数里的几种写法，从源码里取它们的键：英雄的 reportFor 返回的各句、食物的
 * message 指向的常量、羊叫的 QUOTES 表。往这几处加新的句子不用改这个测试。
 */
function indirectKeys(file: string, code: string): string[] {
  const program: unknown = parseSync(file, code).program;
  const constants = new Map<string, unknown>();
  const used: unknown[] = [];
  const messages: string[] = [];
  walk(program, (node) => {
    const name = String(child(node['id'], 'name'));
    if (node['type'] === 'VariableDeclarator') {
      constants.set(name, node['init']);
      if (name === 'QUOTES') {
        used.push(node['init']);
      }
    }
    if (node['type'] === 'FunctionDeclaration' && name === 'reportFor') {
      walk(node, (property) => {
        if (property['type'] === 'Property' && child(property['key'], 'name') === 'text') {
          present(keyLiterals(property['value'])[0], 'reportFor 的 text 里要直接写词条键');
          used.push(property['value']);
        }
      });
    }
    const assigned =
      node['type'] === 'AssignmentExpression'
        ? [child(child(node['left'], 'property'), 'name'), node['right']]
        : [child(node['key'], 'name'), node['value']];
    if (file.includes('/items/food/') && assigned[0] === 'message' && isNode(assigned[1])) {
      messages.push(String(child(assigned[1], 'name')));
    }
  });
  used.push(...messages.map((name) => present(constants.get(name), `${file} 的 message`)));
  if (used.length === 0) {
    return [];
  }
  const scope = present(translatorImports(program).get('t') ?? null, `${file} 的 t`);
  return used.flatMap(keyLiterals).map((key) => `${scope} ${key}`);
}

const shipped = Object.entries(sources).filter(
  ([file]) => !/\/i18n\/|\/testing\/|\.test\.ts$/.test(file),
);
const scanned = shipped.map(([file, code]) => logCalls(file, code));
const INDIRECT = shipped.flatMap(([file, code]) => indirectKeys(file, code));
const KEYS = [...new Set([...scanned.flatMap((one) => one.keys), ...INDIRECT])];
/** entry 是「词条目录 键」。 */
function split(entry: string): { scope: string; key: string } {
  const [scope = '', key = ''] = entry.split(' ');
  return { scope, key };
}

function lookup(entry: string): unknown {
  const { scope, key } = split(entry);
  let node = english[`/src/${scope}/i18n/en.ts`];
  for (const part of key.split('.')) {
    node = child(node, part);
  }
  return node;
}

// 填进句子的各种东西。函数在取词的语言里执行，和调用处在参数里现取一样。
function samples(): Record<string, readonly (() => string | number)[]> {
  const sword = new Longsword();
  sword.enchantWith(new Fire());
  sword.upgradeBy(2);
  sword.identify();
  const darts = new Dart();
  darts.setQuantity(5);
  const armor = new LeatherArmor();
  armor.inscribeWith(new Affection());
  armor.upgradeBy(1);
  armor.identify();
  const wand = new WandOfMagicMissile();
  wand.identify();
  const unknownPotion = new PotionOfHealing();
  const items: Item[] = [
    sword,
    darts,
    armor,
    wand,
    new DewVial(),
    new IronKey(),
    new SungrassSeed(),
  ];
  const broken = [new Longsword(), new LeatherArmor(), new WandOfMagicMissile(), new RingOfPower()];
  for (const item of broken) {
    // 戒指要到 2 级才会坏。
    item.upgradeBy(2);
    item.identify();
    for (let turn = 0; turn < 5000 && !item.isBroken(); turn += 1) {
      item.use();
    }
    expect(item.isBroken()).toBe(true);
  }
  items.push(...broken);
  const rat = new Rat();
  const crab = new Crab();
  const king = new King();
  const goo = new Goo();
  const scroll = new ScrollOfUpgrade();
  const ring = new RingOfPower();
  const names = [() => rat.name, () => goo.name, () => king.name];
  const things = [
    ...items.flatMap((item) => [() => item.name(), () => item.toString()]),
    () => unknownPotion.name(),
    () => scroll.name(),
    () => ring.name(),
    () => ring.toString(),
  ];
  return {
    name: names,
    attacker: names,
    defender: names,
    enemy: names,
    target: names,
    item: things,
    result: things,
    weapon: [() => sword.name()],
    verb: [() => crab.defenseVerb(), () => rat.defenseVerb()],
    badge: [() => Badge.description('MONSTERS_SLAIN_1'), () => Badge.description('VICTORY')],
    hero: [() => HeroClass.title(HeroClass.ROGUE)],
    way: [() => capitalizeInEnglish(HeroSubClass.title(HeroSubClass.BERSERKER))],
    color: [() => translatorOf('logic/items/potions')('Potion.colors.turquoise')],
    line: [() => translatorOf('logic/actors/mobs')('Goo.glurp')],
    count: [() => 1, () => 2, () => 5, () => 21],
    depth: [() => 7],
    level: [() => 3],
    price: [() => 40],
  };
}

function translatorOf(scope: string): Translate {
  return present(translators[`/src/${scope}/i18n/index.ts`], scope);
}

/** 一条词每种填法各一个「拼这句话的函数」。 */
function writers(entry: string): (() => string)[] {
  const { scope, key } = split(entry);
  const node = lookup(entry);
  const template =
    typeof node === 'string' ? node : Object.values(isNode(node) ? node : {}).join(' ');
  const params = [...new Set([...template.matchAll(/\{(\w+)\}/g)].map((found) => found[1] ?? ''))];
  if (typeof node !== 'string' && !params.includes('count')) {
    params.push('count');
  }
  const table = samples();
  const values = params.map((name) => present(table[name], `参数 ${name} 没有样例`));
  const rounds = Math.max(1, ...values.map((list) => list.length));
  const translate = translatorOf(scope);
  return Array.from({ length: rounds }, (_unused, round) => () => {
    const filled = Object.fromEntries(
      params.map((name, index) => {
        const list = present(values[index], name);
        return [name, present(list[round % list.length], name)()];
      }),
    );
    return params.length === 0 ? translate(key) : translate(key, filled);
  });
}

let messages: LogMessage[] = [];

function written(write: () => string): LogMessage {
  GLog.i(write);
  return present(messages.at(-1), '刚写的日志');
}

function listen(): void {
  messages = [];
  GLog.update.add({
    onSignal: (message) => {
      messages.push(message);
    },
  });
}

// openItemScene 只登记了卷轴和药水，这里补上戒指等别的类。
function prepare(): void {
  registerAll();
  Ring.initGems();
  Wand.initWoods();
}

beforeEach(() => {
  openItemScene();
  prepare();
  GLog.update.removeAll();
  listen();
});

afterEach(() => {
  setLanguage('en');
  GLog.update.removeAll();
});

test('从源码里找到了日志用的词条', () => {
  expect(KEYS.length).toBeGreaterThan(150);
  expect(KEYS).toEqual(
    expect.arrayContaining([
      'logic/actors Char.hit',
      'logic/actors/hero Hero.youNowHave',
      'logic/actors/mobs Mob.yell',
      'logic/actors/mobs King.arise',
      'logic/items Weightstone.accurate',
      'logic/actors/hero Hero.furious',
      'logic/actors/hero Hero.spinning',
      'logic/items/food OverpricedRation.eaten',
      'logic/items/food MysteryMeat.eaten',
      'logic/items/food Food.eaten',
      'logic/items/wands WandOfFlock.baa4',
    ]),
  );
  expect(KEYS.filter((entry) => lookup(entry) === undefined)).toEqual([]);
});

// 下面这几种写法里看不到词条键，它们的键列在 INDIRECT 里。多出新的写法时要把键补进去。
test('参数里看不到词条键的 GLog 和 yell 只有这几处', () => {
  const hidden = scanned
    .flatMap((one) => one.written)
    .filter((code) => !/\bt\w*\(\s*'|Text\(|\bt\(\s*[a-z]+ ===/i.test(code));
  expect(hidden.toSorted((a, b) => a.localeCompare(b))).toMatchInlineSnapshot(`
    [
      "() => '...'",
      "() => t(quote)",
      "() => this.message()",
      "report.text",
    ]
  `);
});

test('场面里写日志的函数一用随机数就抛错，记拼法那一次也算', () => {
  expect(() => written(() => String(Random.Int(3)))).toThrow('用了随机数');
  let runs = 0;
  expect(() => written(() => String((runs += 1) > 1 ? Random.Float() : 0))).toThrow('用了随机数');
  expect(runs).toBe(2);
  expect(Random.Int(1)).toBe(0);
});

test.each(LANGUAGES_CHECKED)('%s 里写下的每一条日志，换语言以后和直接写一样', (from) => {
  const cases = KEYS.flatMap((entry) => writers(entry).map((write) => ({ entry, write })));
  useTestLanguage(from);
  const recorded = cases.map(({ entry, write }) => {
    const direct = write();
    const message = written(write);
    expect(message.text, entry).toBe(direct);
    return { entry, write, rewrite: present(message.rewrite, `${entry} 没有记下拼法`) };
  });
  for (const to of LANGUAGES_CHECKED) {
    useTestLanguage(to);
    for (const { entry, write, rewrite } of recorded) {
      expect(rewrite(), `${entry}：${from} → ${to}`).toBe(write());
    }
  }
});

test('冠词、首字母大写和从右往左的隔离符跟着语言重做', () => {
  const potion = new PotionOfHealing();
  potion.setKnown();
  const darts = new Dart();
  darts.setQuantity(3);
  const write = () => capitalizeShown(`${indefinite(potion.name())}; ${darts.toString()}`);
  useTestLanguage('zh-Hans');
  const rewrite = present(written(write).rewrite, '拼法');
  useTestLanguage('en');
  expect(rewrite()).toBe('A Potion of Healing; dart x3 :10');
  useTestLanguage('ar');
  expect(rewrite()).toContain('\u2066x3\u2069');
});

test('两条词译文相同也不会认错', () => {
  const table = (same: string, other: string) => ({
    'logic/actors/mobs': { Rat: { name: same }, Crab: { name: other } },
  });
  const rat = new Rat();
  const crab = new Crab();
  setLanguage('ru', table('зверь', 'зверь'));
  const first = present(written(() => `${rat.name}|${crab.name}`).rewrite, '拼法');
  setLanguage('ru', table('крыса', 'краб'));
  expect(first()).toBe('крыса|краб');
});

test('记下以后名字鉴定了、数量变了、怪物换了名字，旧句子不变', () => {
  const potion = new PotionOfHealing();
  const darts = new Dart();
  darts.setQuantity(2);
  const rat = new Rat();
  useTestLanguage('en');
  const rewrite = present(
    written(() => `${potion.name()} / ${darts.toString()} / ${rat.name}`).rewrite,
    '拼法',
  );
  const before = rewrite();
  potion.setKnown();
  darts.setQuantity(9);
  rat.name = 'ghost';
  expect(rewrite()).toBe(before);
  useTestLanguage('zh-Hans');
  expect(rewrite()).not.toContain('治疗药剂');
  expect(rewrite()).toContain('x2');
  useTestLanguage('en');
  expect(rewrite()).toBe(before);
});

test('戒指戴久了自己鉴定：句子里前一个名字仍是鉴定以前的', () => {
  const scene = openItemScene();
  prepare();
  listen();
  const ring = new RingOfPower();
  useTestLanguage('en');
  const unknown = ring.name();
  // 盗贼戴上就认得戒指，走不到戴久了鉴定这一步。
  scene.hero.heroClass = HeroClass.WARRIOR;
  ring.collect(scene.hero.belongings.backpack);
  ring.doEquip(scene.hero);
  const buff = present(
    [...scene.hero.buffs()].find((one) => 'ring' in one),
    '戒指的状态',
  );
  for (let turn = 0; turn < 1000 && !ring.isKnown(); turn += 1) {
    buff.act();
  }
  const message = present(
    messages.find((one) => one.text.includes(unknown) && one.kind === 'warning'),
    '鉴定的日志',
  );
  const inEnglish = message.text;
  useTestLanguage('zh-Hans');
  const chinese = present(message.rewrite, '拼法')();
  expect(chinese).not.toMatch(/[A-Za-z]{3,}/);
  useTestLanguage('en');
  expect(present(message.rewrite, '拼法')()).toBe(inEnglish);
});

test('怪物喊话整句换语言', () => {
  useTestLanguage('en');
  const goo = new Goo();
  goo.yell(() => translatorOf('logic/actors/mobs')('Goo.glurp'));
  const message = present(messages.at(-1), '喊话');
  useTestLanguage('zh-Hans');
  const rewritten = present(message.rewrite, '拼法')();
  goo.yell(() => translatorOf('logic/actors/mobs')('Goo.glurp'));
  expect(rewritten).toBe(present(messages.at(-1), '喊话').text);
});

test('记不下来时保留原来的文字', () => {
  useTestLanguage('en');
  const ready = translatorOf('logic/actors/mobs')('Goo.glurp');
  const stored = written(() => ready);
  // upperShown 改字时不记步骤，拼回来和原句不一样。
  const changed = written(() => upperShown(translatorOf('logic/actors/mobs')('Goo.glurp')));
  expect(changed.rewrite).toBeUndefined();
  expect(changed.text).toBe(ready.toUpperCase());
  useTestLanguage('zh-Hans');
  expect(stored.rewrite?.() ?? stored.text).toBe(ready);
});
