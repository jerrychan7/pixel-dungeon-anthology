// 每条巴西葡萄牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badge.monstersSlain1': ['remixed', 'Badges_MonsterSlain1'],
  'Badge.monstersSlain2': ['remixed', 'Badges_MonsterSlain2'],
  'Badge.monstersSlain3': ['remixed', 'Badges_MonsterSlain3'],
  'Badge.monstersSlain4': ['remixed', 'Badges_MonsterSlain4'],
  'Badge.goldCollected1': {
    from: ['remixed', 'Badges_GoldColleted1'],
    edits: [['ouro coletado', 'moedas de ouro coletadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.goldCollected2': {
    from: ['remixed', 'Badges_GoldColleted2'],
    edits: [['ouro coletado', 'moedas de ouro coletadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.goldCollected3': {
    from: ['remixed', 'Badges_GoldColleted3'],
    edits: [['ouro coletado', 'moedas de ouro coletadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.goldCollected4': {
    from: ['remixed', 'Badges_GoldColleted4'],
    edits: [['ouro coletado', 'moedas de ouro coletadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.levelReached1': {
    from: ['remixed', 'Badges_LevelReached1'],
    edits: [['Level 6 conquistado', 'Nível 6 alcançado']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.levelReached2': {
    from: ['remixed', 'Badges_LevelReached2'],
    edits: [['Level 12 conquistado', 'Nível 12 alcançado']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.levelReached3': {
    from: ['remixed', 'Badges_LevelReached3'],
    edits: [['Level 18 conquistado', 'Nível 18 alcançado']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.levelReached4': {
    from: ['remixed', 'Badges_LevelReached4'],
    edits: [['Level 24 conquistado', 'Nível 24 alcançado']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.allPotionsIdentified': ['remixed', 'Badges_AllPotions'],
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': ['remixed', 'Badges_AllWands'],
  'Badge.allItemsIdentified': {
    from: ['remixed', 'Badges_AllItems'],
    edits: [['amp;', '']],
    reason: '取自 remixed 的 Badges_AllItems，仓库里的 & 写成实体，这里还原',
  },
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
  'Badge.deathFromFire': ['remixed', 'Badges_DeathFire'],
  'Badge.deathFromPoison': ['remixed', 'Badges_DeathPoison'],
  'Badge.deathFromGas': ['remixed', 'Badges_DeathGas'],
  'Badge.deathFromHunger': ['remixed', 'Badges_DeathHunger'],
  'Badge.deathFromGlyph': {
    own: '自译，未经母语者审校',
  },
  'Badge.deathFromFalling': {
    from: ['remixed', 'Badges_DeathFalling'],
    edits: [['Queda.', 'Queda']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Badge.foodEaten1': {
    from: ['remixed', 'Badges_FoodEaten1'],
    edits: [['comidos', 'consumidos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.foodEaten2': {
    from: ['remixed', 'Badges_FoodEaten2'],
    edits: [['comidos', 'consumidos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.foodEaten3': {
    from: ['remixed', 'Badges_FoodEaten3'],
    edits: [['comidos', 'consumidos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.foodEaten4': {
    from: ['remixed', 'Badges_FoodEaten4'],
    edits: [['comidos', 'consumidos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.itemLevel1': {
    from: ['remixed', 'Badges_ItemLvl1'],
    edits: [['Level', 'nível']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.itemLevel2': {
    from: ['remixed', 'Badges_ItemLvl2'],
    edits: [['Level', 'nível']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [['Level', 'nível']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.itemLevel4': {
    from: ['remixed', 'Badges_ItemLvl4'],
    edits: [['Level', 'nível']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.rare': ['remixed', 'Badges_RareAll'],
  'Badge.victory': ['remixed', 'Badges_Victory'],
  'Badge.victoryAllClasses': {
    own: '自译，未经母语者审校',
  },
  'Badge.masteryCombo': {
    own: '自译，未经母语者审校',
  },
  'Badge.potionsCooked1': {
    from: ['remixed', 'Badges_PotionsCooked1'],
    edits: [['realizadas', 'preparadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.potionsCooked2': {
    from: ['remixed', 'Badges_PotionsCooked2'],
    edits: [['realizadas', 'preparadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.potionsCooked3': {
    from: ['remixed', 'Badges_PotionsCooked3'],
    edits: [['realizadas', 'preparadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.potionsCooked4': {
    from: ['remixed', 'Badges_PotionsCooked4'],
    edits: [['realizadas', 'preparadas']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badge.noMonstersSlain': {
    from: ['remixed', 'Badges_NoMonsterSlain'],
    edits: [
      ['Level concluído sem matar nenhum mostro', 'Nível concluído sem matar nenhum monstro'],
      ['Nível concluído', 'Andar concluído'],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [['Grim', 'mortal']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
  'Challenges.noArmor': ['shattered', 'challenges.no_armor'],
  'Challenges.noHealing': ['shattered', 'challenges.no_healing'],
  'Challenges.noHerbalism': ['shattered', 'challenges.no_herbalism'],
  'Challenges.swarmIntelligence': ['shattered', 'challenges.swarm_intelligence'],
  'Challenges.darkness': ['shattered', 'challenges.darkness'],
  'Challenges.noScrolls': ['shattered', 'challenges.no_scrolls'],
  'ResultDescriptions.mob': {
    from: ['remixed', 'ResultDescriptions_Mob'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.boss': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [
      ['por você mesmo %1$s no nível %2$d', 'pela sua própria {wand} no nível {depth}'],
      ['no nível', 'no andar'],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'ResultDescriptions.glyph': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.bomb': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [
      ['descarga de %1$s no nível %2$d', 'uma descarga de {trap} no nível {depth}'],
      ['no nível', 'no andar'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ResultDescriptions.burning': {
    from: ['remixed', 'ResultDescriptions_Burning'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.hunger': {
    from: ['remixed', 'ResultDescriptions_Hunger'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.poison': {
    from: ['remixed', 'ResultDescriptions_Poison'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.gas': {
    from: ['remixed', 'ResultDescriptions_Gas'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.ooze': {
    from: ['remixed', 'ResultDescriptions_Ooze'],
    edits: [
      ['Morreu com lodo tóxico no nível %d', 'Morto por muco cáustico no nível {depth}'],
      ['no nível', 'no andar'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ResultDescriptions.fall': {
    from: ['remixed', 'ResultDescriptions_Fall'],
    edits: [['no nível', 'no andar']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
  'ResultDescriptions.viscosity': {
    own: '自译，未经母语者审校',
  },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      ['magia negra', 'magia maligna'],
      ['perigosos.', 'tão perigosos.'],
      ['níveis superiores', 'andares superiores'],
      ['estes níveis', 'estes andares'],
      ['O Calabouço', 'A Masmorra'],
      ['chamá-lo', 'chamá-la'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'idéia muito inteligente já que era praticamente impossível fugir. Mas logo veio a Peste Negra, deixando os prisioneiros e guardas Loucos. No final, a prisão foi abandonada, apesar de alguns presos ficaram',
        'ideia muito inteligente, já que era realmente muito difícil fugir deste lugar. Mas logo um miasma sombrio começou a subir das profundezas, enlouquecendo prisioneiros e guardas. No fim, a prisão foi abandonada, embora alguns condenados tenham sido deixados',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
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
      [
        'de Metropolis. Após a vitória cara da guerra com os antigos deuses, os anões estavam muito fracos para eliminá-los dos demônios restantes. Aos poucos, os demônios aumentaram seu controle sobre esse lugar e agora é chamado Demon Halls. Muitos poucos aventureiros já desceram até aqui...',
        'da Metrópole. Depois da custosa vitória na guerra contra o antigo deus, os anões estavam enfraquecidos demais para expulsar os demônios restantes. Aos poucos, os demônios apertaram seu domínio sobre este lugar, que agora é chamado de Salões Demoníacos. Pouquíssimos aventureiros já desceram tão fundo...',
      ],
      ['estes níveis', 'estes andares'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      ['no calabouço', 'na masmorra'],
      ['do calabouço', 'da masmorra'],
    ],
    reason: '按术语对照表统一叫法',
  },
} satisfies TranslationSources<typeof en>;
