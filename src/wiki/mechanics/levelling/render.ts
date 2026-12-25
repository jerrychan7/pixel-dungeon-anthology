import { readFileSync } from 'node:fs';
import { JournalFeature } from '@logic/Journal';
import type { RenderContext } from '../../core/category';
import { type Html, type HtmlValue, ltr, percent, table, toHtml } from '../../core/html';
import { renderMarkdown, type Values } from '../../core/markdown';
import { type Levelling } from './collect';

const signed = (value: number): Html =>
  ltr(value > 0 ? `+${value}` : String(value).replace('-', '−'));
const separator = (ctx: RenderContext): string => (ctx.language === 'zh-Hans' ? '、' : ', ');

function source(language: string): string {
  return readFileSync(new URL(`./${language}.md`, import.meta.url), 'utf8');
}

function tables(data: Levelling, ctx: RenderContext): Readonly<Record<string, Html>> {
  const t = (key: string, params?: Readonly<Record<string, HtmlValue>>): Html =>
    ctx.text(key, params);
  const uses = (value: number | null): HtmlValue => (value === null ? t('never') : ltr(value));
  const { hero, mobs, upgrade } = data;
  return {
    xp: table(
      [t('level'), t('need'), t('total')],
      hero.levels
        .filter(({ level }) => level <= 10 || level % 5 === 0)
        .map(({ level, need, total }) => [ltr(level), ltr(need), ltr(total)]),
    ),
    awareness: table(
      [t('level'), t('awarenessRogue'), t('awarenessOther')],
      hero.awareness.map(({ level, rogue, other }) => [ltr(level), percent(rogue), percent(other)]),
    ),
    mobs: table(
      [t('monster'), t('xp'), t('lastLevel')],
      mobs.gives.map(({ id, experience, lastLevel }) => [
        ctx.link(id),
        ltr(experience),
        ltr(lastLevel),
      ]),
    ),
    mimic: table(
      [ctx.common('depth'), t('xp'), t('lastLevel')],
      mobs.mimic.map(({ depth, experience, lastLevel }) => [
        ltr(depth),
        ltr(experience),
        ltr(lastLevel),
      ]),
    ),
    upgrade: table(
      [t('item'), t('gain')],
      [
        ...upgrade.melee.map(({ tier, min, max, strength }) => [
          t('melee', { tier: ltr(tier) }),
          t('meleeGain', { min: ltr(min), max: ltr(max), strength: signed(strength) }),
        ]),
        [
          ctx.link('items.weapon.missiles.Boomerang'),
          t('boomerangGain', { min: ltr(upgrade.boomerang.min), max: ltr(upgrade.boomerang.max) }),
        ],
        ...upgrade.armor.map(({ tier, block, strength }) => [
          t('armor', { tier: ltr(tier) }),
          t('armorGain', { block: ltr(block), strength: signed(strength) }),
        ]),
        [
          t('wand'),
          t('wandGain', {
            charges: ltr(upgrade.wand.charges),
            most: ltr(upgrade.wand.mostCharges),
          }),
        ],
        [t('ring'), t('ringGain', { level: ltr(upgrade.ring.level) })],
      ],
    ),
    durability: table(
      [
        t('upgradeLevel'),
        t('weapons'),
        ctx.link('items.weapon.missiles.Boomerang'),
        t('armors'),
        t('wands'),
        t('rings'),
      ],
      data.durability.map(({ level, weapon, boomerang, armor, wand, ring }) => [
        level === data.durabilityFloor ? t('atLeast', { level: ltr(level) }) : signed(level),
        uses(weapon),
        uses(boomerang),
        uses(armor),
        uses(wand),
        uses(ring),
      ]),
    ),
    loss: table(
      [t('before'), t('lossWeapon'), t('lossArmor')],
      data.loss.map(({ level, weapon, armor }) => [signed(level), percent(weapon), percent(armor)]),
    ),
  };
}

function values(data: Levelling, ctx: RenderContext): Values {
  const { hero, tome, lootMargin } = data;
  const [first, second] = hero.levels;
  const need = first?.need ?? 0;
  const step = (second?.need ?? 0) - need;
  return {
    'xp.base': need - step,
    'xp.step': step,
    'xp.first': need,
    'gain.health': hero.gain.health,
    'gain.attack': hero.gain.attack,
    'gain.defense': hero.gain.defense,
    'start.attack': hero.start.attack,
    'start.defense': hero.start.defense,
    'awareness.first': hero.awareness[0]?.level ?? 0,
    'awareness.last': hero.awareness.at(-1)?.level ?? 0,
    'durability.floor': data.durabilityFloor,
    'reforge.turns': data.turns.reforge,
    'merge.turns': data.turns.merge,
    'disenchant.turns': data.turns.disenchant,
    ankh: ctx.link('items.Ankh'),
    wellOfHealth: JournalFeature.desc('WELL_OF_HEALTH'),
    shortSword: ctx.link('items.weapon.melee.ShortSword'),
    boomerang: ctx.link('items.weapon.missiles.Boomerang'),
    magicMissile: ctx.link('items.wands.WandOfMagicMissile'),
    'loot.margin': lootMargin,
    // 丢附魔的公式里减掉的那个数：这一级起丢失的概率是零。
    'loss.one': data.loss.findLast(({ weapon }) => weapon === 0)?.level ?? 0,
    none: toHtml(data.mobs.none.flatMap((id, i) => [i === 0 ? '' : separator(ctx), ctx.link(id)])),
    'tome.turns': tome.turns,
    'tome.depth': tome.depth,
    tengu: ctx.link('actors.mobs.Tengu'),
    tomeItem: ctx.link('items.TomeOfMastery'),
    blacksmith: ctx.link('actors.mobs.npcs.Blacksmith'),
    notUpgradable: toHtml(
      data.upgrade.not.flatMap((id, i) => [i === 0 ? '' : separator(ctx), ctx.link(id)]),
    ),
    upgradeScroll: ctx.link('items.scrolls.ScrollOfUpgrade'),
    enchantScroll: ctx.link('items.scrolls.ScrollOfEnchantment'),
    removeCurse: ctx.link('items.scrolls.ScrollOfRemoveCurse'),
    experiencePotion: ctx.link('items.potions.PotionOfExperience'),
    mimic: ctx.link('actors.mobs.Mimic'),
    weightstone: ctx.link('items.Weightstone'),
  };
}

/** 单独占一行的 {table.名字} 换成生成的表，别的文字照机制说明的 Markdown 渲染。 */
export function render(data: Levelling, ctx: RenderContext): Html {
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
