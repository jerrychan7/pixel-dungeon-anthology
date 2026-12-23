// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [['%sın acı bir şekilde vücudunu sıkıştır', '{item} acı verircesine bedenini sık']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        "Artık %1$s'nı tanımlayabilecek kadar aşinasınız. Bu %2$s",
        '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      [
        'Etkileşime girilen farklı büyüler bu zırhın üzerinde',
        'Farklı büyü türlerinin etkileşimi bu zırhta',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['Büyülü', 'Efsunlu']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'Yetersiz gücünden dolayı hareket hızın ve savunma yeteneğin düştü',
        'Gücün yetersiz olduğu için hareket hızın ve savunma becerin düşüyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'Yetersiz gücünden dolayı bu zırhı giymek hareket hızın ve savunma yeteneğini düşürecekti',
        'Gücün yetersiz olduğu için bu zırhı giymek hareket hızını ve savunma becerini düşürü',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Armor.typical': {
    from: ['remixed', 'Armor_Info4'],
    edits: [
      [
        'Özgün %1$s alınan saldırı başı %2$d puanlık hasarı emer ve %3$d güç puanına ihtiyaç duya',
        'Sıradan bir {name} saldırı başına en fazla {absorb} puan hasar emer ve {str} Güç puanı gerektiri',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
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
        'Kötü niyetli bir büyünün %s içinde gizlen',
        '{name} içinde kötücül bir büyünün pusuda bekle',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': {
    from: ['shattered', 'items.armor.huntressarmor.no_enemies'],
    edits: [['ünde', ' alanında']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'in içindeki bir avcı hayali kılıç fanı yaratabilir. Her bir kılıç avcının görüşündeki tekil düşmanı hedef alır, avcının elindeki silah',
        ' giyen avcı, hayalet bıçaklardan bir yelpaze yaratabilir. Her bıçak avcının görüş alanındaki bir düşmanı hedef alır ve o an kuşandığı yakın dövüş silahın',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': {
    from: ['shattered', 'items.armor.mailarmor.desc'],
    edits: [
      [
        'kilitlenmiş metal halkalar sert fakat rahat bir zırh oluşturmuş',
        'geçen metal halkalar sağlam ama esnek bir zırh oluşturur',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': {
    from: ['shattered', 'items.armor.platearmor.desc'],
    edits: [
      [
        'Büyük metal parçalar, ağırlığını kaldırabilecek her maceracı için büyük bir koruma sağlamak için bir araya ge',
        'Devasa metal levhalar, bu sersemletici ağırlığı taşıyacak kadar güçlü maceracılara eşsiz koruma sağlayan bir zırh halinde birleş',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RogueArmor.fov': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
    edits: [
      [
        'Görüş alanındaki yalnızca boş bir yere atlayabilirsin.',
        'Yalnızca görüş alanındaki boş bir yere atlayabilirsin',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RogueArmor.notRogue': ['remixed', 'RogueArmor_NotRogue'],
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': {
    from: ['shattered', 'items.armor.scalearmor.desc'],
    edits: [
      [
        'Metal pullar deri bir zırhın etrafını rahat ve iyi korunma sağlayacak bir zırh oluşturacak şekilde sarmış',
        'Deri bir yeleğe dikilen metal pullar esnek ama koruyucu bir zırh oluşturur',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
    edits: [['ılanacak', 'layacağın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
