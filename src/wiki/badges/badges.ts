// 徽章页。

import { Badge } from '@content/Badge';
import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, table } from '../core/html';
import { badgeSprite } from '../core/png';
import type { EntryId } from '../core/types';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

const BOSS_IDS: readonly EntryId[] = [
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
];

export const icon = (ctx: RenderContext, badge: Badge): Html =>
  ctx.sprite(badgeSprite(Badge.image(badge)), Badge.description(badge));

/** 一行一个徽章：图、游戏里的名字、条件。 */
function rows(
  ctx: RenderContext,
  list: readonly (readonly [Badge, HtmlValue, 'run' | 'across'])[],
): Html {
  return table(
    [],
    list.map(([badge, condition, scope]) => [
      icon(ctx, badge),
      html`<strong>${Badge.description(badge)}</strong><br />${condition}
        <small>（${ctx.text(scope)}）</small>`,
    ]),
  );
}

export function links(ctx: RenderContext, ids: readonly EntryId[]): HtmlValue {
  return ids.map((id, i) => html`${i > 0 && ctx.text('comma')}${ctx.link(id)}`);
}

function bossLink(ctx: RenderContext, n: number): Html {
  return ctx.link(BOSS_IDS[n] ?? '');
}

export function renderBadges(data: Data, ctx: RenderContext): Html {
  const run = (badge: Badge, condition: HtmlValue) => [badge, condition, 'run'] as const;
  const across = (badge: Badge, condition: HtmlValue) => [badge, condition, 'across'] as const;
  const tiered = (key: keyof Data & ('level' | 'monsters' | 'gold' | 'food' | 'cooked')) =>
    data[key].map(({ badge, n }) => run(badge, ctx.text(key, { n })));
  const one = (list: Data['piranhas'], key: string, params: Record<string, HtmlValue> = {}) =>
    list.map(({ badge, n }) => run(badge, ctx.text(key, { n, ...params })));
  const identified = (badge: Badge, { n, total }: Data['identified']['potions'], key: string) =>
    run(badge, ctx.text(key, { n, total }));
  const found = (id: EntryId): HtmlValue => {
    const floors = ctx.shared.found
      .filter((one) => one.item === id && one.shopChance > 0)
      .map((one) => one.depth);
    return html`<li>
      ${ctx.link(id)}${
        floors.length > 0 && html`（${ctx.text('soldOn', { floors: ltr(floors.join(', ')) })}）`
      }
    </li>`;
  };
  const ringFrom = (id: EntryId, key: 'haggler' | 'thorns'): HtmlValue => {
    const sources = [
      ...new Set(ctx.shared.drops.filter((drop) => drop.item === id).map((drop) => drop.source)),
    ];
    return html`${ctx.text(key, { ring: ctx.link(id) })}
    ${sources.length > 0 && html`<br />${ctx.text('droppedBy')}${ctx.text('colon')}${links(ctx, sources)}`}`;
  };
  const subclass = (way: Exclude<Parameters<typeof HeroSubClass.title>[0], 'NONE'>) =>
    capitalizeShown(HeroSubClass.title(way));
  const amulet = { amulet: ctx.link('items.Amulet') };

  return html`<p>${ctx.text('intro')}</p>
    ${ctx.rules(ctx.text('listTitle'), html`<p>${ctx.text('listRule')}</p>`)}
    ${ctx.heading(ctx.text('unlocks'), 'unlocks')}
    <ul>
      <li>
        ${ctx.text('unlockHuntress', {
          name: capitalizeShown(HeroClass.title(HeroClass.HUNTRESS)),
        })}${ctx.text('colon')}${ctx.text('needs')}
        ${icon(ctx, 'BOSS_SLAIN_3')} ${Badge.description('BOSS_SLAIN_3')}
      </li>
      <li>
        ${ctx.pageLink('challenges')}${ctx.text('colon')}${ctx.text('needs')}
        ${icon(ctx, 'VICTORY')} ${Badge.description('VICTORY')}
      </li>
      <li>
        ${ctx.text('unlockTome', {
          tome: ctx.link('items.TomeOfMastery'),
          boss: bossLink(ctx, 1),
        })}${ctx.text('colon')}${ctx.text('needs')}
        ${ctx.text('needTome', {
          tome: ctx.link('items.TomeOfMastery'),
        })}
      </li>
    </ul>

    ${ctx.heading(ctx.text('groupGrowth'), 'growth')} ${rows(ctx, tiered('level'))}
    ${rows(
      ctx,
      data.strength.map(({ badge, n }) =>
        run(
          badge,
          ctx.text('strength', {
            n,
            a: ctx.link('items.potions.PotionOfStrength'),
            b: ctx.link('items.potions.PotionOfMight'),
          }),
        ),
      ),
    )}
    ${rows(
      ctx,
      data.item.map(({ badge, n }) => run(badge, ctx.text('itemLevel', { n }))),
    )}
    ${ctx.heading(ctx.text('groupKills'), 'fighting')} ${rows(ctx, tiered('monsters'))}
    ${rows(ctx, [
      ...one(data.piranhas, 'piranhas', { piranha: ctx.link('actors.mobs.Piranha') }),
      ...one(data.night, 'night', { hour: data.nightEnds }),
      run('NO_MONSTERS_SLAIN', ctx.text('noKill')),
      ...one(data.combo, 'combo', { gladiator: subclass('GLADIATOR') }),
      run('GRIM_WEAPON', ctx.text('grim', { death: ctx.link('items.weapon.enchantments.Death') })),
      across(
        'RARE',
        html`${ctx.text('rare')}
        ${links(ctx, [
          'actors.mobs.Albino',
          'actors.mobs.Bandit',
          'actors.mobs.Shielded',
          'actors.mobs.Senior',
          'actors.mobs.Acidic',
        ])}`,
      ),
    ])}
    ${ctx.heading(ctx.text('groupBosses'), 'bosses')}
    ${rows(ctx, [
      ...data.bosses.map(({ depth, badge }, i) =>
        run(
          badge,
          ctx.text('boss', { floor: ctx.link(`floors.${depth}`), boss: bossLink(ctx, i) }),
        ),
      ),
      across('BOSS_SLAIN_1_ALL_CLASSES', ctx.text('bossClasses', { boss: bossLink(ctx, 0) })),
      across('BOSS_SLAIN_3_ALL_SUBCLASSES', ctx.text('bossSubclasses', { boss: bossLink(ctx, 2) })),
    ])}
    ${ctx.heading(ctx.text('groupCollect'), 'collecting')} ${rows(ctx, tiered('gold'))}
    ${rows(ctx, tiered('food'))} ${rows(ctx, tiered('cooked'))}
    ${rows(ctx, [
      identified('ALL_POTIONS_IDENTIFIED', data.identified.potions, 'identified'),
      identified('ALL_SCROLLS_IDENTIFIED', data.identified.scrolls, 'identified'),
      identified('ALL_RINGS_IDENTIFIED', data.identified.rings, 'identifiedRings'),
      identified('ALL_WANDS_IDENTIFIED', data.identified.wands, 'identified'),
      across('ALL_ITEMS_IDENTIFIED', ctx.text('allItems')),
      run(
        'ALL_BAGS_BOUGHT',
        html`${ctx.text('bags')}
          <ul>
            ${['items.bags.SeedPouch', 'items.bags.ScrollHolder', 'items.bags.WandHolster'].map(
              found,
            )}
          </ul>`,
      ),
      run('RING_OF_HAGGLER', ringFrom('items.rings.RingOfHaggler', 'haggler')),
      run('RING_OF_THORNS', ringFrom('items.rings.RingOfThorns', 'thorns')),
    ])}
    ${ctx.heading(ctx.text('groupDeaths'), 'deaths')}
    <p>${ctx.text('deathNote', { ankh: ctx.link('items.Ankh') })}</p>
    ${rows(ctx, [
      run('DEATH_FROM_FIRE', ctx.text('fire', { what: ctx.link('actors.buffs.Burning') })),
      run('DEATH_FROM_POISON', ctx.text('poison', { what: ctx.link('actors.buffs.Poison') })),
      run('DEATH_FROM_GAS', ctx.text('gas')),
      run('DEATH_FROM_HUNGER', ctx.text('hunger')),
      run(
        'DEATH_FROM_GLYPH',
        ctx.text('glyph', {
          list: html`${links(ctx, [
            'items.armor.glyphs.Potential',
            'items.armor.glyphs.Multiplicity',
            'items.armor.glyphs.Viscosity',
          ])}`,
        }),
      ),
      run('DEATH_FROM_FALLING', ctx.text('fall')),
      across('YASD', ctx.text('yasd')),
    ])}
    ${ctx.heading(ctx.text('groupVictory'), 'winning')}
    ${rows(ctx, [
      run('VICTORY', ctx.text('victory', amulet)),
      across('VICTORY_ALL_CLASSES', ctx.text('victoryClasses', amulet)),
      run('HAPPY_END', ctx.text('happyEnd', amulet)),
      run('CHAMPION', ctx.text('champion')),
    ])}
    ${ctx.heading(ctx.text('groupGames'), 'games')}
    ${rows(
      ctx,
      data.games.map(({ badge, n }) => across(badge, ctx.text('games', { n }))),
    )}
    ${ctx.heading(ctx.text('hidden'), 'hidden-records')}
    <p>${ctx.text('hiddenText')}</p>
    ${ctx.heading(ctx.text('unobtainable'), 'unobtainable')}
    <p>${ctx.text('unobtainableText')}</p>
    <p>${icon(ctx, 'SUPPORTER')} ${Badge.description('SUPPORTER')}</p>`;
}
