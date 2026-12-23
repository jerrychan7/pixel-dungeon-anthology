// 对应 [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#TXT_DEAD_END,TIPS,TXT_BURN)。
// 对应 [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#TXT_CHASM,TXT_YES,TXT_NO,TXT_JUMP,heroLand)。
// 对应 [AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#TXT_SELECT_SEED)。

export const en = {
  Sign: {
    deadEnd: 'What are you doing here?!',
    tip1: "Don't overestimate your strength, use weapons and armor you can handle.",
    tip2: 'Not all doors in the dungeon are visible at first sight. If you are stuck, search for hidden doors.',
    tip3: 'Remember, that raising your strength is not the only way to access better equipment. You can go the other way, lowering its strength requirement with Scrolls of Upgrade.',
    tip4: 'You can spend your gold in shops on deeper levels of the dungeon. The first one is on the 6th level.',
    tip5: 'Beware of Goo!',
    tip6: 'Pixel-Mart - all you need for successful adventure!',
    tip7: "Identify your potions and scrolls as soon as possible. Don't put it off to the moment when you actually need them.",
    tip8: "Being hungry doesn't hurt, but starving does hurt.",
    tip9: 'Surprise attack has a better chance to hit. For example, you can ambush your enemy behind a closed door when you know it is approaching.',
    tip10: "Don't let The Tengu out!",
    tip11: 'Pixel-Mart. Spend money. Live longer.',
    tip12:
      "When you're attacked by several monsters at the same time, try to retreat behind a door.",
    tip13: "If you are burning, you can't put out the fire in the water while levitating.",
    tip14:
      'There is no sense in possessing more than one Ankh at the same time, because you will lose them upon resurrecting.',
    tip15: 'DANGER! Heavy machinery can cause injury, loss of limbs or death!',
    tip16: 'Pixel-Mart. A safer life in dungeon.',
    tip17: 'When you upgrade an enchanted weapon, there is a chance to destroy that enchantment.',
    tip18:
      'Weapons and armors deteriorate faster than wands and rings, but there are more ways to fix them.',
    tip19:
      'The only way to obtain a Scroll of Wipe Out is to receive it as a gift from the dungeon spirits.',
    tip20: 'No weapons allowed in the presence of His Majesty!',
    tip21: 'Pixel-Mart. Special prices for demon hunters!',
    burn: 'As you try to read the sign it bursts into greenish flames.',
  },
  Chasm: {
    title: 'Chasm',
    yes: "Yes, I know what I'm doing",
    no: 'No, I changed my mind',
    jump: 'Do you really want to jump into the chasm? You can probably die.',
    onDeath: 'You fell to death...',
  },
  AlchemyPot: { selectSeed: 'Select a seed to throw' },
} as const;
