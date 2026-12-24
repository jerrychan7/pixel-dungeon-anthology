// zh-Hans 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '关于',
    text: '代码与美术：Watabou\n音乐：Cube_Code\n\n本游戏受 Brian Walker 的 Brogue 启发。可以在 Windows、Mac OS 或 Linux 上试试它——非常棒！;)\n\n更多信息请访问官方网站：',
    portedFrom: '移植自 {game}',
    edition:
      '本版本是用 TypeScript 从零重写的像素地牢，以 GPLv3 发布。图片来自 Watabou 的 Pixel Dungeon（GPLv3），拼成一张图并转成了 WebP。',
    translations:
      '译文取自 Shattered Pixel Dungeon、Easier Sprouted PD 和 Remixed Dungeon，并有改动和补译。',
  },
  AmuletScene: {
    amulet: 'Yendor护符',
    text: '你终于拿到了Yendor护符。借助它的力量你可以统治这个世界，或给他人带来和平与繁荣或是其他的事。不论如何，你的一生已经被永久改变，游戏也会在此处终结。当然你可以作为一名普通人在这里多逗留一会。',
    exit: '现在就到此为止吧',
    stay: '这一切还不该结束',
  },
  BadgesScene: {
    title: '你的徽章',
    locked: '未解锁的徽章',
  },
  ExitButton: {
    back: '返回',
  },
  InterlevelScene: {
    descending: '下楼中……',
    ascending: '上楼中……',
    loading: '载入中……',
    resurrecting: '复活中……',
    returning: '返回中……',
    falling: '坠落中……',
    fileNotFound: '因为一些原因，存档没有找到……',
    error: '发生错误了……',
  },
  RankingsScene: {
    title: '排行榜',
    noGames: '目前为止还没有已经结束的游戏。',
    total: '游戏次数：',
    noInfo: '没有额外信息',
    unreadable: '排行榜读不出来。',
  },
  StartScene: {
    selectHero: '选择你的英雄',
    challenges: '挑战',
    unlock: '要解锁这个职业，请用其他任一职业击败第3个首领',
    load: '读取游戏',
    newGame: '新游戏',
    erase: '清除进度',
    depthLevel: '层数：{depth}，等级：{level}',
    really: '确认要重新开始吗？',
    warning: '你当前的进度会被清除。',
    yes: '是的，重新开始',
    no: '不，返回主菜单',
    winTheGame: '使用任意角色完成游戏来解锁“挑战”。',
    damagedSave: '这个职业的存档读不出来。开新游戏时会把它另存一份。',
  },
  SurfaceScene: {
    pet: '宠物',
    gameOver: '游戏结束',
  },
  TitleScene: {
    name: '像素地牢',
    play: '开始',
    rankings: '排行榜',
    badges: '徽章',
    about: '关于',
    settings: '设置',
    exit: '退出游戏',
    stay: '留下',
    leaveAnyway: '仍然离开',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
