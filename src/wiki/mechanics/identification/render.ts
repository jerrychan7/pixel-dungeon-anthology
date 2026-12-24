import { readFileSync } from 'node:fs';
import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { JournalFeature } from '@logic/Journal';
import type { RenderContext } from '../../core/category';
import { type Html, type HtmlValue, ltr, percent, table, toHtml } from '../../core/html';
import { renderMarkdown, type Values } from '../../core/markdown';
import type { Identification } from './collect';

const signed = (value: number): Html =>
  ltr(value > 0 ? `+${value}` : String(value).replace('-', '−'));
const separator = (ctx: RenderContext): string => (ctx.language === 'zh-Hans' ? '、' : ', ');

function source(language: string): string {
  return readFileSync(new URL(`./${language}.md`, import.meta.url), 'utf8');
}

function links(ids: readonly string[], ctx: RenderContext): Html {
  return toHtml(ids.flatMap((id, i) => [i === 0 ? '' : separator(ctx), ctx.link(id)]));
}

function tables(data: Identification, ctx: RenderContext): Readonly<Record<string, Html>> {
  const t = (key: string, params?: Readonly<Record<string, HtmlValue>>): Html =>
    ctx.text(key, params);
  const { found } = data;
  const columns = [found.weapon, found.armor, found.ring, found.wand];
  const levels = [...new Set(columns.flatMap((rows) => rows.map(({ level }) => level)))].toSorted(
    (a, b) => a - b,
  );
  return {
    start: table(
      [t('class'), t('knows')],
      data.start.map(({ heroClass, known }) => [
        capitalizeShown(HeroClass.title(heroClass)),
        known.length === 0 ? t('nothing') : links(known, ctx),
      ]),
    ),
    throwing: table(
      [t('potion'), t('thrown')],
      data.throwing.map(({ id, identified, inGas }) => [
        ctx.link(id),
        identified ? t('yes') : inGas ? t('onlyGas') : t('no'),
      ]),
    ),
    found: table(
      [t('upgradeLevel'), t('weapon'), t('armor'), t('ring'), t('wand')],
      levels.map((level) => [
        signed(level),
        ...columns.map((rows) => {
          const row = rows.find((one) => one.level === level);
          return row === undefined ? '—' : percent(row.chance);
        }),
      ]),
    ),
  };
}

function values(data: Identification, ctx: RenderContext): Values {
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
    shortSword: ctx.link('items.weapon.melee.ShortSword'),
    thief: ctx.link('actors.mobs.Thief'),
    bandit: ctx.link('actors.mobs.Bandit'),
    dm300: ctx.link('actors.mobs.DM300'),
    haggler: ctx.link('items.rings.RingOfHaggler'),
    thorns: ctx.link('items.rings.RingOfThorns'),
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
    identifyScroll: ctx.link('items.scrolls.ScrollOfIdentify'),
    upgradeScroll: ctx.link('items.scrolls.ScrollOfUpgrade'),
    enchantScroll: ctx.link('items.scrolls.ScrollOfEnchantment'),
    removeCurse: ctx.link('items.scrolls.ScrollOfRemoveCurse'),
    mirrorImage: ctx.link('items.scrolls.ScrollOfMirrorImage'),
    magicMissile: ctx.link('items.wands.WandOfMagicMissile'),
    accuracyRing: ctx.link('items.rings.RingOfAccuracy'),
    boomerang: ctx.link('items.weapon.missiles.Boomerang'),
    ankh: ctx.link('items.Ankh'),
    imp: ctx.link('actors.mobs.npcs.Imp'),
    ghost: ctx.link('actors.mobs.npcs.Ghost'),
    wandmaker: ctx.link('actors.mobs.npcs.Wandmaker'),
    blacksmith: ctx.link('actors.mobs.npcs.Blacksmith'),
    statue: ctx.link('actors.mobs.Statue'),
    wraith: ctx.link('actors.mobs.Wraith'),
    ratKing: ctx.link('actors.mobs.npcs.RatKing'),
    wellOfAwareness: JournalFeature.desc('WELL_OF_AWARENESS'),
    wellOfHealth: JournalFeature.desc('WELL_OF_HEALTH'),
  };
}

/** 单独占一行的 {table.名字} 换成生成的表，别的文字照机制说明的 Markdown 渲染。 */
export function render(data: Identification, ctx: RenderContext): Html {
  const made = tables(data, ctx);
  const filled = values(data, ctx);
  const parts = source(ctx.language).split(/^\{table\.(\w+)\}$/m);
  return toHtml(
    parts.map((part, i) => {
      if (i % 2 === 0) {
        return renderMarkdown(part, filled, ctx);
      }
      const found = made[part];
      if (found === undefined) {
        throw new Error(`没有叫 ${part} 的表。`);
      }
      return found;
    }),
  );
}
