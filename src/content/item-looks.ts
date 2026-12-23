// 对应 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#woods,images)、[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#gems,images)、[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#runes,images)、[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#colors,images)。
// 没有鉴定时看到的外观，开新局时随机分给各个种类。每一项的名字和图是一对，次序照原版。

import { ItemSpriteSheet } from './ItemSpriteSheet';

export interface UnknownLook {
  readonly label: string;
  readonly image: number;
}

export const wandLooks: readonly UnknownLook[] = [
  { label: 'holly', image: ItemSpriteSheet.WAND_HOLLY },
  { label: 'yew', image: ItemSpriteSheet.WAND_YEW },
  { label: 'ebony', image: ItemSpriteSheet.WAND_EBONY },
  { label: 'cherry', image: ItemSpriteSheet.WAND_CHERRY },
  { label: 'teak', image: ItemSpriteSheet.WAND_TEAK },
  { label: 'rowan', image: ItemSpriteSheet.WAND_ROWAN },
  { label: 'willow', image: ItemSpriteSheet.WAND_WILLOW },
  { label: 'mahogany', image: ItemSpriteSheet.WAND_MAHOGANY },
  { label: 'bamboo', image: ItemSpriteSheet.WAND_BAMBOO },
  { label: 'purpleheart', image: ItemSpriteSheet.WAND_PURPLEHEART },
  { label: 'oak', image: ItemSpriteSheet.WAND_OAK },
  { label: 'birch', image: ItemSpriteSheet.WAND_BIRCH },
];

export const ringLooks: readonly UnknownLook[] = [
  { label: 'diamond', image: ItemSpriteSheet.RING_DIAMOND },
  { label: 'opal', image: ItemSpriteSheet.RING_OPAL },
  { label: 'garnet', image: ItemSpriteSheet.RING_GARNET },
  { label: 'ruby', image: ItemSpriteSheet.RING_RUBY },
  { label: 'amethyst', image: ItemSpriteSheet.RING_AMETHYST },
  { label: 'topaz', image: ItemSpriteSheet.RING_TOPAZ },
  { label: 'onyx', image: ItemSpriteSheet.RING_ONYX },
  { label: 'tourmaline', image: ItemSpriteSheet.RING_TOURMALINE },
  { label: 'emerald', image: ItemSpriteSheet.RING_EMERALD },
  { label: 'sapphire', image: ItemSpriteSheet.RING_SAPPHIRE },
  { label: 'quartz', image: ItemSpriteSheet.RING_QUARTZ },
  { label: 'agate', image: ItemSpriteSheet.RING_AGATE },
];

export const scrollLooks: readonly UnknownLook[] = [
  { label: 'KAUNAN', image: ItemSpriteSheet.SCROLL_KAUNAN },
  { label: 'SOWILO', image: ItemSpriteSheet.SCROLL_SOWILO },
  { label: 'LAGUZ', image: ItemSpriteSheet.SCROLL_LAGUZ },
  { label: 'YNGVI', image: ItemSpriteSheet.SCROLL_YNGVI },
  { label: 'GYFU', image: ItemSpriteSheet.SCROLL_GYFU },
  { label: 'RAIDO', image: ItemSpriteSheet.SCROLL_RAIDO },
  { label: 'ISAZ', image: ItemSpriteSheet.SCROLL_ISAZ },
  { label: 'MANNAZ', image: ItemSpriteSheet.SCROLL_MANNAZ },
  { label: 'NAUDIZ', image: ItemSpriteSheet.SCROLL_NAUDIZ },
  { label: 'BERKANAN', image: ItemSpriteSheet.SCROLL_BERKANAN },
  { label: 'ODAL', image: ItemSpriteSheet.SCROLL_ODAL },
  { label: 'TIWAZ', image: ItemSpriteSheet.SCROLL_TIWAZ },
];

export const potionLooks = [
  { label: 'turquoise', image: ItemSpriteSheet.POTION_TURQUOISE },
  { label: 'crimson', image: ItemSpriteSheet.POTION_CRIMSON },
  { label: 'azure', image: ItemSpriteSheet.POTION_AZURE },
  { label: 'jade', image: ItemSpriteSheet.POTION_JADE },
  { label: 'golden', image: ItemSpriteSheet.POTION_GOLDEN },
  { label: 'magenta', image: ItemSpriteSheet.POTION_MAGENTA },
  { label: 'charcoal', image: ItemSpriteSheet.POTION_CHARCOAL },
  { label: 'ivory', image: ItemSpriteSheet.POTION_IVORY },
  { label: 'amber', image: ItemSpriteSheet.POTION_AMBER },
  { label: 'bistre', image: ItemSpriteSheet.POTION_BISTRE },
  { label: 'indigo', image: ItemSpriteSheet.POTION_INDIGO },
  { label: 'silver', image: ItemSpriteSheet.POTION_SILVER },
] as const satisfies readonly UnknownLook[];

/** 药水外观的标识。存进存档，不能改。 */
export type PotionColor = (typeof potionLooks)[number]['label'];
