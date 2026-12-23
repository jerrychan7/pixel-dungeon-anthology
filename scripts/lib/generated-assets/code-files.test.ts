import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { present } from '../../../src/shared/at.ts';
import { pixelFontGenerators } from '../pixel-font/generator.ts';
import { atlas } from './atlas.ts';
import { codeFiles } from './code-files.ts';
import { uiFonts } from './original.ts';

const ROOT = fileURLToPath(new URL('../../..', import.meta.url));

test('沿相对路径的引用找到全部文件，只引用类型和 npm 包不算', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'code-files-'));
  const files = {
    'a.ts': "import {\n  b,\n} from './b';\nimport type { T } from './types';\nimport 'vite';\n",
    'b.ts': "export * from './c.ts';\nimport './a';\n",
    'c.ts': '',
    'types.ts': '',
  };
  for (const [name, content] of Object.entries(files)) {
    await writeFile(join(directory, name), content);
  }

  expect(codeFiles(join(directory, 'a.ts')).map((file) => relative(directory, file))).toEqual([
    'a.ts',
    'b.ts',
    'c.ts',
  ]);
  await rm(directory, { recursive: true });
});

const korean = present(pixelLanguage('ko'), 'ko');

// 每一类生成器都要把间接引用的代码算进缓存键。下面是各自离入口至少隔一层的几个。
test.each([
  ['大图', atlas(), ['scripts/lib/generated-assets/pack.ts', 'src/shared/at.ts']],
  ['界面字体', uiFonts(), ['src/shared/at.ts', 'scripts/lib/bitmap-font/png.ts']],
  [
    '像素字体',
    present(pixelFontGenerators(korean)[0], '生成器'),
    [
      'src/shared/at.ts',
      'scripts/lib/i18n/bundle.ts',
      'scripts/lib/i18n/tables.ts',
      'scripts/lib/i18n/java.ts',
      'scripts/lib/pixel-font/worker.ts',
    ],
  ],
])('%s的缓存键包括间接引用的代码', (_, generator, expected) => {
  const inputs = (generator.code?.files ?? []).map((file) =>
    relative(ROOT, file).replaceAll('\\', '/'),
  );

  expect(inputs).toEqual(expect.arrayContaining(expected));
});
