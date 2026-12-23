// 动作名是传回规则的值，只在按钮上换成当前语言。还没有词条的动作照原样显示。新写的。

import { t } from '@ui/i18n';

const LABELS: Readonly<Record<string, () => string>> = {
  DRINK: () => t('ActionLabel.drink'),
  DROP: () => t('ActionLabel.drop'),
  THROW: () => t('ActionLabel.throw'),
};

export function actionLabel(action: string): string {
  return LABELS[action]?.() ?? action;
}
