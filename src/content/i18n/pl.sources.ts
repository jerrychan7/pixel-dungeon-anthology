// 每条波兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badge.monstersSlain1': ['remixed', 'Badges_MonsterSlain1'],
  'Badge.monstersSlain2': ['remixed', 'Badges_MonsterSlain2'],
  'Badge.monstersSlain3': ['remixed', 'Badges_MonsterSlain3'],
  'Badge.monstersSlain4': ['remixed', 'Badges_MonsterSlain4'],
  'Badge.goldCollected1': {
    own: '自译，未经母语者审校',
  },
  'Badge.goldCollected2': {
    own: '自译，未经母语者审校',
  },
  'Badge.goldCollected3': {
    own: '自译，未经母语者审校',
  },
  'Badge.goldCollected4': {
    own: '自译，未经母语者审校',
  },
  'Badge.levelReached1': ['remixed', 'Badges_LevelReached1'],
  'Badge.levelReached2': ['remixed', 'Badges_LevelReached2'],
  'Badge.levelReached3': ['remixed', 'Badges_LevelReached3'],
  'Badge.levelReached4': ['remixed', 'Badges_LevelReached4'],
  'Badge.allPotionsIdentified': {
    from: ['remixed', 'Badges_AllPotions'],
    edits: [['eliksiry ', 'mikstury ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': {
    from: ['remixed', 'Badges_AllWands'],
    edits: [['kostury ', 'różdżki ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.allItemsIdentified': {
    own: '自译，未经母语者审校',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromPoison': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromGas': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromHunger': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromGlyph': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromFalling': {
    own: '自译，未经母语者审校',
  },
  'Badge.yasd': {
    own: '自译，未经母语者审校',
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
  'Badge.ringOfHaggler': {
    own: '自译，未经母语者审校',
  },
  'Badge.ringOfThorns': {
    own: '自译，未经母语者审校',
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
  'Badge.foodEaten1': {
    own: '自译，未经母语者审校',
  },
  'Badge.foodEaten2': {
    own: '自译，未经母语者审校',
  },
  'Badge.foodEaten3': {
    own: '自译，未经母语者审校',
  },
  'Badge.foodEaten4': {
    own: '自译，未经母语者审校',
  },
  'Badge.itemLevel1': {
    own: '自译，未经母语者审校',
  },
  'Badge.itemLevel2': {
    own: '自译，未经母语者审校',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [
      ['Pozyskano ', 'Zdobyto '],
      ['9-tego ', '9. '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.itemLevel4': {
    own: '自译，未经母语者审校',
  },
  'Badge.rare': {
    from: ['remixed', 'Badges_RareAll'],
    edits: [['unikatowe ', 'rzadkie ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.victory': {
    own: '自译，未经母语者审校',
  },
  'Badge.victoryAllClasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.masteryCombo': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked1': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked2': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked3': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked4': {
    own: '自译，未经母语者审校',
  },
  'Badge.noMonstersSlain': {
    own: '自译，未经母语者审校',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [
      ['Ponurą ', ''],
      ['ą', 'ą kostuchy'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Badge.piranhas': {
    own: '自译，未经母语者审校',
  },
  'Badge.nightHunter': {
    own: '自译，未经母语者审校',
  },
  'Badge.gamesPlayed1': {
    own: '自译，未经母语者审校',
  },
  'Badge.gamesPlayed2': {
    own: '自译，未经母语者审校',
  },
  'Badge.gamesPlayed3': {
    own: '自译，未经母语者审校',
  },
  'Badge.gamesPlayed4': {
    own: '自译，未经母语者审校',
  },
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
    own: '自译，未经母语者审校',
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
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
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
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      ['W przeszłości ', 'Dawniej '],
      ['kosztownym ', 'okupionym wielkimi stratami '],
      ['przeciwko Prastaremu Bogowi, ', 'z prastarym bogiem '],
      ['słabe ', 'osłabione, '],
      [
        'demonicznego plugastwa. Ostatecznie demony zacisnęły swe szpony ',
        'niedobitków demonów. Demony stopniowo zacieśniały uchwyt ',
      ],
      ['teraz ', 'dziś '],
      ['ono ', 'je '],
      ['Korytarzami. ', 'Komnatami. '],
      ['dotarło ', 'zeszło '],
      ['daleko...', 'głęboko...'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      ['Wielu ', 'Przed tobą wielu '],
      ['przed tobą ', 'najróżniejszego rodzaju '],
      ['Lochu. ', 'Lochów. '],
      ['z nich powrócili ', 'wrócili '],
      ['których częstokroć nawet wcześniej nie słyszano. ', 'większości słuch zaginął. '],
      ['odzyskać ', 'zdobyć '],
      ['o którym krążą słuchy że jest ', 'który podobno '],
      ['ty ', 'ty jest '],
      ['Lochu. Postanawiasz ', 'Lochów. Czujesz, '],
      ['jesteś gotowy ', 'to wyzwanie '],
      ['wyzwanie, ale ', 'twoje siły, a '],
      ['czujesz ', ''],
      ['fortuna ', 'los '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
} satisfies TranslationSources<typeof en>;
