// 鉴定页：把取数结果填进两份 .md 的占位符，和 {table.名字} 换成的几张表。

import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { JournalFeature } from '@logic/Journal';
import type { JSX } from '@solidjs/web';
import { readMarkdown } from '../../core/markdown';
import { EntryLink } from '../../components/links';
import { Markdown } from '../../components/Markdown';
import { type PageInfo, type TextValues, usePage } from '../../core/page-context';
import { percent, signed } from '../../components/numbers';
import { Table } from '../../components/Table';
import { EntryLinks } from '../../components/List';
import type { Identification } from './collect';

function tables(data: Identification, ctx: PageInfo): Readonly<Record<string, JSX.Element>> {
  const t = (key: string, params?: Readonly<Record<string, JSX.Element>>): JSX.Element =>
    ctx.text(key, params);
  const { found } = data;
  const columns = [found.weapon, found.armor, found.ring, found.wand];
  const levels = [...new Set(columns.flatMap((rows) => rows.map(({ level }) => level)))].toSorted(
    (a, b) => a - b,
  );
  return {
    start: (
      <Table
        head={[t('class'), t('knows')]}
        rows={data.start.map(({ heroClass, known }) => [
          capitalizeShown(HeroClass.title(heroClass)),
          known.length === 0 ? t('nothing') : <EntryLinks ids={known} />,
        ])}
      />
    ),
    throwing: (
      <Table
        head={[t('potion'), t('thrown')]}
        rows={data.throwing.map(({ id, identified, inGas }) => [
          <EntryLink id={id} />,
          identified ? t('yes') : inGas ? t('onlyGas') : t('no'),
        ])}
      />
    ),
    found: (
      <Table
        head={[t('upgradeLevel'), t('weapon'), t('armor'), t('ring'), t('wand')]}
        rows={levels.map((level) => [
          signed(level, '\u2212'),
          ...columns.map((rows) => {
            const row = rows.find((one) => one.level === level);
            return row === undefined ? '—' : percent(row.chance);
          }),
        ])}
      />
    ),
  };
}

function values(data: Identification): TextValues {
  const { auto, looks, wand, ring, gear, degraded } = data;
  return {
    'potions.kinds': auto.potions.kinds,
    'potions.after': auto.potions.after,
    'scrolls.kinds': auto.scrolls.kinds,
    'scrolls.after': auto.scrolls.after,
    'wands.kinds': looks.wands,
    'wands.after': auto.wands.after,
    'rings.kinds': looks.rings,
    'rings.after': auto.rings.after,
    'wand.uses': wand.uses,
    'ring.turns': ring.turns,
    'ring.fixed': data.fixedRing,
    'bones.times': data.bones.times,
    'bones.per': data.bones.per,
    'bones.plus': data.bones.plus,
    shortSword: <EntryLink id="items.weapon.melee.ShortSword" />,
    thief: <EntryLink id="actors.mobs.Thief" />,
    bandit: <EntryLink id="actors.mobs.Bandit" />,
    dm300: <EntryLink id="actors.mobs.DM300" />,
    haggler: <EntryLink id="items.rings.RingOfHaggler" />,
    thorns: <EntryLink id="items.rings.RingOfThorns" />,
    'weapon.hits': gear.weaponHits,
    'armor.hits': gear.armorHits,
    'weapon.tier': degraded.weapon.tier,
    'weapon.min': -degraded.weapon.min,
    'weapon.max': -degraded.weapon.max,
    'weapon.str': degraded.weapon.strength,
    'armor.tier': degraded.armor.tier,
    'armor.block': -degraded.armor.block,
    'armor.str': degraded.armor.strength,
    'ring.accuracy': percent(degraded.accuracy),
    identifyScroll: <EntryLink id="items.scrolls.ScrollOfIdentify" />,
    upgradeScroll: <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
    enchantScroll: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
    removeCurse: <EntryLink id="items.scrolls.ScrollOfRemoveCurse" />,
    mirrorImage: <EntryLink id="items.scrolls.ScrollOfMirrorImage" />,
    magicMissile: <EntryLink id="items.wands.WandOfMagicMissile" />,
    accuracyRing: <EntryLink id="items.rings.RingOfAccuracy" />,
    boomerang: <EntryLink id="items.weapon.missiles.Boomerang" />,
    ankh: <EntryLink id="items.Ankh" />,
    imp: <EntryLink id="actors.mobs.npcs.Imp" />,
    ghost: <EntryLink id="actors.mobs.npcs.Ghost" />,
    wandmaker: <EntryLink id="actors.mobs.npcs.Wandmaker" />,
    blacksmith: <EntryLink id="actors.mobs.npcs.Blacksmith" />,
    statue: <EntryLink id="actors.mobs.Statue" />,
    wraith: <EntryLink id="actors.mobs.Wraith" />,
    ratKing: <EntryLink id="actors.mobs.npcs.RatKing" />,
    wellOfAwareness: JournalFeature.desc('WELL_OF_AWARENESS'),
    wellOfHealth: JournalFeature.desc('WELL_OF_HEALTH'),
  };
}

export function IdentificationPage(props: { data: Identification }) {
  const ctx = usePage();
  return (
    <Markdown
      source={readMarkdown(import.meta.url, ctx.language)}
      values={values(props.data)}
      tables={tables(props.data, ctx)}
    />
  );
}
