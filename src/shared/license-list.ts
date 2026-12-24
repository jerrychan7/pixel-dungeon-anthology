// 游戏里「开源许可」窗口列出的东西，只写在这里。新写的。
// 名称、作者、许可名照仓库里的许可文件和 docs/licenses.md，查不到的不写，三样都不翻译。
// file 是许可原文在产物里的路径，相对部署的根路径。scripts/licenses.plugin.test.ts 核对这里写的文件
// 产物里都有，产物里的每份许可文件这里也都有；加了许可文件要在这里加一项。

export interface LicenseEntry {
  readonly name: string;
  readonly authors?: string;
  readonly license: string;
  readonly file: string;
  /** 署名要分清代码美术和音乐，窗口里改用关于页的署名两行，不显示 authors */
  readonly aboutCredits?: true;
}

export interface LicenseGroup {
  readonly id: 'original' | 'translations' | 'languageIcon' | 'fonts' | 'libraries';
  readonly entries: readonly LicenseEntry[];
}

const GPL_FILE = 'licenses/GPL-3.0.txt';
const FONTS = 'licenses/fusion-pixel';
const CEN = 'Cen-cyun, Liu. Luke Liu.';
// 字体的 authors 是它的许可文件里版权行上的全部名字，包括它用到的别的字体的。

export const LICENSE_GROUPS: readonly LicenseGroup[] = [
  {
    id: 'original',
    entries: [{ name: 'Pixel Dungeon', license: 'GPLv3', file: GPL_FILE, aboutCredits: true }],
  },
  {
    id: 'translations',
    entries: [
      // 作者的依据见 docs/licenses.md 的「别的版本的译文」。
      {
        name: 'Shattered Pixel Dungeon',
        authors: 'Evan Debenham',
        license: 'GPLv3',
        file: GPL_FILE,
      },
      { name: 'Easier Sprouted PD', license: 'GPLv3', file: GPL_FILE },
      { name: 'Remixed Dungeon', authors: 'NYRDS', license: 'GPLv3', file: GPL_FILE },
    ],
  },
  {
    // 图标取自 Easier Sprouted PD，很可能改自 Shattered Pixel Dungeon，见 docs/licenses.md 的「语言按钮的图标」。
    id: 'languageIcon',
    entries: [
      { name: 'Easier Sprouted PD', license: 'GPLv3', file: GPL_FILE },
      {
        name: 'Shattered Pixel Dungeon',
        authors: 'Evan Debenham',
        license: 'GPLv3',
        file: GPL_FILE,
      },
    ],
  },
  {
    id: 'fonts',
    entries: [
      {
        name: 'Fusion Pixel Font',
        authors: 'TakWolf',
        license: 'OFL 1.1',
        file: `${FONTS}/OFL.txt`,
      },
      {
        name: 'Ark Pixel Font',
        authors: 'TakWolf',
        license: 'OFL 1.1',
        file: `${FONTS}/ark-pixel/OFL.txt`,
      },
      {
        name: 'Galmuri',
        authors: 'Lee Minseo',
        license: 'OFL 1.1',
        file: `${FONTS}/galmuri/LICENSE.txt`,
      },
      {
        name: 'Cubic 11',
        authors: 'M+ FONTS PROJECT; COZ',
        license: 'OFL 1.1',
        file: `${FONTS}/cubic-11/OFL.txt`,
      },
      {
        name: 'BoutiqueBitmap7x7',
        authors: `${CEN}; Num Kadoma`,
        license: 'OFL 1.1',
        file: `${FONTS}/boutique-bitmap-7x7/OFL.txt`,
      },
      {
        name: 'BoutiqueBitmap9x9',
        authors: `字言字型 (fancy type foundry); ${CEN}; COZ; TakWolf`,
        license: 'OFL 1.1',
        file: `${FONTS}/boutique-bitmap-9x9/OFL.txt`,
      },
      // 这份许可没有名字，写它自己的话。
      {
        name: '美咲フォント (Misaki)',
        authors: 'Num Kadoma',
        license: 'Free software',
        file: `${FONTS}/misaki/misaki.txt`,
      },
      {
        name: 'Miseki Bitmap',
        authors: 'Mark Li',
        license: 'OFL 1.1',
        file: `${FONTS}/miseki-bitmap/LICENSE.txt`,
      },
      {
        name: 'Pixelated Elegance',
        authors: 'GGBotNet, Niv Baehr',
        license: 'CC0 1.0',
        file: 'licenses/pixelated-elegance/License.txt',
      },
      // 只取了语言列表里阿拉伯语名字用的几个字形，改动写在它的许可文件里。
      {
        name: 'Arabixel Adventure',
        authors: 'ArabianDev',
        license: 'CC BY 4.0',
        file: 'licenses/arabixel/LICENSE.txt',
      },
    ],
  },
  {
    id: 'libraries',
    entries: [
      {
        name: 'solid-js',
        authors: 'Ryan Carniato',
        license: 'MIT',
        file: 'licenses/npm/solid-js.txt',
      },
      {
        name: '@solidjs/web',
        authors: 'Ryan Carniato',
        license: 'MIT',
        file: 'licenses/npm/solidjs-web.txt',
      },
      {
        name: '@solidjs/signals',
        authors: 'Ryan Carniato',
        license: 'MIT',
        file: 'licenses/npm/solidjs-signals.txt',
      },
      {
        name: 'seroval',
        authors: 'Alexis Munsayac',
        license: 'MIT',
        file: 'licenses/npm/seroval.txt',
      },
      {
        name: 'seroval-plugins',
        authors: 'Alexis Munsayac',
        license: 'MIT',
        file: 'licenses/npm/seroval-plugins.txt',
      },
    ],
  },
];

/** 本项目自己的许可。 */
export const PROJECT_LICENSE: LicenseEntry = {
  name: 'Pixel Dungeon Anthology',
  license: 'GPLv3',
  file: GPL_FILE,
};
