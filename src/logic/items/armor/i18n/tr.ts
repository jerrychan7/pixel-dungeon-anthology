// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} acı verircesine bedenini sıkıyor',
    identify: '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}.',
    broken: 'kırık {item} :{str}',
    incompatible: 'Farklı büyü türlerinin etkileşimi bu zırhtaki rünü sildi!',
    enchanted: 'Efsunlu.',
    absorb: '\n\nBu {name}, saldırı başına en fazla {absorb} puan hasar emer. ',
    encumberedWorn: '\n\nGücün yetersiz olduğu için hareket hızın ve savunma becerin düşüyor. ',
    encumberedUnworn:
      '\n\nGücün yetersiz olduğu için bu zırhı giymek hareket hızını ve savunma becerini düşürür. ',
    typical:
      '\n\nSıradan bir {name} saldırı başına en fazla {absorb} puan hasar emer ve {str} Güç puanı gerektirir. ',
    tooHeavy: 'Muhtemelen bu zırh senin için fazla ağır. ',
    wearing: '\n\nÜzerinde {name} var.',
    wearingCursed: '\n\nÜzerinde {name} var; lanetli olduğu için onu çıkaramıyorsun.',
    lurking: '\n\n{name} içinde kötücül bir büyünün pusuda beklediğini hissediyorsun.',
  },
  ClassArmor: {
    lowHealth: 'Canın çok az!',
    notEquipped: 'Bu zırhın özel yeteneğini kullanabilmek için onu giyiyor olman gerek!',
    info: 'Bu şey muhteşem görünüyor!',
  },
  ClothArmor: { name: 'kumaş zırh', info: 'Bu hafif ağırlıktaki zırh, basit koruma sağlar.' },
  HuntressArmor: {
    noEnemies: 'Görüş alanında düşman yok',
    notHuntress: 'Sadece avcılar bu zırhı kullanabilir!',
    name: 'avcı pelerini',
    info: 'Böyle bir pelerin giyen avcı, hayalet bıçaklardan bir yelpaze yaratabilir. Her bıçak avcının görüş alanındaki bir düşmanı hedef alır ve o an kuşandığı yakın dövüş silahına bağlı olarak hasar verir.',
  },
  LeatherArmor: {
    name: 'deri zırh',
    info: 'İşlenmiş canavar derisinden yapılma zırh. Kumaş zırh kadar hafif olmasa da daha iyi koruma sağlar.',
  },
  MageArmor: {
    notMage: 'Sadece büyücüler bu zırhı kullanabilir!',
    name: 'büyücü kaftanı',
    info: 'Bu görkemli kaftanı giyen büyücü erimiş toprak büyüsü yapabilir: görüş alanındaki tüm düşmanlar aynı anda alev alır ve kıpırdayamaz hale gelir.',
  },
  MailArmor: {
    name: 'zincir zırh',
    info: 'Birbirine geçen metal halkalar sağlam ama esnek bir zırh oluşturur.',
  },
  PlateArmor: {
    name: 'levha zırh',
    info: 'Devasa metal levhalar, bu sersemletici ağırlığı taşıyacak kadar güçlü maceracılara eşsiz koruma sağlayan bir zırh halinde birleştirilmiş.',
  },
  RogueArmor: {
    fov: 'Yalnızca görüş alanındaki boş bir yere atlayabilirsin',
    notRogue: 'Bu zırhı sadece haydutlar kullanabilir!',
    name: 'haydut kıyafeti',
    prompt: 'Atlayacağın yeri seç',
    info: 'Bu koyu kıyafeti giyen haydut, "duman bombası" denen bir numara yapabilir (gerçek patlayıcı kullanılmaz): onu görebilen düşmanları kör eder ve kenara sıçrar.',
  },
  ScaleArmor: {
    name: 'pul zırh',
    info: 'Deri bir yeleğe dikilen metal pullar esnek ama koruyucu bir zırh oluşturur.',
  },
  WarriorArmor: {
    notWarrior: 'Sadece savaşçılar bu zırhı kullanabilir!',
    name: 'savaşçı zırhı',
    prompt: 'Atlayacağın yönü seç',
    info: 'Bu zırh ağır görünse de savaşçının seçtiği yere kahramanca atılmasını ve yere sertçe inerek çevredeki tüm düşmanları sersemletmesini sağlar.',
  },
} satisfies Translation<typeof en, 'tr'>;
