// 动作名是传回规则的值，只在按钮上换成当前语言。还没有词条的动作照原样显示。新写的。

import { t } from '@ui/i18n';

const LABELS: Readonly<Record<string, () => string>> = {
  DRINK: () => t('ActionLabel.drink'),
  DROP: () => t('ActionLabel.drop'),
  THROW: () => t('ActionLabel.throw'),
  'END THE GAME': () => t('ActionLabel.endTheGame'),
  APPLY: () => t('ActionLabel.apply'),
  EQUIP: () => t('ActionLabel.equip'),
  UNEQUIP: () => t('ActionLabel.unequip'),
  SHATTER: () => t('ActionLabel.shatter'),
  SET: () => t('ActionLabel.set'),
  RETURN: () => t('ActionLabel.return'),
  READ: () => t('ActionLabel.read'),
  LIGHT: () => t('ActionLabel.light'),
  'SPECTRAL BLADES': () => t('ActionLabel.spectralBlades'),
  'MOLTEN EARTH': () => t('ActionLabel.moltenEarth'),
  'SMOKE BOMB': () => t('ActionLabel.smokeBomb'),
  'HEROIC LEAP': () => t('ActionLabel.heroicLeap'),
  OPEN: () => t('ActionLabel.open'),
  EAT: () => t('ActionLabel.eat'),
  MINE: () => t('ActionLabel.mine'),
  ZAP: () => t('ActionLabel.zap'),
  MERGE: () => t('ActionLabel.merge'),
  DISENCHANT: () => t('ActionLabel.disenchant'),
  REFORGE: () => t('ActionLabel.reforge'),
  PLANT: () => t('ActionLabel.plant'),
};

export function actionLabel(action: string): string {
  return LABELS[action]?.() ?? action;
}
