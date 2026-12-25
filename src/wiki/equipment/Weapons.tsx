// 武器页的正文。

import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { joined, List } from '../components/List';
import { ltr, percent, signed, span } from '../components/numbers';
import { Overview, type OverviewRow } from '../components/Overview';
import { Entry, Heading } from '../components/sections';
import { ItemSprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { MELEE_IDS, MISSILE_IDS } from './collect';
import { type Data, Durability, ItemIntro, LevelChances, must, StatusLink, upToTop } from './parts';
import { PageTop, Sources } from './Sources';

type WeaponRow = Data['melee'][string]['levels'][number];
type Missile = Data['missiles'][string];

// 各强化等级的数。没有卖价的不列价格，不会磨损的不列能用几次。
function LevelTable(props: { rows: readonly WeaponRow[]; wears: boolean }) {
  const ctx = usePage();
  const priced = props.rows.some(({ price }) => price > 0);
  const shown = (cells: readonly JSX.Element[]) => cells.filter((cell) => cell !== false);
  return (
    <Table
      head={shown([
        ctx.common('level'),
        ctx.text('strengthNeed'),
        ctx.common('damage'),
        props.wears && ctx.text('hits'),
        priced && ctx.common('price'),
      ])}
      rows={upToTop(props.rows).map((row) =>
        shown([
          signed(row.level),
          row.strength,
          span(row.damage),
          props.wears && (row.durability ?? '—'),
          priced && row.price,
        ]),
      )}
    />
  );
}

function Melee(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const weapon = must(props.data.melee[props.id]);
  return (
    <Entry id={props.id}>
      <ItemIntro id={props.id} />
      <Table
        rows={[
          [ctx.text('strengthNeed'), weapon.strength],
          [ctx.text('accuracy'), percent(weapon.accuracy)],
          [ctx.text('attackTime'), ltr(weapon.attackTime)],
        ]}
      />
      <LevelTable rows={weapon.levels} wears={false} />
      <Sources data={props.data} id={props.id} />
    </Entry>
  );
}

// 投掷武器命中时挂给敌人的状态和回合数。流血的强度等于伤害，没有回合数。
function statusesOf(weapon: Missile): { name: string; turns: number | null }[] {
  const { paralysis, cripple, burning, bleedingEqualsDamage } = weapon;
  return [
    ...(paralysis === null ? [] : [{ name: 'Paralysis', turns: paralysis }]),
    ...(cripple === null ? [] : [{ name: 'Cripple', turns: cripple }]),
    ...(burning === null ? [] : [{ name: 'Burning', turns: burning }]),
    ...(bleedingEqualsDamage === null ? [] : [{ name: 'Bleeding', turns: null }]),
  ];
}

function Thrown(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const weapon = must(props.data.missiles[props.id]);
  const effects = statusesOf(weapon).map(({ name, turns }) => {
    const status = <StatusLink name={name} />;
    return turns === null ? ctx.text('bleeds', { status }) : ctx.text('lasts', { status, turns });
  });
  const rows: JSX.Element[][] = [
    [ctx.text('strengthNeed'), weapon.strength],
    [ctx.common('damage'), span(weapon.damage)],
    [ctx.text('throwTime'), ltr(weapon.attackTime)],
  ];
  if (effects.length > 0) {
    rows.push([ctx.text('onHit'), joined(effects, ' ')]);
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
  return (
    <Entry id={props.id}>
      <ItemIntro id={props.id} />
      <Table rows={rows} />
      {weapon.levels !== null && <LevelTable rows={weapon.levels} wears />}
      <Sources data={props.data} id={props.id} />
    </Entry>
  );
}

function StrengthRules(props: { rule: Data['rules']['weapon'] }) {
  const ctx = usePage();
  const { rule } = props;
  return (
    <>
      <Heading>{ctx.text('strengthTitle')}</Heading>
      <p>{ctx.text('weaponShort')}</p>
      <Table
        head={[ctx.text('missing'), ctx.text('accuracy'), ctx.text('timeFactor')]}
        rows={rule.shortOfStrength.map((row) => [
          row.missing,
          percent(row.accuracy),
          percent(row.attackTime),
        ])}
      />
      <p>{ctx.text('weaponSpare')}</p>
      <Table
        head={[ctx.text('spare'), ctx.text('extraDamage')]}
        rows={rule.excessDamage.map((row) => [row.spare, span({ min: 0, max: row.melee.max })])}
      />
      <Heading>{ctx.text('thrownTitle')}</Heading>
      <List
        items={[
          ctx.text('thrownLoss'),
          ctx.text('thrownNeed', {
            warrior: rule.warriorThrownNeed,
            huntress: -rule.huntressThrownNeed,
            speed: -rule.huntressThrownSpeedNeed,
          }),
          ctx.text('adjacent', { factor: percent(rule.adjacentAccuracy) }),
          ctx.text('thrownHeld'),
        ]}
      />
    </>
  );
}

function UpgradeRules(props: { rule: Data['rules']['weapon'] }) {
  const ctx = usePage();
  const { rule } = props;
  const scroll = {
    upgrade: <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
    enchant: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
    stone: <EntryLink id="items.Weightstone" />,
    tempering: <EntryLink id="items.weapon.enchantments.Tempering" />,
  };
  return (
    <>
      <Heading>{ctx.text('upgradeTitle')}</Heading>
      <p>{ctx.text('upgradeWeapon')}</p>
      <p>
        {ctx.text('losesEnchantment', {
          page: <PageLink page="mechanics/levelling" anchor="enchantment-loss" />,
        })}
      </p>
      <Heading>{ctx.text('wearTitle')}</Heading>
      <List
        items={[
          ctx.text('wear'),
          ctx.text('brokenEffect'),
          ctx.text('repair', scroll),
          ctx.text('repairEnchant', scroll),
          ctx.text('repairStone', scroll),
          ctx.text('repairTempering', scroll),
        ]}
      />
      <Durability rows={rule.durability} />
      <Heading>{ctx.text('changeTitle')}</Heading>
      <List
        items={[
          ctx.text('stone', {
            stone: scroll.stone,
            time: percent(rule.speedImbue.attackTime),
            accuracy: percent(rule.accuracyImbue.accuracy),
          }),
          ctx.text('reforge', { sword: <EntryLink id="items.weapon.melee.ShortSword" /> }),
          ctx.text('smith', { smith: <EntryLink id="actors.mobs.npcs.Blacksmith" /> }),
        ]}
      />
    </>
  );
}

function FoundRules(props: { data: Data }) {
  const ctx = usePage();
  const rule = props.data.rules.weapon;
  return (
    <>
      <Heading>{ctx.text('foundTitle')}</Heading>
      <List
        items={[
          ctx.text('foundWeapon', { special: percent(Math.round(rule.found.special * 100) / 100) }),
          ctx.text('ratKing', {
            king: <EntryLink id="actors.mobs.npcs.RatKing" />,
            lowest: signed(props.data.rules.ratKingLowest),
          }),
          ctx.text('equipTime', { one: rule.equipTime, swap: rule.swapTime }),
          ctx.text('statueWeapon', { statue: <EntryLink id="actors.mobs.Statue" /> }),
          ctx.text('identifyWeapon', { hits: rule.hitsToIdentify }),
          ctx.text('cursed'),
          ctx.text('shopRule'),
          ctx.text('enchantedPrice', { factor: percent(rule.enchantedPrice) }),
        ]}
      />
      <LevelChances levels={rule.found.levels} />
    </>
  );
}

// 总表第一列：图和名字，链到条目。
function NameCell(props: { id: EntryId }) {
  return (
    <EntryLink id={props.id}>
      <ItemSprite id={props.id} />
      <span>{usePage().title(props.id)}</span>
    </EntryLink>
  );
}

// 页首总表。近战的伤害取没强化过的那一行。
function WeaponOverview(props: {
  data: Data;
  melee: readonly EntryId[];
  thrown: readonly EntryId[];
}) {
  const ctx = usePage();
  const { data, melee, thrown } = props;
  const columns = (...labels: JSX.Element[]) =>
    [ctx.text('weapon'), ctx.text('strengthNeed'), ctx.common('damage'), ...labels].map(
      (label) => ({ label }),
    );
  const meleeRows = melee.map((id): OverviewRow => {
    const weapon = must(data.melee[id]);
    const plain = must(weapon.levels.find(({ level }) => level === 0));
    return {
      name: <NameCell id={id} />,
      cells: [
        weapon.strength,
        span(plain.damage),
        ltr(weapon.attackTime),
        percent(weapon.accuracy),
      ],
    };
  });
  const thrownRows = thrown.map((id): OverviewRow => {
    const weapon = must(data.missiles[id]);
    const statuses = statusesOf(weapon).map(({ name }) => <StatusLink name={name} />);
    return {
      name: <NameCell id={id} />,
      cells: [
        weapon.strength,
        span(weapon.damage),
        ltr(weapon.attackTime),
        statuses.length === 0 ? '—' : joined(statuses, ' · '),
      ],
    };
  });
  return (
    <Overview
      tables={[
        {
          caption: (
            <>
              {ctx.text('meleeTitle')} · {ctx.common('level')} {signed(0)}
            </>
          ),
          columns: columns(ctx.text('attackTime'), ctx.text('accuracy')),
          groups: [{ rows: meleeRows }],
        },
        {
          caption: ctx.text('thrownTitle'),
          columns: columns(ctx.text('throwTime'), ctx.text('onHit')),
          groups: [{ rows: thrownRows }],
        },
      ]}
    />
  );
}

// 按力量需求从低到高；相同的保持原来的次序。
function byStrength(
  ids: readonly EntryId[],
  records: Readonly<Record<string, { readonly strength: number }>>,
): EntryId[] {
  return ids.toSorted((a, b) => must(records[a]).strength - must(records[b]).strength);
}

export function Weapons(props: { data: Data }) {
  const { data } = props;
  const melee = byStrength(MELEE_IDS, data.melee);
  const thrown = byStrength(MISSILE_IDS, data.missiles);
  return (
    <>
      <WeaponOverview data={data} melee={melee} thrown={thrown} />
      <PageTop data={data} ids={[...MELEE_IDS, ...MISSILE_IDS]}>
        <StrengthRules rule={data.rules.weapon} />
        <UpgradeRules rule={data.rules.weapon} />
        <FoundRules data={data} />
      </PageTop>
      {melee.map((id) => (
        <Melee data={data} id={id} />
      ))}
      {thrown.map((id) => (
        <Thrown data={data} id={id} />
      ))}
    </>
  );
}
