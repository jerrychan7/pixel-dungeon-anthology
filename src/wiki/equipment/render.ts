// 武器页和护甲页的正文。

import { itemChances } from '@content/item-chances';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeShown } from '@shared/i18n';
import { overview, type OverviewRow } from '../layout/overview';
import { ANCHORS } from '../core/anchors';
import type { RenderContext } from '../core/category';
import { COMMON_NUMBERS } from '../core/draft';
import { itemOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { PageId } from '../core/pages';
import { itemSprite } from '../core/png';
import { pickupChance } from '../core/found';
import type { Drop, EntryId, Range } from '../core/types';
import { ARMOR_IDS, CLASS_ARMORS, type collect, MELEE_IDS, MISSILE_IDS } from './collect';

type Data = ReturnType<typeof collect>;

/** 要先完成小恶魔任务才有商店的层。 */
const LAST_SHOP: number = COMMON_NUMBERS.impShopDepth;

/** 表里列到的最高等级，再往上用一行写每级的变化。 */
const TOP_LEVEL = 5;

function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('取数结果里缺这一项。');
  }
  return value;
}

const span = ({ min, max }: Range): Html => range(min, max);
// 强化等级带正负号。
const signed = (level: number): Html => ltr(level > 0 ? `+${level}` : `${level}`);
const list = (values: readonly HtmlValue[]): Html =>
  html`<ul>
    ${values.map((value) => html`<li>${value}</li>`)}
  </ul>`;
const facts = (rows: readonly (readonly [HtmlValue, HtmlValue])[]): Html => table([], rows);
const paragraph = (text: HtmlValue): Html => html`<p>${text}</p>`;

// 名称和内容之间的冒号随语言不同。
function labelled(ctx: RenderContext, label: HtmlValue, value: HtmlValue): Html {
  return ctx.text('labelled', { label, value });
}

const joined = (values: readonly HtmlValue[]): HtmlValue[] =>
  values.map((value, i) => html`${i > 0 && ' · '}${value}`);

// 区域和里面会随机放东西的层。首领层和第 21 层不放。区域的名字在楼层分类的草稿里。
const REGIONS = [
  { key: 'region.5', floors: [1, 2, 3, 4] },
  { key: 'region.10', floors: [6, 7, 8, 9] },
  { key: 'region.15', floors: [11, 12, 13, 14] },
  { key: 'region.20', floors: [16, 17, 18, 19] },
  { key: 'region.26', floors: [22, 23, 24] },
] as const;

// 一个区域里平均每层捡到它的概率。结果是 0 的区域不列。
function byRegion(ctx: RenderContext, id: EntryId): HtmlValue[] {
  return REGIONS.flatMap(({ key, floors }) => {
    const found = ctx.shared.found.filter(
      ({ item, depth }) => item === id && (floors as readonly number[]).includes(depth),
    );
    const sum = found.reduce(
      (total, floor) => total + (floor.rule ?? Math.max(0, floor.chance - floor.shopChance)),
      0,
    );
    const [first] = found;
    if (first === undefined) {
      return [];
    }
    const chance = pickupChance({
      ...first,
      chance: sum / floors.length,
      shopChance: 0,
      rule: undefined,
    });
    return chance > 0 ? [html`${ctx.textFrom({ draft: 'levels', key })} ${percent(chance)}`] : [];
  });
}

// 抽样得到的概率只写整数百分比。
function dropChance({ chance, sampled }: Drop): Html {
  return percent(sampled ? Math.max(1, Math.round(chance * 100)) / 100 : chance);
}

function sources(data: Data, ctx: RenderContext, id: EntryId): Html {
  const lines: HtmlValue[] = [];
  const starts = data.starting.flatMap(({ heroClass, items }) =>
    items.filter(({ item }) => item === id).map(({ quantity }) => ({ heroClass, quantity })),
  );
  if (starts.length > 0) {
    const classes = starts.map(
      ({ heroClass, quantity }) =>
        html`${capitalizeShown(HeroClass.title(heroClass))}${
          quantity > 1 && html` ${ltr(`×${quantity}`)}`
        }`,
    );
    lines.push(labelled(ctx, ctx.text('starts'), joined(classes)));
  }
  for (const shop of data.shops.filter(({ item }) => item === id)) {
    const words = { depth: shop.depth, price: shop.price };
    const sold =
      shop.outOf === 1
        ? ctx.text('sold', words)
        : ctx.text('soldSometimes', { ...words, chance: percent(1 / shop.outOf) });
    lines.push(shop.depth === LAST_SHOP ? ctx.text('seeNotes', { line: sold }) : sold);
  }
  const drops = ctx.shared.drops.filter(({ item }) => item === id);
  if (drops.length > 0) {
    const from = drops.map((drop) => html`${ctx.link(drop.source)} ${dropChance(drop)}`);
    lines.push(labelled(ctx, ctx.common('droppedBy'), joined(from)));
  }
  const chances = byRegion(ctx, id);
  if (chances.length > 0) {
    lines.push(labelled(ctx, ctx.common('pickupTitle'), joined(chances)));
  }
  // 没有关卡统计时只说它会随机出现。
  if (ctx.shared.found.length === 0) {
    for (const [pool, key] of [
      [itemChances.WEAPON, 'randomFind'],
      [itemChances.ARMOR, 'randomArmor'],
    ] as const) {
      if (pool.some((entry) => entry.id === id && entry.chance > 0)) {
        lines.push(ctx.text(key));
      }
    }
  }
  return lines.length === 0 ? html`` : html`${ctx.heading(ctx.text('getTitle'))} ${list(lines)}`;
}

// 这一页的东西共有的话只在页首说一次：掉落的条件、随机装备出现在哪些房间、商店的条件。
function sourceNotes(data: Data, ctx: RenderContext, ids: readonly EntryId[]): Html {
  const conditions = new Map<string, Html>();
  for (const drop of ctx.shared.drops) {
    if (ids.includes(drop.item) && drop.condition !== null) {
      const line = labelled(ctx, ctx.link(drop.source), ctx.textFrom(drop.condition));
      conditions.set(String(line), line);
    }
  }
  const rooms = [
    ...new Set(
      ctx.shared.found
        .filter((floor) => ids.includes(floor.item) && pickupChance(floor) > 0)
        .flatMap((floor) => floor.rooms.map(({ room }) => `rooms.${room}`)),
    ),
  ].filter((room) => ANCHORS[room] !== undefined);
  const lines: HtmlValue[] = [];
  if (data.shops.some((shop) => shop.depth === LAST_SHOP && ids.includes(shop.item))) {
    lines.push(ctx.common('shopFloor21', COMMON_NUMBERS));
  }
  if (rooms.length > 0) {
    lines.push(labelled(ctx, ctx.text('rooms'), joined(rooms.map((room) => ctx.link(room)))));
  }
  lines.push(...conditions.values());
  return list(lines);
}

// 页首：几句读表要知道的话直接显示，其余通用规则收起。
function pageTop(ctx: RenderContext, rules: Html): Html {
  return html`${paragraph(ctx.text('beyondTable', { top: signed(TOP_LEVEL) }))}
  ${ctx.shared.found.length > 0 && paragraph(ctx.common('pickupNote', COMMON_NUMBERS))}
  ${ctx.rules(ctx.text('rulesTitle'), rules)}`;
}

function header(ctx: RenderContext, id: EntryId): Html {
  const item = itemOf(id);
  return html`${ctx.sprite(itemSprite(item.image()), ctx.title(id))} ${paragraph(item.desc())}`;
}

type WeaponRow = Data['melee'][string]['levels'][number];

// 表只列到最高等级；再往上每级的变化相同，写成一行。
function upToTop<T extends { readonly level: number }>(rows: readonly T[]): readonly T[] {
  return rows.filter(({ level }) => level <= TOP_LEVEL);
}

function weaponTable(ctx: RenderContext, rows: readonly WeaponRow[], wears: boolean): Html {
  const priced = rows.some(({ price }) => price > 0);
  return table(
    [
      ctx.common('level'),
      ctx.text('strengthNeed'),
      ctx.common('damage'),
      wears && ctx.text('hits'),
      priced && ctx.common('price'),
    ].filter((cell) => cell !== false),
    upToTop(rows).map((row) =>
      [
        signed(row.level),
        row.strength,
        span(row.damage),
        wears && (row.durability ?? '—'),
        priced && row.price,
      ].filter((cell) => cell !== false),
    ),
  );
}

function meleeEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const weapon = must(data.melee[id]);
  return ctx.entry(
    id,
    html`${header(ctx, id)}
    ${facts([
      [ctx.text('strengthNeed'), weapon.strength],
      [ctx.text('accuracy'), percent(weapon.accuracy)],
      [ctx.text('attackTime'), ltr(weapon.attackTime)],
    ])}
    ${weaponTable(ctx, weapon.levels, false)} ${sources(data, ctx, id)}`,
  );
}

function missileEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const weapon = must(data.missiles[id]);
  const effects: HtmlValue[] = [];
  const lasts = (name: string, turns: number): void => {
    effects.push(ctx.text('lasts', { status: statusLink(ctx, name), turns }), ' ');
  };
  if (weapon.paralysis !== null) {
    lasts('Paralysis', weapon.paralysis);
  }
  if (weapon.cripple !== null) {
    lasts('Cripple', weapon.cripple);
  }
  if (weapon.burning !== null) {
    lasts('Burning', weapon.burning);
  }
  if (weapon.bleedingEqualsDamage !== null) {
    effects.push(ctx.text('bleeds', { status: statusLink(ctx, 'Bleeding') }));
  }
  const rows: [HtmlValue, HtmlValue][] = [
    [ctx.text('strengthNeed'), weapon.strength],
    [ctx.common('damage'), span(weapon.damage)],
    [ctx.text('throwTime'), ltr(weapon.attackTime)],
  ];
  if (effects.length > 0) {
    rows.push([ctx.text('onHit'), effects]);
  }
  // 只有燃烧飞镖在空格上点火。
  if (weapon.burning !== null) {
    rows.push([ctx.text('onEmptyCell'), ctx.text('incendiaryFire')]);
  }
  if (weapon.quantity !== null) {
    rows.push([ctx.text('quantity'), span(weapon.quantity)]);
  }
  if (weapon.price > 0 && weapon.levels === null) {
    rows.push([ctx.text('each'), ltr(weapon.price)]);
  }
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${facts(rows)}
    ${weapon.levels !== null && weaponTable(ctx, weapon.levels, true)} ${sources(data, ctx, id)}`,
  );
}

function statusLink(ctx: RenderContext, name: string): Html {
  return ctx.link(`actors.buffs.${name}`);
}

function durabilityRules(ctx: RenderContext, rows: Data['rules']['weapon']['durability']): Html {
  const last = must(rows.at(-1));
  const floor = must(rows.find(({ hits }) => hits === last.hits));
  const before = must(rows.find(({ level }) => level === TOP_LEVEL - 1));
  const top = must(rows.find(({ level }) => level === TOP_LEVEL));
  return html`${table(
    [ctx.common('level'), ctx.text('hits')],
    upToTop(rows).map((row) => [signed(row.level), row.hits]),
  )}
  ${paragraph(
    ctx.text('beyondHits', {
      top: signed(TOP_LEVEL),
      step: before.hits - top.hits,
      floor: floor.hits,
      level: signed(floor.level),
    }),
  )}`;
}

function levelChances(
  ctx: RenderContext,
  levels: Data['rules']['weapon']['found']['levels'],
): Html {
  return html`${table(
    [ctx.common('level'), ctx.common('chance')],
    levels.map((row) => [signed(row.level), percent(row.chance)]),
  )}
  ${paragraph(ctx.text('beforePick'))}`;
}

// 鼠王房间的例外和穿戴时间，两页都写。
function foundNotes(
  data: Data,
  ctx: RenderContext,
  time: { readonly equipTime: number; readonly swapTime: number },
): Html[] {
  return [
    ctx.text('ratKing', {
      king: ctx.link('actors.mobs.npcs.RatKing'),
      lowest: signed(data.rules.ratKingLowest),
    }),
    ctx.text('equipTime', { one: time.equipTime, swap: time.swapTime }),
  ];
}

function weaponRules(data: Data, ctx: RenderContext): Html {
  const rule = data.rules.weapon;
  const scroll = {
    upgrade: ctx.link('items.scrolls.ScrollOfUpgrade'),
    enchant: ctx.link('items.scrolls.ScrollOfEnchantment'),
    stone: ctx.link('items.Weightstone'),
    tempering: ctx.link('items.weapon.enchantments.Tempering'),
  };
  return html`${ctx.heading(ctx.text('strengthTitle'))} ${paragraph(ctx.text('weaponShort'))}
  ${table(
    [ctx.text('missing'), ctx.text('accuracy'), ctx.text('timeFactor')],
    rule.shortOfStrength.map((row) => [
      row.missing,
      percent(row.accuracy),
      percent(row.attackTime),
    ]),
  )}
  ${paragraph(ctx.text('weaponSpare'))}
  ${table(
    [ctx.text('spare'), ctx.text('extraDamage')],
    rule.excessDamage.map((row) => [row.spare, span({ min: 0, max: row.melee.max })]),
  )}
  ${ctx.heading(ctx.text('thrownTitle'))}
  ${list([
    ctx.text('thrownLoss'),
    ctx.text('thrownNeed', {
      warrior: rule.warriorThrownNeed,
      huntress: -rule.huntressThrownNeed,
      speed: -rule.huntressThrownSpeedNeed,
    }),
    ctx.text('adjacent', { factor: percent(rule.adjacentAccuracy) }),
    ctx.text('thrownHeld'),
  ])}
  ${ctx.heading(ctx.text('upgradeTitle'))} ${paragraph(ctx.text('upgradeWeapon'))}
  ${paragraph(ctx.text('losesEnchantment', { page: ctx.pageLink('mechanics/levelling', undefined, 'enchantment-loss') }))}
  ${ctx.heading(ctx.text('wearTitle'))}
  ${list([
    ctx.text('wear'),
    ctx.text('brokenEffect'),
    ctx.text('repair', scroll),
    ctx.text('repairEnchant', scroll),
    ctx.text('repairStone', scroll),
    ctx.text('repairTempering', scroll),
  ])}
  ${durabilityRules(ctx, rule.durability)} ${ctx.heading(ctx.text('changeTitle'))}
  ${list([
    ctx.text('stone', {
      stone: scroll.stone,
      time: percent(rule.speedImbue.attackTime),
      accuracy: percent(rule.accuracyImbue.accuracy),
    }),
    ctx.text('reforge', {
      sword: ctx.link('items.weapon.melee.ShortSword'),
    }),
    ctx.text('smith', { smith: ctx.link('actors.mobs.npcs.Blacksmith') }),
  ])}
  ${ctx.heading(ctx.text('foundTitle'))}
  ${list([
    ctx.text('foundWeapon', { special: percent(Math.round(rule.found.special * 100) / 100) }),
    ...foundNotes(data, ctx, rule),
    ctx.text('statueWeapon', { statue: ctx.link('actors.mobs.Statue') }),
    ctx.text('identifyWeapon', { hits: rule.hitsToIdentify }),
    ctx.text('cursed'),
    ctx.text('shopRule'),
    ctx.text('enchantedPrice', { factor: percent(rule.enchantedPrice) }),
  ])}
  ${levelChances(ctx, rule.found.levels)}`;
}

function armorRules(data: Data, ctx: RenderContext): Html {
  const rule = data.rules.armor;
  return html`${ctx.heading(ctx.text('strengthTitle'))} ${paragraph(ctx.text('armorShort'))}
  ${table(
    [ctx.text('missing'), ctx.text('dodge'), ctx.text('moveSpeed')],
    rule.shortOfStrength.map((row) => [row.missing, percent(row.dodge), percent(row.moveSpeed)]),
  )}
  ${paragraph(ctx.text('rogueSpare', { levels: rule.roguePerPoint }))}
  ${ctx.heading(ctx.text('upgradeTitle'))} ${paragraph(ctx.text('upgradeArmorText'))}
  ${paragraph(ctx.text('losesGlyph', { page: ctx.pageLink('mechanics/levelling', undefined, 'enchantment-loss') }))}
  ${ctx.heading(ctx.text('wearTitle'))}
  ${list([
    ctx.text('wear'),
    ctx.text('brokenEffect'),
    ctx.text('repair', { upgrade: ctx.link('items.scrolls.ScrollOfUpgrade') }),
    ctx.text('repairEnchant', { enchant: ctx.link('items.scrolls.ScrollOfEnchantment') }),
    ctx.text('repairAuto', {
      autoRepair: ctx.link('items.armor.glyphs.AutoRepair'),
      gold: span(rule.repairCost),
    }),
  ])}
  ${durabilityRules(ctx, rule.durability)} ${ctx.heading(ctx.text('foundTitle'))}
  ${list([
    ctx.text('foundArmor', { special: percent(rule.found.special) }),
    ...foundNotes(data, ctx, rule),
    ctx.text('equipSpeed'),
    ctx.text('identifyArmor', { hits: rule.hitsToIdentify }),
    ctx.text('cursed'),
    ctx.text('shopRule'),
    ctx.text('enchantedPrice', { factor: percent(data.rules.weapon.enchantedPrice) }),
  ])}
  ${levelChances(ctx, rule.found.levels)}`;
}

function armorEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const armor = must(data.armors[id]);
  const blocks = (max: number): Html => range(0, max);
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${facts([[ctx.text('strengthNeed'), armor.strength]])}
    ${table(
      [
        ctx.common('level'),
        ctx.text('strengthNeed'),
        ctx.text('blocks'),
        ctx.text('blocksGlyph'),
        ctx.common('price'),
      ],
      upToTop(armor.levels).map((row) => [
        signed(row.level),
        row.strength,
        blocks(row.blocks),
        blocks(row.blocksWithGlyph),
        row.price,
      ]),
    )}
    ${sources(data, ctx, id)}`,
  );
}

function classRules(data: Data, ctx: RenderContext): Html {
  return html`${ctx.heading(ctx.text('classTitle'))}
  ${paragraph(
    ctx.text('classMade', {
      kit: ctx.link('items.ArmorKit'),
      king: ctx.link('actors.mobs.King'),
    }),
  )}
  ${paragraph(ctx.text('classFixed'))} ${paragraph(ctx.text('classWorn'))}
  ${paragraph(ctx.text('classNpc', { shopkeeper: ctx.link('actors.mobs.npcs.Shopkeeper') }))}
  ${table(
    [ctx.text('source'), ...must(data.madeFrom[0]).levels.map(({ level }) => signed(level))],
    data.madeFrom.map((row) => [
      ctx.link(row.source),
      ...row.levels.map((made) =>
        ctx.text('madeCell', { str: made.strength, blocks: range(0, made.blocks) }),
      ),
    ]),
  )}`;
}

const ABILITY: Readonly<Record<string, string>> = {
  'items.armor.WarriorArmor': 'warriorArmor',
  'items.armor.MageArmor': 'mageArmor',
  'items.armor.RogueArmor': 'rogueArmor',
  'items.armor.HuntressArmor': 'huntressArmor',
};

function classEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const armor = must(data.classArmors[id]);
  const words = {
    turns: armor.paralysis ?? armor.roots ?? armor.blindness ?? 0,
    paralysis: statusLink(ctx, 'Paralysis'),
    burning: statusLink(ctx, 'Burning'),
    roots: statusLink(ctx, 'Roots'),
    blindness: statusLink(ctx, 'Blindness'),
    fury: statusLink(ctx, 'Fury'),
    berserker: capitalizeShown(HeroSubClass.title(HeroSubClass.BERSERKER)),
    share: data.rules.furyShare,
  };
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${paragraph(ctx.text(must(ABILITY[id]), words))}
    ${paragraph(ctx.text('healthCost', { minimum: armor.minimumHealth }))}`,
  );
}

// 按力量要求从低到高；相同的保持原来的次序。
function byStrength(
  ids: readonly EntryId[],
  records: Readonly<Record<string, { readonly strength: number }>>,
): EntryId[] {
  return ids.toSorted((a, b) => must(records[a]).strength - must(records[b]).strength);
}

function nameCell(ctx: RenderContext, id: EntryId): Html {
  const image = ctx.sprite(itemSprite(itemOf(id).image()));
  return ctx.link(id, html`${image}<span>${ctx.title(id)}</span>`);
}

// 投掷武器命中时挂给敌人的状态。
function onHit(data: Data, ctx: RenderContext, id: EntryId): HtmlValue {
  const weapon = must(data.missiles[id]);
  const names = [
    weapon.paralysis !== null && 'Paralysis',
    weapon.cripple !== null && 'Cripple',
    weapon.burning !== null && 'Burning',
    weapon.bleedingEqualsDamage !== null && 'Bleeding',
  ].filter((name) => name !== false);
  return names.length === 0 ? '—' : joined(names.map((name) => statusLink(ctx, name)));
}

// 页首总表。近战的伤害取没强化过的那一行。
function weaponOverview(
  data: Data,
  ctx: RenderContext,
  melee: readonly EntryId[],
  missiles: readonly EntryId[],
): Html {
  const caption = (title: Html): Html => html`${title} · ${ctx.common('level')} ${signed(0)}`;
  const columns = (...labels: Html[]) =>
    [ctx.text('weapon'), ctx.text('strengthNeed'), ctx.common('damage'), ...labels].map(
      (label) => ({ label }),
    );
  const meleeRows: OverviewRow[] = melee.map((id) => {
    const weapon = must(data.melee[id]);
    const plain = must(weapon.levels.find(({ level }) => level === 0));
    return {
      name: nameCell(ctx, id),
      cells: [
        weapon.strength,
        span(plain.damage),
        ltr(weapon.attackTime),
        percent(weapon.accuracy),
      ],
    };
  });
  const missileRows: OverviewRow[] = missiles.map((id) => {
    const weapon = must(data.missiles[id]);
    return {
      name: nameCell(ctx, id),
      cells: [weapon.strength, span(weapon.damage), ltr(weapon.attackTime), onHit(data, ctx, id)],
    };
  });
  return overview(ctx.common('contents'), [
    {
      caption: caption(ctx.text('meleeTitle')),
      columns: columns(ctx.text('attackTime'), ctx.text('accuracy')),
      groups: [meleeRows],
    },
    {
      caption: caption(ctx.text('thrownTitle')),
      columns: columns(ctx.text('throwTime'), ctx.text('onHit')),
      groups: [missileRows],
    },
  ]);
}

export function render(page: PageId, data: Data, ctx: RenderContext): Html {
  if (page === 'weapons') {
    const ids = [...MELEE_IDS, ...MISSILE_IDS];
    const melee = byStrength(MELEE_IDS, data.melee);
    const missiles = byStrength(MISSILE_IDS, data.missiles);
    return html`${weaponOverview(data, ctx, melee, missiles)}
    ${pageTop(ctx, html`${sourceNotes(data, ctx, ids)} ${weaponRules(data, ctx)}`)}
    ${melee.map((id) => meleeEntry(data, ctx, id))}
    ${missiles.map((id) => missileEntry(data, ctx, id))}`;
  }
  const notes = sourceNotes(data, ctx, ARMOR_IDS);
  return html`${pageTop(ctx, html`${notes} ${armorRules(data, ctx)}`)}
  ${ARMOR_IDS.map((id) => armorEntry(data, ctx, id))} ${classRules(data, ctx)}
  ${CLASS_ARMORS.map(({ id }) => classEntry(data, ctx, id))}`;
}
