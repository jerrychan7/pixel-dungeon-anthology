// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['demirci troll', 'trol demirci']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'Yararlı olmak ister misin? Kazmanı al ve bana biraz _kara altın cevheri_ çıkar, _15 parça_ yeterli olur. Ne demek istiyorsun, nasıl ödeyeceğim? Seni açgözlü... Tamam, ödey',
        'İşe yaramak ister misin ha? Al bu kazmayı, bana _kara altın cevheri_ çıkar, _15 parça_ yeter. Ne demek nasıl ödeyeceksin? Seni açgözlü... Tamam, tamam, ver',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'Yararlı olmak ister misin? Bu kazmayı al ve onunla bir _yarasa_ öldür, kafasındaki kana ihtiyacım var. Ne demek istiyorsun, nasıl ödeyeceğim? Seni açgözlü... Tamam, tamam, ödey',
        'İşe yaramak ister misin ha? Al bu kazmayı, onunla _bir yarasa öldür_, kazmanın başında onun kanı olmalı. Ne demek nasıl ödeyeceksin? Seni açgözlü... Tamam, tamam, ver',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        'madeni, 15 parça. Ciddi misin ? Bu bu kadar zor mu',
        'cevheri. 15 parça. Cidden, o kadar mı zor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'Sana bu kazma üstünde yarasa kanına ihtiyacım var dedim. Vurma sesleri ',
        'Kazmaya yarasa kanı lazım dedim. Çabuk, çabuk',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['Geç olsun güç olmasın', 'Hiç dönmemekten iyidir']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['%s şu anda çok', '{item} artık kesinlikle']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [['defa değil.', 'kez değil!']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['2 türden eşya seç.', 'türden 2 eşya seç!']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [[' ile çalıştığımı bilmem gerek, getirmeden', 'yle çalıştığımı bilmem gerek,']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['malzemeleri dövemem', 'eşyaları yeniden dövemem!']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'si tüm troller gibi görünüyor: uzun boylu ve zayıf, derisi hem renk hem de doku olarak taşı andırıyor. Trol demirci o',
        ' her trol gibi görünüyor: uzun boylu ve sıska, derisi hem rengiyle hem dokusuyla taşı andırıyor. O',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        ' Bir zamanlar ben de senin gibiydim - güçlü ve kendinden emin... Ve şimdi öldüm. Ama burayı terk edemem. _Kurutulmuş gülümü_ almadan olmaz. O benim için çok önemli. Bir canavar onu bedenimden çaldı',
        '.. Bir zamanlar ben de senin gibiydim: güçlü ve kendinden emin... Şimdi ise ölüyüm... Ama _kurumuş gülümü_ almadan buradan ayrılamam... O benim için çok önemli... Bir canavar onu bedenimden çaldı..',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'bana ver onu! Ayrıca bu nesnelerden istediğin birini alabilirsin, belki maceranda bir yardımı dokunur',
        'onu bana ver! Ayrıca bu eşyalardan birini alabilirsin, belki yolculuğunda işine yarar.',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        ' Bir zamanlar ben de senin gibiydim - güçlü ve kendinden emin... Ve şimdi öldüm. Ama burayı terk edemem. İntikamımı almadan olmaz. Hayatımı alan o _pis fareyi_ öldürmeden',
        '.. Bir zamanlar ben de senin gibiydim: güçlü ve kendinden emin... Şimdi ise ölüyüm... Ama intikamımı almadan buradan ayrılamam... Canımı alan _pis kokulu sıçanı_ öldür..',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        ' ! O çirkin yaratık öldü artık dinlenebilirim... Maceranda yardımcı olacak bu nesnelerden birini seçebilirsin',
        '! Çirkin yaratık öldü, artık huzura erebilirim... Lütfen şu eşyalardan birini al, belki yolculuğunda işine yarar',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['imp', 'küçük şeytan']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Imp.defenseVerb': {
    from: ['remixed', 'Imp_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'Güç ve sihirli yetenekleri ile değil , akıllı ve sosyal olmaları ile tanınırlar.Birçokları şeytanlar ile yaşamayı tercih etmez',
        'Küçük şeytanlar alt düzey iblislerdir. Ne güçleri ne de büyü yetenekleri dikkat çeker, ama epey zeki ve girgindirler. Birçoğu iblis olmayanların arasında yaşamayı yeğler.',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': { own: '自译，未经母语者审校' },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['e alemde', 'asıl gidiyor']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        "o, hala hayattasın. Senin Kung-fu'nun kuvvetli olduğunu biliyordum ;) Keşiş simgelerini topla",
        ', hâlâ hayattasın! Kung-funun daha güçlü olduğunu biliyordum ;) Yalnız şu keşişlerin nişanlarını al',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      [
        ' konusunda, Yanımda para yok ama senin için daha iyi bir șeyim var. Bu benim aile yadigarı yüzüğüm: büyük babam bunu ölü bir şövalyenin parmağından almıș',
        'e gelince, şu an üzerimde nakit yok ama sana daha iyi bir şeyim var. Bu aile yadigârı yüzüğüm: dedem onu ölü bir paladinin parmağından almış',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
    edits: [['imp', 'küçük şeytan']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'Güç ve sihirli yetenekleri ile değil , akıllı ve sosyal olmaları ile tanınırlar.Birçokları şeytanlar ile yaşamayı tercih etmez',
        'Küçük şeytanlar alt düzey iblislerdir. Ne güçleri ne de büyü yetenekleri dikkat çeker. Ama epey zeki ve girgindirler; birçoğu iblis olmayanların arasında yaşayıp ticaret yapmayı yeğler',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'MirrorImage.name': {
    from: ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
    edits: [['klonu', 'görüntüsü']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'ilüzyon sana soluk olması ve hafif titreşmesi dışında oldukça benze',
        'yanılsama sana çok benziyor, ama daha soluk ve hafifçe titriyo',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RatKing.name': {
    from: ['shattered', 'actors.mobs.npcs.ratking.name'],
    edits: [['fare', 'sıçan']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      [
        'normal keseli sıçanlardan biraz daha büyük ve kafasında garip küçü',
        'sıradan bir keseli sıçandan biraz daha büyük ve başında minici',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Shopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
    edits: [['tezgâhtar', 'dükkâncı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Shopkeeper.desc': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
    edits: [
      [
        'şişman insan geniş bir şehir yerine bir zindanda ticaret yapmayı daha uygun bulmuş. Fiyatları neden burada iş yapmak istediğini açık',
        'tıknaz adam bir zindandan çok büyük bir şehrin çarşısına yakışır gibi. Fiyatlarına bakınca neden burada iş yaptığı anlaşı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wandmaker.name': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['değnek yapımcı', 'asa usta']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['absorbe edildi', 'soğurma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        ' biraz şaşkın bir ifade takınıyor. Sihirli bir kalkan tarafından',
        'nin yüzünde hafif şaşkın bir ifade var. Sihirli bir kalkanla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'o, sizin gibi nazik biri ile bu gibi bir yerde karşılaşmak ne güzel bir sürpriz.Buraya zor bulunan bir malzeme için geldim : _Çürük Dut tohumu_. Bir büyücü olarak buradaki yaratıklara karşı kendimi savunabilirim, fakat zamanım çok kısıtlı. Muhtemelen bana yardım edebilirsin. Sana hizmetinin karşılığını en iyi asalarımdan biri ile ödeyebili',
        'h, böyle bir yerde düzgün birine rastlamak ne hoş bir sürpriz! Buraya nadir bir malzeme için geldim: bir _çürükdut tohumu_. Büyü kullanabildiğim için buradaki canavarlara karşı kendimi savunabilirim, ama hemen yolumu kaybediyorum, çok utanç verici. Belki bana yardım edersin? Hizmetinin karşılığını en iyi asalarımdan biriyle seve seve öde',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'o, sizin gibi nazik biri ile bu gibi bir yerde karşılaşmak ne güzel bir sürpriz.Buraya zor bulunan bir malzeme için geldim : _Ceset Tozu_. Bir büyücü olarak buradaki yaratıklara karşı kendimi savunabilirim, fakat zamanım çok kısıtlı. Muhtemelen bana yardım edebilirsin. Sana hizmetinin karşılığını en iyi asalarımdan biri ile ödeyebili',
        'h, böyle bir yerde düzgün birine rastlamak ne hoş bir sürpriz! Buraya nadir bir malzeme için geldim: _ceset tozu_. İskelet kalıntılarından toplanabilir ve zindanda bunlardan bolca var. Büyü kullanabildiğim için buradaki canavarlara karşı kendimi savunabilirim, ama hemen yolumu kaybediyorum, çok utanç verici. Belki bana yardım edersin? Hizmetinin karşılığını en iyi asalarımdan biriyle seve seve öde',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
