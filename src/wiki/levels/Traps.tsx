// 楼层页讲陷阱、深渊和高草的一节。

import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { marksOf, Names } from '../components/List';
import { percent, span } from '../components/numbers';
import { Heading } from '../components/sections';
import { Table } from '../components/Table';
import { type PageInfo, usePage } from '../core/page-context';
import { TERRAIN_ANCHORS } from '../core/terrain-anchors';
import type { LevelsData as Data } from './collect';
import { spans } from './parts';
import { storedStatistics } from './statistics';

// 第三项是小节的锚点，发布以后不改。
const TRAPS = [
  ['ToxicTrap', Terrain.TOXIC_TRAP, TERRAIN_ANCHORS.TOXIC_TRAP],
  ['FireTrap', Terrain.FIRE_TRAP, TERRAIN_ANCHORS.FIRE_TRAP],
  ['ParalyticTrap', Terrain.PARALYTIC_TRAP, TERRAIN_ANCHORS.PARALYTIC_TRAP],
  ['PoisonTrap', Terrain.POISON_TRAP, TERRAIN_ANCHORS.POISON_TRAP],
  ['AlarmTrap', Terrain.ALARM_TRAP, TERRAIN_ANCHORS.ALARM_TRAP],
  ['LightningTrap', Terrain.LIGHTNING_TRAP, TERRAIN_ANCHORS.LIGHTNING_TRAP],
  ['GrippingTrap', Terrain.GRIPPING_TRAP, TERRAIN_ANCHORS.GRIPPING_TRAP],
  ['SummoningTrap', Terrain.SUMMONING_TRAP, TERRAIN_ANCHORS.SUMMONING_TRAP],
] as const;

function trapDetails(data: Data, ctx: PageInfo, name: (typeof TRAPS)[number][0]): JSX.Element {
  const { traps } = data;
  switch (name) {
    case 'FireTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.FireTrap'].turns });
    case 'ParalyticTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.ParalyticTrap'].turns });
    case 'LightningTrap': {
      const { share } = traps['traps.LightningTrap'];
      return ctx.text(`trap.${name}`, {
        share: (
          <>
            {percent(Math.round(share.min * 100) / 100)}–
            {percent(Math.round(share.max * 100) / 100)}
          </>
        ),
      });
    }
    case 'GrippingTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.GrippingTrap'].cripple });
    case 'SummoningTrap': {
      const counts = traps['traps.SummoningTrap'].counts.toSorted((a, b) => a.count - b.count);
      return ctx.text(`trap.${name}`, {
        counts: (
          <Names
            items={counts.map((row) =>
              ctx.text('summonOne', { count: row.count, chance: percent(row.chance) }),
            )}
          />
        ),
      });
    }
    case 'ToxicTrap':
    case 'PoisonTrap':
    case 'AlarmTrap':
      return ctx.text(`trap.${name}`);
  }
}

// 随层数变的三种效果并成一张表。
function TrapTable(props: { data: Data }) {
  const ctx = usePage();
  const { traps } = props.data;
  const level = new SewerLevel();
  return (
    <Table
      head={[
        ctx.common('depth'),
        level.tileName(Terrain.TOXIC_TRAP),
        level.tileName(Terrain.POISON_TRAP),
        level.tileName(Terrain.GRIPPING_TRAP),
      ]}
      rows={traps['traps.ToxicTrap'].byDepth.map((row, i) => {
        const poison = traps['traps.PoisonTrap'].byDepth[i];
        const gripping = traps['traps.GrippingTrap'].byDepth[i];
        return [
          row.depth,
          span(row.damage),
          poison !== undefined && span(poison.turns),
          gripping !== undefined && span(gripping.bleeding),
        ];
      })}
    />
  );
}

/** 楼层页末尾讲陷阱、深渊和高草的一节。 */
export function TrapSection(props: { data: Data }) {
  const ctx = usePage();
  const level = new SewerLevel();
  const { share } = props.data.features['features.chasm'];
  const grass = props.data.features['features.highGrass'];
  const { traps } = storedStatistics();
  return (
    <div>
      <Heading anchor="traps">{ctx.text('traps')}</Heading>
      <p>{ctx.text('trapsIntro')}</p>
      {TRAPS.map(([name, terrain, anchor]) => {
        const depths = traps.filter((one) => one.trap === name).map((one) => one.depth);
        return (
          <>
            <Heading anchor={anchor} depth={1}>
              {level.tileName(terrain)}
            </Heading>
            <p>{trapDetails(props.data, ctx, name)}</p>
            {depths.length > 0 && (
              <p>
                {ctx.text('trapFloors', { floors: spans(depths, marksOf(ctx.language).comma) })}
              </p>
            )}
          </>
        );
      })}
      <p>{ctx.text('gasNote')}</p>
      <TrapTable data={props.data} />
      <Heading anchor={TERRAIN_ANCHORS.CHASM} depth={1}>
        {level.tileName(Terrain.CHASM)}
      </Heading>
      <p>
        {ctx.text('chasm', {
          share: (
            <>
              {percent(share.min)}–{percent(share.max)}
            </>
          ),
        })}
      </p>
      <Heading anchor={TERRAIN_ANCHORS.HIGH_GRASS} depth={1}>
        {level.tileName(Terrain.HIGH_GRASS)}
      </Heading>
      <p>
        {ctx.text('highGrass', {
          seed: percent(grass.seed),
          dew: percent(grass.dew),
          ring: <EntryLink id="items.rings.RingOfHerbalism" />,
        })}
      </p>
    </div>
  );
}
