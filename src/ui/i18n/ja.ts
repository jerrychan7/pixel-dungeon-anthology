// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '飲み干す',
    drop: '落とす',
    throw: '投げる',
    endTheGame: 'ゲームをクリアする',
    apply: '使う',
    equip: '装備する',
    unequip: '装備を外す',
    shatter: '割る',
    set: '設定する',
    return: '戻る',
    read: '詠唱する',
    light: '点火する',
    spectralBlades: 'スペクトルブレード',
    moltenEarth: '溶けた大地',
    smokeBomb: 'スモークボム',
    heroicLeap: '英雄の跳躍',
    open: '開ける',
    eat: '食べる',
    mine: '掘る',
    zap: '放つ',
    merge: '合成',
    disenchant: 'エンチャント解除',
    reforge: '鍛え直す',
    plant: '植える',
  },
  About: {
    sourceCode: 'この版のソースコード',
    licenses: 'ライセンス',
  },
  Language: {
    loadFailed: '{name}を読み込めませんでした。英語で表示します。',
    retry: '再試行',
    retrying: '再試行中…',
    connectionFailed: '{name}を読み込めませんでした。接続を確認してください。',
    refresh: 'ゲームが更新されました。ページを再読み込みしてください。',
    close: '閉じる',
  },
  App: {
    newVersion: '新しいバージョンの準備ができました。',
    update: '更新',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    readingSaves: 'セーブデータを読み込み中...',
    loadingImages: '画像を読み込み中',
    imageProgress: '画像の読み込み状況',
    retry: '再試行',
    slow: '時間がかかっています。このまま待つか、ページを再読み込みしてください。',
    saveFailed: 'ゲームを保存できませんでした。今ページを閉じると進行状況が失われます。',
    saveFull:
      '保存できませんでした：ブラウザーの保存容量が足りません。空き容量を増やしてください。このサイトのデータは消去しないでください。セーブが失われます。',
    close: '閉じる',
    pageFailed: 'ページを読み込めませんでした。接続を確認して、もう一度お試しください。',
    newerSave:
      'このセーブデータは、より新しいバージョンのゲームで書き込まれています。ページを再読み込みして最新版にしてください。セーブデータは変更されていません。再読み込みしてもこの表示が出る場合は、しばらくしてからもう一度お試しください。',
    refresh: '再読み込み',
  },
  Failure: {
    openSavesDetail: 'ブラウザがセーブデータのデータベースを開けませんでした。',
    saveSlowDetail: 'ゲームの保存に時間がかかりすぎています。',
    seeConsole: '詳細はブラウザのコンソールを確認してください。',
    startFailed: 'ゲームを起動できませんでした。ページを再読み込みしてください。',
    unsupported: 'このブラウザではゲームを実行できません。',
    unsupportedDetail:
      '保存に必要な機能（navigator.locks と IndexedDB）がブラウザにありません。ブラウザが古い場合や、LAN内の http アドレスから開いた場合に起こります。https か localhost を使ってください。',
    tooOldDetail: 'ブラウザが古すぎます。更新するか、別のブラウザを使ってください。',
    readSaves: 'セーブデータを読み込めませんでした。',
    openElsewhere:
      'ゲームは別のタブで開かれています。そのタブを閉じてから「再試行」を押してください。',
    images:
      '画像を読み込めませんでした。再試行しても直らない場合は、ページを再読み込みしてください。',
    imagesDetail: '読み込めなかった画像：{count}件（{names}）。',
    crashed: 'ゲームで問題が発生しました。ページを再読み込みしてください。',
    screen: '画面で問題が発生しました。ページを再読み込みしてください。',
    screenStart: '画面を開始できませんでした。',
    webgl2:
      'このブラウザは WebGL2 を使えないため、ダンジョンを描画できません。新しいブラウザを使うか、ブラウザの設定でハードウェアアクセラレーションを有効にしてください。',
    endRun: 'このプレイの終了中に問題が発生しました。ページを再読み込みしてください。',
    listSeparator: '、',
  },
} satisfies Translation<typeof en, 'ja'>;
