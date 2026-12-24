// 这个目录的取词函数。新写的。
// 首页的词条很少，各语言的词条文件由 ../messages.ts 直接打进首页的脚本，不进游戏的语言 JSON。

import { translator } from '@shared/i18n';
import { en } from './en';

export const t = translator('ui/site', en);
