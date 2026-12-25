// 首领页。名字和说明向游戏对象取，数值来自取数结果。

import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { joined, List } from '../components/List';
import { percent, range, span } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { ANCHORS } from '../core/anchors';
import { type PageInfo, usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { BOSS_IDS, type BossId } from './bosses';
import { type Data, Portrait } from './parts';

function Drops(props: { source: EntryId }) {
  const ctx = usePage();
  const drops = ctx.shared.drops.filter((drop) => drop.source === props.source);
  return (
    drops.length > 0 && (
      <>
        <Heading>{ctx.common('drops')}</Heading>
        <List
          items={drops.map((drop) => [
            <EntryLink id={drop.item} />,
            ' ',
            percent(drop.chance),
            drop.condition !== null && [' ', <small>{ctx.textFrom(drop.condition)}</small>],
          ])}
        />
      </>
    )
  );
}

// 抗性和免疫表里的类：有条目的链到条目，毒气和催眠没有条目。
function sourceName(id: string, ctx: PageInfo): JSX.Element {
  if (ANCHORS[id] !== undefined) {
    return <EntryLink id={id} />;
  }
  if (id === 'actors.blobs.ToxicGas') {
    return ctx.text('toxicGas');
  }
  if (id === 'actors.buffs.Sleep') {
    return ctx.text('sleep');
  }
  throw new Error(`${id} 没有名字。`);
}

function BossFacts(props: { id: BossId; data: Data }) {
  const ctx = usePage();
  const stats = props.data.bosses.stats[props.id];
  const rows: [JSX.Element, JSX.Element][] = [
    [ctx.common('depth'), <EntryLink id={`floors.${stats.depth}`}>{stats.depth}</EntryLink>],
    [ctx.common('health'), stats.health],
    [ctx.common('experience'), stats.experience],
  ];
  if (stats.armorMax > 0) {
    rows.push([ctx.common('armor'), ctx.common('blocked', { min: 0, max: stats.armorMax })]);
  }
  if (stats.damage !== null && stats.hitsYou !== null) {
    rows.push(
      [ctx.common('damage'), span(stats.damage)],
      [ctx.common('hitsYou'), percent(stats.hitsYou)],
    );
  }
  rows.push([ctx.common('youHit'), percent(stats.youHit)]);
  const names = (ids: readonly string[]): JSX.Element =>
    joined(
      ids.map((one) => sourceName(one, ctx)),
      ' · ',
    );
  if (stats.resists.length > 0) {
    rows.push([ctx.text('resists'), names(stats.resists)]);
  }
  if (stats.immune.length > 0) {
    rows.push([ctx.text('immune'), names(stats.immune)]);
  }
  return <Facts rows={rows} />;
}

function BossNotes(props: { id: BossId; data: Data }) {
  const ctx = usePage();
  const { id } = props;
  const { special } = props.data.bosses;
  switch (id) {
    case 'actors.mobs.Goo': {
      const goo = special[id];
      return (
        <List
          items={[
            ctx.text('gooArena'),
            ctx.text('gooWater', { healing: goo.healing }),
            ctx.text('gooOoze', {
              chance: percent(goo.ooze.chance),
              effect: <EntryLink id="actors.buffs.Ooze" />,
            }),
            ctx.text('gooPump', { chance: percent(goo.pumpChance), turns: goo.pumpTurns }),
            ctx.text('gooBlow', {
              damage: span(goo.pumpedDamage),
              adjacent: percent(goo.pumpedHit),
              leap: percent(goo.jumpHit),
            }),
            ctx.text('gooCancel'),
          ]}
        />
      );
    }
    case 'actors.mobs.Tengu':
      return (
        <List
          items={[
            ctx.text('tenguArena'),
            ctx.text('tenguRange'),
            ctx.text('tenguJump', { n: special[id].attacksBeforeJump }),
            ctx.text('tenguTraps'),
          ]}
        />
      );
    case 'actors.mobs.DM300':
      return (
        <List
          items={[
            ctx.text('dmArena'),
            ctx.text('dmGas'),
            ctx.text('dmRocks', {
              chance: percent(special[id].rockChance),
              turns: special[id].rockTurns,
            }),
            ctx.text('dmRepair'),
            ctx.text('dmStay'),
          ]}
        />
      );
    case 'actors.mobs.King':
      return (
        <>
          <List
            items={[
              ctx.text('kingArena'),
              ctx.text('kingSummon'),
              ctx.text('kingBlock'),
              ctx.text('kingArmy'),
              ctx.text('kingAfter'),
            ]}
          />
          <Table
            head={[ctx.common('health'), ctx.text('army')]}
            rows={special[id].army.map((row) => [range(row.from, row.to), row.count])}
          />
        </>
      );
    case 'actors.mobs.King.Undead': {
      const { paralysis } = special[id];
      return (
        <List
          items={[
            ctx.text('undeadStun', {
              chance: percent(paralysis.chance),
              turns: paralysis.turns ?? 0,
            }),
          ]}
        />
      );
    }
    case 'actors.mobs.Yog':
      return (
        <>
          <List
            items={[
              ctx.text('yogArena'),
              ctx.text('yogStill'),
              ctx.text('yogLarva', { larva: <EntryLink id="actors.mobs.Yog.Larva" /> }),
              ctx.text('yogShare'),
            ]}
          />
          <Table
            head={[ctx.text('fistsAlive'), ctx.text('damageTaken')]}
            rows={special[id].damageShare.map((row) => [row.fists, percent(row.share)])}
          />
          <List
            items={[
              ctx.text('yogReload', {
                reloaded: percent(special[id].reloadedShare),
                after: percent(special[id].damageShare[0]?.share ?? 0),
              }),
              ctx.text('yogAssassin', {
                assassin: HeroSubClass.title(HeroSubClass.ASSASSIN),
                page: <PageLink page="mechanics/combat" />,
              }),
            ]}
          />
        </>
      );
    case 'actors.mobs.Yog.RottingFist': {
      const fist = special[id];
      return (
        <List
          items={[
            ctx.text('gooOoze', {
              chance: percent(fist.ooze.chance),
              effect: <EntryLink id="actors.buffs.Ooze" />,
            }),
            ctx.text('fistWater', { healing: fist.healing }),
          ]}
        />
      );
    }
    case 'actors.mobs.Yog.BurningFist':
      return (
        <List
          items={[
            ctx.text('fistFire'),
            ctx.text('fistRanged', { chance: percent(special[id].rangedHit) }),
            ctx.text('noArmorReduce'),
          ]}
        />
      );
    case 'actors.mobs.Yog.Larva':
      return <List items={[ctx.text('larvaBorn', { yog: <EntryLink id="actors.mobs.Yog" /> })]} />;
  }
}

export function BossPage(props: { data: Data }) {
  const ctx = usePage();
  return (
    <>
      <Rules title={ctx.text('generalRules')}>
        <p>{ctx.text('bossHitNote')}</p>
        <p>{ctx.text('resistNote')}</p>
        <p>{ctx.text('wipeNote')}</p>
      </Rules>
      {BOSS_IDS.map((id) => (
        <Entry id={id}>
          {/* 两只拳头和幼虫的说明和尤格的是同一段。 */}
          <Portrait id={id} described={!id.startsWith('actors.mobs.Yog.')} />
          <BossFacts id={id} data={props.data} />
          <Heading>{ctx.text('special')}</Heading>
          <BossNotes id={id} data={props.data} />
          <Drops source={id} />
        </Entry>
      ))}
    </>
  );
}
