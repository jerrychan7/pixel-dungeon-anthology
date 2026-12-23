// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '資訊',
  },
  AmuletScene: {
    amulet: 'Yendor護符',
    text: '你終於把Yendor護符握在手中。通過它的“力量”，你可以征服世界，也可以為人們帶來“和平”，或是其他任何事。無論如何，你的命運將永遠改變，遊戲也將要終結。或者，你也可以作為一個凡人再在這裏逗留一會，揭開真正的陰謀。',
    exit: '那就到此為止吧',
    stay: '這一切還不該結束',
  },
  BadgesScene: {
    title: '你的徽章',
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
    falling: '下墬中!!!',
    fileNotFound: '因為一些原因，存檔沒有找到……',
    error: '發生錯誤了……',
  },
  RankingsScene: {
    title: '最高紀錄',
    noGames: '目前為止還沒有已經結束的遊戲。',
    total: '遊戲次數:',
    noInfo: '沒有額外資訊',
  },
  StartScene: {
    load: '讀取進度',
    newGame: '新遊戲',
    erase: '清除進度',
    really: '確定要重新開始？',
    warning: '您當前的所有進度會被清除。',
    yes: '是的，重新開始',
    no: '不，返回主目錄',
    winTheGame: '使用任意角色完成遊戲來解鎖「挑戰」。',
  },
  SurfaceScene: {
    gameOver: '結束遊戲',
  },
  TitleScene: {
    play: '開始',
    rankings: '排行榜',
    badges: '徽章',
    about: '資訊',
    settings: '設定',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
