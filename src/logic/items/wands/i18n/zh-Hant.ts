// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: '這根{wood}法杖摸上去很暖和。誰能知道使用它會發生什麼事？',
    damage: '當這根法杖用於近戰時，它的平均傷害是{damage}點。',
    weapon: '你可以將這根法杖當近戰武器使用。',
    fizzles: '您的法杖滋滋作響：一定是沒能量了',
    selfTarget: '你不能瞄準你自己!',
    prompt: '選擇方向施放法術',
    unknownName: '{wood}法杖',
    woods: {
      holly: '冬青',
      yew: '紅豆杉',
      ebony: '烏木',
      cherry: '櫻桃',
      teak: '柚木',
      rowan: '花楸',
      willow: '柳',
      mahogany: '桃花心木',
      bamboo: '竹',
      purpleheart: '紫心',
      oak: '橡木',
      birch: '樺木',
    },
  },
  WandOfAmok: {
    name: '狂亂法杖',
    nothing: '什麼事也沒有發生',
  },
  WandOfAvalanche: {
    name: '落石法杖',
    info: '當這根法杖釋放的能量擊中了牆壁 ( 或者其他堅固的障礙物 ) 時，它會造成巖石下塌，對那片區域的生物造成麻痺及傷害。',
  },
  WandOfBlink: {
    name: '閃爍法杖',
    info: '這根法杖會讓你傳送至目標地點，碰到生物和非生物障礙皆會令傳送中止。',
  },
  WandOfDisintegration: {
    name: '解離法杖',
    info: '這根法杖釋放的毀滅性射線會對路徑上的所有生物造成傷害。其穿透的目標數愈多，造成的傷害則愈大。',
  },
  WandOfFirebolt: {
    name: '火球法杖',
    info: '這根法杖可以釋放出爆裂性的火焰。它會使可燃的地形燃燒，對擊中的生物造成傷害並點燃他們。',
  },
  WandOfFlock: {
    baa1: '咩!',
    baa2: '咩?',
    baa3: '咩。',
    name: '羊群法杖',
    sheep: '綿羊',
  },
  WandOfLightning: {
    name: '雷霆法杖',
    killed: '你用雷霆法杖電死了自己……',
  },
  WandOfMagicMissile: {
    selectWand: '選擇強化一根法杖',
    disenchanted: '您抽取了魔彈法杖的強化，並將其轉移到了您的{item}上',
    name: '魔彈法杖',
    killed: '您揮動了魔彈法杖，沒想到自己魔彈會撞牆反彈...',
  },
  WandOfPoison: {
    name: '劇毒法杖',
    nothing: '什麼事也沒有發生',
  },
  WandOfReach: {
    transported: '您用念動魔法將{item}收入了您的背包',
  },
  WandOfRegrowth: {
    name: '再生法杖',
    nothing: '什麼事也沒有發生',
    info: '“枯木逢春，始渡終，終啟始，永生永存！”',
  },
  WandOfSlowness: {
    name: '緩速法杖',
    nothing: '什麼事也沒有發生',
    info: '這根法杖會使目標行動遲鈍，從而降低其移動力及攻速，直到效果結束。',
  },
  WandOfTeleportation: {
    name: '傳送法杖',
    teleported: '{name}將{target}傳送到了其他地方',
    nothing: '什麼事也沒有發生',
    info: '這根法杖釋放的能量會將目標生物傳送到當前層的隨機位置。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
