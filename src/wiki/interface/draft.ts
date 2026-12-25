// 讲界面的几页的句子，按页分在三个文件里，中文和英文。新写的。

import { controlsDraft } from './draft-controls';
import { screenDraft } from './draft-screen';
import { windowsDraft } from './draft-windows';

export const draft = { ...screenDraft, ...controlsDraft, ...windowsDraft };
