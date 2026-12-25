// 药水页。颜色每局随机分配，所以条目没有自己的图，全部外观列在页首。

import { t as contentText } from '@content/i18n';
import type { JSX } from '@solidjs/web';
import { Description } from '../components/Intro';
import { EntryLink, StatusLink } from '../components/links';
import { EntryLinks, Names } from '../components/List';
import { percent, range } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Table } from '../components/Table';
import { itemOf } from '../core/game';
import { type PageInfo, usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { POTION_IDS } from './potions';
import {
  alchemyPot,
  type Data,
  LAB_FLOORS,
  Looks,
  P,
  PriceLine,
  Sources,
  transmutationWell,
} from './Sources';

type PotionData = Data['potions'][string];

const SHOPKEEPER = 'actors.mobs.npcs.Shopkeeper';

interface Effects {
  readonly drink: JSX.Element;
  readonly thrown: JSX.Element;
}

interface PotionWriter {
  readonly data: Data;
  readonly ctx: PageInfo;
  readonly potion: PotionData;
}

// 扔出去没有效果的几种，扔的说明在通用规则里。
const helpful = (drink: JSX.Element): Effects => ({ drink, thrown: false });

function gets({ ctx, potion }: PotionWriter, name: string): JSX.Element {
  const turns = potion.drink.buffs.find((one) => one.id === `actors.buffs.${name}`)?.turns ?? 0;
  return <p>{ctx.text('buffDrink', { effect: <StatusLink name={name} />, turns })}</p>;
}

const gas = (ctx: PageInfo, cloud: { turns: number; tiles: number }): JSX.Element => (
  <p>{ctx.text('gasSpread', { tiles: cloud.tiles, turns: cloud.turns })}</p>
);

// 在脚下摔碎和扔出去一样的几种，这一条和店主的反应在通用规则里。
const broken = (body: JSX.Element): Effects => ({ drink: false, thrown: body });

/** 免疫和伤害打折的名单，空的不写。 */
function Protection(props: {
  cloud: { readonly immune?: readonly EntryId[]; readonly resists?: readonly EntryId[] };
}) {
  const ctx = usePage();
  const { immune = [], resists = [] } = props.cloud;
  return (
    <>
      {immune.length > 0 && <p>{ctx.text('unaffected', { list: <EntryLinks ids={immune} /> })}</p>}
      {resists.length > 0 && <p>{ctx.text('resisted', { list: <EntryLinks ids={resists} /> })}</p>}
    </>
  );
}

function toxic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.toxic;
  const head = (cloud.damage[0]?.rows ?? []).map((row) => ctx.text('maxHealth', { n: row.health }));
  return broken([
    gas(ctx, cloud),
    <p>{ctx.text('toxicHurts')}</p>,
    <Table
      head={[ctx.common('depth'), ...head]}
      rows={cloud.damage.map(({ depth, rows }) => [
        depth,
        ...rows.map((row) => range(row.damage.min, row.damage.max)),
      ])}
    />,
    <Protection cloud={cloud} />,
  ]);
}

function paralytic(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const cloud = data.effects.paralytic;
  return broken([
    gas(ctx, cloud),
    <p>
      {ctx.text('paralyses', { effect: <StatusLink name="Paralysis" />, turns: cloud.paralysis })}
    </p>,
    <p>{ctx.common('elementsShorten')}</p>,
    <Protection cloud={cloud} />,
  ]);
}

function flame(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const { turns, damage } = data.effects.flame.burning;
  return broken([
    <p>{ctx.text('flameBreaks', { turns: data.effects.flame.turns })}</p>,
    <p>
      {ctx.text('burningDoes', {
        effect: <StatusLink name="Burning" />,
        damage: range(damage.min, damage.max),
        turns: turns ?? 0,
      })}
    </p>,
    <Protection cloud={data.effects.flame} />,
  ]);
}

function frost(writer: PotionWriter): Effects {
  const { data, ctx } = writer;
  const { reach, turns } = data.effects.frost;
  return broken([
    <p>{ctx.text('frostBreaks', { reach })}</p>,
    <p>
      {ctx.text('frozenDoes', {
        effect: <StatusLink name="Frost" />,
        turns: range(turns.min, turns.max),
      })}
    </p>,
    <p>{ctx.common('elementsShorten')}</p>,
    <Protection cloud={data.effects.frost} />,
    <p>
      {ctx.text('frozenElemental', {
        elemental: <EntryLink id="actors.mobs.Elemental" />,
        damage: range(data.effects.frost.elemental.min, data.effects.frost.elemental.max),
      })}
    </p>,
  ]);
}

/** 喝下和扔出各发生什么，按类名里 PotionOf 后面的部分找。 */
const POTIONS: Readonly<Record<string, (writer: PotionWriter) => Effects>> = {
  Healing: (writer) =>
    helpful(
      <p>
        {writer.ctx.text('healDrink', {
          effects: <EntryLinks ids={writer.potion.drink.cured} />,
        })}
      </p>,
    ),
  Experience: (writer) =>
    helpful(<p>{writer.ctx.text('expDrink', { n: writer.potion.drink.levels })}</p>),
  Strength: (writer) =>
    helpful(<p>{writer.ctx.text('strengthDrink', { n: writer.potion.drink.strength })}</p>),
  Might: (writer) =>
    helpful(
      <p>
        {writer.ctx.text('mightDrink', {
          str: writer.potion.drink.strength,
          hp: writer.potion.drink.maxHealth,
        })}
      </p>,
    ),
  Invisibility: (writer) =>
    helpful([gets(writer, 'Invisibility'), <p>{writer.ctx.text('invisibilityEnds')}</p>]),
  Levitation: (writer) => helpful(gets(writer, 'Levitation')),
  MindVision: (writer) => helpful(gets(writer, 'MindVision')),
  ToxicGas: toxic,
  ParalyticGas: paralytic,
  LiquidFlame: flame,
  Frost: frost,
  Purity: (writer) => ({
    drink: [
      gets(writer, 'GasesImmunity'),
      <p>
        {writer.ctx.text('immunityBlocks', {
          list: <EntryLinks ids={['actors.buffs.Paralysis', 'actors.buffs.Vertigo']} />,
          gas: <EntryLink id={`${P}ToxicGas`} />,
        })}
      </p>,
      <p>{writer.ctx.common('timerRestarts')}</p>,
    ],
    thrown: (
      <p>
        {writer.ctx.text('purityClears', {
          reach: writer.data.effects.purity.reach,
          toxic: <EntryLink id={`${P}ToxicGas`} />,
          paralytic: <EntryLink id={`${P}ParalyticGas`} />,
        })}
      </p>
    ),
  }),
};

// 喝下去和扔出去各会怎样。
function DrinkAndThrow(props: { data: Data; id: EntryId; potion: PotionData }) {
  const ctx = usePage();
  const { data, id, potion } = props;
  const write = POTIONS[id.slice(P.length)];
  if (write === undefined) {
    throw new Error(`不知道怎样写 ${id}。`);
  }
  const { drink, thrown } = write({ data, ctx, potion });
  return (
    <>
      {drink !== false && (
        <>
          <Heading>{ctx.text('drinking')}</Heading>
          {drink}
        </>
      )}
      {thrown !== false && (
        <>
          <Heading>{ctx.text('throwing')}</Heading>
          {thrown}
        </>
      )}
    </>
  );
}

function PotionEntry(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
  const potion = data.potions[id];
  if (potion === undefined) {
    throw new Error(`没有 ${id} 的数据。`);
  }
  return (
    <Entry id={id}>
      <Description>{itemOf(id).desc()}</Description>
      <DrinkAndThrow data={data} id={id} potion={potion} />
      <Sources data={data} id={id} />
      {id === `${P}Healing` && (
        <p>{ctx.text('noHealing', { challenge: contentText('Challenges.noHealing') })}</p>
      )}
      <PriceLine price={potion} />
    </Entry>
  );
}

/** 某种条件的药剂，写成一串链接。 */
function potionsThat(data: Data, pick: (one: PotionData) => boolean): JSX.Element {
  return (
    <EntryLinks
      ids={POTION_IDS.filter((id) => {
        const potion = data.potions[id];
        return potion !== undefined && pick(potion);
      })}
    />
  );
}

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** 喝下没认出的药剂有害处的几种和各占多少。 */
function PotionRisk(props: { data: Data }) {
  const ctx = usePage();
  const share = (id: EntryId) => props.data.potions[id]?.chance ?? 0;
  const harmful = (
    [
      ['riskToxic', 'ToxicGas'],
      ['riskParalytic', 'ParalyticGas'],
      ['riskFlame', 'LiquidFlame'],
      ['riskFrost', 'Frost'],
    ] as const
  ).map(([key, name]) => [key, `${P}${name}`] as const);
  const rows = harmful.map(([key, id]) => [
    ctx.text(key, { potion: <EntryLink id={id} /> }),
    percent(share(id)),
  ]);
  const safe = 1 - sum(harmful.map(([, id]) => share(id)));
  return (
    <>
      <Table
        head={[ctx.text('riskWhat'), ctx.text('riskShare')]}
        rows={[...rows, [ctx.text('riskSafe'), percent(safe)]]}
      />
      <p>{ctx.text('potionRiskNote', { strength: <EntryLink id={`${P}Strength`} /> })}</p>
    </>
  );
}

function PotionRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  // 喝下等于在脚下摔碎的几种：扔出去伤得到生物的。
  const breaks = potionsThat(data, (one) => one.affects);
  const quiet = (
    <EntryLinks
      ids={POTION_IDS.filter((id) => data.potions[id]?.affects === false && id !== `${P}Purity`)}
    />
  );
  return (
    <>
      <p>{ctx.common('pickupNote')}</p>
      <p>{ctx.text('ordinaryFloors')}</p>
      <p>
        {ctx.text('labFloors', {
          room: <EntryLink id="rooms.LABORATORY" />,
          floors: <Names items={LAB_FLOORS} />,
        })}
      </p>
      <p>{ctx.text('potionRandom')}</p>
      <Looks page="potions" />
      <p>{ctx.text('potionThrowRule')}</p>
      <p>{ctx.text('noEffectThrown', { list: quiet })}</p>
      <p>{ctx.text('asDrunk', { list: breaks })}</p>
      <p>
        {ctx.text('breaksInSight', {
          list: potionsThat(data, (one) => one.thrown.identifiedByThrow),
        })}
      </p>
      <p>
        {ctx.text('potionShopkeeper', {
          shopkeeper: <EntryLink id={SHOPKEEPER} />,
          list: potionsThat(data, (one) => one.shopkeeperLeaves),
        })}
      </p>
      <p>
        {ctx.text('gasesCancel', {
          toxic: <EntryLink id={`${P}ToxicGas`} />,
          paralytic: <EntryLink id={`${P}ParalyticGas`} />,
        })}
      </p>
      <p>
        {ctx.text('potionAsk', {
          harmful: potionsThat(data, (one) => one.asksBeforeDrink),
          helpful: potionsThat(data, (one) => one.asksBeforeThrow),
        })}
      </p>
      <p>
        {ctx.text('potionWell', {
          well: transmutationWell(),
          strength: <EntryLink id={`${P}Strength`} />,
          might: <EntryLink id={`${P}Might`} />,
        })}
      </p>
      <p>{ctx.text('brewMore', { n: data.alchemy.seeds, pot: alchemyPot() })}</p>
      {data.floors.discarding.map((depth) => (
        <p>{ctx.text('lost', { depth })}</p>
      ))}
      <p>{ctx.text('shopRandomPotions', { n: data.shop.potions.random })}</p>
      <p>{ctx.common('shopFloor21')}</p>
      <p>
        {ctx.text('laboratory', {
          room: <EntryLink id="rooms.LABORATORY" />,
          n: range(data.rooms.laboratory.min, data.rooms.laboratory.max),
        })}
      </p>
      <p>{ctx.text('potionUnknownPrice')}</p>
      <PriceLine price={data.unknown.potion} />
    </>
  );
}

export function PotionsPage(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <Rules title={ctx.text('potionRiskTitle')}>
        <PotionRisk data={data} />
      </Rules>
      <Rules title={ctx.text('potionRulesTitle')}>
        <PotionRules data={data} />
      </Rules>
      {POTION_IDS.map((id) => (
        <PotionEntry data={data} id={id} />
      ))}
    </>
  );
}
