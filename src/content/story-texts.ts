// 对应 [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#CHAPTERS,ID_SEWERS,ID_PRISON,ID_CAVES,ID_METROPOLIS,ID_HALLS) 和 [IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#TEXT)。

import { t } from '@content/i18n';

// 键是原版的章节编号 ID_SEWERS 到 ID_HALLS，编号会写进存档。
const CHAPTERS: ReadonlyMap<number, () => string> = new Map([
  [0, () => t('WndStory.sewers')],
  [1, () => t('WndStory.prison')],
  [2, () => t('WndStory.caves')],
  [3, () => t('WndStory.metropolis')],
  [4, () => t('WndStory.halls')],
]);

export const CHAPTER_IDS: readonly number[] = [...CHAPTERS.keys()];

export function chapterText(id: number): string | undefined {
  return CHAPTERS.get(id)?.();
}

export function introText(): string {
  return t('IntroScene.text');
}
