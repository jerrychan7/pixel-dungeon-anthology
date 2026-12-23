// 每条法语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Badge.allPotionsIdentified': ['remixed', 'Badges_AllPotions'],
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': {
    from: ['remixed', 'Badges_AllWands'],
    edits: [['s les sceptres identifié', 'tes les baguettes identifiée']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['sceptr', 'baguett']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Badge.deathFromPoison': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Badge.deathFromGas': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': { own: '自译，未经母语者审校' },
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
    edits: [['Niveau complété', 'Étage terminé']],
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
  'Badge.gamesPlayed4': {
    own: '自译，未经母语者审校',
  },
  'Badge.happyEnd': ['remixed', 'Badges_HappyEnd'],
  'Badge.champion': ['remixed', 'Badges_Champion'],
  'Badge.supporter': {
    from: ['remixed', 'Badges_Supporter'],
    edits: [['n ', 'n ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Challenges.noFood': ['shattered', 'challenges.no_food'],
  'Challenges.noArmor': ['shattered', 'challenges.no_armor'],
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': ['shattered', 'challenges.no_scrolls'],
  'ResultDescriptions.mob': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.boss': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.wand': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.glyph': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.bomb': { own: '自译，未经母语者审校' },
  'ResultDescriptions.trap': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.burning': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.hunger': ['remixed', 'ResultDescriptions_Hunger'],
  'ResultDescriptions.poison': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.gas': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [["anémie à l'étage %d", "hémorragie à l'étage {depth}"]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ResultDescriptions.ooze': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.fall': { own: '原译文不能直接用；自译，未经母语者审校' },
  'ResultDescriptions.win': {
    from: ['shattered', 'rankings$record.won'],
    edits: [['Obtint', 'A obtenu']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ResultDescriptions.viscosity': {
    own: '自译，未经母语者审校',
  },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      [
        "les plus élevés sont en fait le système des égouts de la ville. Etant officiellement une partie de la ville, ces étages ne sont pas si dangereux. On ne peut pas dire que c'es",
        'supérieurs constituent en fait les égouts de la ville. Faisant officiellement partie de la ville, ces étages ne sont pas si dangereux. On ne peut pas dire que ce soi',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [['A', 'À']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      [
        "ne sont que peu peuplées. Elles sont top profondes pour être exploitées par la ville, et sont trop pauvres en minéraux pour susciter l'intérêt des nains. Il y avait un avant-poste commercial quelque part sur le chemin entre les deux nations, mais il a disparu depuis le déclin de la métropole naine. Seuls les gnolls et autres créatures souterraines résid",
        "sont peu peuplées. Elles sont trop profondes pour être exploitées par la ville, et trop pauvres en minéraux pour susciter l'intérêt des nains. Il y avait autrefois un avant-poste commercial quelque part sur la route entre ces deux États, mais il a disparu depuis le déclin de la métropole naine. Seuls les gnolls omniprésents et les animaux souterrains viv",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        "la plus grande de toutes les cités-états naines. Lors de son apogée, l'armée mécanique des nains repoussa avec succès l'invasion du dieu ancien et son armée de démons. Mais on raconte que les guerriers qui en sont revenus ont apportés les graines de la corruption avec eux, et que la victoire n'était que le début de la fin de ce",
        "autrefois la plus grande des cités-États naines. À son apogée, l'armée mécanisée des nains repoussa avec succès l'invasion du dieu ancien et de son armée de démons. Mais on raconte que les guerriers, à leur retour, ont rapporté avec eux les graines de la corruption, et que cette victoire fut le début de la fin du",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        "Ces étages sont les vestiges des banlieues de la métropole naine. Après la victoire coûteuse dans la guerre contre l'ancien dieu, les nains furent trop affaiblis pour se débarrasser des démons restants. Peu à peu les démons se sont attachés à cet endroit qu'on appelle désormais le Hall des Démons. Très peu d'aventuriers ont réussi à descendre",
        "Autrefois, ces étages formaient les faubourgs de la métropole. Après leur victoire chèrement payée contre le dieu ancien, les nains étaient trop affaiblis pour les débarrasser des démons restants. Peu à peu, les démons ont resserré leur emprise sur cet endroit, désormais appelé le Hall des Démons.\n\nTrès peu d'aventuriers sont descendus",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'IntroScene.text': { own: '原译文不能直接用；自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
