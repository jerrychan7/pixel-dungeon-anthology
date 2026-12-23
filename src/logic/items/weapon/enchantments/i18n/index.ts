// 这个目录的取词函数。新写的。
// 别的语言的词条文件不在这里引入：打包时按语言合成 JSON，见 scripts/languages.ts。

import { translator } from '@shared/i18n';
import { en } from './en';

export const t = translator('logic/items/weapon/enchantments', en);
