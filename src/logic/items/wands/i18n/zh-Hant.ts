// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: '這根{wood}法杖摸上去很暖和。誰能知道使用它會發生什麼事？',
    damage: '當這根法杖當作近戰武器使用時，它的平均傷害是{damage}點。',
    weapon: '你可以將這根法杖當近戰武器使用。',
    fizzles: '你的法杖滋滋作響：一定是沒能量了',
    selfTarget: '你不能瞄準你自己！',
    identify: '你現在對{item}夠熟悉了。',
    merged: '你將兩根法杖合併成了一根{item}。',
    selectToMerge: '選擇要合併的法杖',
    prompt: '選擇方向施放法術',
    broken: '損壞的{item}',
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
    info: '這根法杖施放的紫色光芒會使目標陷入狂亂狀態，並隨機攻擊它附近的生物。',
  },
  WandOfAvalanche: {
    name: '落石法杖',
    killed: '你用自己的落石法杖害死了自己……',
    info: '當這根法杖釋放的能量擊中牆壁（或其他堅固的障礙物）時，會引發落石，傷害並震昏受影響區域內的所有生物。',
  },
  WandOfBlink: {
    name: '閃爍法杖',
    info: '這根法杖能讓你朝選定的方向傳送。生物和無生命的障礙物會阻擋傳送。',
  },
  WandOfDisintegration: {
    name: '解離法杖',
    info: '這根法杖釋放的毀滅性射線會對路徑上的所有生物造成傷害。其穿透的目標數癒多，造成的傷害則癒大。',
  },
  WandOfFirebolt: {
    name: '火球法杖',
    killed: '你用自己的火球法杖害死了自己……',
    info: '這根法杖可以釋放出爆裂性的火焰。它會使可燃的地形燃燒，對擊中的生物造成傷害並點燃他們。',
  },
  WandOfFlock: {
    baa1: '咩！',
    baa2: '咩？',
    baa3: '咩。',
    baa4: '咩……',
    name: '羊群法杖',
    info: '使用這根法杖可以召喚一群魔法綿羊來充當暫時存在且不可通的障礙物。',
    sheep: '綿羊',
    sheepInfo:
      '這是一隻魔法綿羊。為什麼叫牠魔法綿羊？因為你殺不死牠。牠只會站在那裡直到牠消失，牠會做的事情只有邊反芻邊眼神空洞地望著前方。',
  },
  WandOfLightning: {
    name: '雷霆法杖',
    killed: '你用雷霆法杖電死了自己……',
    info: '這根法杖可以釋放出致命的電弧，會對目標及其相鄰的數個生物造成傷害。',
  },
  WandOfMagicMissile: {
    selectWand: '選擇升級一根法杖',
    disenchanted: '你解除了魔彈法杖的附魔，用它的精華升級了你的{item}',
    name: '魔彈法杖',
    killed: '你用自己的魔彈法杖害死了自己……',
    info: '這根法杖可以發射具有魔法能量的飛彈，對目標生物造成中級的傷害。',
  },
  WandOfPoison: {
    name: '劇毒法杖',
    nothing: '什麼事也沒有發生',
    info: '這根法杖會對目標灌注致命的劇毒。生物會在劇毒作用下受到持續傷害直到效果結束。劇毒的持續回合會隨著法杖等級而提升。',
  },
  WandOfReach: {
    transported: '你用念動魔法將{item}收入了你的背包',
    name: '取物法杖',
    info: '這根實用的法杖能隔空抓取物品，也能和敵人交換位置。它放出的魔力波會影響沿途所有格子：觸發陷阱、踏平高草、打開關著的門、關上開著的門。',
  },
  WandOfRegrowth: {
    name: '再生法杖',
    nothing: '什麼事也沒有發生',
    info: '「當生命消逝，新生命總會開始萌芽……永恆的循環永遠存在！」',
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
