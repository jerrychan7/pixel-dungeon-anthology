// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'describeCell.crystalChest': { own: '自译，未经母语者审校' },
  'describeCell.inside': { own: '自译，未经母语者审校' },
  'describeCell.unknown': {
    from: ['remixed', 'Toolbar_Info1'],
    edits: [['אתה לא יודע מה יש שם.', 'לא ידוע מה יש שם.']],
    reason: '改成不分性别、通顺的说法',
  },
  'describeCell.nothing': { own: '自译，未经母语者审校' },
  'describeCell.sale': { own: '自译，未经母语者审校' },
  'describeCell.chest': ['remixed', 'town_deco_chest_name'],
  'describeCell.lockedChest': { own: '自译，未经母语者审校' },
  'describeCell.tomb': { own: '自译，未经母语者审校' },
  'describeCell.skeleton': { own: '自译，未经母语者审校' },
  'describeCell.wontKnow': { own: '自译，未经母语者审校' },
  'describeCell.owner': {
    from: ['remixed', 'WndInfoItem_Owner'],
    edits: [
      [
        'קבר עתיק זה עשוי להכיל משהו שימושי, אבל הבעלים שלו בוודאי יתנגד לבדיקה.',
        'קבר עתיק זה עשוי להכיל משהו שימושי, אבל בעליו בוודאי יתנגד לבדיקה.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'describeCell.remains': { own: '自译，未经母语者审校' },
  'describeCell.needKey': { own: '自译，未经母语者审校' },
  'describeCell.mobStatus': { own: '自译，未经母语者审校' },
  'heroSheet.title': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
