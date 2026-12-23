// 对应 [Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#Challenges,L22-L42)。

import { t } from '@content/i18n';
import { lazyTexts } from '@shared/i18n';

export class Challenges {
  public static readonly NO_FOOD = 1;
  public static readonly NO_ARMOR = 2;
  public static readonly NO_HEALING = 4;
  public static readonly NO_HERBALISM = 8;
  public static readonly SWARM_INTELLIGENCE = 16;
  public static readonly DARKNESS = 32;
  public static readonly NO_SCROLLS = 64;

  // 读某一项时按当前语言取词。
  public static readonly NAMES: readonly string[] = lazyTexts([
    () => t('Challenges.noFood'),
    () => t('Challenges.noArmor'),
    () => t('Challenges.noHealing'),
    () => t('Challenges.noHerbalism'),
    () => t('Challenges.swarmIntelligence'),
    () => t('Challenges.darkness'),
    () => t('Challenges.noScrolls'),
  ]);

  public static readonly MASKS: readonly number[] = [
    Challenges.NO_FOOD,
    Challenges.NO_ARMOR,
    Challenges.NO_HEALING,
    Challenges.NO_HERBALISM,
    Challenges.SWARM_INTELLIGENCE,
    Challenges.DARKNESS,
    Challenges.NO_SCROLLS,
  ];
}
