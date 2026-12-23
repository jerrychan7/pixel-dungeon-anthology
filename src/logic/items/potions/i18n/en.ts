// 对应 [PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#PotionOfExperience,desc)。
// 对应 [PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#PotionOfFrost,desc)。
// 对应 [PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#PotionOfHealing,apply,desc)。
// 对应 [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#PotionOfInvisibility,apply,desc)。
// 对应 [PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#PotionOfLevitation,apply,desc)。
// 对应 [PotionOfLiquidFlame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLiquidFlame.java#PotionOfLiquidFlame,desc)。
// 对应 [PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight,apply,desc)。
// 对应 [PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#PotionOfMindVision,apply,desc)。
// 对应 [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#PotionOfParalyticGas,desc)。
// 对应 [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#PotionOfPurity,desc,TXT_FRESHNESS,TXT_NO_SMELL)。
// 对应 [PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#PotionOfStrength,apply,desc)。
// 对应 [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#PotionOfToxicGas,desc)。
// 对应 [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#TXT_HARMFUL,TXT_BENEFICIAL,TXT_YES,TXT_NO,TXT_R_U_SURE_DRINK,TXT_R_U_SURE_THROW,shatter,name,info,colors)。

export const en = {
  Potion: {
    harmfulTitle: 'Harmful potion!',
    beneficialTitle: 'Beneficial potion',
    yes: "Yes, I know what I'm doing",
    no: 'No, I changed my mind',
    sureDrink:
      'Are you sure you want to drink it? In most cases you should throw such potions at your enemies.',
    sureThrow: 'Are you sure you want to throw it? In most cases it makes sense to drink it.',
    shatter: 'The flask shatters and {color} liquid splashes harmlessly',
    unknownName: '{color} potion',
    unknownInfo:
      'This flask contains a swirling {color} liquid. Who knows what it will do when drunk or thrown?',
    colors: {
      turquoise: 'turquoise',
      crimson: 'crimson',
      azure: 'azure',
      jade: 'jade',
      golden: 'golden',
      magenta: 'magenta',
      charcoal: 'charcoal',
      ivory: 'ivory',
      amber: 'amber',
      bistre: 'bistre',
      indigo: 'indigo',
      silver: 'silver',
    },
  },
  PotionOfExperience: {
    name: 'Potion of Experience',
    desc: 'The storied experiences of multitudes of battles reduced to liquid form, this draught will instantly raise your experience level.',
  },
  PotionOfFrost: {
    name: 'Potion of Frost',
    desc: 'Upon exposure to open air, this chemical will evaporate into a freezing cloud, causing any creature that contacts it to be frozen in place, unable to act and move.',
  },
  PotionOfHealing: {
    name: 'Potion of Healing',
    desc: 'An elixir that will instantly return you to full health and cure poison.',
    apply: 'Your wounds heal completely.',
  },
  PotionOfInvisibility: {
    name: 'Potion of Invisibility',
    desc: "Drinking this potion will render you temporarily invisible. While invisible, enemies will be unable to see you. Attacking an enemy, as well as using a wand or a scroll before enemy's eyes, will dispel the effect.",
    apply: 'You see your hands turn invisible!',
  },
  PotionOfLevitation: {
    name: 'Potion of Levitation',
    desc: 'Drinking this curious liquid will cause you to hover in the air, able to drift effortlessly over traps. Flames and gases fill the air, however, and cannot be bypassed while airborne.',
    apply: 'You float into the air!',
  },
  PotionOfLiquidFlame: {
    name: 'Potion of Liquid Flame',
    desc: 'This flask contains an unstable compound which will burst violently into flame upon exposure to open air.',
  },
  PotionOfMight: {
    name: 'Potion of Might',
    apply: 'Newfound strength surges through your body.',
    desc: 'This powerful liquid will course through your muscles, permanently increasing your strength by one point and health by five points.',
    status: '+1 str, +5 ht',
  },
  PotionOfMindVision: {
    name: 'Potion of Mind Vision',
    desc: 'After drinking this, your mind will become attuned to the psychic signature of distant creatures, enabling you to sense biological presences through walls. Also this potion will permit you to see through nearby walls and doors.',
    others: "You can somehow feel the presence of other creatures' minds!",
    alone: 'You can somehow tell that you are alone on this level at the moment.',
  },
  PotionOfParalyticGas: {
    name: 'Potion of Paralytic Gas',
    desc: 'Upon exposure to open air, the liquid in this flask will vaporize into a numbing yellow haze. Anyone who inhales the cloud will be paralyzed instantly, unable to move for some time after the cloud dissipates. This item can be thrown at distant enemies to catch them within the effect of the gas.',
  },
  PotionOfPurity: {
    name: 'Potion of Purification',
    desc: 'This reagent will quickly neutralize all harmful gases in the area of effect. Drinking it will give you a temporary immunity to such gases.',
    freshness: 'You feel uncommon freshness in the air.',
    noSmell: "You've stopped sensing any smells!",
  },
  PotionOfStrength: {
    name: 'Potion of Strength',
    desc: 'This powerful liquid will course through your muscles, permanently increasing your strength by one point.',
    apply: 'Newfound strength surges through your body.',
    status: '+1 str',
  },
  PotionOfToxicGas: {
    name: 'Potion of Toxic Gas',
    desc: 'Uncorking or shattering this pressurized glass will cause its contents to explode into a deadly cloud of toxic green gas. You might choose to fling this potion at distant enemies instead of uncorking it by hand.',
  },
} as const;
