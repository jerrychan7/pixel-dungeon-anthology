// 食物页和其他物品页。

import { Hunger } from '@logic/actors/buffs/Hunger';
import { t as levelText } from '@logic/levels/i18n';
import { Intro } from '../components/Intro';
import { EntryLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { percent, wholePercent } from '../components/numbers';
import { Heading, Rules, Section } from '../components/sections';
import { must } from '../core/must';
import { anchorOf } from '../core/anchors';
import { usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import { alchemyPot } from '../core/png';
import { IDS } from './collect';
import { pickupFloors } from './found';
import { type Data, ItemEntry } from './ItemEntry';
import { isSeed, names, params } from './words';

const LAST_SHOP = 21;

// 一页里各条目都要说的话，只在页首说一次。
function PageRules(props: { data: Data; onPage: readonly string[] }) {
  const ctx = usePage();
  const entries = props.onPage.map((id) => [id, props.data.entries[id]] as const);
  const sellsAtLastShop = entries.some(
    ([, entry]) => entry?.shop.some((row) => row.depth === LAST_SHOP) === true,
  );
  const kept = entries
    .filter(([id, entry]) => entry?.keptOnResurrect === true && !id.startsWith('items.keys.'))
    .map(([id]) => id);
  const unsellable = entries
    .filter(([id, entry]) => entry?.price === 0 && id !== 'items.Gold')
    .map(([id]) => id);
  return (
    <>
      {kept.length > 0 && (
        <p>{ctx.text('kept', { ...params(), list: <EntryLinks ids={kept} traditional /> })}</p>
      )}
      {unsellable.length > 0 && (
        <p>{ctx.text('unsellable', { list: <EntryLinks ids={unsellable} traditional /> })}</p>
      )}
      {sellsAtLastShop && <p>{ctx.common('shopFloor21')}</p>}
      {props.onPage.some((id) => id.startsWith('items.bags.')) && <p>{ctx.text('bagSlot')}</p>}
      <p>{ctx.common('pickupNote')}</p>
    </>
  );
}

function SeedRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const { plants, grass } = data;
  const seeds = IDS.filter(isSeed).flatMap((id) => {
    const entry = data.entries[id];
    return entry !== undefined && (entry.amongSeeds ?? 0) > 0 ? [{ id, entry }] : [];
  });
  const floors = seeds.flatMap(({ id }) =>
    pickupFloors(ctx.shared.found.filter((row) => row.item === id)),
  );
  const first = seeds[0]?.entry;
  const found = floors.reduce((sum, floor) => sum + floor.p, 0) / floors.length;
  return (
    <>
      <p>{ctx.text('seeds.use', { turns: plants.plantTurns })}</p>
      <p>{ctx.text('seeds.grass', { ...params(), chance: percent(grass.seed) })}</p>
      <p>
        {ctx.text('seeds.common', {
          price: must(first).price,
          chance: percent(must(must(first).amongSeeds)),
          found: wholePercent(found),
          rotberry: <EntryLink id="plants.Rotberry.Seed" />,
        })}
      </p>
      <p>{ctx.text('seeds.shop', params())}</p>
      <p>
        {ctx.text('seeds.warden', {
          ...params(),
          seed: percent(plants.wardenSeed),
          dew: percent(plants.wardenDew),
        })}
      </p>
    </>
  );
}

function FoodRules(props: { data: Data }) {
  const ctx = usePage();
  const { hunger } = props.data;
  const food = props.data.entries['items.food.Food'];
  return (
    <>
      <p>
        {ctx.text('hunger', {
          ...names(),
          interval: hunger.full.interval,
          rogueInterval: hunger.rogue.interval,
          step: hunger.full.step,
          hungry: Hunger.HUNGRY,
          starving: Hunger.STARVING,
          chance: percent(hunger.full.chance),
          damage: hunger.full.damage,
        })}
      </p>
      <p>{ctx.text('eating', { eat: must(must(food).eatTurns) })}</p>
      <p>{ctx.text('warriorMage', { ...names(), heal: must(must(food).warriorHeal) })}</p>
    </>
  );
}

export function ItemsPage(props: { page: PageId; data: Data }) {
  const ctx = usePage();
  const { page, data } = props;
  const onPage = IDS.filter((id) => anchorOf(id).page === page);
  const section = (id: string) => <ItemEntry id={id} data={data} />;
  if (page !== 'food') {
    return (
      <>
        <Rules title={ctx.text('rules')}>
          <PageRules data={data} onPage={onPage} />
        </Rules>
        {onPage.map(section)}
      </>
    );
  }
  return (
    <>
      <Rules title={ctx.text('rules')}>
        <FoodRules data={data} />
        <PageRules data={data} onPage={onPage} />
      </Rules>
      <Rules title={ctx.text('seeds.title')}>
        <SeedRules data={data} />
      </Rules>
      {onPage.filter((id) => !isSeed(id)).map(section)}
      <Heading>{ctx.text('seeds.title')}</Heading>
      {onPage.filter(isSeed).map(section)}
      <Section anchor="alchemy-pot" title={levelText('Level.alchemyName')}>
        <Intro picture={alchemyPot()} planks />
        <p>
          {ctx.text('seeds.alchemy', { ...names(), random: percent(data.plants.randomPotion) })}
        </p>
      </Section>
    </>
  );
}
