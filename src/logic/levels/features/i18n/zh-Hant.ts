// 繁体中文。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: '你來這做什麼？！',
    tip1: '對於使用武器、防具要量力而為。',
    tip2: '地牢裏的門不會明擺在你面前。如果你被困住了，嘗試去尋找隱藏門。',
    tip5: '小心黏咕!',
    tip6: '像素市場。對你的冒險幫助很大!',
    tip7: '盡早鑒定藥水和卷軸。有備無患。',
    tip8: '人在饑餓的時候不會痛，但人在饑餓難耐的時候會很痛。',
    tip10: '別讓天狗跑了!',
    tip11: '像素市場。花更多的錢，走更長的路。',
    tip12: '當你被怪物攻擊時，嘗試躲到門後。',
    tip14: '多個復活十字架沒法一起使用，因為你會在復活時丟失所有的道具。',
    tip15: '危險! 重型機械會使你受傷，殘廢，甚至死亡!',
    tip16: '像素市場。 地牢裏的安全房。',
    tip17: '升級附魔過的裝備會有損壞附魔的可能。',
    tip20: '上朝覲見嚴禁刀具!',
    tip21: '像素市場。給與惡魔獵手最好的優惠!',
  },
  Chasm: {
    title: '深淵',
    yes: '是的，我知道我在做什麼',
    no: '不，我改主意了',
    jump: '你真的要跳到裂縫當中嗎？這樣做可能會讓你死掉。',
    onDeath: '你落地過猛摔死了……',
  },
  AlchemyPot: { selectSeed: '選擇你要投擲的種子' },
} satisfies Translation<typeof en, 'zh-Hant'>;
