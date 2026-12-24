import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hub.title': { own: '自译，未经母语者审校' },
  'Hub.pageTitle': { own: '自译，未经母语者审校' },
  'Hub.description': { own: '自译，未经母语者审校' },
  'Hub.language': { own: '自译，未经母语者审校' },
  'Hub.unreviewed': { own: '自译，未经母语者审校' },
  'Hub.close': {
    from: ['shattered', 'windows.wndsupportprompt.close'],
    edits: [['اغلاق', 'إغلاق']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Hub.sourceCode': { own: '自译，未经母语者审校' },
  'Hub.licenses': { own: '自译，未经母语者审校' },
  'Hub.unofficial': { own: '自译，未经母语者审校' },
  'PixelDungeon.name': { own: '自译，未经母语者审校' },
  'PixelDungeon.play': { own: '自译，未经母语者审校' },
  'PixelDungeon.wiki': { own: '自译，未经母语者审校' },
  'PixelDungeon.portedFrom': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
