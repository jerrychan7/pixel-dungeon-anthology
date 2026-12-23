// 繁体中文。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Challenges: {
    noFood: '縮餐節食',
    noArmor: '信念護體',
    noHealing: '恐藥異症',
    noHerbalism: '荒蕪之地',
    swarmIntelligence: '集群智能',
    darkness: '沒入黑暗',
    noScrolls: '禁忌咒文',
  },
  WndStory: {
    prison:
      '為了收納最具威脅的罪犯，此地下監獄於多年前建立。因為要逃出此地極之困難，起初大家都覺得此為上策，但不久之後從地底更深處散發出的黑暗瘴氣在獄中彌漫開去，令該處的罪犯和守衛喪失理智。監獄裏變成一片混亂。秩序、服從、法則、人性通通崩潰。於是城市封鎖了整個監獄，然而尚有些人仍然被鎖上，不能重見天日。',
  },
  IntroScene: {
    text: '在您之前，已經有許多英雄向地牢進發。有些人攜著財寶和魔法物品滿足載而歸，可是他們大部分人卻杳無音訊。然而，從未有人成功取回Yendor護符——那個據說被藏在地牢深處的東西。\n\n您認為您已經準備好面對這個挑戰了，更重要的是，你感覺到命運女神正向您投以一絲微笑。現在，是時候展開屬於您的冒險了！',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
