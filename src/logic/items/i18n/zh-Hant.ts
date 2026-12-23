// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: '你的背包滿了，沒法裝下{item}',
    throwPrompt: '選擇丟出的方位',
    broken: '使用太頻繁，你的{item}壞掉了。',
    goingToBreak: '使用太頻繁，你的{item}快要壞掉了。',
  },
  Amulet: {
    name: 'Yendor護符',
    info: 'Yendor護符是來歷不明的神器中，已知最強大的一件。據說只要持有者的意志力足以「說服」它，它就能實現任何願望。',
  },
  Ankh: {
    name: '重生十字架',
    info: '這個象徵不朽的古老信物能讓你死後復活。復活時，所有未裝備的物品都會遺失。',
  },
  ArmorKit: {
    selectArmor: '選擇升級一件護甲',
    upgraded: '你將護甲改造包用以升級你的{item}',
    name: '護甲改造包',
    info: '使用這配件包裡的工具和材料，任何人都能將任意防具打造成「史詩護甲」，它會繼承原護甲的所有屬性，並依據職業為穿戴者提供一個特殊能力。完全無需裁縫、製皮或打鐵。',
  },
  Bomb: {
    name: '炸彈',
    killed: '你用炸彈把自己炸死了……',
    info: '這是一顆裝滿黑火藥的小型炸彈。扔出去時引信會自動點燃，很方便。',
  },
  DewVial: {
    autoDrink: '露珠瓶裡的露珠全部用來治療了你的傷口。',
    collected: '你將一滴露珠收進了露珠瓶。',
    full: '你的露珠瓶滿了！',
    empty: '你的露珠瓶空了！',
    name: '露珠瓶',
    info: '你可以把多餘的露珠存進這個小容器，留待以後飲用。露珠瓶裝滿時，在你瀕死之際會自動飲用露珠。',
  },
  Dewdrop: {
    name: '露珠',
    info: '一顆透亮的露珠。',
  },
  EquipableItem: {
    unequipCursed: '你不能取下被詛咒的{item}！',
  },
  Gold: {
    name: '金幣',
    collect: '收集的金幣能在商店裡消費',
    pile: '一堆金幣，共{amount}枚。{hint}',
    one: '一枚金幣。{hint}',
  },
  Heap: {
    mimic: '它是寶箱怪！',
  },
  Honeypot: {
    name: '蜂蜜罐',
    info: '這個小蜂蜜罐裡沒剩多少蜂蜜了，但裡面有一隻金黃蜜蜂，它不想離開。',
  },
  KindOfWeapon: {
    equipCursed: '你的手不由自主地握緊了{item}，讓你一陣瑟縮。',
  },
  LloydsBeacon: {
    preventing: '這強大的魔力流使你無法使用時空道標！',
    creatures: '鄰近生物的心靈信號正在干擾你的時空道標並使其無法被使用。',
    set: '時空道標被成功設定在了你的當前位置，現在你可以隨時返回這裡。',
    info: '時空道標是一種精巧的魔法裝置，能讓你返回曾經到過的地方。',
    setAt: '\n\n信標被設定在了像素地牢第{depth}層的某處。',
    name: '時空道標',
  },
  TomeOfMastery: {
    blinded: '你在失明時無法閱讀',
    mastery: '你選擇步上哪條路？',
    decideLater: '稍後決定',
    remastery: '你想改修為{way}嗎？',
    ok: '是的，我要改修',
    maybeLater: '以後再說',
    remasteryName: '改修之書',
    name: '精通之書',
    info: '這本皮封典籍不算厚，但你隱約感覺到自己能從中獲益良多。不過記住：要閱畢這本典籍需要一段相當長的時間。',
    chosen: '你選擇了{way}的道路！',
  },
  Torch: {
    name: '火把',
    info: '這在沒什麼光線照明的惡魔大廳裡是一件不可缺少的物品。',
  },
  Weightstone: {
    selectWeapon: '選擇一件武器來強化',
    fast: '經過強化後，你的{item}變得更加輕盈',
    accurate: '你調整了{item}的平衡，使它的命中更高。',
    choice: '你希望怎樣強化這件{item}？',
    forSpeed: '速度',
    forAccuracy: '命中',
    cancel: '算了',
    name: '強化石',
    info: '使用強化石能令你的近戰武器攻速更快或者更精準。',
  },
  Trade: {
    sale: '出售：{item} - {price}金幣',
    buy: '花{price}金幣購買',
    sell: '賣出以獲得{price}金幣',
    sellOne: '賣出1個以獲得{price}金幣',
    sellAll: '全部賣出以獲得{price}金幣',
    cancel: '算了',
    sold: '你賣出了你的{item}，並獲得 {price}金幣',
    bought: '你購買了{item}花費{price}金幣',
    selectItem: '選擇出售一件物品',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
