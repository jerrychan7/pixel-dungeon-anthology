// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': {
    from: ['shattered', 'actors.buffs.burning.heromsg'],
    edits: [['Yanmaya başla', 'Alev al']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': {
    from: ['shattered', 'actors.buffs.weakness.heromsg'],
    edits: [['Zayıflamış', 'Güçsüz']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': ['shattered', 'actors.buffs.fury.name'],
  'Hero.charmed': {
    from: ['shattered', 'actors.buffs.charm.heromsg'],
    edits: [['Tutuldu', 'Büyülendi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': ['remixed', 'Hero_StaVertigo'],
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['daha ', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['a sahip değilsin', 'ın yok']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['Eşleşen bir anahtarın yok.', 'Uygun anahtarın yok']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        '%d. Seviyeye hoş geldiniz! Artık daha sağlıklı ve daha odaklanmışsın. Düşmanlara vurmak ve saldırılarından kaçmak senin içi',
        '{level}. seviyeye hoş geldin! Artık daha sağlıklı ve daha odaklısın. Düşmanlara vurman ve saldırılarından kaçma',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Hero.youNowHave': {
    from: ['remixed', 'Hero_YouNowHave'],
    edits: [['%s var.', '{item} sende']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WndResurrect.message': { own: '自译，未经母语者审校' },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': ['remixed', 'WndResurrect_No'],
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': {
    from: ['remixed', 'HeroClass_WarPerks_0'],
    edits: [['Puanı İle B', 'puanıyla b']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.warriorPerk2': ['remixed', 'HeroClass_WarPerks_1'],
  'HeroClass.warriorPerk3': ['remixed', 'HeroClass_WarPerks_2'],
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [
      [
        'Herhangi bir yiyecek parçası yenildiğinde bir miktar sağlık',
        'Yenen her yiyecek bir miktar can',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['ından itibaren tanımlanmışt', 'tan tanımlıd']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'benzersiz bir Sihirli Füze Asası ile başlar. Bu asa daha sonra başka bir asayı yükseltmek için "gözden çıkarılabilir"',
        'eşsiz bir Sihirli Mermi Asası ile başlar. Bu asanın büyüsü sonradan "bozularak" başka bir asa yükseltilebilir',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [[' asalarını daha çabuk şarj edebili', 'in asaları daha hızlı dola']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'iyeceğin herhangi bir parçası yenildiğinde, envanterindeki her asa 1 puan yenileni',
        'enen her yiyecek, envanterdeki tüm asalara 1 şarj kazandırı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['ından itibaren tanımlanmışt', 'tan tanımlıd']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['Düzenbazla', 'Haydutlar bi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.roguePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [
      [
        'Düzenbazlar gizli kapıları ve tuzakları tespit',
        'Haydutlar gizli kapıları ve tuzakları fark',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [
      ['Düzenbazlar daha uzun süre yiyeceksiz kal', 'Haydutlar yemek yemeden daha uzun süre dayan'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['anmışt', 'ıd']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [[' kadınlar 15 can puanıy', 'lar 15 can']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      [
        'Dişi avcılar benzersiz bir yükseltilebilir bumerang ile',
        'Avcılar eşsiz, yükseltilebilir bir bumerangla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        ' kadınlar menzilli silahlarda ustadır ve bunları kullanırken aşırı güç için bir hasar bonusu alırla',
        'lar menzilli silahlarda ustadır ve bunları kullanırken fazla güçleri ek hasar kazandırı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [
      [' kadınlar çiy damlalarından daha fazla sağlık', 'lar çiy damlalarından daha fazla can'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'kasına gizlenmiş olsalar bile komşu canavarları hissederl',
        'dına saklanmış yakındaki canavarları bile sez',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        "silah ile yapılan her başarılı vuruş _Gladyatör'ün_ kombo yapmasına olanak sağlar, her başarılı vuruş e",
        "dövüş silahıyla yapılan başarılı bir saldırı, _Gladyatör'ün_ kombo başlatmasını sağlar; ardından gelen her başarılı vuruş daha ço",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Ciddi şekilde yaralandığında, _Vahşi Savaşçı_ vahşi bir öfke durumuna girerek verdiği hasarı önemli ölçüde artırı',
        '_Çılgın Savaşçı_ ağır yaralandığında vahşi bir öfkeye kapılır ve verdiği hasar büyük ölçüde arta',
      ],
      [
        '_Çılgın ',
        '_Çılgın Savaşçı_ ne kadar çok düşmanla çevriliyse o kadar hızlı saldırır. _Çılgın ',
      ],
    ],
    reason:
      '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'Bir düşmanı öldürdükten sonra _Büyücü_ onun ruhunu tüketir. Bu onun',
        '_Sihirbaz_ bir düşmanı öldürdükten sonra ruhunu tüketir. Bu,',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'savaşırken, mevcut şarj sayısına bağlı olarak ek hasar verir. Her başarılı vuruş, bu asaya 1 şarj geri yükle',
        'dövüşürken, asanın o anki şarj sayısına bağlı olarak ek hasar verir. Her başarılı vuruş bu asaya 1 şarj geri kazandırı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': ['remixed', 'HeroSubClass_DescAssa'],
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        "Koşucu_, çoğu canavardan neredeyse iki kat daha hızlı hareket edebilir. Koşarken, Koşucu'yu vurmak çok daha zordur. Bunun için yüksüz olmalı ve açlıktan ölmemelidi",
        'Parkurcu_ çoğu canavardan neredeyse iki kat hızlı hareket edebilir. Koşarken ona vurmak çok daha zordur. Bunun için ağır yük altında olmamalı ve açlıktan kırılmamalıdı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': ['remixed', 'HeroSubClass_DescSnip'],
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        ' güçleriyle güçlü bir bağa sahip olmak, _Gardiyanlara_ bitkilerden çiğ damlası ve tohum toplama yeteneği verir. Ayrıca yüksek bir otu çiğnemek onlara geçici bir zırh güçlendirmesi veri',
        "nın güçleriyle kurduğu güçlü bağ, _Gardiyan'a_ bitkilerden çiy damlası ve tohum toplama yeteneği verir. Ayrıca uzun çimeni çiğnemek ona geçici bir zırh kazandırı",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
