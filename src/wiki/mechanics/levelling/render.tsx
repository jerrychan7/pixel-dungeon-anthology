import { readFileSync } from 'node:fs';
import { JournalFeature } from '@logic/Journal';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../../components/links';
import { Markdown } from '../../components/Markdown';
import { must } from '../../core/must';
import { type PageInfo, type TextValues, usePage } from '../../core/page-context';
import { ltr, percent, signed } from '../../components/numbers';
import { Table } from '../../components/Table';
import { EntryLinks } from '../../components/List';
import { type Levelling } from './collect';

function source(language: string): string {
  return readFileSync(new URL(`./${language}.md`, import.meta.url), 'utf8');
}

function tables(data: Levelling, ctx: PageInfo): Readonly<Record<string, JSX.Element>> {
  const t = (key: string, params?: Readonly<Record<string, JSX.Element>>): JSX.Element =>
    ctx.text(key, params);
  const uses = (value: number | null): JSX.Element => (value === null ? t('never') : ltr(value));
  const { hero, mobs, upgrade } = data;
  return {
    xp: (
      <Table
        head={[t('level'), t('need'), t('total')]}
        rows={hero.levels
          .filter(({ level }) => level <= 10 || level % 5 === 0)
          .map(({ level, need, total }) => [ltr(level), ltr(need), ltr(total)])}
      />
    ),
    awareness: (
      <Table
        head={[t('level'), t('awarenessRogue'), t('awarenessOther')]}
        rows={hero.awareness.map(({ level, rogue, other }) => [
          ltr(level),
          percent(rogue),
          percent(other),
        ])}
      />
    ),
    mobs: (
      <Table
        head={[t('monster'), t('xp'), t('lastLevel')]}
        rows={mobs.gives.map(({ id, experience, lastLevel }) => [
          <EntryLink id={id} />,
          ltr(experience),
          ltr(lastLevel),
        ])}
      />
    ),
    mimic: (
      <Table
        head={[ctx.common('depth'), t('xp'), t('lastLevel')]}
        rows={mobs.mimic.map(({ depth, experience, lastLevel }) => [
          ltr(depth),
          ltr(experience),
          ltr(lastLevel),
        ])}
      />
    ),
    upgrade: (
      <Table
        head={[t('item'), t('gain')]}
        rows={[
          ...upgrade.melee.map(({ tier, min, max, strength }) => [
            t('melee', { tier: ltr(tier) }),
            t('meleeGain', { min: ltr(min), max: ltr(max), strength: signed(strength, '\u2212') }),
          ]),
          [
            <EntryLink id="items.weapon.missiles.Boomerang" />,
            t('boomerangGain', {
              min: ltr(upgrade.boomerang.min),
              max: ltr(upgrade.boomerang.max),
            }),
          ],
          ...upgrade.armor.map(({ tier, block, strength }) => [
            t('armor', { tier: ltr(tier) }),
            t('armorGain', { block: ltr(block), strength: signed(strength, '\u2212') }),
          ]),
          [
            t('wand'),
            t('wandGain', {
              charges: ltr(upgrade.wand.charges),
              most: ltr(upgrade.wand.mostCharges),
            }),
          ],
          [t('ring'), t('ringGain', { level: ltr(upgrade.ring.level) })],
        ]}
      />
    ),
    durability: (
      <Table
        head={[
          t('upgradeLevel'),
          t('weapons'),
          <EntryLink id="items.weapon.missiles.Boomerang" />,
          t('armors'),
          t('wands'),
          t('rings'),
        ]}
        rows={data.durability.map(({ level, weapon, boomerang, armor, wand, ring }) => [
          level === data.durabilityFloor
            ? t('atLeast', { level: ltr(level) })
            : signed(level, '\u2212'),
          uses(weapon),
          uses(boomerang),
          uses(armor),
          uses(wand),
          uses(ring),
        ])}
      />
    ),
    loss: (
      <Table
        head={[t('before'), t('lossWeapon'), t('lossArmor')]}
        rows={data.loss.map(({ level, weapon, armor }) => [
          signed(level, '\u2212'),
          percent(weapon),
          percent(armor),
        ])}
      />
    ),
  };
}

function values(data: Levelling): TextValues {
  const { hero, tome, lootMargin } = data;
  const [first, second] = hero.levels;
  const need = must(first).need;
  const step = must(second).need - need;
  return {
    'xp.base': need - step,
    'xp.step': step,
    'xp.first': need,
    'gain.health': hero.gain.health,
    'gain.attack': hero.gain.attack,
    'gain.defense': hero.gain.defense,
    'start.attack': hero.start.attack,
    'start.defense': hero.start.defense,
    'awareness.first': must(hero.awareness[0]).level,
    'awareness.last': must(hero.awareness.at(-1)).level,
    'durability.floor': data.durabilityFloor,
    'reforge.turns': data.turns.reforge,
    'merge.turns': data.turns.merge,
    'disenchant.turns': data.turns.disenchant,
    ankh: <EntryLink id="items.Ankh" />,
    wellOfHealth: JournalFeature.desc('WELL_OF_HEALTH'),
    shortSword: <EntryLink id="items.weapon.melee.ShortSword" />,
    boomerang: <EntryLink id="items.weapon.missiles.Boomerang" />,
    magicMissile: <EntryLink id="items.wands.WandOfMagicMissile" />,
    'loot.margin': lootMargin,
    // 丢附魔的公式里减掉的那个数：这一级起丢失的概率是零。
    'loss.one': must(data.loss.findLast(({ weapon }) => weapon === 0)).level,
    none: <EntryLinks ids={data.mobs.none} />,
    'tome.turns': tome.turns,
    'tome.depth': tome.depth,
    tengu: <EntryLink id="actors.mobs.Tengu" />,
    tomeItem: <EntryLink id="items.TomeOfMastery" />,
    blacksmith: <EntryLink id="actors.mobs.npcs.Blacksmith" />,
    notUpgradable: <EntryLinks ids={data.upgrade.not} />,
    upgradeScroll: <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
    enchantScroll: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
    removeCurse: <EntryLink id="items.scrolls.ScrollOfRemoveCurse" />,
    experiencePotion: <EntryLink id="items.potions.PotionOfExperience" />,
    mimic: <EntryLink id="actors.mobs.Mimic" />,
    weightstone: <EntryLink id="items.Weightstone" />,
  };
}

/** 单独占一行的 {table.名字} 换成生成的表，别的文字照机制说明的 Markdown 渲染。 */
export function LevellingPage(props: { data: Levelling }) {
  const ctx = usePage();
  const made = tables(props.data, ctx);
  const filled = values(props.data);
  const parts = source(ctx.language).split(/^\{table\.(\w+)\}$/m);
  return parts.map((part, i) => {
    if (i % 2 === 0) {
      return <Markdown source={part} values={filled} />;
    }
    const found = made[part];
    if (found === undefined) {
      throw new Error(`没有叫 ${part} 的表。`);
    }
    return found;
  });
}
