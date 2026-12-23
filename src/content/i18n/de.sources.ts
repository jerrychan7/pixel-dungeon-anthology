// 每条德语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Badge.levelReached1': {
    from: ['remixed', 'Badges_LevelReached1'],
    edits: [['Level', 'Stufe']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.levelReached2': {
    from: ['remixed', 'Badges_LevelReached2'],
    edits: [['Level', 'Stufe']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.levelReached3': {
    from: ['remixed', 'Badges_LevelReached3'],
    edits: [['Level', 'Stufe']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.levelReached4': {
    from: ['remixed', 'Badges_LevelReached4'],
    edits: [['Level', 'Stufe']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.allPotionsIdentified': ['remixed', 'Badges_AllPotions'],
  'Badge.allScrollsIdentified': ['remixed', 'Badges_AllScrolls'],
  'Badge.allRingsIdentified': ['remixed', 'Badges_AllRings'],
  'Badge.allWandsIdentified': ['remixed', 'Badges_AllWands'],
  'Badge.allItemsIdentified': ['remixed', 'Badges_AllItems'],
  'Badge.allBagsBought': ['remixed', 'Badges_AllBags'],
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
  'Badge.ringOfHaggler': ['remixed', 'Badges_RingHaggler'],
  'Badge.ringOfThorns': {
    from: ['remixed', 'Badges_RingThorns'],
    edits: [['Dornenring', 'Ring der Dornen']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Badge.strengthAttained1': ['remixed', 'Badges_StrengthAttained1'],
  'Badge.strengthAttained2': ['remixed', 'Badges_StrengthAttained2'],
  'Badge.strengthAttained3': ['remixed', 'Badges_StrengthAttained3'],
  'Badge.strengthAttained4': ['remixed', 'Badges_StrengthAttained4'],
  'Badge.foodEaten1': ['remixed', 'Badges_FoodEaten1'],
  'Badge.foodEaten2': ['remixed', 'Badges_FoodEaten2'],
  'Badge.foodEaten3': ['remixed', 'Badges_FoodEaten3'],
  'Badge.foodEaten4': ['remixed', 'Badges_FoodEaten4'],
  'Badge.itemLevel1': {
    from: ['remixed', 'Badges_ItemLvl1'],
    edits: [['mit Level 3 errung', 'der Stufe 3 erworb']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.itemLevel2': {
    from: ['remixed', 'Badges_ItemLvl2'],
    edits: [['mit Level 6 errung', 'der Stufe 6 erworb']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.itemLevel3': {
    from: ['remixed', 'Badges_ItemLvl3'],
    edits: [['mit Level 9 errung', 'der Stufe 9 erworb']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.itemLevel4': {
    from: ['remixed', 'Badges_ItemLvl4'],
    edits: [['mit Level 12 errung', 'der Stufe 12 erworb']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
    edits: [['Level abgeschlossen', 'Ebene abgeschlossen,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badge.grimWeapon': {
    from: ['remixed', 'Badges_GrimWepon'],
    edits: [['G', 'g']],
    reason: '按评审意见订正拼写、标点、语法和误译',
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
    edits: [['Ist durch %1$s auf Ebene %2$d gestorben', 'Getötet auf Ebene {depth}: {mob}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ResultDescriptions.boss': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [
      [
        'Ist von dem %1$s auf Ebene %2$d getötet worden',
        'Vom Boss getötet auf Ebene {depth}: {boss}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ResultDescriptions.wand': {
    from: ['remixed', 'ResultDescriptions_Wand'],
    edits: [
      [
        'Ist durch sein eigenen %1$s auf Ebene %2$d gestorben',
        'Durch den eigenen Zauberstab gestorben auf Ebene {depth}: {wand}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ResultDescriptions.glyph': {
    from: ['remixed', 'ResultDescriptions_Boss'],
    edits: [
      ['Ist von dem %1$s auf Ebene %2$d getötet worden', 'Getötet auf Ebene {depth}: {glyph}'],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ResultDescriptions.bomb': {
    own: '自译，未经母语者审校',
  },
  'ResultDescriptions.trap': {
    from: ['remixed', 'ResultDescriptions_Trap'],
    edits: [
      [
        'Ist durch eine Entladung von %1$s auf Ebene %2$d gestorben',
        'Durch eine Falle gestorben auf Ebene {depth}: {trap}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ResultDescriptions.burning': ['remixed', 'ResultDescriptions_Burning'],
  'ResultDescriptions.hunger': ['remixed', 'ResultDescriptions_Hunger'],
  'ResultDescriptions.poison': ['remixed', 'ResultDescriptions_Poison'],
  'ResultDescriptions.gas': ['remixed', 'ResultDescriptions_Gas'],
  'ResultDescriptions.bleeding': {
    from: ['remixed', 'ResultDescriptions_Bleeding'],
    edits: [['%d verblutet.', '{depth} verblutet']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ResultDescriptions.ooze': ['remixed', 'ResultDescriptions_Ooze'],
  'ResultDescriptions.fall': ['remixed', 'ResultDescriptions_Fall'],
  'ResultDescriptions.win': ['shattered', 'rankings$record.won'],
  'ResultDescriptions.viscosity': {
    own: '自译，未经母语者审校',
  },
  'WndStory.sewers': {
    from: ['remixed', 'WndStory_Sewers'],
    edits: [
      [
        'die oberen Ebenen bilden sozusagen das Abwassersystem der Stadt. Daher sollten sie nicht allzu schwer sein. Keiner nennt sie einen sicheren Platz, aber du wirst hier nicht gegen mächtige Magie kämpfen müss',
        'seine oberen Ebenen bilden sogar die Kanalisation der Stadt. Da sie dem Namen nach noch zur Stadt gehören, sind diese Ebenen nicht allzu gefährlich. Niemand würde sie einen sicheren Ort nennen, aber wenigstens musst du dich hier nicht mit böser Magie herumschlag',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.prison': {
    from: ['remixed', 'WndStory_Prision'],
    edits: [
      [
        'für die gefährlichsten Verbrecher ein unterirdisches Gefängnis gebaut. Zu der Zeit schien es wie eine sehr kluge Idee, denn dieser Ort war wirklich sehr schwer zu entkommen. Doch bald fing es an, von unten her dunkles Miasma zu durchdringen, Gefangene und Wächter zu töten. Schließlich wurde das Gefängnis verlassen, obwohl einige Sträflinge hier eingesperrt waren',
        'ein unterirdisches Gefängnis für die gefährlichsten Verbrecher gebaut. Damals schien das eine sehr kluge Idee zu sein, denn von diesem Ort war wirklich schwer zu entkommen. Doch bald stieg von unten finsteres Miasma auf und trieb Gefangene und Wächter in den Wahnsinn. Schließlich wurde das Gefängnis aufgegeben, einige Sträflinge aber blieben hier eingesperrt',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'WndStory.caves': {
    from: ['remixed', 'WndStory_Caves'],
    edits: [
      [
        'welche sich weit unter dem verlassenen Gefängnis erstrecken, sind sehr dünn besiedelt. Sie sind zu tief, um von der Stadt ausgebeutet zu werden und zu arm an Mineralien, um das Interesse der Zwerge zu entfachen. Vor langer Zeit befand sich hier ein Handelaußenposten, doch dieser zerfiel, als die Metropole der Zwerge unterging. Hier leben nur noch',
        'die sich unter dem verlassenen Gefängnis erstrecken, sind dünn besiedelt. Sie liegen zu tief, um von der Stadt ausgebeutet zu werden, und sind zu arm an Mineralien, um das Interesse der Zwerge zu wecken. Früher gab es irgendwo hier einen Handelsposten auf dem Weg zwischen diesen beiden Staaten, doch er ging seit dem Niedergang der Zwergenmetropole zugrunde. Hier leben nur noch die allgegenwärtigen',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.metropolis': {
    from: ['remixed', 'WndStory_Metropolis'],
    edits: [
      [
        'Metropole der Zwerge war einst einer der größten Zwergenstadtstaaten. In ihrer Glanzzeit schaffte es die mechanisierte Zwergenarmee die Invasion der alten Götter mit ihrer Dämonenschar abzuwehren. Doch man erzählt sich auch, dass die wiederkehrenden Krieger den Samen der Korruption in sich trugen und dass der Sieg der Anfang des Endes für das gesamte unterirdische Königreich',
        'Zwergenmetropole war einst der größte aller Stadtstaaten der Zwerge. In ihrer Blütezeit wehrte die mechanisierte Zwergenarmee erfolgreich die Invasion des alten Gottes und seiner Dämonenarmee ab. Doch man erzählt sich, dass die heimkehrenden Krieger die Saat der Verderbnis mitbrachten und dass dieser Sieg der Anfang vom Ende des unterirdischen Königreichs',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WndStory.halls': {
    from: ['remixed', 'WndStory_Halls'],
    edits: [
      [
        'In der Vergangenheit waren dies die Randgebiete der Metropole. Nach dem kostenspieligen Sieg in der Schlacht gegen die Alten Götter waren die Zwerge zu geschwächt, um die übrigen Dämonen zu beseitigen. Nach und nach haben die Dämonen ihren Griff um dieses Gebiet gefestigt, welches nun die Hallen der Dämonen genannt wird. Nur sehr wenige Abenteurer sind jemals hier her gekomm',
        'Einst waren diese Ebenen die Außenbezirke der Metropole. Nach dem teuer erkauften Sieg im Krieg gegen den alten Gott waren die Zwerge zu geschwächt, um sie von den übrigen Dämonen zu säubern. Nach und nach haben die Dämonen diesen Ort immer fester in ihren Griff genommen, und nun nennt man ihn die Dämonenhallen.\n\nNur sehr wenige Abenteurer sind je so weit hinabgestieg',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'IntroScene.text': {
    from: ['remixed', 'IntroScene_Txt'],
    edits: [
      [
        'wagten sich vor dir in den Dungeon. Manche von ihnen kehrten glorreich mit Schätzen und magischen Artefakten wieder, viele wurden seitdem nie wieder gesehen. Aber keiner hat es je geschafft, das Amulett von Yendor zu beschaffen, von dem man sich erzählt, dass es tief in den Ebenen des Dungeons verborgen sein soll. Du erklärst dich bereit für die Herausforderung, aber am wichtigsten ist, dass dich das Glück anlächelt. Es ist Zeit, dein Abenteuer zu start',
        'haben sich vor dir in den Dungeon gewagt. Manche kehrten mit Schätzen und magischen Artefakten zurück, von den meisten hat man nie wieder gehört. Doch keinem ist es gelungen, das Amulett von Yendor zu bergen, das in den Tiefen des Dungeons verborgen sein soll.\n\nDu fühlst dich der Herausforderung gewachsen, und vor allem spürst du, dass dir das Glück lacht. Es ist Zeit, dein eigenes Abenteuer zu beginn',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
} satisfies TranslationSources<typeof en>;
