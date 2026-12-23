// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristallkista',
    inside: 'Du kan se {item} där inne, men för att öppna kistan behöver du en gyllene nyckel.',
    unknown: 'Du vet inte vad som är där.',
    nothing: 'Det finns ingenting här.',
    sale: 'TILL SALU: {item} - {price}g',
    chest: 'Kista',
    lockedChest: 'Låst kista',
    tomb: 'Grav',
    skeleton: 'Skelettdelar',
    wontKnow: 'Du vet inte vad som finns i den förrän du öppnar den!',
    owner:
      'Den här uråldriga graven kan innehålla något användbart, men dess ägare kommer med största sannolikhet att motsätta sig att du tittar efter.',
    remains:
      'Det här är allt som finns kvar av en av dina föregångare. Det kanske är värt att leta efter värdesaker.',
    needKey:
      'Du vet inte vad som finns i den förrän du har öppnat den! Men för att öppna den behöver du en gyllene nyckel.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, nivå {level}',
  },
} satisfies Translation<typeof en, 'sv'>;
