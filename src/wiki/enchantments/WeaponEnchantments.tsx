// 各种武器附魔在条目里的正文。

import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { percent, span } from '../components/numbers';
import { Table } from '../components/Table';
import { type PageInfo, usePage } from '../core/page-context';
import { ByLevel, chanceLine, Chances, type Data } from './parts';

type EnchantmentKey = keyof Data['enchantments'];

function luckTables(
  ctx: PageInfo,
  scenes: Data['enchantments']['items.weapon.enchantments.Luck']['scenes'],
): JSX.Element {
  return scenes.map(({ weapon, foe, armor, levels }) => {
    const sword = <EntryLink id={weapon} />;
    const [first] = levels;
    const same = levels.every(({ extra }) => extra === first?.extra) ? first?.extra : undefined;
    return (
      <>
        <p>
          {foe === null
            ? ctx.text('luckBare', { sword })
            : ctx.text('luckArmored', { sword, foe: <EntryLink id={foe} />, n: armor })}
        </p>
        {same !== undefined && <p>{ctx.text('sameExtra', { n: same })}</p>}
        <ByLevel
          rows={levels}
          lines={[
            [ctx.common('chance'), (row) => percent(Math.round(row.chance * 100) / 100)],
            ...(same === undefined
              ? [[ctx.text('averageExtra'), (row: { extra: number }) => row.extra] as const]
              : []),
          ]}
        />
      </>
    );
  });
}

/** 附魔的编号 → 怎样写它的正文。要在 <Entry> 里面调用。 */
export function enchantmentBodies(data: Data): Record<EnchantmentKey, () => JSX.Element> {
  const ctx = usePage();
  const fire = data.enchantments['items.weapon.enchantments.Fire'];
  const poison = data.enchantments['items.weapon.enchantments.Poison'];
  const death = data.enchantments['items.weapon.enchantments.Death'];
  const paralysis = data.enchantments['items.weapon.enchantments.Paralysis'];
  const slowness = data.enchantments['items.weapon.enchantments.Slowness'];
  const leech = data.enchantments['items.weapon.enchantments.Leech'];
  const shock = data.enchantments['items.weapon.enchantments.Shock'];
  const instability = data.enchantments['items.weapon.enchantments.Instability'];
  const horror = data.enchantments['items.weapon.enchantments.Horror'];
  const luck = data.enchantments['items.weapon.enchantments.Luck'];
  const tempering = data.enchantments['items.weapon.enchantments.Tempering'];
  return {
    'items.weapon.enchantments.Fire': () => (
      <>
        <p>{ctx.text('fire', { burn: <EntryLink id="actors.buffs.Burning" /> })}</p>
        <ByLevel
          rows={fire.levels}
          lines={[
            chanceLine(),
            [ctx.text('extraDamage'), (row) => span(row.damage)],
            [ctx.text('setOnFire'), (row) => percent(row.burnChance)],
          ]}
        />
      </>
    ),
    'items.weapon.enchantments.Poison': () => (
      <>
        <p>{ctx.text('poison', { poison: <EntryLink id="actors.buffs.Poison" /> })}</p>
        <ByLevel
          rows={poison.levels}
          lines={[
            chanceLine(),
            [ctx.text('durationTurns'), (row) => row.turns],
            [ctx.text('poisonTotal'), (row) => row.total],
          ]}
        />
      </>
    ),
    'items.weapon.enchantments.Death': () => (
      <>
        <p>{ctx.text('death', { statue: <EntryLink id="actors.mobs.Statue" /> })}</p>
        <Chances rows={death.levels} />
      </>
    ),
    'items.weapon.enchantments.Paralysis': () => (
      <>
        <p>{ctx.text('paralysis', { paralysis: <EntryLink id="actors.buffs.Paralysis" /> })}</p>
        <ByLevel
          rows={paralysis.levels}
          lines={[chanceLine(), [ctx.text('durationTurns'), (row) => span(row.turns)]]}
        />
      </>
    ),
    'items.weapon.enchantments.Slowness': () => (
      <>
        <p>{ctx.text('slowness', { slow: <EntryLink id="actors.buffs.Slow" /> })}</p>
        <ByLevel
          rows={slowness.levels}
          lines={[chanceLine(), [ctx.text('durationTurns'), (row) => span(row.turns)]]}
        />
      </>
    ),
    'items.weapon.enchantments.Leech': () => (
      <>
        <p>{ctx.text('leech')}</p>
        <ByLevel
          rows={leech.levels}
          lines={[[ctx.text('healUpTo'), (row) => percent(row.healShare)]]}
        />
      </>
    ),
    'items.weapon.enchantments.Shock': () => (
      <>
        <p>{ctx.text('shock')}</p>
        <Chances rows={shock.levels} />
        <Table
          head={[ctx.text('hitDamage'), ctx.text('extraDamage')]}
          rows={shock.examples.map(({ hit, damage }) => [hit, span(damage)])}
        />
      </>
    ),
    'items.weapon.enchantments.Instability': () => (
      <>
        <p>{ctx.text('instability')}</p>
        <Chances rows={instability.levels} />
        <p>
          {ctx.text('instabilityScene', {
            sword: <EntryLink id="items.weapon.melee.ShortSword" />,
          })}
        </p>
        <Table
          head={[ctx.text('picked'), ctx.text('share')]}
          rows={instability.picks.map(({ pick, share }) => [
            <EntryLink id={pick} />,
            percent(share),
          ])}
        />
      </>
    ),
    'items.weapon.enchantments.Horror': () => (
      <>
        <p>
          {ctx.text('horror', {
            terror: horror.terrorTurns,
            vertigo: horror.vertigoTurns,
            fear: <EntryLink id="actors.buffs.Terror" />,
            dizzy: <EntryLink id="actors.buffs.Vertigo" />,
            statue: <EntryLink id="actors.mobs.Statue" />,
          })}
        </p>
        <Chances rows={horror.levels} />
      </>
    ),
    'items.weapon.enchantments.Luck': () => (
      <>
        <p>{ctx.text('luck')}</p>
        <p>{ctx.text('luckStrength')}</p>
        {luckTables(ctx, luck.scenes)}
        <p>{ctx.common('sampled')}</p>
      </>
    ),
    'items.weapon.enchantments.Tempering': () => (
      <p>
        {ctx.text('tempering', {
          restored: Math.max(...tempering.levels.map((row) => row.restored)),
        })}
      </p>
    ),
  };
}
