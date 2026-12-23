// 每条乌克兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Badge.allPotionsIdentified': {
    own: '自译，未经母语者审校',
  },
  'Badge.allScrollsIdentified': {
    own: '自译，未经母语者审校',
  },
  'Badge.allRingsIdentified': {
    own: '自译，未经母语者审校',
  },
  'Badge.allWandsIdentified': {
    from: ['remixed', 'Badges_AllWands'],
    edits: [['ідентифіковано', 'розпізнано']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.allItemsIdentified': {
    own: '自译，未经母语者审校',
  },
  'Badge.allBagsBought': {
    from: ['remixed', 'Badges_AllBags'],
    edits: [['Всі ', 'Усі ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': ['remixed', 'Badges_DeathPoison'],
  'Badge.deathFromGas': ['remixed', 'Badges_DeathGas'],
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromFalling': ['remixed', 'Badges_DeathFalling'],
  'Badge.yasd': ['remixed', 'Badges_Yasd'],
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
  'Badge.ringOfHaggler': {
    from: ['remixed', 'Badges_RingHaggler'],
    edits: [['Торговця', 'торговця']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.ringOfThorns': {
    from: ['remixed', 'Badges_RingThorns'],
    edits: [['Шипів', 'шипів']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.strengthAttained1': {
    own: '自译，未经母语者审校',
  },
  'Badge.strengthAttained2': {
    own: '自译，未经母语者审校',
  },
  'Badge.strengthAttained3': {
    own: '自译，未经母语者审校',
  },
  'Badge.strengthAttained4': {
    own: '自译，未经母语者审校',
  },
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': ['remixed', 'Badges_ItemLvl1'],
  'Badge.itemLevel2': ['remixed', 'Badges_ItemLvl2'],
  'Badge.itemLevel3': ['remixed', 'Badges_ItemLvl3'],
  'Badge.itemLevel4': ['remixed', 'Badges_ItemLvl4'],
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': {
    from: ['remixed', 'Badges_Victory'],
    edits: [['Ендора', 'Єндера']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.victoryAllClasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.masteryCombo': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked1': ['remixed', 'Badges_PotionsCooked1'],
  'Badge.potionsCooked2': ['remixed', 'Badges_PotionsCooked2'],
  'Badge.potionsCooked3': ['remixed', 'Badges_PotionsCooked3'],
  'Badge.potionsCooked4': ['remixed', 'Badges_PotionsCooked4'],
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [['Рівень завершено ', 'Поверх пройдено ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.grimWeapon': {
    own: '自译，未经母语者审校',
  },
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
  'Challenges.noArmor': {
    from: ['shattered', 'challenges.no_armor'],
    edits: [['- ', '— ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': {
    own: '自译，未经母语者审校',
  },
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.mob': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.boss': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.wand': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.glyph': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.bomb': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.trap': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.burning': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.hunger': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.poison': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [
      ['Загинув ', 'Смерть '],
      ['рівні %d', 'поверсі {depth}'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ResultDescriptions.bleeding': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.ooze': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.fall': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.win': {
    from: ['shattered', 'rankings$record.won'],
    edits: [['Здобув ', 'Здобуто ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ResultDescriptions.viscosity': {
    own: '自译，未经母语者审校',
  },
  'WndStory.sewers': {
    own: '自译，未经母语者审校',
  },
  'WndStory.prison': {
    own: '自译，未经母语者审校',
  },
  'WndStory.caves': {
    own: '自译，未经母语者审校',
  },
  'WndStory.metropolis': {
    own: '自译，未经母语者审校',
  },
  'WndStory.halls': {
    own: '自译，未经母语者审校',
  },
  'IntroScene.text': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
