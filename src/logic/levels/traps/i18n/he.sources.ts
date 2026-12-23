// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'AlarmTrap.trigger': {
    from: ['remixed', 'AlarmTrap_Desc'],
    edits: [
      ['המלכודת משמיעה קול חודר שמהדהד בכל הצינוק!', 'המלכודת משמיעה צליל חודר שמהדהד בכל המבוך!'],
    ],
    reason: '术语统一',
  },
  'LightningTrap.name': ['remixed', 'LightningTrap_Name'],
  'LightningTrap.onDeath': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
