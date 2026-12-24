// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '資訊',
    text: '程式與美術：Watabou\n音樂：Cube_Code\n\n本遊戲受 Brian Walker 的 Brogue 啟發。歡迎在 Windows、Mac OS 或 Linux 上試玩——非常棒！;)\n\n更多資訊請造訪官方網站：',
    portedFrom: '移植自 {game}',
    edition:
      '本版本是用 TypeScript 從零重寫的像素地牢，以 GPLv3 授權釋出。圖片來自 Watabou 的 Pixel Dungeon（GPLv3），拼成一張圖並轉成了 WebP。',
    translations:
      '譯文取自 Shattered Pixel Dungeon、Easier Sprouted PD 和 Remixed Dungeon，並有修改與補譯。',
  },
  AmuletScene: {
    amulet: 'Yendor護符',
    text: '你終於把Yendor護符握在手中。藉由它的力量，你可以征服世界，也可以為人們帶來和平與繁榮，或是做任何事。無論如何，你的命運將永遠改變，這場遊戲也將在此終結。或者，你也可以作為一個凡人再多逗留一會。',
    exit: '那就到此為止吧',
    stay: '這一切還不該結束',
  },
  BadgesScene: {
    title: '你的徽章',
    locked: '未解鎖的徽章',
  },
  ExitButton: {
    back: '返回',
  },
  InterlevelScene: {
    descending: '下樓中',
    ascending: '上樓中',
    loading: '載入中',
    resurrecting: '復活中',
    returning: '遣返中',
    falling: '墜落中！',
    fileNotFound: '因為一些原因，存檔沒有找到……',
    error: '發生錯誤了……',
  },
  RankingsScene: {
    title: '最高紀錄',
    noGames: '目前為止還沒有已經結束的遊戲。',
    total: '遊戲次數：',
    noInfo: '沒有額外資訊',
    unreadable: '無法讀取排行榜。',
  },
  StartScene: {
    selectHero: '選擇你的英雄',
    challenges: '挑戰',
    unlock: '要解鎖這個職業，請用任一其他職業擊敗第3個首領',
    load: '讀取進度',
    newGame: '新遊戲',
    erase: '清除進度',
    depthLevel: '層數：{depth}，等級：{level}',
    really: '確定要重新開始？',
    warning: '你當前的所有進度會被清除。',
    yes: '是的，重新開始',
    no: '不，返回主目錄',
    winTheGame: '使用任意角色完成遊戲來解鎖「挑戰」。',
    damagedSave: '這個職業的存檔無法讀取。開始新遊戲時會另存一份副本。',
  },
  SurfaceScene: {
    pet: '寵物',
    gameOver: '結束遊戲',
  },
  TitleScene: {
    name: '像素地牢',
    play: '開始',
    rankings: '排行榜',
    badges: '徽章',
    about: '資訊',
    settings: '設定',
    exit: '離開遊戲',
    stay: '留下',
    leaveAnyway: '仍要離開',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
