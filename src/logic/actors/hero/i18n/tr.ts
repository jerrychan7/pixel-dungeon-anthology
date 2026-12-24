// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'sen',
    levelUp: 'Seviye atladın!',
    catchFire: 'Alev aldın!',
    paralysed: 'Felç oldun!',
    poisoned: 'Zehirlendin!',
    ooze: 'Aşındırıcı sıvı etini yiyor. Yıkayıp temizle!',
    cantMove: 'Hareket edemiyorsun!',
    weakened: 'Güçsüz hissediyorsun!',
    blinded: 'Kör oldun!',
    furious: 'Öfkelendin!',
    furiousStatus: 'öfkeli',
    charmed: 'Büyülendin!',
    crippled: 'Sakatlandın!',
    bleeding: 'Kanama geçiriyorsun!',
    spinning: 'Her şey etrafında dönmeye başladı!',
    leave: "Pixel Dungeon'dan öyle elini kolunu sallayarak çıkılmaz.",
    somethingElse: 'Burada başka bir şey var',
    lockedChest: 'Bu sandık kilitli ve uygun anahtarın yok',
    lockedDoor: 'Uygun anahtarın yok',
    noticed: 'Bir şey fark ettin.',
    search: 'ara',
    newLevel:
      '{level}. seviyeye hoş geldin! Artık daha sağlıklı ve daha odaklısın. Düşmanlara vurman ve saldırılarından kaçman daha kolay.',
    youNowHave: 'Artık {item} sende',
  },
  WndResurrect: {
    message: 'Öldün, ama bu zindanı yenmen için sana bir şans daha verildi. Kabul ediyor musun?',
    yes: 'Evet, dövüşeceğim!',
    no: 'Hayır, pes ediyorum',
  },
  HeroClass: {
    warrior: 'savaşçı',
    warriorPerk1: 'Savaşçılar 11 Güç puanıyla başlar.',
    warriorPerk2:
      'Savaşçılar benzersiz bir kısa kılıçla başlar. Bu kılıç daha sonra başka bir yakın dövüş silahını yükseltmek için "yeniden dövülebilir".',
    warriorPerk3: 'Savaşçılar menzilli silahlar konusunda daha az beceriklidir.',
    warriorPerk4: 'Yenen her yiyecek bir miktar can geri kazandırır.',
    warriorPerk5: 'Güç İksirleri en baştan tanımlıdır.',
    mage: 'büyücü',
    magePerk1:
      'Büyücüler eşsiz bir Sihirli Mermi Asası ile başlar. Bu asanın büyüsü sonradan "bozularak" başka bir asa yükseltilebilir.',
    magePerk2: 'Büyücülerin asaları daha hızlı dolar.',
    magePerk3: 'Yenen her yiyecek, envanterdeki tüm asalara 1 şarj kazandırır.',
    magePerk4: 'Büyücüler, asaları yakın dövüş silahı olarak kullanabilir.',
    magePerk5: 'Tanımlama Parşömenleri en baştan tanımlıdır.',
    rogue: 'haydut',
    roguePerk1: 'Haydutlar bir Gölgeler Yüzüğü+1 ile başlar.',
    roguePerk2: 'Haydutlar bir yüzüğü taktıklarında türünü tanır.',
    roguePerk3: 'Haydutlar hafif zırhta ustadır; onu giyerken daha iyi sıyrılırlar.',
    roguePerk4: 'Haydutlar gizli kapıları ve tuzakları fark etmekte ustadır.',
    roguePerk5: 'Haydutlar yemek yemeden daha uzun süre dayanabilir.',
    roguePerk6: 'Sihirli Haritalama Parşömenleri en baştan tanımlıdır.',
    huntress: 'avcı',
    huntressPerk1: 'Avcılar 15 canla başlar.',
    huntressPerk2: 'Avcılar eşsiz, yükseltilebilir bir bumerangla başlar.',
    huntressPerk3:
      'Avcılar menzilli silahlarda ustadır ve bunları kullanırken fazla güçleri ek hasar kazandırır.',
    huntressPerk4: 'Avcılar çiy damlalarından daha fazla can kazanır.',
    huntressPerk5: 'Avcılar, engellerin ardına saklanmış yakındaki canavarları bile sezer.',
  },
  HeroSubClass: {
    gladiator: 'gladyatör',
    gladiatorDesc:
      "Yakın dövüş silahıyla yapılan başarılı bir saldırı, _Gladyatör'ün_ kombo başlatmasını sağlar; ardından gelen her başarılı vuruş daha çok hasar verir.",
    berserker: 'çılgın savaşçı',
    berserkerDesc:
      '_Çılgın Savaşçı_ ne kadar çok düşmanla çevriliyse o kadar hızlı saldırır. _Çılgın Savaşçı_ ağır yaralandığında vahşi bir öfkeye kapılır ve verdiği hasar büyük ölçüde artar.',
    warlock: 'sihirbaz',
    warlockDesc:
      '_Sihirbaz_ bir düşmanı öldürdükten sonra ruhunu tüketir. Bu, yaralarını iyileştirir ve açlığını giderir.',
    battlemage: 'savaş büyücüsü',
    battlemageDesc:
      '_Savaş büyücüsü_ elinde bir asayla dövüşürken, asanın o anki şarj sayısına bağlı olarak ek hasar verir. Her başarılı vuruş bu asaya 1 şarj geri kazandırır.',
    assassin: 'suikastçı',
    assassinDesc: '_Suikastçı_ sürpriz bir saldırı gerçekleştirirken hedefine ek hasar verir.',
    freerunner: 'parkurcu',
    freerunnerDesc:
      '_Parkurcu_ çoğu canavardan neredeyse iki kat hızlı hareket edebilir. Koşarken ona vurmak çok daha zordur. Bunun için ağır yük altında olmamalı ve açlıktan kırılmamalıdır.',
    sniper: 'keskin nişancı',
    sniperDesc:
      '_Keskin Nişancı_ düşmanın zırhındaki zayıf noktayı tespit ederek menzilli silah kullanırken zırhı yok sayar.',
    warden: 'gardiyan',
    wardenDesc:
      "Doğanın güçleriyle kurduğu güçlü bağ, _Gardiyan'a_ bitkilerden çiy damlası ve tohum toplama yeteneği verir. Ayrıca uzun çimeni çiğnemek ona geçici bir zırh kazandırır.",
  },
  Backpack: { name: 'sırt çantası' },
} satisfies Translation<typeof en, 'tr'>;
