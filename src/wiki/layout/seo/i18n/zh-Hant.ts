import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  anthology: {
    full: '像素地牢合輯·網頁版',
    short: '像素地牢合輯',
  },
  image: {
    alt: '《像素地牢》裡的英雄、怪物和物品',
  },
  directory: {
    title: 'Wiki 列表',
    description: '像素地牢合輯裡各個遊戲的 Wiki，每個 Wiki 介紹一款遊戲的物品、怪物、樓層和規則。',
  },
  home: {
    title: '像素地牢 Wiki：{version} 版的物品、怪物和規則',
    description:
      '原版《像素地牢》{version} 的指南：物品、怪物、樓層、狀態和打法，數值取自遊戲程式碼。',
  },
  'interface/screen': {
    title: '地牢畫面：每個圖示和按鈕',
    description:
      '《像素地牢》地牢畫面上的每個橫條、圖示、地圖標記和飄字代表什麼，點了會怎樣，附標註截圖。',
  },
  'interface/controls': {
    title: '操作：觸控、滑鼠和鍵盤',
    description:
      '在瀏覽器裡用觸控、滑鼠或鍵盤玩《像素地牢》的方法：點一下會做什麼，以及休息、投擲、施放法杖、平移和縮放。',
  },
  'interface/windows': {
    title: '視窗和選單：背包與各個視窗',
    description:
      '《像素地牢》背包裡的數字和顏色代表什麼，物品、英雄、圖鑑、日誌和設定等視窗裡各有什麼。',
  },
  heroes: {
    title: '英雄：職業、專精和護甲技能',
    description:
      '《像素地牢》戰士、法師、盜賊和獵人的初始裝備、職業特性和護甲技能，各職業的兩種專精，以及精通之書。',
  },
  weapons: {
    title: '武器：傷害、力量需求與命中值',
    description:
      '《像素地牢》全部 {n} 種武器的傷害、力量需求、攻擊速度和命中值，近戰與投擲各有一張總表，並附取得地點。',
  },
  armor: {
    title: '護甲：傷害減免、力量需求和升級',
    description:
      '《像素地牢》全部 {n} 種護甲各能減多少傷害、需要多少力量，升級後有什麼變化，以及在哪裡取得。',
  },
  potions: {
    title: '藥劑：效果、價格和常見程度',
    description:
      '《像素地牢》全部 {n} 種藥劑喝下或投擲的效果、價格和常見程度，以及在哪些樓層能找到。',
  },
  scrolls: {
    title: '卷軸：效果、價格和常見程度',
    description: '《像素地牢》全部 {n} 種卷軸的效果、價格和常見程度，以及每個區域有幾張升級卷軸。',
  },
  wands: {
    title: '法杖：各強化等級的傷害和效果',
    description:
      '《像素地牢》全部 {n} 種法杖在各強化等級的傷害、持續時間和充能，飛彈如何飛行，以及在哪裡取得。',
  },
  rings: {
    title: '戒指：各強化等級的加成',
    description:
      '《像素地牢》全部 {n} 種戒指在各強化等級提供的加成，兩枚同種戒指是否疊加，以及在哪裡取得。',
  },
  food: {
    title: '食物和種子：飢餓、恢復生命與植物',
    description:
      '《像素地牢》各種食物能填多少飢餓、有什麼副作用，{n} 種種子長出的植物有什麼作用，以及在哪裡取得。',
  },
  'other-items': {
    title: '其他物品：鑰匙、袋子和任務物品',
    description:
      '《像素地牢》的鑰匙、袋子、任務物品、炸彈、露珠和火把有什麼用，哪些用重生十字架復活後保留、哪些不能賣，以及來源。',
  },
  monsters: {
    title: '怪物：生命值、傷害、命中和掉落',
    description:
      '《像素地牢》全部 {n} 種普通怪物的生命值、傷害、命中率、護甲值和出現樓層，以及掉落物、抗性和特殊攻擊。',
  },
  bosses: {
    title: '首領：數值、攻擊方式和掉落',
    description:
      '原版《像素地牢》每個首領的生命值、傷害、攻擊方式、免疫和掉落。本頁含劇透，顯示內容前會先詢問。',
  },
  characters: {
    title: '角色：任務、獎賞和店主',
    description:
      '《像素地牢》四個任務角色在哪裡出現、要求什麼、給什麼獎賞，以及店主、鼠王、金黃蜜蜂和鏡像。',
  },
  effects: {
    title: '狀態：成因和持續時間',
    description:
      '《像素地牢》的中毒、燃燒、麻痺、隱形等狀態有什麼作用、由什麼造成、持續多久，以及怎樣解除。',
  },
  enchantments: {
    title: '附魔和刻印：觸發機率和效果',
    description: '《像素地牢》每種武器附魔和護甲刻印的效果、在各強化等級的觸發機率，以及常見程度。',
  },
  floors: {
    title: '樓層：各層的怪物、陷阱和物品',
    description:
      '《像素地牢》每一層的怪物、陷阱、商店貨品和物品，新怪物多久出現一次，以及夜晚有什麼變化。',
  },
  rooms: {
    title: '房間：特殊房間裡有什麼',
    description:
      '《像素地牢》的商店、圖書館、寶庫、墓室、魔法井等特殊房間在哪些樓層出現，裡面有什麼。',
  },
  badges: {
    title: '徽章：每個徽章的取得方法',
    description:
      '原版《像素地牢》每個徽章的取得方法，按類別列出，以及徽章能解鎖什麼。本頁含劇透，顯示內容前會先詢問。',
  },
  challenges: {
    title: '挑戰與得分：規則有什麼改變',
    description:
      '《像素地牢》每項挑戰改變了什麼、讓哪些徽章無法取得，以及得分如何計算。本頁含劇透，顯示內容前會先詢問。',
  },
  'mechanics/combat': {
    title: '命中與傷害：命中率和護甲',
    description:
      '《像素地牢》如何判定攻擊是否命中，傷害和護甲值怎樣隨機取值，以及偷襲和力量不足有什麼影響。',
  },
  'mechanics/hunger': {
    title: '飢餓：何時會餓和挨餓扣血',
    description:
      '《像素地牢》的飢餓值增加多快、何時飢餓和開始損失生命值，各種食物能撐多久，以及盜賊有何不同。',
  },
  'mechanics/levelling': {
    title: '升級：經驗、物品升級和耐久',
    description:
      '《像素地牢》英雄每次升級需要的經驗和帶來的提升，以及物品升級、耐久和詛咒如何運作。',
  },
  'mechanics/identification': {
    title: '鑑定：藥劑、卷軸和裝備',
    description:
      '《像素地牢》鑑定藥劑、卷軸、法杖、戒指、武器和護甲的方法，撿到的物品可能是什麼狀況，以及怎樣解除詛咒。',
  },
  'tactics/start': {
    title: '打法：開頭幾層怎樣活下來',
    description:
      '在《像素地牢》開頭幾層活下來的方法：偷襲、搜尋、休息和試用不認識的藥劑，每條建議都附規則。',
  },
  'tactics/regions': {
    title: '打法：五個區域的危險和任務',
    description:
      '《像素地牢》五個區域的危險、任務和準備方法，每條建議都附規則。本頁含劇透，顯示內容前會先詢問。',
  },
  'tactics/bosses': {
    title: '打法：首領和應對方法',
    description:
      '《像素地牢》每個首領的行動方式、打法和對它有效的狀態，每條建議都附規則。本頁含劇透，顯示內容前會先詢問。',
  },
  'tactics/classes': {
    title: '打法：職業與各自的玩法',
    description: '《像素地牢》戰士、法師、盜賊和獵人的玩法：長處、開局和專精，每條建議都附規則。',
  },
  example: {
    title: '範例：頁面可用的各種部分',
    description: '只在本機預覽裡產生的頁面，用來展示 Wiki 頁面可以由哪些部分組成。',
  },
} satisfies WikiTranslation<typeof en>;
