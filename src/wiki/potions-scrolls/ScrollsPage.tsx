// 卷轴页。符文每局随机分配，所以除了灭绝卷轴，条目没有自己的图，全部外观列在页首。

import { t as contentText } from '@content/i18n';
import type { JSX } from '@solidjs/web';
import { Intro } from '../components/Intro';
import { EntryLink, PageLink, StatusLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { percent, range, span } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { must } from '../core/must';
import { itemOf } from '../core/game';
import { type PageInfo, usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId } from '../core/types';
import { type ScrollData, SCROLL_IDS, WIPE_OUT } from './scrolls';
import {
  type Data,
  Looks,
  POTION_PREFIX,
  priceRows,
  Protection,
  SCROLL_PREFIX,
  sum,
} from './parts';
import { foundValue, Sources } from './Sources';

const WIPE = 'items.scrolls.ScrollOfWipeOut';
const HOLDER = 'items.bags.ScrollHolder';
const SHOPKEEPER = 'actors.mobs.npcs.Shopkeeper';
const IMAGE = 'actors.mobs.npcs.MirrorImage';
const MIMIC = 'actors.mobs.Mimic';

function psionic(ctx: PageInfo, scroll: ScrollData): JSX.Element {
  const { blindHero, blindTarget, damage = [] } = scroll;
  return [
    <p>
      {ctx.text('psionicRead', {
        effect: <StatusLink name="Blindness" />,
        target: span(must(blindTarget)),
        hero: span(must(blindHero)),
      })}
    </p>,
    <p>{ctx.text('psionicDamage')}</p>,
    <Table
      head={damage.map((row) => ctx.text('maxHealth', { n: row.health }))}
      rows={[damage.map((row) => range(row.damage.min, row.damage.max))]}
    />,
  ];
}

/** 读了发生什么，按类名里 ScrollOf 后面的部分找。 */
type ScrollWriter = (ctx: PageInfo, scroll: ScrollData, data: Data) => JSX.Element;

const SCROLLS: Readonly<Record<string, ScrollWriter>> = {
  Identify: (ctx) => <p>{ctx.text('identifyRead')}</p>,
  MagicMapping: (ctx) => <p>{ctx.text('mappingRead')}</p>,
  Recharging: (ctx) => <p>{ctx.text('rechargeRead')}</p>,
  RemoveCurse: (ctx) => (
    <p>{ctx.text('uncurseRead', { effect: <StatusLink name="Weakness" /> })}</p>
  ),
  Teleportation: (ctx, _scroll, data) => [
    <p>{ctx.text('teleportRead')}</p>,
    <p>
      {ctx.text('teleportFails', {
        floors: <EntryLinks ids={data.floors.noTeleport.map((depth) => `floors.${depth}`)} />,
      })}
    </p>,
  ],
  Challenge: (ctx, { deaf = [] }) => [
    <p>
      {ctx.text('challengeRead', {
        effect: <StatusLink name="Rage" />,
        mimic: <EntryLink id={MIMIC} />,
      })}
    </p>,
    <p>{ctx.text('rageMeans', { effect: <StatusLink name="Rage" /> })}</p>,
    <p>{ctx.text('deaf', { list: <EntryLinks ids={deaf} /> })}</p>,
  ],
  Terror: (ctx, { turns }) => (
    <p>{ctx.text('terrorRead', { effect: <StatusLink name="Terror" />, turns: must(turns) })}</p>
  ),
  Lullaby: (ctx) => <p>{ctx.text('lullabyRead')}</p>,
  PsionicBlast: psionic,
  MirrorImage: (ctx, { images = 0, health = 0 }) => [
    <p>{ctx.text('mirrorRead', { images, image: <EntryLink id={IMAGE} /> })}</p>,
    <p>
      {ctx.text('mirrorImage', {
        health,
        toxic: <EntryLink id={`${POTION_PREFIX}ToxicGas`} />,
        burning: <StatusLink name="Burning" />,
      })}
    </p>,
  ],
  Upgrade: (ctx, { levels = 0 }) => [
    <p>{ctx.text('upgradeRead', { n: levels })}</p>,
    <p>
      {ctx.text('upgradeMayStrip', {
        page: <PageLink page="mechanics/levelling" anchor="enchantment-loss" />,
      })}
    </p>,
  ],
  Enchantment: (ctx) => <p>{ctx.text('enchantRead')}</p>,
  WipeOut: (ctx, { burnChance = 0, skeletonBlast = false }) => [
    <p>{ctx.text('wipeRead')}</p>,
    skeletonBlast && (
      <p>{ctx.text('wipeSkeleton', { skeleton: <EntryLink id="actors.mobs.Skeleton" /> })}</p>
    ),
    <p>{ctx.text('wipeShop', { mimic: <EntryLink id={MIMIC} /> })}</p>,
    <p>{ctx.text('wipeBag', { holder: <EntryLink id={HOLDER} /> })}</p>,
    <p>{ctx.text('wipeBurns', { chance: percent(burnChance) })}</p>,
  ],
};

function ScrollEntry(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
  const scroll: ScrollData | undefined = data.scrolls[id];
  if (scroll === undefined) {
    throw new Error(`没有 ${id} 的数据。`);
  }
  const item = itemOf(id);
  const write = SCROLLS[id.slice(SCROLL_PREFIX.length)];
  if (write === undefined) {
    throw new Error(`不知道怎样写 ${id}。`);
  }
  const rows = priceRows(ctx, scroll);
  rows.push([
    ctx.text('scrollShare'),
    scroll.chance > 0 ? percent(scroll.chance) : ctx.text('notRandom'),
  ]);
  const found = foundValue(ctx, id);
  if (found !== undefined) {
    rows.push([ctx.common('pickupTitle'), found]);
  }
  return (
    <Entry id={id}>
      <Intro picture={id === WIPE_OUT ? itemSprite(item.image()) : undefined}>{item.desc()}</Intro>
      <Facts rows={rows} />
      <Heading>{ctx.text('reading')}</Heading>
      {write(ctx, scroll, data)}
      <Protection of={scroll} />
      <Sources data={data} id={id} />
    </Entry>
  );
}

/** 某种条件的卷轴，写成一串链接。 */
function scrollsThat(data: Data, pick: (one: ScrollData) => boolean): JSX.Element {
  return (
    <EntryLinks
      ids={SCROLL_IDS.filter((id) => {
        const scroll: ScrollData | undefined = data.scrolls[id];
        return scroll !== undefined && pick(scroll);
      })}
    />
  );
}

/** 读没认出的卷轴会出事的几种情况和各占多少。 */
function ScrollRisk(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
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
      ctx.text(key, { scroll: <EntryLinks ids={ids} /> }),
      percent(sum(ids.map((id) => data.scrolls[id]?.chance ?? 0))),
    ];
  };
  return (
    <>
      <Table
        head={[ctx.text('riskWhat'), ctx.text('riskShare')]}
        rows={[
          row('riskChallenge', (id) => id === `${SCROLL_PREFIX}Challenge`),
          row('riskBlind', (id) => id === `${SCROLL_PREFIX}PsionicBlast`),
          row('riskTeleport', (id) => id === `${SCROLL_PREFIX}Teleportation`),
          row('riskPick', (_, one) => one.picksItem),
          row('riskShop', (_, one) => one.shopkeeperLeaves),
        ]}
      />
      <p>{ctx.text('scrollRiskNote', { upgrade: <EntryLink id={`${SCROLL_PREFIX}Upgrade`} /> })}</p>
    </>
  );
}

function ScrollRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const wipe = <EntryLink id={WIPE} />;
  return (
    <>
      <p>{ctx.common('pickupNote')}</p>
      <p>{ctx.text('ordinaryFloors')}</p>
      <p>{ctx.text('scrollRandom', { wipe })}</p>
      <Looks page="scrolls" />
      <p>
        {ctx.text('scrollRule', {
          mirror: <EntryLink id={`${SCROLL_PREFIX}MirrorImage`} />,
          image: <EntryLink id={IMAGE} />,
        })}
      </p>
      <p>{ctx.text('pickRule', { list: scrollsThat(data, (one) => one.picksItem) })}</p>
      <p>
        {ctx.text('mindVisionRule', {
          effect: <StatusLink name="MindVision" />,
          shopkeeper: <EntryLink id={SHOPKEEPER} />,
          list: scrollsThat(data, (one) => one.shopkeeperLeaves),
        })}
      </p>
      <p>
        {ctx.text('shopkeeper', {
          shopkeeper: <EntryLink id={SHOPKEEPER} />,
          list: scrollsThat(data, (one) => one.shopkeeperLeaves),
        })}
      </p>
      <p>
        {ctx.text('images', {
          image: <EntryLink id={IMAGE} />,
          list: scrollsThat(data, (one) => one.hitsImages),
        })}
      </p>
      <p>{ctx.text('scrollBurns', { wipe, holder: <EntryLink id={HOLDER} /> })}</p>
      <p>
        {ctx.text('scrollChallenge', {
          challenge: contentText('Challenges.noScrolls'),
          upgrade: <EntryLink id={`${SCROLL_PREFIX}Upgrade`} />,
          wipe,
        })}
      </p>
      {data.floors.discarding.map((depth) => (
        <p>{ctx.text('lost', { depth })}</p>
      ))}
      <p>{ctx.text('shopRandomScrolls', { n: data.shop.scrolls.random })}</p>
      <p>{ctx.common('shopFloor21')}</p>
      <p>
        {ctx.text('library', {
          room: <EntryLink id="rooms.LIBRARY" />,
          n: range(data.rooms.library.min, data.rooms.library.max),
        })}
      </p>
      <p>{ctx.text('scrollUnknownPrice')}</p>
      <Facts rows={priceRows(ctx, data.unknown.scroll)} />
    </>
  );
}

export function ScrollsPage(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <Rules title={ctx.text('scrollRiskTitle')}>
        <ScrollRisk data={data} />
      </Rules>
      <Rules title={ctx.text('scrollRulesTitle')}>
        <ScrollRules data={data} />
      </Rules>
      {SCROLL_IDS.map((id) => (
        <ScrollEntry data={data} id={id} />
      ))}
    </>
  );
}
