// 每条西班牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badge.monstersSlain1': ['remixed', 'Badges_MonsterSlain1'],
  'Badge.monstersSlain2': ['remixed', 'Badges_MonsterSlain2'],
  'Badge.monstersSlain3': ['remixed', 'Badges_MonsterSlain3'],
  'Badge.monstersSlain4': ['remixed', 'Badges_MonsterSlain4'],
  'Badge.goldCollected1': ['remixed', 'Badges_GoldColleted1'],
  'Badge.goldCollected2': ['remixed', 'Badges_GoldColleted2'],
  'Badge.goldCollected3': ['remixed', 'Badges_GoldColleted3'],
  'Badge.goldCollected4': ['remixed', 'Badges_GoldColleted4'],
  'Badge.levelReached1': ['remixed', 'Badges_LevelReached1'],
  'Badge.levelReached2': ['remixed', 'Badges_LevelReached2'],
  'Badge.levelReached3': ['remixed', 'Badges_LevelReached3'],
  'Badge.levelReached4': ['remixed', 'Badges_LevelReached4'],
  'Badge.allPotionsIdentified': ['remixed', 'Badges_AllPotions'],
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': ['remixed', 'Badges_AllWands'],
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['anillos y varitas identificadas', 'pergaminos, anillos y varitas identificados']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': ['remixed', 'Badges_DeathPoison'],
  'Badge.deathFromGas': ['remixed', 'Badges_DeathGas'],
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': {
    from: ['remixed', 'Badges_Yasd'],
    edits: [['amp;', '']],
    reason: '取自 remixed 的 Badges_Yasd，仓库里的 & 写成实体，这里还原',
  },
  'Badge.bossSlain1': {
    own: '自译，未经母语者审校',
  },
  'Badge.bossSlain2': {
    own: '自译，未经母语者审校',
  },
  'Badge.bossSlain3': {
    own: '自译，未经母语者审校',
  },
  'Badge.bossSlain4': {
    own: '自译，未经母语者审校',
  },
  'Badge.bossSlain1AllClasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.bossSlain3AllSubclasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.ringOfHaggler': ['remixed', 'Badges_RingHaggler'],
  'Badge.ringOfThorns': ['remixed', 'Badges_RingThorns'],
  'Badge.strengthAttained1': ['remixed', 'Badges_StrengthAttained1'],
  'Badge.strengthAttained2': ['remixed', 'Badges_StrengthAttained2'],
  'Badge.strengthAttained3': ['remixed', 'Badges_StrengthAttained3'],
  'Badge.strengthAttained4': ['remixed', 'Badges_StrengthAttained4'],
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': ['remixed', 'Badges_ItemLvl1'],
  'Badge.itemLevel2': ['remixed', 'Badges_ItemLvl2'],
  'Badge.itemLevel3': ['remixed', 'Badges_ItemLvl3'],
  'Badge.itemLevel4': ['remixed', 'Badges_ItemLvl4'],
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.masteryCombo': ['remixed', 'Badges_MasteryCombo'],
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': ['remixed', 'Badges_PotionsCooked4'],
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [['Nivel completado', 'Piso completado']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'Badge.grimWeapon': ['remixed', 'Badges_GrimWepon'],
  'Badge.piranhas': ['remixed', 'Badges_Piranhas'],
  'Badge.nightHunter': {
    own: '自译，未经母语者审校',
  },
  'Badge.gamesPlayed1': ['remixed', 'Badges_GamesPlayed1'],
  'Badge.gamesPlayed2': ['remixed', 'Badges_GamesPlayed2'],
  'Badge.gamesPlayed3': ['remixed', 'Badges_GamesPlayed3'],
  'Badge.gamesPlayed4': ['remixed', 'Badges_GamesPlayed4'],
  'Badge.happyEnd': ['remixed', 'Badges_HappyEnd'],
  'Badge.champion': ['remixed', 'Badges_Champion'],
  'Badge.supporter': ['remixed', 'Badges_Supporter'],
  'Challenges.noFood': ['shattered', 'challenges.no_food'],
  'Challenges.noArmor': ['shattered', 'challenges.no_armor'],
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': ['shattered', 'challenges.no_scrolls'],
  'ResultDescriptions.mob': {
    from: ['remixed', 'ResultDescriptions_Mob'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.boss': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [
      ['pot tu propio %1$s en el nivel %2$d', 'por tu propia {wand} en el nivel {depth}'],
      ['en el nivel', 'en el piso'],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'ResultDescriptions.glyph': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.bomb': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.poison': {
    from: ['remixed', 'ResultDescriptions_Poison'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.ooze': {
    from: ['remixed', 'ResultDescriptions_Ooze'],
    edits: [
      ['caústico en el nivel %d', 'cáustico en el nivel {depth}'],
      ['en el nivel', 'en el piso'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ResultDescriptions.fall': {
    from: ['remixed', 'ResultDescriptions_Fall'],
    edits: [['en el nivel', 'en el piso']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
  'ResultDescriptions.viscosity': {
    own: '自译，未经母语者审校',
  },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      ['sus niveles superiores', 'sus pisos superiores'],
      ['estos niveles', 'estos pisos'],
    ],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [['ha', 'a']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      ['gnolls y algunos animales', 'gnolls y animales'],
      ['interesarle', 'interesar'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        'en una ocasión una de las ciudades-estado mas grandes',
        'en otro tiempo la mayor de las ciudades-estado enanas',
      ],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [['estos niveles', 'estos pisos']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'tu. Algunos de ellos han vuelto con tesoros y artefactos mágicos, pero de la mayoría no se ha vuelto a saber nada. Pero ninguno ha logrado recuperar el Amuleto de Yendor, él',
        'tú. Algunos de ellos han vuelto con tesoros y artefactos mágicos, pero de la mayoría no se ha vuelto a saber nada. Pero ninguno ha logrado recuperar el Amuleto de Yendor, el',
      ],
    ],
    reason:
      '取自 remixed 的 IntroScene_Txt，去掉仓库译文首尾的空格；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
} satisfies TranslationSources<typeof en>;
