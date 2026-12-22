// 覆盖：[PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#desc,price)、[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#desc,price)、[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#desc,price)、[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#desc,price)、[PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#desc,price)、[PotionOfLiquidFlame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLiquidFlame.java#desc,price)、[PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#desc,price)、[PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#desc,price)、[PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#desc,price)、[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#desc,price)、[PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#desc,price)、[PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#desc,price)、[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#desc)、[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#desc)、[ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#desc,price)、[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#desc,price)、[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#desc,price)、[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#desc)、[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#desc,price)、[ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#desc,price)、[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#desc,price)、[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#desc,price)、[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#desc,price)、[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#desc)、[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#desc,price)。

import { beforeEach, expect, test } from 'vitest';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { ItemCategory } from '@content/ItemCategory';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { PotionOfLevitation } from '@logic/items/potions/PotionOfLevitation';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { PotionOfPurity } from '@logic/items/potions/PotionOfPurity';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { ScrollOfChallenge } from '@logic/items/scrolls/ScrollOfChallenge';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfLullaby } from '@logic/items/scrolls/ScrollOfLullaby';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';
import { ScrollOfTerror } from '@logic/items/scrolls/ScrollOfTerror';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { itemsPotions } from '@logic/register/items-potions';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { openItemScene } from '@logic/testing/item-scene';

// unknown、known 是种类未知和已知时一件的价格。没有自己的价格的，两个相同。
const ITEMS = [
  {
    cl: PotionOfExperience,
    name: 'Potion of Experience',
    unknown: 20,
    known: 80,
    desc: 'The storied experiences of multitudes of battles reduced to liquid form, this draught will instantly raise your experience level.',
  },
  {
    cl: PotionOfFrost,
    name: 'Potion of Frost',
    unknown: 20,
    known: 50,
    desc: 'Upon exposure to open air, this chemical will evaporate into a freezing cloud, causing any creature that contacts it to be frozen in place, unable to act and move.',
  },
  {
    cl: PotionOfHealing,
    name: 'Potion of Healing',
    unknown: 20,
    known: 30,
    desc: 'An elixir that will instantly return you to full health and cure poison.',
  },
  {
    cl: PotionOfInvisibility,
    name: 'Potion of Invisibility',
    unknown: 20,
    known: 40,
    desc: "Drinking this potion will render you temporarily invisible. While invisible, enemies will be unable to see you. Attacking an enemy, as well as using a wand or a scroll before enemy's eyes, will dispel the effect.",
  },
  {
    cl: PotionOfLevitation,
    name: 'Potion of Levitation',
    unknown: 20,
    known: 35,
    desc: 'Drinking this curious liquid will cause you to hover in the air, able to drift effortlessly over traps. Flames and gases fill the air, however, and cannot be bypassed while airborne.',
  },
  {
    cl: PotionOfLiquidFlame,
    name: 'Potion of Liquid Flame',
    unknown: 20,
    known: 40,
    desc: 'This flask contains an unstable compound which will burst violently into flame upon exposure to open air.',
  },
  {
    cl: PotionOfMight,
    name: 'Potion of Might',
    unknown: 20,
    known: 200,
    desc: 'This powerful liquid will course through your muscles, permanently increasing your strength by one point and health by five points.',
  },
  {
    cl: PotionOfMindVision,
    name: 'Potion of Mind Vision',
    unknown: 20,
    known: 35,
    desc: 'After drinking this, your mind will become attuned to the psychic signature of distant creatures, enabling you to sense biological presences through walls. Also this potion will permit you to see through nearby walls and doors.',
  },
  {
    cl: PotionOfParalyticGas,
    name: 'Potion of Paralytic Gas',
    unknown: 20,
    known: 40,
    desc: 'Upon exposure to open air, the liquid in this flask will vaporize into a numbing yellow haze. Anyone who inhales the cloud will be paralyzed instantly, unable to move for some time after the cloud dissipates. This item can be thrown at distant enemies to catch them within the effect of the gas.',
  },
  {
    cl: PotionOfPurity,
    name: 'Potion of Purification',
    unknown: 20,
    known: 50,
    desc: 'This reagent will quickly neutralize all harmful gases in the area of effect. Drinking it will give you a temporary immunity to such gases.',
  },
  {
    cl: PotionOfStrength,
    name: 'Potion of Strength',
    unknown: 20,
    known: 100,
    desc: 'This powerful liquid will course through your muscles, permanently increasing your strength by one point.',
  },
  {
    cl: PotionOfToxicGas,
    name: 'Potion of Toxic Gas',
    unknown: 20,
    known: 40,
    desc: 'Uncorking or shattering this pressurized glass will cause its contents to explode into a deadly cloud of toxic green gas. You might choose to fling this potion at distant enemies instead of uncorking it by hand.',
  },
  {
    cl: ScrollOfChallenge,
    name: 'Scroll of Challenge',
    unknown: 15,
    known: 15,
    desc: "When read aloud, this scroll will unleash a challenging roar that will awaken all monsters and alert them to the reader's location.",
  },
  {
    cl: ScrollOfEnchantment,
    name: 'Scroll of Enchantment',
    unknown: 15,
    known: 15,
    desc: 'This scroll is able to imbue a weapon or an armor with a random enchantment, granting it a special power.',
  },
  {
    cl: ScrollOfIdentify,
    name: 'Scroll of Identify',
    unknown: 15,
    known: 30,
    desc: 'Permanently reveals all of the secrets of a single item.',
  },
  {
    cl: ScrollOfLullaby,
    name: 'Scroll of Lullaby',
    unknown: 15,
    known: 50,
    desc: 'A soothing melody will put all creatures in your field of view into a deep sleep, giving you a chance to flee or make a surprise attack on them.',
  },
  {
    cl: ScrollOfMagicMapping,
    name: 'Scroll of Magic Mapping',
    unknown: 15,
    known: 25,
    desc: 'When this scroll is read, an image of crystal clarity will be etched into your memory, alerting you to the precise layout of the level and revealing all hidden secrets. The locations of items and creatures will remain unknown.',
  },
  {
    cl: ScrollOfMirrorImage,
    name: 'Scroll of Mirror Image',
    unknown: 15,
    known: 15,
    desc: 'The incantation on this scroll will create illusionary twins of the reader, which will chase his enemies.',
  },
  {
    cl: ScrollOfPsionicBlast,
    name: 'Scroll of Psionic Blast',
    unknown: 15,
    known: 80,
    desc: 'This scroll contains destructive energy, that can be psionically channeled to inflict a massive damage to all creatures within a field of view. An accompanying flash of light will temporarily blind everybody in the area of effect including the reader of the scroll.',
  },
  {
    cl: ScrollOfRecharging,
    name: 'Scroll of Recharging',
    unknown: 15,
    known: 40,
    desc: "The raw magical power bound up in this parchment will, when released, recharge all of the reader's wands to full power.",
  },
  {
    cl: ScrollOfRemoveCurse,
    name: 'Scroll of Remove Curse',
    unknown: 15,
    known: 30,
    desc: "The incantation on this scroll will instantly strip from the reader's weapon, armor, rings and carried items any evil enchantments that might prevent the wearer from removing them.",
  },
  {
    cl: ScrollOfTeleportation,
    name: 'Scroll of Teleportation',
    unknown: 15,
    known: 40,
    desc: 'The spell on this parchment instantly transports the reader to a random location on the dungeon level. It can be used to escape a dangerous situation, but the unlucky reader might find himself in an even more dangerous place.',
  },
  {
    cl: ScrollOfTerror,
    name: 'Scroll of Terror',
    unknown: 15,
    known: 50,
    desc: 'A flash of red light will overwhelm all creatures in your field of view with terror, and they will turn and flee. Attacking a fleeing enemy will dispel the effect.',
  },
  {
    cl: ScrollOfUpgrade,
    name: 'Scroll of Upgrade',
    unknown: 15,
    known: 15,
    desc: 'This scroll will upgrade a single item, improving its quality. A wand will increase in power and in number of charges; a weapon will inflict more damage or find its mark more frequently; a suit of armor will deflect additional blows; the effect of a ring on its wearer will intensify. Weapons and armor will also require less strength to use, and any curses on the item will be lifted.',
  },
  {
    cl: ScrollOfWipeOut,
    name: 'Scroll of Wipe Out',
    unknown: 100,
    known: 100,
    desc: 'Read this scroll to unleash the wrath of the dungeon spirits, killing everything on the current level. Well, almost everything. Some of the more powerful creatures may be not affected.',
  },
];

beforeEach(() => {
  openItemScene();
});

test.each(ITEMS)('$name：名字、说明、价格', ({ cl, name, unknown, known, desc }) => {
  const item = new cl();
  item.setQuantity(3);
  expect(item.trueName()).toBe(name);
  expect(item.desc()).toBe(desc);
  expect(item.price()).toBe(unknown * 3);
  item.identify();
  expect(item.price()).toBe(known * 3);
});

test('毁灭卷轴的图固定，不算卷轴类', () => {
  const scroll = new ScrollOfWipeOut();
  expect(scroll.image()).toBe(ItemSpriteSheet.SCROLL_WIPE_OUT);
  expect(scroll).not.toBeInstanceOf(Scroll);
  expect(scroll.category()).toBe(ItemCategory.MISC);
});

test('每个类都登记了编号，最后一段是类名', () => {
  const stored = [...itemsScrolls.stored(), ...itemsPotions.stored()];
  expect(new Set(stored.map((entry) => entry.cl))).toEqual(new Set(ITEMS.map((item) => item.cl)));
  for (const { id, cl } of stored) {
    expect(id.split('.').at(-1)).toBe(cl.name);
  }
});

test('外观表收下除毁灭卷轴以外的全部种类', () => {
  expect(Scroll.getUnknown().size).toBe(12);
  expect(Potion.getUnknown().size).toBe(12);
});
