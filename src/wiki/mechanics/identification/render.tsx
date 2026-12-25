import { readFileSync } from 'node:fs';
import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { JournalFeature } from '@logic/Journal';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../../components/links';
import { Markdown } from '../../components/Markdown';
import { type PageInfo, type TextValues, usePage } from '../../core/page-context';
import { percent, signed } from '../../components/numbers';
import { Table } from '../../components/Table';
import { EntryLinks } from '../../components/List';
import type { Identification } from './collect';

function source(language: string): string {
  return readFileSync(new URL(`./${language}.md`, import.meta.url), 'utf8');
}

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

/** 单独占一行的 {table.名字} 换成生成的表，别的文字照机制说明的 Markdown 渲染。 */
export function IdentificationPage(props: { data: Identification }) {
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
