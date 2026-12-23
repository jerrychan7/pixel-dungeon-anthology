// 这个目录的取词函数。新写的。

import { translator } from '@shared/i18n';
import { en } from './en';
import { zh } from './zh';

export const t = translator({ en, zh });
