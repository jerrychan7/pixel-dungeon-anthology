// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'altın arı',
    desc: 'Küçücük olmalarına karşın altın arılar sahiplerini hırsla korur. Ama uzun yaşamazlar.',
  },
  Blacksmith: {
    name: 'trol demirci',
    gold1:
      'Hey insan! İşe yaramak ister misin ha? Al bu kazmayı, bana _kara altın cevheri_ çıkar, _15 parça_ yeter. Ne demek nasıl ödeyeceksin? Seni açgözlü...\nTamam, tamam, verecek param yok ama senin için biraz demircilik yapabilirim. Kendini şanslı say, etraftaki tek demirci benim.',
    blood1:
      'Hey insan! İşe yaramak ister misin ha? Al bu kazmayı, onunla _bir yarasa öldür_, kazmanın başında onun kanı olmalı. Ne demek nasıl ödeyeceksin? Seni açgözlü...\nTamam, tamam, verecek param yok ama senin için biraz demircilik yapabilirim. Kendini şanslı say, etraftaki tek demirci benim.',
    noPickaxe: 'Benimle dalga mı geçiyorsun? Kazmam nerde?!',
    gold2: 'Kara altın cevheri. 15 parça. Cidden, o kadar mı zor?',
    blood2: 'Kazmaya yarasa kanı lazım dedim. Çabuk, çabuk!',
    completed: 'Oh, geri döndün... Hiç dönmemekten iyidir.',
    getLost: 'Meşgulüm. Kaybol!',
    looksBetter: '{item} artık kesinlikle daha iyi görünüyor',
    differentItems: '2 farklı eşya seç, aynısını iki kez değil!',
    sameType: 'Aynı türden 2 eşya seç!',
    identify: 'Neyle çalıştığımı bilmem gerek, önce tanımla!',
    cursed: 'Lanetli eşyalarla çalışmam!',
    junk: 'Çöp, kalitesi çok düşük.',
    cannotReforge: 'Bu eşyaları yeniden dövemem!',
    desc: 'Bu trol demirci her trol gibi görünüyor: uzun boylu ve sıska, derisi hem rengiyle hem dokusuyla taşı andırıyor. Orantısız derecede küçük aletlerle uğraşıyor.',
  },
  Ghost: {
    name: 'üzgün hayalet',
    defenseVerb: 'kaçınma',
    desc: 'Hayalet zar zor gözüküyor. Kederli bir yüzü olan şekilsiz, soluk bir noktaya benziyor.',
    rose1:
      'Merhaba maceracı... Bir zamanlar ben de senin gibiydim: güçlü ve kendinden emin... Şimdi ise ölüyüm... Ama _kurumuş gülümü_ almadan buradan ayrılamam... O benim için çok önemli... Bir canavar onu bedenimden çaldı...',
    rose2: 'Lütfen... Bana yardım et... _Gülü bul_...',
    rose3:
      'Evet! Evet!!! İşte bu! Lütfen onu bana ver! Ayrıca bu eşyalardan birini alabilirsin, belki yolculuğunda işine yarar...',
    rat1: 'Merhaba maceracı... Bir zamanlar ben de senin gibiydim: güçlü ve kendinden emin... Şimdi ise ölüyüm... Ama intikamımı almadan buradan ayrılamam... Canımı alan _pis kokulu sıçanı_ öldür...',
    rat2: 'Lütfen... Bana yardım et... _Şu iğrenç yaratığı öldür_...',
    rat3: 'Evet! Çirkin yaratık öldü, artık huzura erebilirim... Lütfen şu eşyalardan birini al, belki yolculuğunda işine yarar...',
    curse1:
      'Merhaba maceracı... Bir zamanlar ben de senin gibiydim: güçlü ve kendinden emin... Şimdi ise ölüyüm... Ama korkunç bir lanete bağlı olduğum için buradan ayrılamıyorum... Lütfen... Bana yardım et... _Laneti yok et_...',
    curse2:
      'Sağ ol, {hero}! Lanet bozuldu, artık huzura erebilirim... Lütfen şu eşyalardan birini al, belki yolculuğunda işine yarar...',
    yes: 'Evet, senin için yapacağım',
    no: 'Hayır, yardım edemem',
    weapon: 'Hayaletin silahı',
    armor: 'Hayaletin zırhı',
    farewell: 'Yolun açık olsun, maceracı!',
  },
  Imp: {
    name: 'hırslı küçük şeytan',
    defenseVerb: 'kaçınma',
    desc: 'Küçük şeytanlar alt düzey iblislerdir. Ne güçleri ne de büyü yetenekleri dikkat çeker, ama epey zeki ve girgindirler. Birçoğu iblis olmayanların arasında yaşamayı yeğler.',
    golems1:
      'Maceracı mısın? Maceracılara bayılırım! Bir şeyin öldürülmesi gerekiyorsa onlara her zaman güvenebilirsin. Haksız mıyım? Ödül karşılığında tabii ;)\nBu sefer öldürülmesi gerekenler _golemler_. Burada küçük bir iş kuracağım, ama bu aptal golemler ticarete zarar veriyor! Gezinen granit yığınlarıyla pazarlık etmek çok zor, lanet olasıcalar! Lütfen, diyelim ki _6 tanesini_ öldür, ödül senindir.',
    monks1:
      'Maceracı mısın? Maceracılara bayılırım! Bir şeyin öldürülmesi gerekiyorsa onlara her zaman güvenebilirsin. Haksız mıyım? Ödül karşılığında tabii ;)\nBu sefer öldürülmesi gerekenler _keşişler_. Burada küçük bir iş kuracağım, ama bu kaçıklar kendileri hiçbir şey almadığı gibi diğer müşterileri de korkutup kaçıracak. Lütfen, diyelim ki _8 tanesini_ öldür, ödül senindir.',
    golems2: 'Golem safarin nasıl gidiyor?',
    monks2:
      'Oo, hâlâ hayattasın! Kung-funun daha güçlü olduğunu biliyordum ;) Yalnız şu keşişlerin nişanlarını almayı unutma.',
    cya: 'Görüşürüz, {hero}!',
    hey: 'Şşşt, {hero}!',
    message:
      'Ah evet! Sen benim kahramanımsın!\nÖdülüne gelince, şu an üzerimde nakit yok ama sana daha iyi bir şeyim var. Bu aile yadigârı yüzüğüm: dedem onu ölü bir paladinin parmağından almış.',
    reward: 'Yüzüğü al',
  },
  ImpShopkeeper: {
    greetings: 'Merhaba, arkadaşım!',
    name: 'hırslı küçük şeytan',
    desc: 'Küçük şeytanlar alt düzey iblislerdir. Ne güçleri ne de büyü yetenekleri dikkat çeker. Ama epey zeki ve girgindirler; birçoğu iblis olmayanların arasında yaşayıp ticaret yapmayı yeğler.',
  },
  MirrorImage: {
    name: 'ayna görüntüsü',
    desc: 'Bu yanılsama sana çok benziyor, ama daha soluk ve hafifçe titriyor.',
  },
  RatKing: {
    name: 'sıçan kralı',
    notSleeping: 'Uyumuyorum!',
    nonsense: 'Bu da ne? Bu saçmalık için zamanım yok. Krallığım kendi kendini yönetmeyecek!',
    desc: 'Bu sıçan sıradan bir keseli sıçandan biraz daha büyük ve başında minicik bir taç var.',
  },
  Shopkeeper: {
    name: 'dükkâncı',
    desc: 'Bu tıknaz adam bir zindandan çok büyük bir şehrin çarşısına yakışır gibi. Fiyatlarına bakınca neden burada iş yaptığı anlaşılıyor.',
  },
  Wandmaker: {
    name: 'yaşlı asa ustası',
    defenseVerb: 'soğurma',
    desc: 'Bu yaşlı ama dinç beyefendinin yüzünde hafif şaşkın bir ifade var. Sihirli bir kalkanla korunuyor.',
    message:
      'Oo, görüyorum ki başarılı olmuşsun! Umarım çok sıkıntılı geçmemiştir. Söz verdiğim gibi, yüksek kaliteli asalarımdan birini seçebilirsin.',
    battle: 'Savaş asası',
    nonBattle: 'Savaş dışı asa',
    farewell: 'Yolculuğunda iyi şanslar, {hero}!',
    berry1:
      'Oh, böyle bir yerde düzgün birine rastlamak ne hoş bir sürpriz! Buraya nadir bir malzeme için geldim: bir _çürükdut tohumu_. Büyü kullanabildiğim için buradaki canavarlara karşı kendimi savunabilirim, ama hemen yolumu kaybediyorum, çok utanç verici. Belki bana yardım edersin? Hizmetinin karşılığını en iyi asalarımdan biriyle seve seve öderim.',
    berry2: '_Çürükdut tohumu_ işi nasıl gidiyor, {hero}? Yok mu? Dert etme, acelem yok.',
    dust1:
      'Oh, böyle bir yerde düzgün birine rastlamak ne hoş bir sürpriz! Buraya nadir bir malzeme için geldim: _ceset tozu_. İskelet kalıntılarından toplanabilir ve zindanda bunlardan bolca var. Büyü kullanabildiğim için buradaki canavarlara karşı kendimi savunabilirim, ama hemen yolumu kaybediyorum, çok utanç verici. Belki bana yardım edersin? Hizmetinin karşılığını en iyi asalarımdan biriyle seve seve öderim.',
    dust2: '_Ceset tozu_ işi nasıl gidiyor, {hero}? Bakılacak en belli yerler kemik yığınları.',
    fish1:
      'Oh, böyle bir yerde düzgün birine rastlamak ne hoş bir sürpriz! Buraya nadir bir malzeme için geldim: bir _hayalet balık_. Onu çıplak elle yakalayabilirsin, ama suda fark etmek çok zordur. Büyü kullanabildiğim için buradaki canavarlara karşı kendimi savunabilirim, ama hemen yolumu kaybediyorum, çok utanç verici. Belki bana yardım edersin? Hizmetinin karşılığını en iyi asalarımdan biriyle seve seve öderim.',
    fish2:
      '_Hayalet balık_ işi nasıl gidiyor, {hero}? Buradaki su birikintilerinden birinde aramayı deneyebilirsin.',
  },
} satisfies Translation<typeof en, 'tr'>;
