// 徽章页。

import { Badge } from '@content/Badge';
import { capitalizeInEnglish } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks, List, marksOf } from '../components/List';
import { ltr } from '../components/numbers';
import { Heading, Rules } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { type PageInfo, usePage } from '../core/page-context';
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

export function BadgeIcon(props: { badge: Badge }) {
  return (
    <Sprite of={badgeSprite(Badge.image(props.badge))} name={Badge.description(props.badge)} />
  );
}

type Scope = 'run' | 'across';

/** 徽章在页面上的锚点，从代码里的名字来，发布以后不改。 */
export function anchorFor(badge: Badge): string {
  return badge.toLowerCase().replaceAll('_', '-');
}

/** 括号里的补充，繁体页也用中文括号。 */
function paren(ctx: PageInfo, value: JSX.Element): JSX.Element {
  const [open, close] = marksOf(ctx.language, true).brackets;
  return (
    <>
      {open}
      {value}
      {close}
    </>
  );
}

// 分级的徽章（BOSS_SLAIN_1 到 4）和“用全部职业”的那几个（BOSS_SLAIN_1_ALL_CLASSES）图案相同，只差边上的标记。
const kindOf = (badge: Badge): string => badge.replace(/(_\d+)?(_ALL_(SUB)?CLASSES)?$/, '');

// 图和游戏里的名字做成带锚点的小标题，按名字能搜到。
function BadgeTitle(props: { badge: Badge }) {
  const anchor = anchorFor(props.badge);
  const page = usePage();
  const picture = badgeSprite(Badge.image(props.badge));
  page.depict(anchor, picture);
  page.stand(anchor, picture, kindOf(props.badge));
  return (
    <Heading anchor={anchor} depth={1}>
      <BadgeIcon badge={props.badge} /> {Badge.description(props.badge)}
    </Heading>
  );
}

/** 一个徽章：条件写成一段；rest 是列表这类不能写在段落里的部分，接在这一段后面。 */
type BadgeRow = readonly [badge: Badge, condition: JSX.Element, scope: Scope, rest?: JSX.Element];

/** 每个徽章一个小标题，下面是条件。 */
function BadgeList(props: { list: readonly BadgeRow[] }) {
  const ctx = usePage();
  return props.list.map(([badge, condition, scope, rest]) => (
    <>
      <BadgeTitle badge={badge} />
      <p>
        {condition}
        {paren(ctx, ctx.text(scope))}
      </p>
      {rest}
    </>
  ));
}

/** 一组分级徽章：条件说一次，下面列出每一级的门槛。 */
function Tiers(props: {
  condition: JSX.Element;
  scope: Scope;
  list: readonly { readonly badge: Badge; readonly n: number }[];
}) {
  const ctx = usePage();
  return (
    <>
      <p>
        {props.condition}
        {paren(ctx, ctx.text(props.scope))}
      </p>
      <Table
        head={['', ctx.text('threshold')]}
        rows={props.list.map(({ badge, n }) => [<BadgeTitle badge={badge} />, ltr(n)])}
      />
    </>
  );
}

// 第几个首领的链接。
function bossLink(n: number): JSX.Element {
  return <EntryLink id={BOSS_IDS[n] ?? ''} />;
}

const run = (badge: Badge, condition: JSX.Element, rest?: JSX.Element): BadgeRow => [
  badge,
  condition,
  'run',
  rest,
];
const across = (badge: Badge, condition: JSX.Element) => [badge, condition, 'across'] as const;

// 解锁条件要的那个徽章：图标和说明。
function Required(props: { badge: Parameters<typeof Badge.description>[0] }) {
  return (
    <>
      <BadgeIcon badge={props.badge} /> {Badge.description(props.badge)}
    </>
  );
}

// 攒东西、认东西和买东西的徽章。
function Collecting(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const identified = (badge: Badge, { n, total }: Data['identified']['potions'], key: string) =>
    run(badge, ctx.text(key, { n, total }));
  const found = (id: EntryId): JSX.Element => {
    const floors = ctx.shared.found
      .filter((one) => one.item === id && one.shopChance > 0)
      .map((one) => one.depth);
    return (
      <>
        <EntryLink id={id} />
        {floors.length > 0 &&
          paren(ctx, ctx.text('soldOn', { floors: ltr(floors.join(marksOf(ctx.language).comma)) }))}
      </>
    );
  };
  const ringFrom = (id: EntryId, key: 'haggler' | 'thorns'): JSX.Element => {
    const sources = [
      ...new Set(ctx.shared.drops.filter((drop) => drop.item === id).map((drop) => drop.source)),
    ];
    return (
      <>
        {ctx.text(key, { ring: <EntryLink id={id} /> })}
        {sources.length > 0 && (
          <>
            <br />
            {ctx.text('droppedBy')}
            {ctx.text('colon')}
            <EntryLinks ids={sources} />
          </>
        )}
      </>
    );
  };
  return (
    <>
      <Heading anchor="collecting">{ctx.text('groupCollect')}</Heading>
      <Tiers condition={ctx.text('gold')} scope="run" list={data.gold} />
      <Tiers condition={ctx.text('food')} scope="run" list={data.food} />
      <Tiers condition={ctx.text('cooked')} scope="run" list={data.cooked} />
      <BadgeList
        list={[
          identified('ALL_POTIONS_IDENTIFIED', data.identified.potions, 'identified'),
          identified('ALL_SCROLLS_IDENTIFIED', data.identified.scrolls, 'identified'),
          identified('ALL_RINGS_IDENTIFIED', data.identified.rings, 'identifiedRings'),
          run(
            'ALL_WANDS_IDENTIFIED',
            ctx.text('identifiedWands', {
              ...data.identified.wands,
              wand: <EntryLink id="items.wands.WandOfMagicMissile" />,
            }),
          ),
          across('ALL_ITEMS_IDENTIFIED', ctx.text('allItems')),
          run(
            'ALL_BAGS_BOUGHT',
            ctx.text('bags'),
            <List
              items={[
                'items.bags.SeedPouch',
                'items.bags.ScrollHolder',
                'items.bags.WandHolster',
              ].map(found)}
            />,
          ),
          run('RING_OF_HAGGLER', ringFrom('items.rings.RingOfHaggler', 'haggler')),
          run('RING_OF_THORNS', ringFrom('items.rings.RingOfThorns', 'thorns')),
        ]}
      />
    </>
  );
}

export function BadgesPage(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const tiered = (key: 'level' | 'monsters') => (
    <Tiers condition={ctx.text(key)} scope="run" list={data[key]} />
  );
  const one = (list: Data['piranhas'], key: string, params: Record<string, JSX.Element> = {}) =>
    list.map(({ badge, n }) => run(badge, ctx.text(key, { n, ...params })));
  const subclass = (way: Exclude<Parameters<typeof HeroSubClass.title>[0], 'NONE'>) =>
    capitalizeInEnglish(HeroSubClass.title(way));
  const amulet = { amulet: <EntryLink id="items.Amulet" /> };

  return (
    <>
      <p>{ctx.text('intro')}</p>
      <Rules title={ctx.text('listTitle')}>
        <p>{ctx.text('listRule')}</p>
      </Rules>
      <Heading anchor="unlocks">{ctx.text('unlocks')}</Heading>
      <List
        items={[
          <>
            {ctx.text('unlockNeeds', {
              what: ctx.text('unlockHuntress', {
                name: capitalizeInEnglish(HeroClass.title(HeroClass.HUNTRESS)),
              }),
              badge: <Required badge="BOSS_SLAIN_3" />,
            })}
          </>,
          <>
            {ctx.text('unlockNeeds', {
              what: <PageLink page="challenges" />,
              badge: <Required badge="VICTORY" />,
            })}
          </>,
          ctx.text('unlockTome', {
            tome: <EntryLink id="items.TomeOfMastery" />,
            boss: bossLink(1),
          }),
        ]}
      />

      <Heading anchor="growth">{ctx.text('groupGrowth')}</Heading>
      {tiered('level')}
      <Tiers
        condition={ctx.text('strength', {
          a: <EntryLink id="items.potions.PotionOfStrength" />,
          b: <EntryLink id="items.potions.PotionOfMight" />,
        })}
        scope="run"
        list={data.strength}
      />
      <Tiers condition={ctx.text('itemLevel')} scope="run" list={data.item} />
      <Heading anchor="fighting">{ctx.text('groupKills')}</Heading>
      {tiered('monsters')}
      <BadgeList
        list={[
          ...one(data.piranhas, 'piranhas', {
            piranha: <EntryLink id="actors.mobs.Piranha" />,
          }),
          ...one(data.night, 'night', { hour: data.nightEnds }),
          run('NO_MONSTERS_SLAIN', ctx.text('noKill', { shop: data.lastShopDepth })),
          ...data.combo.map(({ badge, n }) =>
            run(badge, [
              ctx.text('combo', { n, gladiator: subclass('GLADIATOR') }),
              paren(
                ctx,
                <PageLink page="mechanics/combat" anchor="combo">
                  {ctx.text('comboTable')}
                </PageLink>,
              ),
            ]),
          ),
          run(
            'GRIM_WEAPON',
            ctx.text('grim', { death: <EntryLink id="items.weapon.enchantments.Death" /> }),
          ),
          across('RARE', [
            ctx.text('rare'),
            marksOf(ctx.language).space,
            <EntryLinks
              ids={[
                'actors.mobs.Albino',
                'actors.mobs.Bandit',
                'actors.mobs.Shielded',
                'actors.mobs.Senior',
                'actors.mobs.Acidic',
              ]}
            />,
          ]),
        ]}
      />
      <Heading anchor="bosses">{ctx.text('groupBosses')}</Heading>
      <BadgeList
        list={[
          ...data.bosses.map(({ depth, badge }, i) =>
            run(
              badge,
              ctx.text('boss', { floor: <EntryLink id={`floors.${depth}`} />, boss: bossLink(i) }),
            ),
          ),
          across('BOSS_SLAIN_1_ALL_CLASSES', ctx.text('bossClasses', { boss: bossLink(0) })),
          across('BOSS_SLAIN_3_ALL_SUBCLASSES', ctx.text('bossSubclasses', { boss: bossLink(2) })),
        ]}
      />
      <Collecting data={data} />
      <Heading anchor="deaths">{ctx.text('groupDeaths')}</Heading>
      <p>{ctx.text('deathNote', { ankh: <EntryLink id="items.Ankh" /> })}</p>
      <BadgeList
        list={[
          run(
            'DEATH_FROM_FIRE',
            ctx.text('fire', { what: <EntryLink id="actors.buffs.Burning" /> }),
          ),
          run(
            'DEATH_FROM_POISON',
            ctx.text('poison', { what: <EntryLink id="actors.buffs.Poison" /> }),
          ),
          run('DEATH_FROM_GAS', ctx.text('gas')),
          run('DEATH_FROM_HUNGER', ctx.text('hunger')),
          run(
            'DEATH_FROM_GLYPH',
            ctx.text('glyph', {
              list: (
                <EntryLinks
                  ids={[
                    'items.armor.glyphs.Potential',
                    'items.armor.glyphs.Multiplicity',
                    'items.armor.glyphs.Viscosity',
                  ]}
                />
              ),
            }),
          ),
          run('DEATH_FROM_FALLING', ctx.text('fall')),
          across('YASD', ctx.text('yasd')),
        ]}
      />
      <Heading anchor="winning">{ctx.text('groupVictory')}</Heading>
      <BadgeList
        list={[
          run('VICTORY', ctx.text('victory', amulet)),
          across('VICTORY_ALL_CLASSES', ctx.text('victoryClasses', amulet)),
          run('HAPPY_END', ctx.text('happyEnd', amulet)),
          run('CHAMPION', ctx.text('champion')),
        ]}
      />
      <Heading anchor="games">{ctx.text('groupGames')}</Heading>
      <Tiers condition={ctx.text('games')} scope="across" list={data.games} />
      <Heading anchor="hidden-records">{ctx.text('hidden')}</Heading>
      <p>{ctx.text('hiddenText')}</p>
      <Heading anchor="unobtainable">{ctx.text('unobtainable')}</Heading>
      <p>{ctx.text('unobtainableText')}</p>
      <BadgeTitle badge="SUPPORTER" />
    </>
  );
}
