// 版面用的文字：搜索框、页首的入口和首页的分组。

import type { Draft } from '../core/draft-format';

export const draft = {
  allPages: { en: 'All pages', 'zh-Hans': '全部页面' },
  skip: { en: 'Skip to content', 'zh-Hans': '跳到正文' },
  top: { en: 'Back to top', 'zh-Hans': '回到页首' },
  search: { en: 'Search by name', 'zh-Hans': '按名字搜索' },
  noResults: { en: 'Nothing found.', 'zh-Hans': '没有找到。' },
  results: { en: 'Results: {n}', 'zh-Hans': '找到 {n} 项' },
  firstResults: {
    en: 'Results: {n}. Showing the first {shown}.',
    'zh-Hans': '找到 {n} 项，只列出前 {shown} 项。',
  },
  loading: { en: 'Loading…', 'zh-Hans': '正在载入…' },
  searchFailed: {
    en: 'Search could not be loaded. Try again.',
    'zh-Hans': '搜索数据没有载入，请再试一次。',
  },
  intro: {
    en: 'Names and numbers come from the code of this game.',
    'zh-Hans': '这里的名字和数值直接取自本游戏的代码。',
  },
  version: {
    en: 'This wiki describes the original {game}, version {version}, not its variants.',
    'zh-Hans': '本 Wiki 讲的是原版 {game} {version}，不包括其他改版。',
  },
  groupItems: { en: 'Items', 'zh-Hans': '物品' },
  groupCreatures: { en: 'Creatures and effects', 'zh-Hans': '生物和状态' },
  groupDungeon: { en: 'Dungeon', 'zh-Hans': '地牢' },
  groupRecords: { en: 'Badges and challenges', 'zh-Hans': '徽章和挑战' },
  groupRules: { en: 'Rules', 'zh-Hans': '规则说明' },
} satisfies Draft;
