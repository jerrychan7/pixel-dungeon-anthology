// 用测试语言走一遍地形、告示、深渊、徽章、日志簿、挑战、剧情和换层消息，没带记号的就是没迁的。新写的。

import { afterEach, beforeEach, expect, test } from 'vitest';
import { Badge } from '@content/Badge';
import { Challenges } from '@content/Challenges';
import { CHAPTER_IDS, chapterText, introText } from '@content/story-texts';
import { setLanguage } from '@shared/i18n';
import { Dungeon } from '@logic/Dungeon';
import { t } from '@logic/queries/i18n';
import { JournalFeature } from '@logic/Journal';
import { CavesBossLevel } from '@logic/levels/CavesBossLevel';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { PrisonBossLevel } from '@logic/levels/PrisonBossLevel';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { useTestLanguage } from '@logic/testing/use-language';

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  registerAll();
});

afterEach(() => {
  setLanguage('en');
});

const LEVELS = [
  SewerLevel,
  SewerBossLevel,
  PrisonLevel,
  PrisonBossLevel,
  CavesLevel,
  CavesBossLevel,
  CityLevel,
  CityBossLevel,
  LastShopLevel,
  HallsLevel,
  HallsBossLevel,
  LastLevel,
];

function texts(): string[] {
  const tiles = Object.values(Terrain).filter((value) => typeof value === 'number');
  return [
    ...LEVELS.flatMap((Level) => {
      const level = new Level();
      return tiles.flatMap((tile) => [level.tileName(tile), level.tileDesc(tile)]);
    }),
    ...Badge.values.map((badge) => Badge.description(badge)),
    ...JournalFeature.values.map((feature) => JournalFeature.desc(feature)),
    ...Challenges.NAMES,
    ...CHAPTER_IDS.map((id) => chapterText(id) ?? ''),
    introText(),
  ];
}

test('内容表和地形的文字都经过取词', () => {
  Dungeon.depth = 1;
  const english = texts();
  useTestLanguage('zh-Hans');
  const chinese = texts();
  setLanguage('test');
  const marked = texts();
  // 原版没有名字的地形显示 ???，没有说明的是空字符串。
  expect(marked.filter((text) => text !== '' && text !== '???' && !text.startsWith('[['))).toEqual(
    [],
  );
  expect(marked.map((text) => text.replace(/^\[\[|\]\]$/g, ''))).toEqual(english);
  expect(chinese.filter((text) => /[a-z]{4,}/.test(text.replaceAll('Yendor', '')))).toEqual([]);
});

test('上锁宝箱的说明和原版拼出来的整句相同', () => {
  expect(t('describeCell.needKey')).toBe(
    `${t('describeCell.wontKnow')} But to open it you need a golden key.`,
  );
});
