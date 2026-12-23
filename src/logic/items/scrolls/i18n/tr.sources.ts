// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['iken bir parşömen okuyamazsın.', 'haldeyken parşömen okuyamazsın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['%s" parşömen', '{rune}" parşömeni']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'bir yazıyla kaplı ve rün %s başlığını taşıyor. Yüksek sesle okunduğunda ne yapacağını kim bile',
        'yazılarla kaplı ve başlığında şu rün var: {rune}. Yüksek sesle okununca ne yapacağını kim ',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        ' kullanımını gerçekten iptal etmek istiyor musunuz? Her şekilde tüketilecektir',
        'i kullanmaktan gerçekten vazgeçmek istiyor musun? Yine de tükenecek',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': ['shattered', 'items.quest.escapecrystal.prompt'],
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [
      [
        ' boyunca yankılanan zorlu bir kükreme yaya',
        'ın her yanında yankılanan meydan okuyan bir kükreme salıyo',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Bu parşömen yüksek sesle okunduğunda, tüm canavarları uyandıracak ve onları okuyucunun konumuna karşı uyaracak zorlu bir kükreme çıkarı',
        'Yüksek sesle okununca bu parşömen, tüm canavarları uyandıran ve okuyanın yerini onlara bildiren meydan okuyan bir kükreme sala',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': {
    from: ['shattered', 'items.scrolls.scrollofidentify.name'],
    edits: [['tanımlama p', 'Tanımlama P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [['mak için bir öğe seçin', 'nacak bir eşya seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfIdentify.itIs': {
    from: ['remixed', 'ScrollOfIdentify_Info1'],
    edits: [[' %s', ': {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfIdentify.info': {
    from: ['remixed', 'ScrollOfIdentify_Info'],
    edits: [['öğeni', 'eşyanı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfLullaby.name': {
    from: ['shattered', 'items.scrolls.scrolloflullaby.name'],
    edits: [['ninni p', 'Ninni P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['melodi söylü', 'ezgi mırıldanı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [['melodi söyler ve %s uykuya dala', 'ezgi mırıldanıyor ve {name} uykuya dalıyo']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      ['melodi söyler ve canavarlar uykuya dala', 'ezgi mırıldanıyor ve canavarlar uykuya dalıyo'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      [
        'Rahatlatıcı bir melodi görüş alanınızdaki tüm yaratıkları derin bir uykuya sokarak size kaçma veya onlara sürpriz bir saldırı yapma şansı',
        'Yatıştırıcı bir ezgi görüş alanındaki tüm yaratıkları derin uykuya daldırır; kaçman veya sürpriz bir saldırı yapman için fırsat',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['bölümün düzeninden haberdarsı', 'katın planını biliyorsu']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfMagicMapping.name': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
    edits: [['büyülü haritalama p', 'Sihirli Haritalama P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'duğunda, kristal berraklığında bir resim hafızana kazınarak katın tüm sırlarını açığa çıkartır ve isabetli bir haritasını çıkartır. Eşya ve yaratıkların yerleri belirlenmemiş olarak kalacaktır',
        'unca katın tam planı hafızana kristal berraklığında kazınır ve tüm gizli sırlar açığa çıkar. Eşyaların ve yaratıkların yerleri ise bilinmez',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfMirrorImage.name': {
    from: ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
    edits: [['ayna görüntü p', 'Ayna Görüntüsü P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        ' üzerindeki büyü, okuyucunun düşmanlarını kovalayacak hayali ikizlerini yaratacak',
        'deki büyü, okuyanın düşmanlarını kovalayacak hayalî ikizlerini yara',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        ' içindeki tüm yaratıklara büyük bir hasar vermek için psiyonik olarak yönlendirilebilen yıkıcı enerji içerir. Eşlik eden bir ışık parıltısı, parşömeni okuyan kişi de dahil olmak üzere',
        'ndaki tüm yaratıklara büyük hasar vermek için zihin gücüyle yönlendirilebilen yıkıcı bir enerji içerir. Eşlik eden ışık patlaması, parşömeni okuyan dahil',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRecharging.name': {
    from: ['shattered', 'items.scrolls.scrollofrecharging.name'],
    edits: [['reşarj p', 'Yeniden Şarj P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [['bir enerji dalgası sürünüze doğru ilerl', 'sırt çantandan bir enerji dalgası geç']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'saklı olan ham büyülü güç, serbest bırakıldığında okuyucunun tüm asalarını tam güçle şarj edecekt',
        'bağlı ham büyü gücü salınınca okuyanın tüm asalarını tam şarja getir',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      [
        'ız temizleyici bir ışıkla parlıyor ve kötü niyetli',
        ' arındırıcı bir ışıkla parlıyor ve kötücül',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [['ız temizleyici bir ışıkla parlıyor', ' arındırıcı bir ışıkla parlıyor,']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRemoveCurse.name': {
    from: ['shattered', 'items.scrolls.scrollofremovecurse.name'],
    edits: [['kaldırma p', 'Kaldırma P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        ' üzerindeki büyü, okuyucunun silahından, zırhından, yüzüklerinden ve taşıdığı eşyalardan, kullanıcının bunları çıkarmasını engelleyebilecek her türlü kötü büyüyü anında çıkaracaktı',
        'deki büyü, okuyanın silahından, zırhından, yüzüklerinden ve taşıdığı eşyalardan, onları çıkarmayı engelleyebilecek her kötü büyüyü anında söke',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [[' yerin güçlü büyü aurası ışınlanmanız', 'ranın güçlü büyü aurası ışınlanman']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTeleportation.name': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.name'],
    edits: [['ışınlama p', 'Işınlanma P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      [
        ' üzerindeki büyü, okuyucuyu anında zindan katında rastgele bir yere götürür. Tehlikeli bir durumdan kaçmak için kullanılabilir, ancak şanssı',
        'deki büyü okuyanı anında zindan katında rastgele bir yere taşır. Tehlikeli bir durumdan kaçmak için kullanılabilir, ama talihsi',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTerror.name': {
    from: ['shattered', 'items.scrolls.scrollofterror.name'],
    edits: [['terör p', 'Dehşet P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [['muazzam bir kırmızı ışık parlaması yayıyor.', 'parlak bir kızıl ışık saçıyor']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        'en muazzam bir kırmızı ışık parlaması yaydı ve %s kaçmaya başladı',
        'men parlak bir kızıl ışık saçıyor ve {name} kaçıyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [
      [
        'muazzam bir kırmızı ışık parlaması yaydı ve yaratıklar kaçmaya başladı',
        'parlak bir kızıl ışık saçıyor ve canavarlar kaçıyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'rmızı bir ışık parlaması, görüş alanınızdaki tüm yaratıkları dehşete düşürür ve dönüp kaçarlar. Kaçan bir düşmana saldırmak etkiyi yok ede',
        'zıl bir ışık patlaması görüş alanındaki tüm yaratıkları dehşete düşürür; dönüp kaçarlar. Kaçan bir düşmana saldırmak etkiyi boza',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [['%s eşyan şimdi', '{item} artık']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfUpgrade.name': {
    from: ['shattered', 'items.scrolls.scrollofupgrade.name'],
    edits: [['yükseltme p', 'Yükseltme P']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['Geliştirmek için bir eşya seçin', 'Yükseltilecek bir eşya seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'kalitesini artırır. Bir asanın gücü ve şarj sayısı artacak; bir silah daha fazla hasar verecek veya hedefini daha sık bulacak; bir zırh daha fazla darbeyi saptıracak; bir yüzüğün takan üzerindeki etkisi yoğunlaşacak. Silahlar ve zırhlar ayrıca kullanmak için daha az güç gerektirecek ve eşyanın üzerindeki lanetler kalkacaktı',
        'niteliğini artırır. Asanın gücü ve şarj sayısı artar; silah daha çok hasar verir veya hedefini daha sık bulur; zırh daha fazla darbeyi savar; yüzüğün takan üzerindeki etkisi güçlenir. Silah ve zırhlar ayrıca daha az güç gerektirir ve eşyanın üzerindeki lanetler kalka',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['iken bir parşömen okuyamazsın.', 'haldeyken parşömen okuyamazsın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
