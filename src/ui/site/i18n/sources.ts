// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Hub.title': { own: '本项目自己写的文字' },
  'Hub.pageTitle': { own: '本项目自己写的文字' },
  'Hub.description': { own: '本项目自己写的文字' },
  'Hub.language': { own: '原版没有选语言这一项' },
  'Hub.unreviewed': { own: '原版没有选语言这一项' },
  'Hub.close': { own: '原版没有存档失败的提示，这是提示上关掉它的按钮' },
  'Hub.sourceCode': { own: '原版的关于页没有本版源码和许可的链接' },
  'Hub.licenses': { own: '原版的关于页没有本版源码和许可的链接' },
  'Hub.unofficial': { own: '本项目自己写的文字' },
  'PixelDungeon.name': { own: '原版没有这句话：本项目加的无障碍名称' },
  'PixelDungeon.play': ['scenes/TitleScene', 'TXT_PLAY'],
  'PixelDungeon.wiki': { own: '原版没有内置 wiki' },
  'PixelDungeon.portedFrom': { own: '本项目自己写的文字' },
} satisfies JavaSources<typeof en>;
