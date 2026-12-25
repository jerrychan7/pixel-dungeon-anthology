// 药水页和卷轴页。颜色和符文每局随机分配，所以条目没有自己的图，全部外观列在页首。

import { potionLooks, scrollLooks } from '@content/item-looks';
import { t as contentText } from '@content/i18n';
import { t as gameText } from '@logic/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { t as potionText } from '@logic/items/potions/i18n';
import { t as scrollText } from '@logic/items/scrolls/i18n';
import type { RenderContext } from '../core/category';
import { pickupChance } from '../core/found';
import { itemOf } from '../core/game';
import { html, type Html, type HtmlValue, percent, range, table } from '../core/html';
import type { PageId } from '../core/pages';
import { itemSprite } from '../core/png';
import { placedRows } from '../core/quota-table';
import type { EntryId } from '../core/types';
import type { collect } from './collect';
import { POTION_IDS, SHOP_DEPTHS } from './potions';
import { type ScrollData, SCROLL_IDS, WIPE_OUT } from './scrolls';
import { type Quota, REGIONS } from './supply';

type Data = ReturnType<typeof collect>;
type PotionData = Data['potions'][string];

const P = 'items.potions.PotionOf';
const S = 'items.scrolls.ScrollOf';
const list = (ctx: RenderContext, values: readonly HtmlValue[]): HtmlValue =>
  values.map((value, i) => [i > 0 && (ctx.language === 'zh-Hans' ? '、' : ', '), value]);
const links = (ctx: RenderContext, ids: readonly EntryId[]) =>
  list(
    ctx,
    ids.map((id) => ctx.link(id)),
  );
const buff = (ctx: RenderContext, name: string) => ctx.link(`actors.buffs.${name}`);
const paragraph = (value: HtmlValue) => html`<p>${value}</p>`;
const WIPE = 'items.scrolls.ScrollOfWipeOut';
const HOLDER = 'items.bags.ScrollHolder';
const SHOPKEEPER = 'actors.mobs.npcs.Shopkeeper';
const IMAGE = 'actors.mobs.npcs.MirrorImage';
const MIMIC = 'actors.mobs.Mimic';

// 井和炼金釜没有条目，名字取冒险笔记里的词条。
const transmutationWell = () => gameText('Journal.wellOfTransmutation');
const alchemyPot = () => gameText('Journal.alchemy');

function looks(ctx: RenderContext, page: 'potions' | 'scrolls'): Html {
  const entries =
    page === 'potions'
      ? potionLooks.map(({ label, image }) => ({
          image,
          name: potionText('Potion.unknownName', { color: potionText(`Potion.colors.${label}`) }),
        }))
      : scrollLooks.map(({ label, image }) => ({
          image,
          name: scrollText('Scroll.unknownName', { rune: label }),
        }));
  return html`${ctx.heading(ctx.text(page === 'potions' ? 'potionLooks' : 'scrollLooks'))}
    <ul>
      ${entries.map(
        ({ image, name }) => html`<li>${ctx.sprite(itemSprite(image), name)} ${name}</li>`,
      )}
    </ul>`;
}

function priceLine(
  ctx: RenderContext,
  price: { readonly sell: number; readonly shop: ScrollData['shop'] },
): Html {
  if (price.shop.length === 0) {
    return paragraph(ctx.text('pricesUnsold', { sell: price.sell }));
  }
  return paragraph(
    ctx.text('prices', {
      sell: price.sell,
      floors: price.shop.map(({ depth }) => depth).join(' / '),
      prices: price.shop.map((one) => one.price).join(' / '),
    }),
  );
}

/** 区域里真正会放下专门安排物品的层。 */
function placedFloors(data: Data, from: number, to: number): [number, number] {
  const floors = Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(
    (depth) => !data.floors.discarding.includes(depth),
  );
  return [Math.min(...floors), Math.max(...floors)];
}

function quotaBlock(data: Data, ctx: RenderContext, kind: Quota): Html {
  // 有固定上限的两种写累计数：各区域的范围分开列会被读者直接相加，加出实际拿不到的总数。
  if (kind !== 'enchantment') {
    return html`<p>${ctx.common('placedTitle')}</p>
      ${table(['', ctx.text('count')], placedRows(ctx, [data.placed[kind]]))}
      <p>${ctx.common('placedNote')}</p>`;
  }
  return html`<p>${ctx.text('quota')}</p>
    ${table(
      [ctx.text('region'), ctx.text('count'), ctx.text('average'), ctx.text('noneChance')],
      data.quotas[kind].map((row) => [
        range(...placedFloors(data, row.from, row.to)),
        range(row.min, row.max),
        row.mean,
        percent(row.none),
      ]),
    )}`;
}

/** 专门安排的东西放在某一层的概率，按规则算。相邻区域数值相同的并成一行。 */
function quotaFloors(data: Data, ctx: RenderContext, id: EntryId, kind: Quota): Html {
  // 不随机生成的东西，丢掉那一份的层上一个也没有。
  const never = (data.potions[id] ?? data.scrolls[id])?.chance === 0 ? data.floors.discarding : [];
  const rows: { from: number; to: number; min: number; max: number }[] = [];
  for (const {
    from,
    to,
    floorChance: { min, max },
  } of data.quotas[kind]) {
    const [first, last] = placedFloors(data, from, to);
    const previous = rows.at(-1);
    if (previous !== undefined && previous.min === min && previous.max === max) {
      previous.to = last;
    } else {
      rows.push({ from: first, to: last, min, max });
    }
  }
  return html`<p>${ctx.text('quotaFloorTitle')}</p>
    ${table(
      [ctx.text('region'), ctx.common('chance')],
      rows.map(({ from, to, min, max }) => [
        // 并起来的一行里可能夹着丢掉物品的层，下面另外写明。
        range(from, to),
        min === max ? percent(min) : html`${percent(min)}–${percent(max)}`,
      ]),
    )}
    ${never.map((depth) => paragraph(ctx.text('foundNone', { depth })))}`;
}

/** 常有实验室的层：原版 RegularLevel 在层数除以 5 余 2 时优先放实验室。 */
const hasLaboratory = (depth: number) => depth % 5 === 2;
const LAB_FLOORS = REGIONS.flatMap(([from, to]) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(hasLaboratory),
);

/** 普通楼层（不算首领层和有商店的层）捡到的概率，取整数百分比。 */
function foundBlock(data: Data, ctx: RenderContext, id: EntryId): HtmlValue {
  const kind = QUOTAS[id];
  if (kind !== undefined) {
    return quotaFloors(data, ctx, id, kind);
  }
  const floors = REGIONS.flatMap(([from, to]) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i),
  ).filter((depth) => !SHOP_DEPTHS.includes(depth));
  const mean = (depths: readonly number[]): number => {
    const sum = depths.reduce((total, depth) => {
      const one = ctx.shared.found.find((found) => found.item === id && found.depth === depth);
      return total + (one === undefined ? 0 : pickupChance(one));
    }, 0);
    return Math.round((sum / depths.length) * 100) / 100;
  };
  const all = mean(floors);
  if (all === 0) {
    return false;
  }
  const lab = mean(floors.filter(hasLaboratory));
  const other = mean(floors.filter((depth) => !hasLaboratory(depth)));
  // 抽样误差约 3 个百分点：差得够多才分开写。
  const split = lab - other >= 0.03 && lab >= other * 1.3;
  return html`${ctx.heading(ctx.common('pickupTitle'))}
    <p>
      ${
        split
          ? ctx.text('foundSplit', { lab: percent(lab), other: percent(other) })
          : ctx.text('foundEven', { chance: percent(all) })
      }
    </p>`;
}

function drops(ctx: RenderContext, id: EntryId): HtmlValue {
  const found = ctx.shared.drops.filter((drop) => drop.item === id);
  return (
    found.length > 0 &&
    html`<p>${ctx.common('droppedBy')}</p>
      <ul>
        ${found.map(
          (drop) =>
            html`<li>
              ${ctx.link(drop.source)} ${percent(drop.chance)}
              ${drop.condition !== null && ctx.textFrom(drop.condition)}
            </li>`,
        )}
      </ul>`
  );
}

const ROOMS: Readonly<Record<string, EntryId>> = {
  [`${P}LiquidFlame`]: 'rooms.STORAGE',
  [`${P}Invisibility`]: 'rooms.POOL',
  [`${P}Levitation`]: 'rooms.TRAPS',
};

const QUOTAS: Readonly<Record<string, Quota>> = {
  [`${P}Strength`]: 'strength',
  [`${S}Upgrade`]: 'upgrade',
  [`${S}Enchantment`]: 'enchantment',
};

const FROM_WELL: Readonly<Record<string, EntryId>> = {
  [`${P}Might`]: `${P}Strength`,
  [`${S}Upgrade`]: `${S}Enchantment`,
  [`${S}Enchantment`]: `${S}Upgrade`,
};

function sources(data: Data, ctx: RenderContext, id: EntryId): Html {
  const isPotion = id.startsWith('items.potions.');
  const chance = (isPotion ? data.potions[id] : data.scrolls[id])?.chance ?? 0;
  const shop = [...data.shop.potions.each, ...data.shop.scrolls.each].find((one) => one.id === id);
  const room = ROOMS[id];
  const quota = QUOTAS[id];
  const from = FROM_WELL[id];
  const known = data.startKnown[id];
  return html`${ctx.heading(ctx.text('where'))}
    <p>
      ${
        chance > 0
          ? ctx.text(isPotion ? 'randomChance' : 'randomScrollChance', { chance: percent(chance) })
          : ctx.text('notRandom')
      }
    </p>
    ${quota !== undefined && quotaBlock(data, ctx, quota)}
    ${shop !== undefined && shop.count > 0 && paragraph(ctx.text('inShop', { n: shop.count }))}
    ${room !== undefined && paragraph(ctx.text('inRoom', { room: ctx.link(room) }))}
    ${data.alchemy.bySeed
      .filter((one) => one.potion === id && one.seed !== data.alchemy.single.seed)
      .map((one) =>
        paragraph(
          ctx.text('brew', {
            pot: alchemyPot(),
            n: data.alchemy.seeds,
            chance: percent(one.chance),
            seed: ctx.link(one.seed),
          }),
        ),
      )}
    ${
      id === `${P}Strength` &&
      paragraph(
        ctx.text('brewOne', {
          pot: alchemyPot(),
          others: data.alchemy.seeds - 1,
          chance: percent(data.alchemy.single.chance),
          seed: ctx.link(data.alchemy.single.seed),
        }),
      )
    }
    ${
      id === `${P}Strength` &&
      paragraph(
        ctx.text('brewQuest', {
          seed: ctx.link(data.alchemy.single.seed),
          wandmaker: ctx.link('actors.mobs.npcs.Wandmaker'),
        }),
      )
    }
    ${from !== undefined && paragraph(ctx.text('fromWell', { well: transmutationWell(), from: ctx.link(from) }))}
    ${id === WIPE_OUT && paragraph(ctx.text('fromAltar', { room: ctx.link('rooms.ALTAR') }))}
    ${drops(ctx, id)} ${foundBlock(data, ctx, id)}
    ${
      known !== undefined &&
      paragraph(
        ctx.text('startKnown', {
          classes: list(
            ctx,
            HeroClass.values.filter((one) => known.includes(one)).map(HeroClass.title),
          ),
        }),
      )
    }`;
}

interface Effects {
  readonly drink: HtmlValue;
  readonly thrown: HtmlValue;
}

interface PotionWriter {
  readonly data: Data;
  readonly ctx: RenderContext;
  readonly potion: PotionData;
}

// 扔出去没有效果的几种，扔的说明在通用规则里。
const helpful = (drink: HtmlValue): Effects => ({ drink, thrown: false });

function gets({ ctx, potion }: PotionWriter, name: string): Html {
  const turns = potion.drink.buffs.find((one) => one.id === `actors.buffs.${name}`)?.turns ?? 0;
  return paragraph(ctx.text('buffDrink', { effect: buff(ctx, name), turns }));
}

const gas = (ctx: RenderContext, cloud: { turns: number; tiles: number }) =>
  paragraph(ctx.text('gasSpread', { tiles: cloud.tiles, turns: cloud.turns }));

// 在脚下摔碎和扔出去一样的几种，这一条和店主的反应在通用规则里。
const broken = (body: HtmlValue): Effects => ({ drink: false, thrown: body });

/** 免疫和伤害打折的名单，空的不写。 */
function protectedLines(
  ctx: RenderContext,
  cloud: { readonly immune?: readonly EntryId[]; readonly resists?: readonly EntryId[] },
): HtmlValue {
  const { immune = [], resists = [] } = cloud;
  return [
    immune.length > 0 && paragraph(ctx.text('unaffected', { list: links(ctx, immune) })),
    resists.length > 0 && paragraph(ctx.text('resisted', { list: links(ctx, resists) })),
  ];
}

function toxic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.toxic;
  const head = (cloud.damage[0]?.rows ?? []).map((row) => ctx.text('maxHealth', { n: row.health }));
  return broken([
    gas(ctx, cloud),
    paragraph(ctx.text('toxicHurts')),
    table(
      [ctx.common('depth'), ...head],
      cloud.damage.map(({ depth, rows }) => [
        depth,
        ...rows.map((row) => range(row.damage.min, row.damage.max)),
      ]),
    ),
    protectedLines(ctx, cloud),
  ]);
}

function paralytic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.paralytic;
  return broken([
    gas(ctx, cloud),
    paragraph(ctx.text('paralyses', { effect: buff(ctx, 'Paralysis'), turns: cloud.paralysis })),
    paragraph(ctx.common('elementsShorten')),
    protectedLines(ctx, cloud),
  ]);
}

function flame(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const { turns, damage } = data.effects.flame.burning;
  return broken([
    paragraph(ctx.text('flameBreaks', { turns: data.effects.flame.turns })),
    paragraph(
      ctx.text('burningDoes', {
        effect: buff(ctx, 'Burning'),
        damage: range(damage.min, damage.max),
        turns: turns ?? 0,
      }),
    ),
    protectedLines(ctx, data.effects.flame),
  ]);
}

function frost(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const { reach, turns } = data.effects.frost;
  return broken([
    paragraph(ctx.text('frostBreaks', { reach })),
    paragraph(
      ctx.text('frozenDoes', {
        effect: buff(ctx, 'Frost'),
        turns: range(turns.min, turns.max),
      }),
    ),
    paragraph(ctx.common('elementsShorten')),
    protectedLines(ctx, data.effects.frost),
    paragraph(
      ctx.text('frozenElemental', {
        elemental: ctx.link('actors.mobs.Elemental'),
        damage: range(data.effects.frost.elemental.min, data.effects.frost.elemental.max),
      }),
    ),
  ]);
}

/** 喝下和扔出各发生什么，按类名里 PotionOf 后面的部分找。 */
const POTIONS: Readonly<Record<string, (writer: PotionWriter) => Effects>> = {
  Healing: (writer) =>
    helpful(
      paragraph(
        writer.ctx.text('healDrink', {
          effects: links(writer.ctx, writer.potion.drink.cured),
        }),
      ),
    ),
  Experience: (writer) =>
    helpful(paragraph(writer.ctx.text('expDrink', { n: writer.potion.drink.levels }))),
  Strength: (writer) =>
    helpful(paragraph(writer.ctx.text('strengthDrink', { n: writer.potion.drink.strength }))),
  Might: (writer) =>
    helpful(
      paragraph(
        writer.ctx.text('mightDrink', {
          str: writer.potion.drink.strength,
          hp: writer.potion.drink.maxHealth,
        }),
      ),
    ),
  Invisibility: (writer) =>
    helpful([gets(writer, 'Invisibility'), paragraph(writer.ctx.text('invisibilityEnds'))]),
  Levitation: (writer) => helpful(gets(writer, 'Levitation')),
  MindVision: (writer) => helpful(gets(writer, 'MindVision')),
  ToxicGas: toxic,
  ParalyticGas: paralytic,
  LiquidFlame: flame,
  Frost: frost,
  Purity: (writer) => ({
    drink: [
      gets(writer, 'GasesImmunity'),
      paragraph(
        writer.ctx.text('immunityBlocks', {
          list: links(writer.ctx, ['actors.buffs.Paralysis', 'actors.buffs.Vertigo']),
          gas: writer.ctx.link(`${P}ToxicGas`),
        }),
      ),
      paragraph(writer.ctx.common('timerRestarts')),
    ],
    thrown: paragraph(
      writer.ctx.text('purityClears', {
        reach: writer.data.effects.purity.reach,
        toxic: writer.ctx.link(`${P}ToxicGas`),
        paralytic: writer.ctx.link(`${P}ParalyticGas`),
      }),
    ),
  }),
};

function potionEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const potion = data.potions[id];
  if (potion === undefined) {
    throw new Error(`没有 ${id} 的数据。`);
  }
  const write = POTIONS[id.slice(P.length)];
  if (write === undefined) {
    throw new Error(`不知道怎样写 ${id}。`);
  }
  const { drink, thrown } = write({ data, ctx, potion });
  return ctx.entry(
    id,
    html`<p>${itemOf(id).desc()}</p>
      ${drink !== false && [ctx.heading(ctx.text('drinking')), drink]}
      ${thrown !== false && [ctx.heading(ctx.text('throwing')), thrown]} ${sources(data, ctx, id)}
      ${
        id === `${P}Healing` &&
        paragraph(ctx.text('noHealing', { challenge: contentText('Challenges.noHealing') }))
      }
      ${priceLine(ctx, potion)}`,
  );
}

function psionic(ctx: RenderContext, scroll: ScrollData): HtmlValue {
  const { blindHero, blindTarget, damage = [] } = scroll;
  return [
    paragraph(
      ctx.text('psionicRead', {
        effect: buff(ctx, 'Blindness'),
        target: range(blindTarget?.min ?? 0, blindTarget?.max ?? 0),
        hero: range(blindHero?.min ?? 0, blindHero?.max ?? 0),
      }),
    ),
    paragraph(ctx.text('psionicDamage')),
    table(
      damage.map((row) => ctx.text('maxHealth', { n: row.health })),
      [damage.map((row) => range(row.damage.min, row.damage.max))],
    ),
  ];
}

/** 读了发生什么，按类名里 ScrollOf 后面的部分找。 */
type ScrollWriter = (ctx: RenderContext, scroll: ScrollData, data: Data) => HtmlValue;

const SCROLLS: Readonly<Record<string, ScrollWriter>> = {
  Identify: (ctx) => paragraph(ctx.text('identifyRead')),
  MagicMapping: (ctx) => paragraph(ctx.text('mappingRead')),
  Recharging: (ctx) => paragraph(ctx.text('rechargeRead')),
  RemoveCurse: (ctx) => paragraph(ctx.text('uncurseRead', { effect: buff(ctx, 'Weakness') })),
  Teleportation: (ctx, _scroll, data) => [
    paragraph(ctx.text('teleportRead')),
    paragraph(
      ctx.text('teleportFails', {
        floors: links(
          ctx,
          data.floors.noTeleport.map((depth) => `floors.${depth}`),
        ),
      }),
    ),
  ],
  Challenge: (ctx, { deaf = [] }) => [
    paragraph(ctx.text('challengeRead', { effect: buff(ctx, 'Rage'), mimic: ctx.link(MIMIC) })),
    paragraph(ctx.text('rageMeans', { effect: buff(ctx, 'Rage') })),
    paragraph(ctx.text('deaf', { list: links(ctx, deaf) })),
  ],
  Terror: (ctx, { turns }) =>
    paragraph(ctx.text('terrorRead', { effect: buff(ctx, 'Terror'), turns: turns ?? 0 })),
  Lullaby: (ctx) => paragraph(ctx.text('lullabyRead')),
  PsionicBlast: psionic,
  MirrorImage: (ctx, { images = 0, health = 0 }) => [
    paragraph(ctx.text('mirrorRead', { images, image: ctx.link(IMAGE) })),
    paragraph(
      ctx.text('mirrorImage', {
        health,
        toxic: ctx.link(`${P}ToxicGas`),
        burning: buff(ctx, 'Burning'),
      }),
    ),
  ],
  Upgrade: (ctx, { levels = 0 }) => [
    paragraph(ctx.text('upgradeRead', { n: levels })),
    paragraph(
      ctx.text('upgradeMayStrip', {
        page: ctx.pageLink('mechanics/levelling', undefined, 'enchantment-loss'),
      }),
    ),
  ],
  Enchantment: (ctx) => paragraph(ctx.text('enchantRead')),
  WipeOut: (ctx, { burnChance = 0, skeletonBlast = false }) => [
    paragraph(ctx.text('wipeRead')),
    skeletonBlast &&
      paragraph(ctx.text('wipeSkeleton', { skeleton: ctx.link('actors.mobs.Skeleton') })),
    paragraph(ctx.text('wipeShop', { mimic: ctx.link(MIMIC) })),
    paragraph(ctx.text('wipeBag', { holder: ctx.link(HOLDER) })),
    paragraph(ctx.text('wipeBurns', { chance: percent(burnChance) })),
  ],
};

function scrollEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const scroll: ScrollData | undefined = data.scrolls[id];
  if (scroll === undefined) {
    throw new Error(`没有 ${id} 的数据。`);
  }
  const item = itemOf(id);
  const write = SCROLLS[id.slice(S.length)];
  if (write === undefined) {
    throw new Error(`不知道怎样写 ${id}。`);
  }
  return ctx.entry(
    id,
    html`${id === WIPE_OUT && ctx.sprite(itemSprite(item.image()), item.name())}
      <p>${item.desc()}</p>
      ${ctx.heading(ctx.text('reading'))} ${write(ctx, scroll, data)}
      ${
        (scroll.immune ?? []).length > 0 &&
        paragraph(ctx.text('unaffected', { list: links(ctx, scroll.immune ?? []) }))
      }
      ${
        (scroll.resists ?? []).length > 0 &&
        paragraph(ctx.text('resisted', { list: links(ctx, scroll.resists ?? []) }))
      }
      ${sources(data, ctx, id)} ${priceLine(ctx, scroll)}`,
  );
}

/** 某种条件的药剂或卷轴，写成一串链接。 */
function potionsThat(data: Data, ctx: RenderContext, pick: (one: PotionData) => boolean) {
  return links(
    ctx,
    POTION_IDS.filter((id) => {
      const potion = data.potions[id];
      return potion !== undefined && pick(potion);
    }),
  );
}

function scrollsThat(data: Data, ctx: RenderContext, pick: (one: ScrollData) => boolean) {
  return links(
    ctx,
    SCROLL_IDS.filter((id) => {
      const scroll: ScrollData | undefined = data.scrolls[id];
      return scroll !== undefined && pick(scroll);
    }),
  );
}

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** 喝下没认出的药剂有害处的几种和各占多少。 */
function potionRisk(data: Data, ctx: RenderContext): Html {
  const share = (id: EntryId) => data.potions[id]?.chance ?? 0;
  const harmful = (
    [
      ['riskToxic', 'ToxicGas'],
      ['riskParalytic', 'ParalyticGas'],
      ['riskFlame', 'LiquidFlame'],
      ['riskFrost', 'Frost'],
    ] as const
  ).map(([key, name]) => [key, `${P}${name}`] as const);
  const rows = harmful.map(([key, id]) => [
    ctx.text(key, { potion: ctx.link(id) }),
    percent(share(id)),
  ]);
  const safe = 1 - sum(harmful.map(([, id]) => share(id)));
  return html`${table(
      [ctx.text('riskWhat'), ctx.text('riskShare')],
      [...rows, [ctx.text('riskSafe'), percent(safe)]],
    )}
    <p>${ctx.text('potionRiskNote', { strength: ctx.link(`${P}Strength`) })}</p>`;
}

/** 读没认出的卷轴会出事的几种情况和各占多少。 */
function scrollRisk(data: Data, ctx: RenderContext): Html {
  const row = (
    key: 'riskChallenge' | 'riskBlind' | 'riskTeleport' | 'riskPick' | 'riskShop',
    pick: (id: EntryId, one: ScrollData) => boolean,
  ) => {
    const ids = SCROLL_IDS.filter((id) => {
      const scroll: ScrollData | undefined = data.scrolls[id];
      // 灭绝卷轴的样子固定，不会认不出。
      return id !== WIPE_OUT && scroll !== undefined && pick(id, scroll);
    }).filter((id) => (data.scrolls[id]?.chance ?? 0) > 0);
    return [
      ctx.text(key, { scroll: links(ctx, ids) }),
      percent(sum(ids.map((id) => data.scrolls[id]?.chance ?? 0))),
    ];
  };
  return html`${table(
      [ctx.text('riskWhat'), ctx.text('riskShare')],
      [
        row('riskChallenge', (id) => id === `${S}Challenge`),
        row('riskBlind', (id) => id === `${S}PsionicBlast`),
        row('riskTeleport', (id) => id === `${S}Teleportation`),
        row('riskPick', (_, one) => one.picksItem),
        row('riskShop', (_, one) => one.shopkeeperLeaves),
      ],
    )}
    <p>${ctx.text('scrollRiskNote', { upgrade: ctx.link(`${S}Upgrade`) })}</p>`;
}

function potionRules(data: Data, ctx: RenderContext): Html {
  // 喝下等于在脚下摔碎的几种：扔出去伤得到生物的。
  const breaks = potionsThat(data, ctx, (one) => one.affects);
  const quiet = links(
    ctx,
    POTION_IDS.filter((id) => data.potions[id]?.affects === false && id !== `${P}Purity`),
  );
  return html`${paragraph(ctx.common('pickupNote'))} ${paragraph(ctx.text('ordinaryFloors'))}
  ${paragraph(
    ctx.text('labFloors', { room: ctx.link('rooms.LABORATORY'), floors: list(ctx, LAB_FLOORS) }),
  )}
  ${paragraph(ctx.text('potionRandom'))} ${looks(ctx, 'potions')}
  ${paragraph(ctx.text('potionThrowRule'))}
  ${paragraph(ctx.text('noEffectThrown', { list: quiet }))}
  ${paragraph(ctx.text('asDrunk', { list: breaks }))}
  ${paragraph(
    ctx.text('breaksInSight', {
      list: potionsThat(data, ctx, (one) => one.thrown.identifiedByThrow),
    }),
  )}
  ${paragraph(
    ctx.text('potionShopkeeper', {
      shopkeeper: ctx.link(SHOPKEEPER),
      list: potionsThat(data, ctx, (one) => one.shopkeeperLeaves),
    }),
  )}
  ${paragraph(
    ctx.text('gasesCancel', {
      toxic: ctx.link(`${P}ToxicGas`),
      paralytic: ctx.link(`${P}ParalyticGas`),
    }),
  )}
  ${paragraph(
    ctx.text('potionAsk', {
      harmful: potionsThat(data, ctx, (one) => one.asksBeforeDrink),
      helpful: potionsThat(data, ctx, (one) => one.asksBeforeThrow),
    }),
  )}
  ${paragraph(
    ctx.text('potionWell', {
      well: transmutationWell(),
      strength: ctx.link(`${P}Strength`),
      might: ctx.link(`${P}Might`),
    }),
  )}
  ${paragraph(ctx.text('brewMore', { n: data.alchemy.seeds, pot: alchemyPot() }))}
  ${data.floors.discarding.map((depth) => paragraph(ctx.text('lost', { depth })))}
  ${paragraph(ctx.text('shopRandomPotions', { n: data.shop.potions.random }))}
  ${paragraph(ctx.common('shopFloor21'))}
  ${paragraph(
    ctx.text('laboratory', {
      room: ctx.link('rooms.LABORATORY'),
      n: range(data.rooms.laboratory.min, data.rooms.laboratory.max),
    }),
  )}
  ${paragraph(ctx.text('potionUnknownPrice'))} ${priceLine(ctx, data.unknown.potion)}`;
}

function scrollRules(data: Data, ctx: RenderContext): Html {
  const wipe = ctx.link(WIPE);
  return html`${paragraph(ctx.common('pickupNote'))} ${paragraph(ctx.text('ordinaryFloors'))}
  ${paragraph(ctx.text('scrollRandom', { wipe }))} ${looks(ctx, 'scrolls')}
  ${paragraph(
    ctx.text('scrollRule', { mirror: ctx.link(`${S}MirrorImage`), image: ctx.link(IMAGE) }),
  )}
  ${paragraph(ctx.text('pickRule', { list: scrollsThat(data, ctx, (one) => one.picksItem) }))}
  ${paragraph(
    ctx.text('mindVisionRule', {
      effect: buff(ctx, 'MindVision'),
      shopkeeper: ctx.link(SHOPKEEPER),
      list: scrollsThat(data, ctx, (one) => one.shopkeeperLeaves),
    }),
  )}
  ${paragraph(
    ctx.text('shopkeeper', {
      shopkeeper: ctx.link(SHOPKEEPER),
      list: scrollsThat(data, ctx, (one) => one.shopkeeperLeaves),
    }),
  )}
  ${paragraph(
    ctx.text('images', {
      image: ctx.link(IMAGE),
      list: scrollsThat(data, ctx, (one) => one.hitsImages),
    }),
  )}
  ${paragraph(ctx.text('scrollBurns', { wipe, holder: ctx.link(HOLDER) }))}
  ${paragraph(
    ctx.text('scrollChallenge', {
      challenge: contentText('Challenges.noScrolls'),
      upgrade: ctx.link(`${S}Upgrade`),
      wipe,
    }),
  )}
  ${data.floors.discarding.map((depth) => paragraph(ctx.text('lost', { depth })))}
  ${paragraph(ctx.text('shopRandomScrolls', { n: data.shop.scrolls.random }))}
  ${paragraph(ctx.common('shopFloor21'))}
  ${paragraph(
    ctx.text('library', {
      room: ctx.link('rooms.LIBRARY'),
      n: range(data.rooms.library.min, data.rooms.library.max),
    }),
  )}
  ${paragraph(ctx.text('scrollUnknownPrice'))} ${priceLine(ctx, data.unknown.scroll)}`;
}

export function render(page: PageId, data: Data, ctx: RenderContext): Html {
  if (page === 'potions') {
    return html`${ctx.rules(ctx.text('potionRiskTitle'), potionRisk(data, ctx))}
    ${ctx.rules(ctx.text('potionRulesTitle'), potionRules(data, ctx))}
    ${POTION_IDS.map((id) => potionEntry(data, ctx, id))}`;
  }
  return html`${ctx.rules(ctx.text('scrollRiskTitle'), scrollRisk(data, ctx))}
  ${ctx.rules(ctx.text('scrollRulesTitle'), scrollRules(data, ctx))}
  ${SCROLL_IDS.map((id) => scrollEntry(data, ctx, id))}`;
}
