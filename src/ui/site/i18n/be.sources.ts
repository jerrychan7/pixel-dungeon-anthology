import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hub.title': { own: '自译，未经母语者审校' },
  'Hub.pageTitle': { own: '自译，未经母语者审校' },
  'Hub.description': { own: '自译，未经母语者审校' },
  'Hub.language': { own: '自译，未经母语者审校' },
  'Hub.unreviewed': { own: '自译，未经母语者审校' },
  'Hub.close': { own: '自译，未经母语者审校' },
  'Hub.sourceCode': { own: '自译，未经母语者审校' },
  'Hub.licenses': { own: '自译，未经母语者审校' },
  'Hub.unofficial': { own: '自译，未经母语者审校' },
  'PixelDungeon.name': { own: '自译，未经母语者审校' },
  'PixelDungeon.play': {
    from: ['shattered', 'scenes.titlescene.play'],
    edits: [['ра', 'уля']],
    reason: '对照英文复查后修改：«граць» — пра музыку, не пра гульню',
  },
  'PixelDungeon.wiki': { own: '自译，未经母语者审校' },
  'PixelDungeon.portedFrom': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
