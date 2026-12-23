// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: '您的背包滿了，沒法裝下{item}',
    throwPrompt: '選擇丟出的方位',
  },
  Amulet: {
    name: 'Yendor護符',
  },
  Ankh: {
    name: '重生十字架',
  },
  ArmorKit: {
    selectArmor: '選擇升級一件護甲',
    upgraded: '您將護甲升級包用以提升您的{item}',
    name: '護甲改造包',
  },
  Bomb: {
    name: '炸彈',
  },
  DewVial: {
    autoDrink: '露珠瓶裡的露珠全部用來治療了你的傷口。',
    collected: '您將露水收集到了露水瓶裏。',
    full: '您的露珠瓶滿了！',
    empty: '您的露珠瓶空了！',
    name: '露珠瓶',
    info: '您可以將額外的露水裝入瓶中以供之後飲用。如果露水瓶滿了，它會在您瀕死時消耗露珠救活您。',
  },
  Dewdrop: {
    name: '露珠',
    info: '一顆透亮的露珠。',
  },
  EquipableItem: {
    unequipCursed: '您不能取下被詛咒的{item}！',
  },
  Gold: {
    name: '金幣',
    collect: '收集的金幣能在商店裏消費',
  },
  Heap: {
    mimic: '它是擬型怪！',
  },
  Honeypot: {
    name: '蜂蜜罐',
  },
  KindOfWeapon: {
    equipCursed: '您不由自主地握緊了您的{item}',
  },
  LloydsBeacon: {
    preventing: '這強大的魔力流使你無法使用時空道標!',
    creatures: '鄰近生物的心靈信號正在干擾你的時空道標並使其無法被使用。',
    set: '時空道標被成功設置在了你的當前位置，現在你可以隨時返回這裡。',
    info: '萊德傳送信標是一個複雜的魔法裝置，可以讓您返回到過往遊經之處。',
    setAt: '\n\n信標被設置在了像素地城第{depth}層的某處。',
    name: '時空道標',
  },
  TomeOfMastery: {
    blinded: '你在失明時無法閱讀',
    mastery: '您選擇步上哪條路？',
    decideLater: '稍後決定',
    name: '精通之書',
    info: '這本皮封典籍不算厚, 但您隱約感覺到自己能從中獲益良多。 不過記住：要閱畢這本典籍需要一段相當長的時間。',
    chosen: '您選擇了{way}的道路！',
  },
  Torch: {
    name: '火把',
    info: '這在沒什麼光線照明的惡魔大廳裏是一件不可缺少的物品。',
  },
  Weightstone: {
    selectWeapon: '選擇一件武器來強化',
    fast: '經過強化後，您的{item}變得更加輕盈',
    accurate: '經過強化後，您的{item}變得更加順手',
    choice: '您希望怎樣強化這件{item}?',
    forSpeed: '速度',
    forAccuracy: '命中',
    cancel: '算了',
    name: '強化石',
    info: '使用強化石能令您的近戰武器攻速更快或者更精準。',
  },
  Trade: {
    buy: '花{price}金幣購買',
    sell: '賣出以獲得{price}金幣',
    sellOne: '賣出1個以獲得{price}金幣',
    sellAll: '全部賣出以獲得{price}金幣',
    cancel: '算了',
    sold: '您賣出了你的{item}，並獲得 {price}金幣',
    bought: '您購買了{item}花費{price}金幣',
    selectItem: '選擇出售一件物品',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
