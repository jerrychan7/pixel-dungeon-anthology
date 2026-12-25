// 各种护甲刻印在条目里的正文。

import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { percent, span, Turns } from '../components/numbers';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { usePage } from '../core/page-context';
import { ByLevel, Chances, type Data, levelLabel } from './parts';

type GlyphKey = keyof Data['glyphs'];

/** 概率从哪一级起不再提高。 */
function capLevel(rows: readonly { level: number; chance: number }[]): number {
  const top = Math.max(...rows.map(({ chance }) => chance));
  return rows.find(({ chance }) => chance === top)?.level ?? 0;
}

type Fact = readonly [name: JSX.Element, value: JSX.Element];

/** 有自己数值的刻印 → 条目开头数值表里它多出的几项。要在 <Entry> 里面调用。 */
export function glyphFacts(data: Data): Partial<Record<GlyphKey, readonly Fact[]>> {
  const ctx = usePage();
  const affection = data.glyphs['items.armor.glyphs.Affection'];
  const antiEntropy = data.glyphs['items.armor.glyphs.AntiEntropy'];
  return {
    'items.armor.glyphs.Affection': [
      [
        ctx.text('attackerCharmed', { charm: <EntryLink id="actors.buffs.Charm" /> }),
        <Turns n={affection.charm.attacker} />,
      ],
      [
        ctx.text('youCharmed', { charm: <EntryLink id="actors.buffs.Charm" /> }),
        <Turns n={affection.charm.wearer} />,
      ],
    ],
    'items.armor.glyphs.AntiEntropy': [
      [
        ctx.text('attackerFrozen', { freeze: <EntryLink id="actors.buffs.Frost" /> }),
        <Turns n={antiEntropy.freeze} />,
      ],
      [
        ctx.text('youBurn', { burn: <EntryLink id="actors.buffs.Burning" /> }),
        ctx.text('upTo', { turns: <Turns n={antiEntropy.burnTurns} /> }),
      ],
    ],
  };
}

/** 刻印的编号 → 怎样写它的正文。要在 <Entry> 里面调用。 */
export function glyphBodies(data: Data): Record<GlyphKey, () => JSX.Element> {
  const ctx = usePage();
  const affection = data.glyphs['items.armor.glyphs.Affection'];
  const antiEntropy = data.glyphs['items.armor.glyphs.AntiEntropy'];
  const bounce = data.glyphs['items.armor.glyphs.Bounce'];
  const displacement = data.glyphs['items.armor.glyphs.Displacement'];
  const entanglement = data.glyphs['items.armor.glyphs.Entanglement'];
  const metabolism = data.glyphs['items.armor.glyphs.Metabolism'];
  const multiplicity = data.glyphs['items.armor.glyphs.Multiplicity'];
  const potential = data.glyphs['items.armor.glyphs.Potential'];
  const stench = data.glyphs['items.armor.glyphs.Stench'];
  const viscosity = data.glyphs['items.armor.glyphs.Viscosity'];
  return {
    'items.armor.glyphs.Affection': () => (
      <>
        <p>
          {ctx.text('affection', {
            charm: <EntryLink id="actors.buffs.Charm" />,
            level: levelLabel(capLevel(affection.levels)),
          })}
        </p>
        <p>
          {ctx.text('ignoresCharm')} <EntryLinks ids={affection.ignores} />
        </p>
        <p>{ctx.text('pumped', { goo: <EntryLink id="actors.mobs.Goo" /> })}</p>
        <Chances rows={affection.levels} />
      </>
    ),
    'items.armor.glyphs.AntiEntropy': () => (
      <>
        <p>
          {ctx.text('antiEntropy', {
            freeze: <EntryLink id="actors.buffs.Frost" />,
            burn: <EntryLink id="actors.buffs.Burning" />,
          })}
        </p>
        <p>
          {ctx.text('frozenElemental', {
            elemental: <EntryLink id="actors.mobs.Elemental" />,
            damage: span(antiEntropy.elemental),
          })}
        </p>
        <Chances rows={antiEntropy.levels} />
      </>
    ),
    'items.armor.glyphs.AutoRepair': () => (
      <>
        <p>{ctx.text('autoRepair')}</p>
        <Table
          head={[ctx.text('armorColumn'), ctx.text('goldPerHit')]}
          rows={data.armors.map(({ armor, gold }) => [<EntryLink id={armor} />, gold])}
        />
        <p>{ctx.text('classGold', { gold: data.classArmor.gold })}</p>
      </>
    ),
    'items.armor.glyphs.Bounce': () => (
      <>
        <p>{ctx.text('bounce')}</p>
        <Chances rows={bounce.levels} />
      </>
    ),
    'items.armor.glyphs.Displacement': () => (
      <>
        <p>{ctx.text('displacement')}</p>
        <ByLevel
          rows={displacement.levels}
          lines={(displacement.levels[0]?.chances ?? []).map(({ cells }, i) => [
            ctx.text('openCells', { cells }),
            (row: (typeof displacement.levels)[number]) => percent(must(row.chances[i]).chance),
          ])}
        />
      </>
    ),
    'items.armor.glyphs.Entanglement': () => (
      <>
        <p>
          {ctx.text('entanglement', {
            roots: <EntryLink id="actors.buffs.Roots" />,
            shield: <EntryLink id="plants.Earthroot.Armor" />,
          })}
        </p>
        <p>{ctx.text('always', { chance: percent(must(entanglement.levels[0]).chance) })}</p>
        <ByLevel
          rows={entanglement.levels}
          lines={[
            [
              ctx.text('rooted', { roots: <EntryLink id="actors.buffs.Roots" /> }),
              (row) => row.rootTurns,
            ],
            [ctx.text('shield'), (row) => row.shield],
          ]}
        />
      </>
    ),
    'items.armor.glyphs.Metabolism': () => (
      <>
        <p>
          {ctx.text('metabolism', {
            share: percent(metabolism.healShare),
            turns: metabolism.harm.hungerTurns,
          })}
        </p>
        <Chances rows={metabolism.levels} />
      </>
    ),
    'items.armor.glyphs.Multiplicity': () => (
      <>
        <p>
          {ctx.text('multiplicity', {
            share: percent(multiplicity.damageShare),
            image: <EntryLink id="actors.mobs.npcs.MirrorImage" />,
          })}
        </p>
        <Chances rows={multiplicity.levels} />
      </>
    ),
    'items.armor.glyphs.Potential': () => (
      <>
        <p>{ctx.text('potential')}</p>
        <Chances rows={potential.levels} />
      </>
    ),
    'items.armor.glyphs.Stench': () => (
      <>
        <p>{ctx.text('stench')}</p>
        <Chances rows={stench.levels} />
      </>
    ),
    'items.armor.glyphs.Viscosity': () => (
      <>
        <p>{ctx.text('viscosity', { n: viscosity.perTurn })}</p>
        <Chances rows={viscosity.levels} />
      </>
    ),
  };
}
