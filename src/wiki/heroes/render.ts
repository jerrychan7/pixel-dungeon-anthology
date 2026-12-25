import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeShown } from '@shared/i18n';
import type { RenderContext } from '../core/category';
import { itemOf } from '../core/game';
import { type Html, type HtmlValue, html, percent, table } from '../core/html';
import { heroSprite } from '../core/png';
import type { EntryId } from '../core/types';
import type { collect } from './collect';
import type { DraftKey } from './draft';

type Data = ReturnType<typeof collect>;
type Start = Data['classes'][number];

type Way = Exclude<HeroSubClass, 'NONE'>;

export const WAYS: Readonly<Record<HeroClass, readonly [Way, Way]>> = {
  WARRIOR: ['GLADIATOR', 'BERSERKER'],
  MAGE: ['BATTLEMAGE', 'WARLOCK'],
  ROGUE: ['ASSASSIN', 'FREERUNNER'],
  HUNTRESS: ['SNIPER', 'WARDEN'],
};

const anchorOfName = (name: string): string => name.toLowerCase();

const paragraph = (text: HtmlValue): Html => html`<p>${text}</p>`;
const list = (items: readonly HtmlValue[]): Html =>
  html`<ul>
    ${items.map((item) => html`<li>${item}</li>`)}
  </ul>`;

const classTitle = (cl: HeroClass): string => capitalizeShown(HeroClass.title(cl));
const wayTitle = (way: Way): string => capitalizeShown(HeroSubClass.title(way));

const inPage = (anchor: string, label: string, ctx: RenderContext): Html =>
  ctx.pageLink('heroes', label, anchor);

const status = (ctx: RenderContext, name: string): Html => ctx.link(`actors.buffs.${name}`);

const quantity = (ctx: RenderContext, item: EntryId, n: number): HtmlValue =>
  n > 1 ? ctx.text('quantity', { item: ctx.link(item), n }) : ctx.link(item);

// 两样人人都带的东西写在表外面。
const SHARED_ITEMS = new Set(['items.food.Food', 'items.bags.Keyring']);

function carried(ctx: RenderContext, start: Start): HtmlValue[] {
  return [
    ...(start.ring === null
      ? []
      : [html`${ctx.link(start.ring.item)} <bdi>+${start.ring.level}</bdi>`]),
    ...start.carried
      .filter(({ item }) => !SHARED_ITEMS.has(item))
      .map(({ item, quantity: n }) => quantity(ctx, item, n)),
  ];
}

const lines = (values: readonly HtmlValue[]): HtmlValue =>
  values.map((value) => html`<div>${value}</div>`);

// 一张表放两个职业，窄屏上不用横向滚动。
const PAIRS: readonly (readonly HeroClass[])[] = [
  ['WARRIOR', 'MAGE'],
  ['ROGUE', 'HUNTRESS'],
];

function comparison(data: Data, ctx: RenderContext): Html {
  const boss = ctx.link('actors.mobs.DM300');
  const pair = (classes: readonly HeroClass[]): Html => {
    const starts = data.classes.filter(({ heroClass }) => classes.includes(heroClass));
    const row = (key: DraftKey, cell: (start: Start) => HtmlValue): HtmlValue[] => [
      ctx.text(key),
      ...starts.map(cell),
    ];
    return table(
      [
        ctx.text('classColumn'),
        ...starts.map(({ heroClass }) =>
          inPage(anchorOfName(heroClass), classTitle(heroClass), ctx),
        ),
      ],
      [
        row('health', (start) => start.health),
        row('strength', (start) => start.strength),
        row('weapon', (start) => ctx.link(start.weapon)),
        row('carried', (start) => lines(carried(ctx, start))),
        row('quickslot', (start) => ctx.link(start.quickslot)),
        row('known', (start) =>
          start.known.length === 0
            ? ctx.text('none')
            : lines(start.known.map((id) => ctx.link(id))),
        ),
        row('unlock', (start) =>
          start.heroClass === HeroClass.HUNTRESS
            ? ctx.text('unlockShort', { boss })
            : ctx.text('always'),
        ),
      ],
    );
  };
  return html`${ctx.heading(ctx.text('compare'), 'compare')} ${PAIRS.map(pair)}
  ${paragraph(
    ctx.text('common', {
      armor: ctx.link(must(data.classes[0]).armor),
      food: ctx.link('items.food.Food'),
      keyring: ctx.link('items.bags.Keyring'),
    }),
  )}`;
}

function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new TypeError('英雄页缺数据。');
  }
  return value;
}

// 每个职业的特性：游戏列出的每一条下面写代码里实际的效果，次序和游戏一样。
function traits(data: Data, ctx: RenderContext, cl: HeroClass): Html[] {
  const start = must(data.classes.find(({ heroClass }) => heroClass === cl));
  const base = must(data.classes.find(({ heroClass }) => heroClass === HeroClass.MAGE));
  const upgrading = ctx.pageLink('mechanics/levelling', ctx.text('upgradingSection'), 'upgrading');
  const noticing = ctx.pageLink('mechanics/levelling', ctx.text('noticingSection'), 'noticing');
  const hunger = ctx.pageLink('mechanics/hunger', undefined, 'growth');
  const { awareness, dew, missile, eating } = data;
  const exact: Readonly<Record<HeroClass, () => Html[]>> = {
    WARRIOR: () => [
      ctx.text('warrior1', { str: start.strength, base: base.strength }),
      ctx.text('warrior2', { sword: ctx.link(start.weapon), upgrading }),
      ctx.text('warrior3', { points: missile.warrior }),
      ctx.text('warrior4', { heal: eating.warrior.heal }),
      ctx.text('warrior5', { potion: ctx.link(must(start.known[0])) }),
    ],
    MAGE: () => [
      ctx.text('mage1', { wand: ctx.link(start.quickslot), upgrading }),
      html`${ctx.text('mage2', { base: must(data.charging[0]).other })}
      ${table(
        [ctx.text('chargeLevel'), ctx.text('chargeMage'), ctx.text('chargeOther')],
        data.charging.map((one) => [html`<bdi>+${one.level}</bdi>`, one.mage, one.other]),
      )}`,
      ctx.text('mage3', { charge: eating.mage.charge }),
      ctx.text('mage4', { wands: ctx.pageLink('wands', ctx.text('wandsLink')) }),
      ctx.text('mage5', { scroll: ctx.link(must(start.known[0])) }),
    ],
    ROGUE: () => {
      const ring = must(start.ring ?? undefined);
      return [
        ctx.text('rogue1', { ring: ctx.link(ring.item), level: ring.level }),
        ctx.text('rogue2'),
        ctx.text('rogue3', { bonus: data.rogueEvasion }),
        ctx.text('rogue4', {
          first: 1,
          last: awareness.rogue.last,
          low: percent(awareness.rogue.first),
          high: percent(awareness.rogue.high),
          otherLow: percent(awareness.other.first),
          otherHigh: percent(awareness.other.high),
          noticing,
        }),
        ctx.text('rogue5', { rogue: data.hunger.rogue, other: data.hunger.other, hunger }),
        ctx.text('rogue6', {
          scroll: ctx.link(must(start.known.find((id) => id.startsWith('items.scrolls.')))),
        }),
      ];
    },
    HUNTRESS: () => [
      ctx.text('huntress1', { health: start.health, base: base.health }),
      ctx.text('huntress2', { boomerang: ctx.link(start.quickslot) }),
      ctx.text('huntress3', { points: missile.huntress }),
      ctx.text('huntress4', {
        extra: dew.near - dew.otherNear,
        first: 1,
        every: data.subclasses.warlock.every,
        from: data.subclasses.warlock.from,
        near: dew.near,
        far: dew.far,
        otherNear: dew.otherNear,
        otherFar: dew.otherFar,
      }),
      ctx.text('huntress5', { distance: must(data.sensed.huntress[0]) }),
    ],
  };
  return exact[cl]();
}

function armor(data: Data, ctx: RenderContext, cl: HeroClass): Html {
  const ability = must(data.armor.find(({ heroClass }) => heroClass === cl));
  const key = `${cl.toLowerCase()}Armor`;
  const words = {
    turns: ability.turns,
    paralysis: status(ctx, 'Paralysis'),
    burning: status(ctx, 'Burning'),
    roots: status(ctx, 'Roots'),
    blindness: status(ctx, 'Blindness'),
    fury: status(ctx, 'Fury'),
    berserker: wayTitle('BERSERKER'),
    share: Math.round(data.subclasses.berserker.share * 100),
  };
  return html`${ctx.heading(ctx.text('armorTitle'), undefined, 1)}
  ${paragraph(ctx.text('armorFrom', { armor: ctx.link(ability.suit) }))}
  ${paragraph(ctx.text(key, words))}`;
}

// 四种职业护甲都一样的规则，整页只说一次。
function armorRules(data: Data, ctx: RenderContext): Html {
  return html`${ctx.heading(ctx.text('armorShared'), undefined, 1)}
  ${list([
    ctx.text('armorKit', {
      kit: ctx.link('items.ArmorKit'),
      king: ctx.link('actors.mobs.King'),
      depth: data.kingDepth,
    }),
    ctx.text('healthCost', { minimum: must(data.armor[0]).minimum }),
    ctx.text('classWorn'),
    ctx.text('classNpc', { shopkeeper: ctx.link('actors.mobs.npcs.Shopkeeper') }),
  ])}`;
}

function subclass(data: Data, ctx: RenderContext, way: Way): Html {
  const s = data.subclasses;
  const effects: Readonly<Record<Way, () => Html[]>> = {
    GLADIATOR: () => [
      ctx.text('gladiator', {
        from: s.gladiator.from,
        bonus: percent(s.gladiator.bonus),
        step: percent(s.gladiator.step),
        combo: ctx.pageLink('mechanics/combat', ctx.text('comboLink'), 'combo'),
      }),
    ],
    BERSERKER: () => [
      ctx.text('berserkerFury', {
        share: percent(s.berserker.share),
        factor: s.berserker.factor,
        fury: status(ctx, 'Fury'),
      }),
      ctx.text('berserkerSpeed', {
        each: percent(s.berserker.each),
        speed: ctx.pageLink('mechanics/combat', undefined, 'attack-speed'),
        from: s.berserker.from,
        two: percent(s.berserker.fewer),
        eight: percent(s.berserker.most),
      }),
    ],
    WARLOCK: () => [
      ctx.text('warlock', {
        experience: ctx.link(data.experiencePotion),
        ...s.warlock,
        first: 1,
      }),
    ],
    BATTLEMAGE: () => [
      ctx.text('battlemage', s.battlemage),
      ctx.text('battlemageMark', { sniper: inPage('sniper', wayTitle('SNIPER'), ctx) }),
    ],
    ASSASSIN: () => [
      ctx.text('assassin', {
        ...s.assassin,
        exempt: data.assassinExempt
          .flatMap((id, i) => [
            i === 0 ? '' : ctx.language === 'zh-Hans' ? '、' : ', ',
            ctx.link(id),
          ])
          .reduce<Html>((all, one) => html`${all}${one}`, html``),
        surprise: ctx.pageLink('mechanics/combat', undefined, 'surprise'),
      }),
    ],
    FREERUNNER: () => [
      ctx.text('freerunnerSpeed', { speed: s.freerunner.speed }),
      ctx.text('freerunnerEvasion', { evasion: s.freerunner.evasion }),
    ],
    SNIPER: () => [ctx.text('sniper', { mark: s.sniper.mark, half: percent(s.sniper.half) })],
    WARDEN: () => [
      ctx.text('wardenBark', { barkskin: status(ctx, 'Barkskin') }),
      ctx.text('wardenLoot', { seed: percent(s.warden.seed), dew: percent(s.warden.dew) }),
    ],
  };
  return html`${ctx.heading(wayTitle(way), anchorOfName(way), 1)}
  ${paragraph(ctx.text('quoted', { text: HeroSubClass.desc(way) }))} ${list(effects[way]())}`;
}

function classSection(data: Data, ctx: RenderContext, cl: HeroClass): Html {
  const [first, second] = WAYS[cl];
  const perks = HeroClass.perks(cl);
  const exact = traits(data, ctx, cl);
  if (perks.length !== exact.length) {
    throw new Error(`${cl} 的特性有 ${perks.length} 条，页面上写了 ${exact.length} 条。`);
  }
  const equipThrown = cl === HeroClass.ROGUE || cl === HeroClass.HUNTRESS;
  return html`<section>
    ${ctx.heading(classTitle(cl), anchorOfName(cl))}
    ${ctx.sprite(heroSprite(cl), classTitle(cl), 3)}
    ${paragraph(
      ctx.text('choices', {
        first: inPage(anchorOfName(first), wayTitle(first), ctx),
        second: inPage(anchorOfName(second), wayTitle(second), ctx),
      }),
    )}
    ${
      cl === HeroClass.HUNTRESS &&
      paragraph(
        ctx.text('unlockHuntress', {
          huntress: classTitle(cl),
          boss: ctx.link('actors.mobs.DM300'),
          depth: data.unlockDepth,
        }),
      )
    }
    ${ctx.heading(ctx.text('traits'), undefined, 1)}
    ${list(
      perks.map(
        (perk, i) =>
          html`${ctx.text('quoted', { text: perk })}
            <div>${exact[i]}</div>`,
      ),
    )}
    ${
      equipThrown &&
      paragraph(
        ctx.text('throwEquip', {
          rogue: classTitle(HeroClass.ROGUE),
          huntress: classTitle(HeroClass.HUNTRESS),
        }),
      )
    }
    ${armor(data, ctx, cl)} ${subclass(data, ctx, first)} ${subclass(data, ctx, second)}
  </section>`;
}

function tomeSection(data: Data, ctx: RenderContext): Html {
  const tome = { turns: data.tome.turns, tengu: ctx.link('actors.mobs.Tengu') };
  return html`${ctx.heading(ctx.text('subclassTitle'), 'subclasses')}
  ${paragraph(
    ctx.text('tomeWhere', {
      ...tome,
      tome: ctx.link('items.TomeOfMastery'),
      depth: data.tome.depth,
    }),
  )}
  ${paragraph(ctx.text('tomeRead', tome))} ${paragraph(ctx.text('tomeBadge'))}
  ${paragraph(ctx.text('tomeStart', tome))}`;
}

function shared(data: Data, ctx: RenderContext): Html {
  const { searching, regeneration, awareness } = data;
  const potion = 'items.potions.PotionOfStrength';
  return html`${ctx.heading(ctx.text('allTitle'), 'all-heroes')}
  ${list([
    ctx.text('growth', {
      levels: ctx.pageLink('mechanics/levelling', ctx.text('levelsSection'), 'hero-levels'),
    }),
    ctx.text('cap', { limit: data.expLimit, experience: ctx.link(data.experiencePotion) }),
    ctx.text('searching', {
      distance: searching.distance,
      turns: searching.turns,
      long: searching.long,
      first: 1,
      last: awareness.other.last,
      low: percent(searching.other.low),
      high: percent(searching.other.high),
      rogue: classTitle(HeroClass.ROGUE),
      rogueLow: percent(searching.rogue.low),
      rogueHigh: percent(searching.rogue.high),
      ring: ctx.link('items.rings.RingOfDetection'),
      noticing: ctx.pageLink('mechanics/levelling', ctx.text('noticingSection'), 'noticing'),
    }),
    ctx.text('regeneration', {
      ...regeneration,
      regen: ctx.pageLink('mechanics/hunger', undefined, 'regeneration'),
    }),
    ctx.text('strengthLinks', {
      potion: ctx.link(potion, itemOf(potion).name()),
      short: ctx.pageLink('mechanics/combat', ctx.text('lowStrength'), 'low-strength'),
      damage: ctx.pageLink('mechanics/combat', ctx.text('spareStrength'), 'damage'),
    }),
  ])}
  ${armorRules(data, ctx)}`;
}

export function render(data: Data, ctx: RenderContext): Html {
  return html`${comparison(data, ctx)} ${tomeSection(data, ctx)}
  ${data.classes.map(({ heroClass }) => classSection(data, ctx, heroClass))} ${shared(data, ctx)}`;
}
