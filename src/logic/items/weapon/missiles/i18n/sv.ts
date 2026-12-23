// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Kastad mot fienden kommer denna platta böjda trämissil att återvända till sin kastares händer.',
  },
  CurareDart: {
    name: 'curarepil',
    info: 'Dessa små elaka pilar gör inte mycket skada men kan förlama målet, så att det blir hjälplöst och orörligt ett tag.',
  },
  Dart: {
    name: 'kastpil',
    info: 'Dessa enkla metallspetsar är viktade för att flyga rakt och sticka bytet med en knyck på handleden.',
  },
  IncendiaryDart: {
    name: 'brännande pil',
    info: 'Spetsen på varje pil är gjord för att fästa i målet medan de instabila ämnena längs skaftet flammar upp.',
  },
  Javelin: {
    name: 'kastspjut',
    info: 'Detta metallstycke är viktat så att spetsen hålls främst när det far genom luften.',
  },
  MissileWeapon: {
    title: 'Kastvapen',
    yes: 'Ja, jag vet vad jag gör',
    no: 'Nej, jag ändrade mig',
    sure: 'Vill du verkligen använda det som närstridsvapen?',
    average: '\n\nVapnet gör i genomsnitt {damage} poäng skada per träff. ',
    encumbered:
      'Eftersom du inte är stark nog minskar träffsäkerheten och farten när du angriper med detta vapen ({name}).',
    strong:
      'Tack vare din överflödiga styrka gör dina attacker med detta vapen ({name}) mer skada.',
    held: '\n\n{name}: du håller vapnet redo.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Stjärnformade metallbitar med rakbladsvassa eggar som gör stor skada när de träffar. De kan kastas i mycket snabb följd.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Den här kastyxan är inte så tung, men det krävs ändå stor styrka för att använda den väl.',
  },
} satisfies Translation<typeof en, 'sv'>;
