// 药水和卷轴两页的取数。

import { itemChances } from '@content/item-chances';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { classOfId } from '@logic/class-ids';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { RoomType } from '@logic/levels/RoomType';
import { openScene } from '../core/scene';
import type { BuffSource, Range, TextRef } from '../core/types';
import { collectEffects, collectPotions, prices } from './potions';
import { alchemy, floorFacts, quota, roomPrizes, shopStock } from './supply';
import { collectScrolls } from './scrolls';

const WARRIOR = HeroClass.WARRIOR;

/** 开局就认识某种药水或卷轴的职业。 */
function startKnown(): Record<string, string[]> {
  const found: Record<string, string[]> = {};
  const ids = [...itemChances.POTION, ...itemChances.SCROLL].map(({ id }) => id);
  for (const heroClass of HeroClass.values) {
    for (const id of ids) {
      openScene({ heroClass, equipped: true });
      const cl = classOfId(id);
      const item: unknown = cl === null ? null : Reflect.construct(cl, []);
      if ((item instanceof Potion || item instanceof Scroll) && item.isKnown()) {
        (found[id] ??= []).push(heroClass === WARRIOR ? 'WARRIOR' : String(heroClass));
      }
    }
  }
  return found;
}

function source(
  buff: string,
  from: string,
  turns: Range | null,
  condition: TextRef | null = null,
): BuffSource {
  return {
    buff: `actors.buffs.${buff}`,
    from,
    turns,
    chance: 1,
    sampled: false,
    condition,
    strength: null,
    byLevel: null,
  };
}

const fixed = (n: number): Range => ({ min: n, max: n });
const when = (key: string): TextRef => ({ draft: 'potions-scrolls', key });

export function collect() {
  const potions = collectPotions();
  const scrolls = collectScrolls();
  const effects = collectEffects();
  // 没认出来时按统一的价格卖。
  const unknown = {
    potion: prices(() => new PotionOfHealing(), false),
    scroll: prices(() => new ScrollOfIdentify(), false),
  };
  const floors = floorFacts();
  const quotas = {
    strength: quota('strength', floors.discarding),
    upgrade: quota('upgrade', floors.discarding),
    enchantment: quota('enchantment', floors.discarding),
  };

  const buffTurns = (id: string, buff: string): Range => {
    const found = potions[id]?.drink.buffs.find((one) => one.id === `actors.buffs.${buff}`);
    if (found?.turns === null || found === undefined) {
      throw new Error(`${id} 没有挂上 ${buff}。`);
    }
    return fixed(found.turns);
  };
  const scroll = (name: string): string => `items.scrolls.ScrollOf${name}`;
  const potion = (name: string): string => `items.potions.PotionOf${name}`;
  const { blindHero = null, blindTarget = null } = scrolls[scroll('PsionicBlast')] ?? {};
  const buffSources: BuffSource[] = [
    source(
      'Invisibility',
      potion('Invisibility'),
      buffTurns(potion('Invisibility'), 'Invisibility'),
    ),
    source('Levitation', potion('Levitation'), buffTurns(potion('Levitation'), 'Levitation')),
    source('MindVision', potion('MindVision'), buffTurns(potion('MindVision'), 'MindVision')),
    source(
      'GasesImmunity',
      potion('Purity'),
      buffTurns(potion('Purity'), 'GasesImmunity'),
      when('whenDrunk'),
    ),
    source('Frost', potion('Frost'), effects.frost.turns, when('inFrost')),
    source('Paralysis', potion('ParalyticGas'), fixed(effects.paralytic.paralysis), when('inGas')),
    source(
      'Burning',
      potion('LiquidFlame'),
      fixed(effects.flame.burning.turns ?? 0),
      when('inFire'),
    ),
    source('Terror', scroll('Terror'), fixed(scrolls[scroll('Terror')]?.turns ?? 0)),
    source('Rage', scroll('Challenge'), null, when('rageCondition')),
    source('Blindness', scroll('PsionicBlast'), blindTarget, when('onEnemies')),
    source('Blindness', scroll('PsionicBlast'), blindHero, when('onYou')),
  ];

  return {
    potions,
    scrolls,
    effects,
    unknown,
    startKnown: startKnown(),
    quotas,
    floors,
    rooms: {
      laboratory: roomPrizes(RoomType.LABORATORY, Potion),
      library: roomPrizes(RoomType.LIBRARY, Scroll),
    },
    shop: shopStock(),
    alchemy: alchemy(),
    buffSources,
  };
}
