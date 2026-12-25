// 角色页上给任务的四个角色：幽灵、老杖匠、铁匠、小恶魔。各写在哪几层出现、要什么、给什么。

import { Challenges } from '@content/Challenges';
import type { JSX } from '@solidjs/web';
import { at } from '@shared/at';
import { EntryLink, PageLink } from '../components/links';
import { joined, List, Names } from '../components/List';
import { ltr, percent, signed } from '../components/numbers';
import { Heading } from '../components/sections';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import type { Characters } from './parts';

// 任务角色在哪几层出现：各层概率相同，一句话说完。
function FloorLine(props: {
  floors: readonly { readonly depth: number; readonly chance: number }[];
}) {
  const ctx = usePage();
  const { floors } = props;
  const chances = new Set(floors.map((row) => row.chance));
  const [chance] = chances;
  if (chances.size !== 1 || chance === undefined) {
    throw new Error('各层出现的概率不一样了，这句话要改。');
  }
  return (
    <p>
      {ctx.text('floorsOnce', { chance: percent(chance) })}
      <Names
        items={floors.map((row) => (
          <EntryLink id={`floors.${row.depth}`}>{row.depth}</EntryLink>
        ))}
      />
    </p>
  );
}

// 整局统计出来的比例只写整数百分比。
export const rough = (p: number): JSX.Element => percent(Math.round(p * 100) / 100);

function LinkList(props: { ids: readonly EntryId[] }) {
  return (
    <List
      items={props.ids.map((id) => (
        <EntryLink id={id} />
      ))}
    />
  );
}

// 奖励可能是哪几种装备，和各自的概率。
function TypeList(props: { rows: readonly { key: string; chance: number }[] }) {
  return (
    <List items={props.rows.map((row) => [<EntryLink id={row.key} />, ' ', rough(row.chance)])} />
  );
}

// 武器和护甲的强化等级按同一条规则掷，两者不一样时下面那句话就不成立了。
function sameLevels(data: Characters['actors.mobs.npcs.Ghost']) {
  if (JSON.stringify(data.weaponLevels) !== JSON.stringify(data.armorLevels)) {
    throw new Error('幽灵的武器和护甲等级概率不一样了。');
  }
  return data.weaponLevels;
}

export function Ghost(props: { data: Characters['actors.mobs.npcs.Ghost'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <FloorLine floors={data.floors} />
      <Heading>{ctx.text('quest')}</Heading>
      <p>{ctx.text('ghostKinds', { chance: percent(data.questChance) })}</p>
      <List
        items={[
          ctx.text('ghostRose', {
            item: <EntryLink id="items.quest.DriedRose" />,
            chance: percent(data.roseFirstChance),
            max: data.roseKillsMax,
          }),
          ctx.text('ghostRat', {
            item: <EntryLink id="items.quest.RatSkull" />,
            rat: <EntryLink id="actors.mobs.FetidRat" />,
          }),
          ctx.text('ghostCurse', {
            curse: <EntryLink id="actors.mobs.CursePersonification" />,
          }),
        ]}
      />
      <Heading>{ctx.text('reward')}</Heading>
      <p>{ctx.text('ghostReward')}</p>
      <p>
        {ctx.text('ghostEnchant', {
          weapon: rough(data.enchantedChance),
          armor: rough(data.inscribedChance),
        })}
      </p>
      <p>
        {ctx.text('ghostNoArmor', {
          challenge: at(Challenges.NAMES, Challenges.MASKS.indexOf(Challenges.NO_ARMOR)),
        })}
      </p>
      <p>
        {ctx.text('ghostLevels')}{' '}
        {joined(
          sameLevels(data).map((row) => [signed(row.key), ' ', percent(row.chance)]),
          ' · ',
        )}
      </p>
      <p>
        {ctx.text('ghostOdds', {
          potion: <EntryLink id="items.potions.PotionOfStrength" />,
          runs: data.runs,
        })}
      </p>
      <TypeList rows={data.weaponTypes} />
      <TypeList rows={data.armorTypes} />
    </>
  );
}

const levelChances = (rows: readonly { level: number; chance: number }[]): JSX.Element =>
  joined(
    rows.map((row) => [ltr(`+${row.level}`), ' ', percent(row.chance)]),
    ' · ',
  );

function wmItem(type: string): JSX.Element {
  switch (type) {
    case 'BERRY':
      return <EntryLink id="plants.Rotberry.Seed" />;
    case 'DUST':
      return <EntryLink id="items.quest.CorpseDust" />;
    case 'FISH':
      return <EntryLink id="items.quest.PhantomFish" />;
    default:
      throw new Error(`老杖匠没有 ${type} 这种任务。`);
  }
}

export function Wandmaker(props: { data: Characters['actors.mobs.npcs.Wandmaker'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <FloorLine floors={data.floors} />
      <Heading>{ctx.text('quest')}</Heading>
      <p>{ctx.text('wmKinds', { chance: percent(data.questChance) })}</p>
      <List
        items={[
          ctx.text('wmBerry', { item: <EntryLink id="plants.Rotberry.Seed" /> }),
          ctx.text('wmDust', { item: <EntryLink id="items.quest.CorpseDust" /> }),
          ctx.text('wmFish', {
            item: <EntryLink id="items.quest.PhantomFish" />,
            limit: data.fishWaterLimit,
          }),
        ]}
      />
      <p>{ctx.text('wmShares')}</p>
      <List items={data.types.map((row) => [wmItem(row.key), ' ', rough(row.chance)])} />
      <Heading>{ctx.text('reward')}</Heading>
      <p>{ctx.text('wmReward')}</p>
      <p>
        {ctx.text('wandLevels')} {levelChances(data.levels)}
      </p>
      <p>{ctx.text('wmBattle')}</p>
      <LinkList ids={data.battle} />
      <p>{ctx.text('wmOther')}</p>
      <LinkList ids={data.other} />
    </>
  );
}

export function Blacksmith(props: { data: Characters['actors.mobs.npcs.Blacksmith'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <FloorLine floors={data.floors} />
      <p>{ctx.text('bsRoom')}</p>
      <Heading>{ctx.text('quest')}</Heading>
      <p>
        {ctx.text('bsKinds', {
          chance: percent(data.questChance),
          pickaxe: <EntryLink id="items.quest.Pickaxe" />,
        })}
      </p>
      <List
        items={[
          ctx.text('bsGold', { n: data.gold, item: <EntryLink id="items.quest.DarkGold" /> }),
          ctx.text('bsMine', {
            turns: data.mining.turns,
            hunger: data.mining.hunger,
            page: <PageLink page="mechanics/hunger" />,
          }),
          ctx.text('bsBlood', { bat: <EntryLink id="actors.mobs.Bat" /> }),
        ]}
      />
      <Heading>{ctx.text('reward')}</Heading>
      <p>{ctx.text('bsReward', { turns: data.reforgeTurns })}</p>
    </>
  );
}

function ringChance(rings: readonly { readonly chance: number }[]): number {
  const chances = new Set(rings.map((drop) => drop.chance));
  const [chance] = chances;
  if (chances.size !== 1 || chance === undefined) {
    throw new Error('各种戒指的概率不一样了，这句话要改。');
  }
  return chance;
}

export function Imp(props: { data: Characters['actors.mobs.npcs.Imp']; shopFloor: number }) {
  const ctx = usePage();
  const { data, shopFloor } = props;
  const token = <EntryLink id="items.quest.DwarfToken" />;
  const rings = ctx.shared.drops.filter((drop) => drop.source === 'actors.mobs.npcs.Imp');
  return (
    <>
      <FloorLine floors={data.floors} />
      <Heading>{ctx.text('quest')}</Heading>
      <p>{ctx.text('impKinds', { chance: percent(data.questChance) })}</p>
      <List
        items={[
          ctx.text('impGolems', { n: data.golemTokens, item: token }),
          ctx.text('impMonks', { n: data.monkTokens, item: token }),
          ctx.text('impTake', { n: data.tokensTaken, price: data.tokenPrice }),
        ]}
      />
      <Heading>{ctx.text('reward')}</Heading>
      <p>{ctx.text('impReward', { chance: percent(ringChance(rings)) })}</p>
      <p>
        {joined(
          rings.map((drop) => <EntryLink id={drop.item} />),
          ' · ',
        )}
      </p>
      <p>
        {ctx.text('ringLevels')} {levelChances(data.ringLevels)}
      </p>
      <p>{ctx.common('shopFloor21')}</p>
      <p>
        {ctx.text('impShop', {
          shop: <EntryLink id={`floors.${shopFloor}`}>{ctx.text('shopLink')}</EntryLink>,
        })}
      </p>
    </>
  );
}
