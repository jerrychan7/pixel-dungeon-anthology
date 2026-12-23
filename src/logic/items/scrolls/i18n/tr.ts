// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Kör haldeyken parşömen okuyamazsın',
    unknownName: '"{rune}" parşömeni',
    unknownInfo:
      'Bu parşömen çözülemeyen yazılarla kaplı ve başlığında şu rün var: {rune}. Yüksek sesle okununca ne yapacağını kim bilir?',
  },
  InventoryScroll: {
    warning: 'Bu parşömeni kullanmaktan gerçekten vazgeçmek istiyor musun? Yine de tükenecek.',
    yes: 'Evet, eminim',
    no: 'Hayır, fikrimi değiştirdim',
    title: 'Bir eşya seç',
  },
  ScrollOfChallenge: {
    name: 'Meydan Okuma Parşömeni',
    roar: 'Parşömen, zindanın her yanında yankılanan meydan okuyan bir kükreme salıyor!',
    info: 'Yüksek sesle okununca bu parşömen, tüm canavarları uyandıran ve okuyanın yerini onlara bildiren meydan okuyan bir kükreme salar.',
  },
  ScrollOfEnchantment: {
    glows: '{item} karanlıkta parlıyor',
    name: 'Efsunlama Parşömeni',
    title: 'Efsunlanabilir bir eşya seç',
    info: 'Bu parşömen bir silaha veya zırha rastgele bir efsun yükleyip ona özel bir güç kazandırabilir.',
  },
  ScrollOfIdentify: {
    name: 'Tanımlama Parşömeni',
    title: 'Tanımlanacak bir eşya seç',
    itIs: 'Bu: {item}',
    info: 'Tek bir eşyanın tüm sırlarını kalıcı olarak açığa çıkarır.',
  },
  ScrollOfLullaby: {
    name: 'Ninni Parşömeni',
    melody: 'Parşömen yatıştırıcı bir ezgi mırıldanıyor.',
    one: 'Parşömen yatıştırıcı bir ezgi mırıldanıyor ve {name} uykuya dalıyor!',
    many: 'Parşömen yatıştırıcı bir ezgi mırıldanıyor ve canavarlar uykuya dalıyor!',
    info: 'Yatıştırıcı bir ezgi görüş alanındaki tüm yaratıkları derin uykuya daldırır; kaçman veya sürpriz bir saldırı yapman için fırsat verir.',
  },
  ScrollOfMagicMapping: {
    layout: 'Artık katın planını biliyorsun.',
    name: 'Sihirli Haritalama Parşömeni',
    info: 'Bu parşömen okununca katın tam planı hafızana kristal berraklığında kazınır ve tüm gizli sırlar açığa çıkar. Eşyaların ve yaratıkların yerleri ise bilinmez.',
  },
  ScrollOfMirrorImage: {
    name: 'Ayna Görüntüsü Parşömeni',
    info: 'Bu parşömendeki büyü, okuyanın düşmanlarını kovalayacak hayalî ikizlerini yaratır.',
  },
  ScrollOfPsionicBlast: {
    name: 'Psiyonik Patlama Parşömeni',
    info: 'Bu parşömen, görüş alanındaki tüm yaratıklara büyük hasar vermek için zihin gücüyle yönlendirilebilen yıkıcı bir enerji içerir. Eşlik eden ışık patlaması, parşömeni okuyan dahil etki alanındaki herkesi geçici olarak kör eder.',
  },
  ScrollOfRecharging: {
    name: 'Yeniden Şarj Parşömeni',
    nothing: 'sırt çantandan bir enerji dalgası geçiyor, ama hiçbir şey olmuyor',
    info: 'Bu parşömende bağlı ham büyü gücü salınınca okuyanın tüm asalarını tam şarja getirir.',
    charged: {
      one: 'sırt çantandan bir enerji dalgası geçiyor ve asan yeniden şarj oluyor',
      other: 'sırt çantandan bir enerji dalgası geçiyor ve asaların yeniden şarj oluyor',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Çantan arındırıcı bir ışıkla parlıyor ve kötücül bir enerji dağılıyor.',
    notCleansed: 'Çantan arındırıcı bir ışıkla parlıyor, ama hiçbir şey olmuyor.',
    name: 'Lanet Kaldırma Parşömeni',
    info: 'Bu parşömendeki büyü, okuyanın silahından, zırhından, yüzüklerinden ve taşıdığı eşyalardan, onları çıkarmayı engelleyebilecek her kötü büyüyü anında söker.',
  },
  ScrollOfTeleportation: {
    teleported: 'Göz açıp kapayıncaya kadar bu katta başka bir yere ışınlandın.',
    noTeleport: 'Buranın güçlü büyü aurası ışınlanmanı engelliyor!',
    name: 'Işınlanma Parşömeni',
    info: 'Bu parşömendeki büyü okuyanı anında zindan katında rastgele bir yere taşır. Tehlikeli bir durumdan kaçmak için kullanılabilir, ama talihsiz okuyucu kendini daha da tehlikeli bir yerde bulabilir.',
  },
  ScrollOfTerror: {
    name: 'Dehşet Parşömeni',
    flash: 'Parşömen parlak bir kızıl ışık saçıyor',
    one: 'Parşömen parlak bir kızıl ışık saçıyor ve {name} kaçıyor!',
    many: 'Parşömen parlak bir kızıl ışık saçıyor ve canavarlar kaçıyor!',
    info: 'Kızıl bir ışık patlaması görüş alanındaki tüm yaratıkları dehşete düşürür; dönüp kaçarlar. Kaçan bir düşmana saldırmak etkiyi bozar.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item} artık kesinlikle daha iyi görünüyor',
    name: 'Yükseltme Parşömeni',
    title: 'Yükseltilecek bir eşya seç',
    info: 'Bu parşömen tek bir eşyayı yükselterek niteliğini artırır. Asanın gücü ve şarj sayısı artar; silah daha çok hasar verir veya hedefini daha sık bulur; zırh daha fazla darbeyi savar; yüzüğün takan üzerindeki etkisi güçlenir. Silah ve zırhlar ayrıca daha az güç gerektirir ve eşyanın üzerindeki lanetler kalkar.',
  },
  ScrollOfWipeOut: {
    blinded: 'Kör haldeyken parşömen okuyamazsın',
    name: 'Yok Etme Parşömeni',
    info: 'Zindan ruhlarının gazabını salıp bu kattaki her şeyi öldürmek için bu parşömeni oku. Yani neredeyse her şeyi. Daha güçlü bazı yaratıklar etkilenmeyebilir.',
  },
} satisfies Translation<typeof en, 'tr'>;
