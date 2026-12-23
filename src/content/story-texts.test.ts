// 覆盖：[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#CHAPTERS,ID_SEWERS,ID_PRISON,ID_CAVES,ID_METROPOLIS,ID_HALLS)、[IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#TEXT)。

import { describe, expect, test } from 'vitest';
import { CHAPTER_IDS, chapterText, introText } from './story-texts';
import { hasUpstream, javaConstants, readJava } from './upstream-table';

// 把用加号连起来的几个 Java 字符串字面量拼成一个。
function joinLiterals(java: string): string {
  return [...java.matchAll(/"((?:[^"\\]|\\.)*)"/g)]
    .map(([, text = '']) => text.replaceAll('\\n', '\n'))
    .join('');
}

describe.skipIf(!hasUpstream)('对照上游仓库', () => {
  test('各章的编号和文字同原版一样', () => {
    const java = readJava('windows/WndStory.java');
    const ids = new Map(javaConstants(java.replaceAll(/(ID_\w+)\s+=/g, '$1 =')));
    const expected = [...java.matchAll(/CHAPTERS\.put\(\s*(ID_\w+),([\s\S]*?)\);/g)].map(
      ([, name = '', body = '']) => [ids.get(name), joinLiterals(body)],
    );
    expect(expected).toHaveLength(5);
    expect(CHAPTER_IDS.map((id) => [id, chapterText(id)])).toEqual(expected);
  });

  test('介绍页的文字同原版一样', () => {
    const java = readJava('scenes/IntroScene.java');
    const body = /String TEXT =([\s\S]*?");/.exec(java)?.[1] ?? '';
    expect(introText()).toBe(joinLiterals(body));
  });
});
