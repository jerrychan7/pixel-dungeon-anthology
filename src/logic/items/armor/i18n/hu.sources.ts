// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [['a(z) %s fájdalmasan összeszorít', 'fájdalmasan rád szorul: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'már kitapasztaltad a(z) %1$s tárgyat, és sikerült beazonosítanod. Ez egy %2$s.',
        'Már eléggé kiismerted ezt a tárgyat ahhoz, hogy azonosítsd: {item}. Ez nem más, mint: {result}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['Mágia árad belőle.', 'Bűbáj van rajta.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'A nem megfelelő erőd miatt csökken a mozgási sebességed és a védelmi képességed.',
        '\n\nA kevés erőd miatt csökken a mozgási sebességed és a védekezőképességed. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'A nem megfelelő erőd miatt ez a páncél csökkenti a mozgási sebességedet és a védelmi képességedet.',
        '\n\nA kevés erőd miatt ez a páncél csökkentené a mozgási sebességedet és a védekezőképességedet. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        'Általánosan %1$s sebzés elnyelést biztosít támadásonként %2$d pontig, és %3$d pontnyi erőt igényel a használata.',
        '\n\nEgy átlagos darab ({name}) támadásonként legfeljebb {absorb} pont sebzést nyel el, és {str} pont erő kell hozzá. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'Gonosz mágiát érzel a(z) %s belsejében.',
        '\n\nÉrzed, hogy rosszindulatú mágia lappang benne: {name}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': {
    from: ['remixed', 'ClassArmor_Desc'],
    edits: [['Ez a dolog csodásan néz ki.', 'Ez a holmi fantasztikusan néz ki!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [
      [
        'Csak vadásznők használhatják ezt a páncélt.',
        'Ezt a páncélt csak vadásznők használhatják!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HuntressArmor.name': {
    from: ['remixed', 'HuntressArmor_Name'],
    edits: [['vadásznő köpeny', 'vadásznőköpeny']],
    reason: '对照英文改正，未经母语者审校',
  },
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'Ezt a köpenyt viselő vadásznő szellem pengék viharát idézheti meg. Az egyes pengék egyetlen célpontot vesz célba a látótávolságon belül, és az aktuális közelharci fegyver szerint okoznak sebzést.',
        'Ilyen köpenyben a vadásznő kísértetpengék legyezőjét idézheti meg. Mindegyik penge egy-egy ellenséget vesz célba a vadásznő látóterében, és az éppen viselt közelharci fegyverétől függő sebzést okoz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [
      ['Csak mágusok viselhetik ezt a páncélt.', 'Ezt a páncélt csak mágusok használhatják!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MageArmor.name': {
    from: ['remixed', 'MageArmor_Name'],
    edits: [['mágus köpeny', 'mágusköntös']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [
      ['Csak tolvajok viselhetik ezt a páncélt.', 'Ezt a páncélt csak zsiványok használhatják!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['tolvaj öltözet', 'zsiványöltözet']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': {
    from: ['remixed', 'WarriorArmor_NotWarrior'],
    edits: [
      ['Csak harcosok viselhetik ezt a páncélt.', 'Ezt a páncélt csak harcosok használhatják!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WarriorArmor.name': {
    from: ['remixed', 'WarriorArmor_Name'],
    edits: [['harci páncél', 'harcospáncél']],
    reason: '对照英文改正，未经母语者审校',
  },
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
