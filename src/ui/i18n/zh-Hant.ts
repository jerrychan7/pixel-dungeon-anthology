// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '飲用',
    drop: '放下',
    throw: '扔出',
    endTheGame: '結束遊戲',
    apply: '使用',
    equip: '裝備',
    unequip: '取下',
    shatter: '擊碎',
    set: '設定',
    return: '返回',
    read: '閱讀',
    light: '點燃',
    spectralBlades: '靈能之刃',
    moltenEarth: '熔融之土',
    smokeBomb: '煙霧爆彈',
    heroicLeap: '英勇跳躍',
    open: '打開',
    eat: '食用',
    mine: '挖礦',
    zap: '釋放',
    merge: '合併',
    disenchant: '解除附魔',
    reforge: '重鑄',
    plant: '種植',
  },
  About: {
    sourceCode: '本版原始碼',
    licenses: '開源授權',
  },
  Language: {
    loadFailed: '{name}載入失敗，先顯示英文。',
    retry: '重試',
    retrying: '正在重試……',
    connectionFailed: '{name}載入失敗，請檢查網路連線。',
    refresh: '遊戲已更新，請重新整理頁面。',
    close: '關閉',
  },
  App: {
    newVersion: '新版本已經準備好了。',
    update: '更新',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition（像素地牢合輯·網頁版）',
    readingSaves: '正在讀取存檔……',
    loadingImages: '正在載入圖片',
    imageProgress: '圖片載入進度',
    retry: '重試',
    slow: '花了很久仍沒有結果。可以繼續等，或重新整理頁面。',
    saveFailed: '無法寫入存檔。現在關閉頁面會遺失進度。',
    saveFull:
      '存檔沒有寫入：瀏覽器的儲存空間不足。請騰出一些空間。不要清除本網站的資料，否則存檔會遺失。',
    close: '關閉',
    pageFailed: '頁面沒有載入成功。請檢查網路後重試。',
    newerSave:
      '這份存檔是更新版本的遊戲寫的。請重新整理頁面，換到最新版本。存檔沒有被改動。如果重新整理以後還看到這句話，請過一會兒再試。',
    refresh: '重新整理',
  },
  Failure: {
    openSavesDetail: '瀏覽器無法開啟存檔資料庫。',
    saveSlowDetail: '存檔花費時間過久。',
    seeConsole: '詳細原因請見瀏覽器主控台。',
    startFailed: '遊戲啟動失敗，請重新整理頁面。',
    unsupported: '這個瀏覽器無法執行本遊戲。',
    unsupportedDetail:
      '瀏覽器缺少存檔所需的功能（navigator.locks 和 IndexedDB）。瀏覽器版本太舊，或以區域網路的 http 網址開啟遊戲時會發生這種情況：請改用 https 或 localhost。',
    tooOldDetail: '瀏覽器版本太舊，請更新，或改用其他瀏覽器。',
    readSaves: '無法讀取存檔。',
    openElsewhere: '遊戲已在另一個分頁開啟。請關閉那個分頁，再按重試。',
    images: '圖片載入失敗。如果重試無效，請重新整理頁面。',
    imagesDetail: '有 {count} 張圖片載入失敗：{names}。',
    crashed: '遊戲發生錯誤，請重新整理頁面。',
    screen: '畫面發生錯誤，請重新整理頁面。',
    screenStart: '畫面啟動失敗。',
    webgl2:
      '這個瀏覽器無法開啟 WebGL2，因此畫不出地牢。請改用較新的瀏覽器，或在瀏覽器設定中開啟硬體加速。',
    endRun: '結束本局時發生錯誤，請重新整理頁面。',
    listSeparator: '、',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
