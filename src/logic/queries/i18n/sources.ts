// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'describeCell.crystalChest': ['windows/WndInfoItem', 'TXT_CRYSTAL_CHEST'],
  'describeCell.inside': ['windows/WndInfoItem', 'TXT_INSIDE'],
  'describeCell.unknown': ['ui/Toolbar', 'onSelect()'],
  'describeCell.nothing': ['windows/WndInfoCell', 'TXT_NOTHING'],
  'describeCell.sale': ['windows/WndTradeItem', 'TXT_SALE', 0, ['item', 'price']],
  'describeCell.chest': ['windows/WndInfoItem', 'TXT_CHEST'],
  'describeCell.lockedChest': ['windows/WndInfoItem', 'TXT_LOCKED_CHEST'],
  'describeCell.tomb': ['windows/WndInfoItem', 'TXT_TOMB'],
  'describeCell.skeleton': ['windows/WndInfoItem', 'TXT_SKELETON'],
  'describeCell.wontKnow': ['windows/WndInfoItem', 'TXT_WONT_KNOW'],
  'describeCell.owner': ['windows/WndInfoItem', 'TXT_OWNER'],
  'describeCell.remains': ['windows/WndInfoItem', 'TXT_REMAINS'],
  'describeCell.needKey': {
    own: '原版 WndInfoItem.TXT_NEED_KEY 是 TXT_WONT_KNOW 接上后半句，这里写成整句',
  },
  'describeCell.mobStatus': { own: '原版 WndInfoMob 在代码里把句点接在状态后面，这里写成整句' },
  'heroSheet.title': ['windows/WndHero', 'TXT_TITLE', 0, ['level', 'className']],
} satisfies JavaSources<typeof en>;
