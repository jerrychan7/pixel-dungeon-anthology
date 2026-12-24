// 药水页和卷轴页。颜色和符文每局随机分配，所以条目没有自己的图，全部外观列在页首。

import { potionLooks, scrollLooks } from '@content/item-looks';
import { t as contentText } from '@content/i18n';
import { t as gameText } from '@logic/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { t as potionText } from '@logic/items/potions/i18n';
import { t as scrollText } from '@logic/items/scrolls/i18n';
import type { RenderContext } from '../core/category';
import { itemOf } from '../core/game';
import { html, type Html, type HtmlValue, percent, range, table } from '../core/html';
import type { PageId } from '../core/pages';
import { itemSprite } from '../core/png';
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
  return paragraph(
    ctx.text('prices', {
      sell: price.sell,
      floors: price.shop.map(({ depth }) => depth).join(' / '),
      prices: price.shop.map((one) => one.price).join(' / '),
    }),
  );
}

function quotaBlock(data: Data, ctx: RenderContext, kind: Quota): Html {
  return html`<p>${ctx.text('quota')}</p>
    ${table(
      [ctx.text('region'), ctx.text('count'), ctx.text('average'), ctx.text('noneChance')],
      data.quotas[kind].map((row) => [
        range(row.from, row.to),
        range(row.min, row.max),
        row.mean,
        percent(row.none),
      ]),
    )}
    ${data.floors.discarding.map((depth) => paragraph(ctx.text('lost', { depth })))}`;
}

/** 专门安排的东西放在某一层的概率，按规则算，不用抽样的关卡统计。 */
function quotaFloors(data: Data, ctx: RenderContext, id: EntryId, kind: Quota): Html {
  // 不随机生成的东西，丢掉那一份的层上一个也没有。
  const never = (data.potions[id] ?? data.scrolls[id])?.chance === 0 ? data.floors.discarding : [];
  return html`<p>${ctx.text('quotaFloorNote')}</p>
    ${table(
      [ctx.text('region'), ctx.common('chance')],
      data.quotas[kind].map(({ from, to, floorChance: { min, max } }) => [
        range(from, to),
        min === max ? percent(min) : html`${percent(min)}–${percent(max)}`,
      ]),
    )}
    ${never.map((depth) => paragraph(ctx.text('foundNone', { depth })))}`;
}

/** 关卡统计：每个区域里各层比例的最低和最高。有商店的层不算，商店货另外写。 */
function foundBlock(data: Data, ctx: RenderContext, id: EntryId): HtmlValue {
  const kind = QUOTAS[id];
  if (kind !== undefined) {
    return quotaFloors(data, ctx, id, kind);
  }
  const found = ctx.shared.found.filter(
    (one) => one.item === id && !SHOP_DEPTHS.includes(one.depth),
  );
  if (found.length === 0) {
    return false;
  }
  const rows = REGIONS.flatMap(([from, to]) => {
    const chances = found
      .filter((one) => one.depth >= from && one.depth <= to)
      .map((one) => one.chance);
    if (chances.length === 0) {
      return [];
    }
    return [
      [range(from, to), html`${percent(Math.min(...chances))}–${percent(Math.max(...chances))}`],
    ];
  });
  return html`<p>${ctx.text('foundNote')}</p>
    ${table([ctx.text('region'), ctx.common('chance')], rows)}`;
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

const nothing = ({ ctx }: PotionWriter) => paragraph(ctx.text('noEffectThrown'));
const helpful = (writer: PotionWriter, drink: HtmlValue): Effects => ({
  drink,
  thrown: nothing(writer),
});

function gets({ ctx, potion }: PotionWriter, name: string): Html {
  const turns = potion.drink.buffs.find((one) => one.id === `actors.buffs.${name}`)?.turns ?? 0;
  return paragraph(ctx.text('buffDrink', { effect: buff(ctx, name), turns }));
}

const gas = (ctx: RenderContext, cloud: { turns: number; tiles: number }) =>
  paragraph(ctx.text('gasSpread', { tiles: cloud.tiles, turns: cloud.turns }));

// 在脚下摔碎和扔出去一样的几种。
const broken = ({ ctx, potion }: PotionWriter, body: HtmlValue): Effects => ({
  drink: paragraph(ctx.text('asDrunk')),
  thrown: [
    body,
    potion.shopkeeperLeaves && shopkeeperLine(ctx),
    paragraph(ctx.text('breaksInSight')),
  ],
});

const shopkeeperLine = (ctx: RenderContext) =>
  paragraph(ctx.text('shopkeeper', { shopkeeper: ctx.link(SHOPKEEPER) }));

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

const gasesCancel = (ctx: RenderContext) =>
  paragraph(
    ctx.text('gasesCancel', {
      toxic: ctx.link(`${P}ToxicGas`),
      paralytic: ctx.link(`${P}ParalyticGas`),
    }),
  );

function toxic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.toxic;
  const head = (cloud.damage[0]?.rows ?? []).map((row) => ctx.text('maxHealth', { n: row.health }));
  return broken(writer, [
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
    gasesCancel(ctx),
  ]);
}

function paralytic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.paralytic;
  return broken(writer, [
    gas(ctx, cloud),
    paragraph(ctx.text('paralyses', { effect: buff(ctx, 'Paralysis'), turns: cloud.paralysis })),
    protectedLines(ctx, cloud),
    gasesCancel(ctx),
  ]);
}

function flame(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const { turns, damage } = data.effects.flame.burning;
  return broken(writer, [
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
  return broken(writer, [
    paragraph(ctx.text('frostBreaks', { reach })),
    paragraph(
      ctx.text('frozenDoes', {
        effect: buff(ctx, 'Frost'),
        turns: range(turns.min, turns.max),
      }),
    ),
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
      writer,
      paragraph(
        writer.ctx.text('healDrink', {
          effects: links(writer.ctx, writer.potion.drink.cured),
        }),
      ),
    ),
  Experience: (writer) =>
    helpful(writer, paragraph(writer.ctx.text('expDrink', { n: writer.potion.drink.levels }))),
  Strength: (writer) =>
    helpful(
      writer,
      paragraph(writer.ctx.text('strengthDrink', { n: writer.potion.drink.strength })),
    ),
  Might: (writer) =>
    helpful(
      writer,
      paragraph(
        writer.ctx.text('mightDrink', {
          str: writer.potion.drink.strength,
          hp: writer.potion.drink.maxHealth,
        }),
      ),
    ),
  Invisibility: (writer) =>
    helpful(writer, [gets(writer, 'Invisibility'), paragraph(writer.ctx.text('invisibilityEnds'))]),
  Levitation: (writer) => helpful(writer, gets(writer, 'Levitation')),
  MindVision: (writer) => helpful(writer, gets(writer, 'MindVision')),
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
      ${ctx.heading(ctx.text('drinking'))} ${drink} ${ctx.heading(ctx.text('throwing'))} ${thrown}
      ${sources(data, ctx, id)}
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
  Upgrade: (ctx, { levels = 0, erases = [] }) => {
    const risky = erases.filter((row) => row.weapon > 0);
    return [
      paragraph(ctx.text('upgradeRead', { n: levels })),
      paragraph(ctx.text('upgradeErases', { level: (risky[0]?.level ?? 1) - 1 })),
      table(
        [ctx.text('levelBefore'), ctx.text('eraseChance')],
        risky.map((row) => [row.level, percent(row.weapon)]),
      ),
    ];
  },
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
      ${scroll.shopkeeperLeaves && shopkeeperLine(ctx)}
      ${scroll.hitsImages && paragraph(ctx.text('images', { image: ctx.link(IMAGE) }))}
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

const shopOpens = (ctx: RenderContext) =>
  paragraph(
    ctx.text('shopOpens', {
      depth: SHOP_DEPTHS.at(-1) ?? 0,
      imp: ctx.link('actors.mobs.npcs.Imp'),
    }),
  );

function potionRules(data: Data, ctx: RenderContext): Html {
  const names = (pick: (one: PotionData) => boolean) =>
    links(
      ctx,
      POTION_IDS.filter((id) => {
        const potion = data.potions[id];
        return potion !== undefined && pick(potion);
      }),
    );
  return html`${paragraph(ctx.text('potionRandom'))} ${looks(ctx, 'potions')}
  ${paragraph(ctx.text('potionThrowRule'))}
  ${paragraph(
    ctx.text('potionAsk', {
      harmful: names((one) => one.asksBeforeDrink),
      helpful: names((one) => one.asksBeforeThrow),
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
  ${paragraph(ctx.text('shopRandomPotions', { n: data.shop.potions.random }))} ${shopOpens(ctx)}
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
  const scrollsThat = (pick: (one: ScrollData) => boolean) =>
    links(
      ctx,
      SCROLL_IDS.filter((id) => {
        const scroll: ScrollData | undefined = data.scrolls[id];
        return scroll !== undefined && pick(scroll);
      }),
    );
  return html`${paragraph(ctx.text('scrollRandom', { wipe }))} ${looks(ctx, 'scrolls')}
  ${paragraph(
    ctx.text('scrollRule', { mirror: ctx.link(`${S}MirrorImage`), image: ctx.link(IMAGE) }),
  )}
  ${paragraph(ctx.text('pickRule', { list: scrollsThat((one) => one.picksItem) }))}
  ${paragraph(
    ctx.text('mindVisionRule', {
      effect: buff(ctx, 'MindVision'),
      shopkeeper: ctx.link(SHOPKEEPER),
      list: scrollsThat((one) => one.shopkeeperLeaves),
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
  ${paragraph(ctx.text('shopRandomScrolls', { n: data.shop.scrolls.random }))} ${shopOpens(ctx)}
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
    return html`${POTION_IDS.map((id) => potionEntry(data, ctx, id))} ${potionRules(data, ctx)}`;
  }
  return html`${SCROLL_IDS.map((id) => scrollEntry(data, ctx, id))} ${scrollRules(data, ctx)}`;
}
