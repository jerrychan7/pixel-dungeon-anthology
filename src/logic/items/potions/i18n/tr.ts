// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Zararlı iksir!',
    beneficialTitle: 'Yararlı iksir',
    yes: 'Evet, ne yaptığımı biliyorum',
    no: 'Hayır, fikrimi değiştirdim',
    sureDrink:
      'İçmek istediğine emin misin? Genellikle bu türden iksirleri düşmanların üstüne atmalısın.',
    sureThrow:
      'Fırlatmak istediğine emin misin? Genellikle bu gibi iksirleri içmek daha mantıklıdır.',
    shatter: 'Şişe parçalandı ve {color} sıvı zararsızca etrafa sıçradı',
    unknownName: '{color} iksir',
    unknownInfo:
      'Bu şişede girdap gibi dönen {color} bir sıvı var. İçilince veya fırlatılınca ne yapacağını kim bilir?',
    colors: {
      turquoise: 'turkuaz',
      crimson: 'kızıl',
      azure: 'gök mavisi',
      jade: 'yeşim yeşili',
      golden: 'altın sarısı',
      magenta: 'eflatun',
      charcoal: 'kömür karası',
      ivory: 'fildişi',
      amber: 'kehribar rengi',
      bistre: 'is kahvesi',
      indigo: 'çivit mavisi',
      silver: 'gümüş rengi',
    },
  },
  PotionOfExperience: {
    name: 'Deneyim İksiri',
    desc: 'Sayısız savaşın dillere destan deneyimleri sıvı hale getirilmiş; bu iksiri içmek deneyim seviyeni anında yükseltir.',
  },
  PotionOfFrost: {
    name: 'Don İksiri',
    desc: 'Bu kimyasal açık havayla temas edince buharlaşıp dondurucu bir buluta dönüşür; buluta değen her yaratık olduğu yerde donar, hareket edemez hale gelir.',
  },
  PotionOfHealing: {
    name: 'İyileştirme İksiri',
    desc: 'Seni anında tam sağlığına kavuşturan ve zehri temizleyen bir iksir.',
    apply: 'Yaraların tamamen iyileşti.',
  },
  PotionOfInvisibility: {
    name: 'Görünmezlik İksiri',
    desc: 'Bu iksiri içmek seni bir süreliğine görünmez yapar. Görünmezken düşmanlar seni göremez. Bir düşmana saldırmak ya da düşmanın gözü önünde asa veya parşömen kullanmak etkiyi bozar.',
    apply: 'Ellerinin görünmez olduğunu görüyorsun!',
  },
  PotionOfLevitation: {
    name: 'Havada Süzülme İksiri',
    desc: 'Bu tuhaf sıvıyı içince havada süzülür, tuzakların üzerinden kolayca geçebilirsin. Ancak alevler ve gazlar havayı doldurur; havadayken onlardan kaçılamaz.',
    apply: 'Havada süzülüyorsun!',
  },
  PotionOfLiquidFlame: {
    name: 'Sıvı Alev İksiri',
    desc: 'Bu şişede, açık havayla temas edince şiddetle alev alan kararsız bir bileşik var.',
  },
  PotionOfMight: {
    name: 'Kudret İksiri',
    apply: 'Yeni bir güç bedeninde dalgalanıyor.',
    desc: 'Bu güçlü sıvı kaslarına yayılarak Gücünü kalıcı olarak bir puan, canını beş puan artırır.',
    status: '+1 güç, +5 can',
  },
  PotionOfMindVision: {
    name: 'Zihin Görüşü İksiri',
    desc: 'Bunu içtikten sonra zihnin uzaktaki yaratıkların psişik izlerine uyum sağlar ve canlıların varlığını duvarların ardından sezersin. İksir ayrıca yakındaki duvarların ve kapıların ardını görmeni sağlar.',
    others: 'Bir şekilde diğer yaratıkların zihinlerinin varlığını hissediyorsun!',
    alone: 'Şu anda bu katta yalnız olduğunu bir şekilde anlıyorsun.',
  },
  PotionOfParalyticGas: {
    name: 'Felç Gazı İksiri',
    desc: 'Bu şişedeki sıvı açık havayla temas edince uyuşturan sarı bir dumana dönüşür. Dumanı soluyan herkes anında felç olur ve bulut dağıldıktan sonra da bir süre kıpırdayamaz. Uzaktaki düşmanları gazın etkisine almak için fırlatılabilir.',
  },
  PotionOfPurity: {
    name: 'Arınma İksiri',
    desc: 'Bu ayıraç, etki alanındaki tüm zararlı gazları hızla etkisiz kılar. İçilirse bu gazlara karşı geçici bağışıklık verir.',
    freshness: 'Havada alışılmadık bir ferahlık hissediyorsun.',
    noSmell: 'Artık hiçbir koku alamıyorsun!',
  },
  PotionOfStrength: {
    name: 'Güç İksiri',
    desc: 'Bu güçlü sıvı kaslarına yayılarak Gücünü kalıcı olarak bir puan artırır.',
    apply: 'Yeni bir güç bedeninde dalgalanıyor.',
    status: '+1 güç',
  },
  PotionOfToxicGas: {
    name: 'Zehirli Gaz İksiri',
    desc: 'Bu basınçlı şişeyi açmak veya kırmak, içindekinin ölümcül yeşil bir zehirli gaz bulutu halinde patlamasına neden olur. İksiri elle açmak yerine uzaktaki düşmanlara fırlatmayı seçebilirsin.',
  },
} satisfies Translation<typeof en, 'tr'>;
