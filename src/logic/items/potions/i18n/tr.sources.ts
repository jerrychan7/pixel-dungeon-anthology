// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [['kırıldı ve %s', 'parçalandı ve {color}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['%s iksiri', '{color} iksir']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        ' girdap gibi dönen %s sıvısıyla dolu. İçildiğinde veya fırlatıldığında ne ol',
        'de girdap gibi dönen {color} bir sıvı var. İçilince veya fırlatılınca ne yap',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': ['remixed', 'Potion_Colors_1'],
  'Potion.colors.azure': {
    from: ['remixed', 'Potion_Colors_2'],
    edits: [['k', 'k ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': {
    from: ['remixed', 'Potion_Colors_6'],
    edits: [['ara', 'ömür karası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': {
    from: ['remixed', 'Potion_Colors_9'],
    edits: [['kahvereng', 'is kahves']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': {
    from: ['shattered', 'items.potions.potionofexperience.name'],
    edits: [['deneyim i', 'Deneyim İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfExperience.desc': {
    from: ['shattered', 'items.potions.potionofexperience.desc'],
    edits: [
      [
        'Çok sayıda tarihi savaşın deneyimlerinin sıvı bir hale indirgenerek saklandığı bu sıvıyı içmek tecrübe seviyeni anında arttıracaktı',
        'Sayısız savaşın dillere destan deneyimleri sıvı hale getirilmiş; bu iksiri içmek deneyim seviyeni anında yükselti',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfFrost.name': {
    from: ['shattered', 'items.potions.potionoffrost.name'],
    edits: [['dondurma i', 'Don İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Açık havaya maruz kaldığında, bu kimyasal buharlaşarak dondurucu bir buluta dönüşür ve onunla temas eden herhangi bir canlının yerinde donmasına, hareket edememesine ve yerinden kıpırdayamamasına neden olu',
        'Bu kimyasal açık havayla temas edince buharlaşıp dondurucu bir buluta dönüşür; buluta değen her yaratık olduğu yerde donar, hareket edemez hale geli',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfHealing.name': {
    from: ['shattered', 'items.potions.potionofhealing.name'],
    edits: [['iyileştirme i', 'İyileştirme İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'izi anında tam sağlığa kavuşturacak ve zehri iyileştirecek',
        'eni anında tam sağlığına kavuşturan ve zehri temizleyen',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfHealing.apply': ['remixed', 'PotionOfHealing_Apply'],
  'PotionOfInvisibility.name': {
    from: ['shattered', 'items.potions.potionofinvisibility.name'],
    edits: [['görünmezlik i', 'Görünmezlik İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'tiğinizde geçici olarak görünmez olursunuz. Görünmezken, düşmanlar sizi göremeyecektir. Bir düşmana saldırmanın yanı sıra düşmanın gözleri önünde bir asa veya parşömen kullanmak etkiyi ortadan kaldıracaktı',
        'mek seni bir süreliğine görünmez yapar. Görünmezken düşmanlar seni göremez. Bir düşmana saldırmak ya da düşmanın gözü önünde asa veya parşömen kullanmak etkiyi boza',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': {
    from: ['shattered', 'items.potions.potionoflevitation.name'],
    edits: [['uçma i', 'Havada Süzülme İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [
      [
        'ilginç sıvıyı içmek havada asılı kalmanıza ve tuzakların üzerinde zahmetsizce sürüklenmenize neden olur. Ancak alevler ve gazlar havayı doldurur ve havadayken atlan',
        'tuhaf sıvıyı içince havada süzülür, tuzakların üzerinden kolayca geçebilirsin. Ancak alevler ve gazlar havayı doldurur; havadayken onlardan kaçıl',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': {
    from: ['shattered', 'items.potions.potionofliquidflame.name'],
    edits: [['sıvı ateş i', 'Sıvı Alev İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfLiquidFlame.desc': {
    from: ['shattered', 'items.potions.potionofliquidflame.desc'],
    edits: [
      [
        'cam şişe içinde hava ile temas halinde şiddetli bir biçimde ateş alan dengesiz bir bileşik bulunuyo',
        'şişede, açık havayla temas edince şiddetle alev alan kararsız bir bileşik va',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Güç', 'Kudret']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['ulduğun gün vücudundan taş', 'ir güç bedeninde dalgalan']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      [
        'ızdan geçerek gücünüzü kalıcı olarak bir puan ve sağlığınızı beş puan artıracakt',
        'a yayılarak Gücünü kalıcı olarak bir puan, canını beş puan artır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfMight.status': ['remixed', 'PotionOfMight_StaApply'],
  'PotionOfMindVision.name': {
    from: ['shattered', 'items.potions.potionofmindvision.name'],
    edits: [['akıl görüşü i', 'Zihin Görüşü İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      [
        'yakınlardaki yaratıkların fiziksel imzası ile bağdaşacak, bu da biyolojik varlıkları duvarların ardından görebilmeni sağlayacak. Ayrıca bu iksir, yakındaki kapı ve duvarları da',
        'uzaktaki yaratıkların psişik izlerine uyum sağlar ve canlıların varlığını duvarların ardından sezersin. İksir ayrıca yakındaki duvarların ve kapıların ardını',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      [
        'Bir şekilde bu seviyede şu anda yalnız olduğunu hissedi',
        'Şu anda bu katta yalnız olduğunu bir şekilde anlı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfParalyticGas.name': {
    from: ['shattered', 'items.potions.potionofparalyticgas.name'],
    edits: [['felç edici gaz i', 'Felç Gazı İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'Açık hava ile temas ettiğinde bu şişenin içindeki sıvı felç edici sarı bir duman oluşturur. Bu dumanı soluyan herkes anında felç olarak duman dağıldıktan sonra bir zamana kadar hareket edemez hale gelir. Bu eşyayı uzaktaki düşmanlara fırlatarak onları gazın etkisi içinde yakalamak mümkündü',
        'Bu şişedeki sıvı açık havayla temas edince uyuşturan sarı bir dumana dönüşür. Dumanı soluyan herkes anında felç olur ve bulut dağıldıktan sonra da bir süre kıpırdayamaz. Uzaktaki düşmanları gazın etkisine almak için fırlatılabili',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      [
        'reaktif, etki alanındaki tüm zararlı gazları hızla nötralize edecektir. Bunu içmek size bu tür gazlara karşı geçici bir bağışıklık kazandıracaktı',
        'ayıraç, etki alanındaki tüm zararlı gazları hızla etkisiz kılar. İçilirse bu gazlara karşı geçici bağışıklık veri',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [['sıradışı bir tazeli', 'alışılmadık bir ferahlı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [['Hiç bir kokuy', 'Artık hiçbir kok']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfStrength.name': {
    from: ['shattered', 'items.potions.potionofstrength.name'],
    edits: [['güç i', 'Güç İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      [
        ' boyunca ilerleyip kalıcı olarak gücünü bir puan arttıracakt',
        'a yayılarak Gücünü kalıcı olarak bir puan artır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfStrength_Apply'],
    edits: [['keşfedilen güç vücudunuzda dalgalanı', 'bir güç bedeninde dalgalanıyo']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfStrength.status': ['remixed', 'PotionOfStrength_StaApply'],
  'PotionOfToxicGas.name': {
    from: ['shattered', 'items.potions.potionoftoxicgas.name'],
    edits: [['zehirli gaz i', 'Zehirli Gaz İ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [
      [
        'ya da parçalamak içindekilerin ölümcül bir zehirli gaz bulutu oluşturmasına neden olur. Bu iksiri elle açmaktansa uzaktaki düşmanlarına fırlatmayı tercih ed',
        'veya kırmak, içindekinin ölümcül yeşil bir zehirli gaz bulutu halinde patlamasına neden olur. İksiri elle açmak yerine uzaktaki düşmanlara fırlatmayı seç',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
