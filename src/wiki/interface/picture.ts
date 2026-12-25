// 讲地牢画面的那张图：存了什么、依据哪些文件、编号放在哪里。新写的。
// 图和位置由 scripts/wiki/interface-picture.ts 生成。

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export type Direction = 'ltr' | 'rtl';

/** 两张图分别用哪种界面语言截。图里没有文字，每个书写方向一张就够。 */
export const PICTURE_DIRECTIONS = [
  { direction: 'ltr', language: 'en' },
  { direction: 'rtl', language: 'ar' },
] as const;

export const pictureFile = (direction: Direction): string => `screen-${direction}.webp`;

export type Rect = readonly [x: number, y: number, width: number, height: number];

export interface PictureData {
  /** PICTURE_INPUTS 的内容摘要 */
  readonly digest: string;
  /** 图的大小，原版像素 */
  readonly width: number;
  readonly height: number;
  readonly parts: Readonly<Record<Direction, Readonly<Record<string, Rect>>>>;
}

/** 这些文件改了，图就可能和游戏不一样。路径从项目根起。 */
export const PICTURE_INPUTS: readonly string[] = [
  'assets/original/pixel-dungeon/chrome.png',
  'assets/original/pixel-dungeon/icons.png',
  'assets/original/pixel-dungeon/status_pane.png',
  'assets/original/pixel-dungeon/toolbar.png',
  'src/content/interface-values.ts',
  'src/ui/hud/AttackIndicator.tsx',
  'src/ui/hud/BuffIndicator.tsx',
  'src/ui/hud/Compass.tsx',
  'src/ui/hud/DangerIndicator.tsx',
  'src/ui/hud/Hud.tsx',
  'src/ui/hud/LootIndicator.tsx',
  'src/ui/hud/QuickSlot.tsx',
  'src/ui/hud/ResumeButton.tsx',
  'src/ui/hud/StatusPane.tsx',
  'src/ui/hud/Tag.tsx',
  'src/ui/hud/Toolbar.tsx',
  'src/ui/hud/hud-sprite.tsx',
  'src/ui/hud/hud.css',
  'src/ui/testing/interface-scene.ts',
];

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));

export function inputDigest(): string {
  const hash = createHash('sha256');
  for (const file of PICTURE_INPUTS) {
    const bytes = readFileSync(ROOT + file);
    hash.update(`${file}\0`);
    // 文本文件的换行按 \n 算，换了检出方式摘要不变。
    hash.update(file.endsWith('.png') ? bytes : bytes.toString('utf8').replaceAll('\r\n', '\n'));
    hash.update('\0');
  }
  return hash.digest('hex').slice(0, 12);
}

/** 存着的位置。 */
export function readPictureData(): PictureData {
  // 这个文件由截图脚本写，测试核对它的内容。
  // oxlint-disable-next-line typescript/no-unsafe-return
  return JSON.parse(readFileSync(`${ROOT}src/wiki/interface/screen.json`, 'utf8'));
}
