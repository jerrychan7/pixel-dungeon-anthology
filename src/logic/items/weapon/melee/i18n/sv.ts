// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '{name}: närstridsvapen av klass {tier}. ',
      upgraded: '{name}: uppgraderat närstridsvapen av klass {tier}. ',
      degraded: '{name}: försämrat närstridsvapen av klass {tier}. ',
      broken: '{name}: trasigt närstridsvapen av klass {tier}. ',
    },
    damage: 'Det gör i genomsnitt {damage} poäng skada per träff. ',
    typicalDamage:
      'Det gör vanligtvis i genomsnitt {damage} poäng skada per träff och kräver oftast {str} poäng styrka. ',
    tooHeavy: 'Det här vapnet är troligen för tungt för dig. ',
    balance: {
      fast: 'Det här är ett ganska snabbt vapen. ',
      slow: 'Det här är ett ganska långsamt vapen. ',
      accurate: 'Det här är ett ganska exakt vapen. ',
      inaccurate: 'Det här är ett ganska oprecist vapen. ',
      fastAccurate: 'Det här är ett ganska snabbt och exakt vapen. ',
      fastInaccurate: 'Det här är ett ganska snabbt men oprecist vapen. ',
      slowAccurate: 'Det här är ett ganska långsamt men exakt vapen. ',
      slowInaccurate: 'Det här är ett ganska långsamt och oprecist vapen. ',
    },
    balancedSpeed: 'Det har balanserats för att bli snabbare. ',
    balancedAccuracy: 'Det har balanserats för att bli träffsäkrare. ',
    enchanted: 'Det är förtrollat.',
    encumbered:
      '\n\nEftersom du inte är stark nog minskar träffsäkerheten och farten när du angriper med detta vapen ({name}).',
    strong:
      '\n\nTack vare din överflödiga styrka gör dina attacker med detta vapen ({name}) mer skada.',
    held: '\n\n{name}: du håller vapnet redo.',
    heldCursed:
      '\n\n{name}: du håller vapnet redo, och eftersom det är förbannat kan du inte släppa det.',
    lurking: '\n\nDu känner en illvillig magi som lurar i föremålet ({name}).',
  },
  BattleAxe: {
    name: 'stridsyxa',
    info: 'Det enorma stålhuvudet på denna stridsyxa ger varje hugg en rejäl tyngd.',
  },
  Dagger: {
    name: 'dolk',
    info: 'En enkel järndolk med ett välslitet trähandtag.',
  },
  Glaive: {
    name: 'glav',
    info: 'Ett stångvapen som består av en svärdsklinga i änden av en stång.',
  },
  Knuckles: {
    name: 'knogjärn',
    info: 'Ett järnstycke format för att passa runt knogarna.',
  },
  Longsword: {
    name: 'långsvärd',
    info: 'Denna väldiga klinga gör svår skada genom att lägga hela sin tyngd i varje hugg.',
  },
  Mace: {
    name: 'spikklubba',
    info: 'Järnhuvudet på detta vapen gör betydande skada.',
  },
  Quarterstaff: {
    name: 'stridsstav',
    info: 'En stav av lövträ, dess ändar är skodda med järn.',
  },
  ShortSword: {
    selectWeapon: 'Välj ett vapen att uppgradera',
    reforged: 'du smidde om kortsvärdet för att uppgradera: {item}',
    notBoomerang: 'en bumerang kan inte uppgraderas så här',
    name: 'kortsvärd',
    info: 'Det är verkligen ganska kort, bara några tum längre än en dolk.',
  },
  Spear: {
    name: 'spjut',
    info: 'En smal trästav med en spets av vässat järn.',
  },
  Sword: {
    name: 'svärd',
    info: 'Den rakbladsvassa stålklingan glänser betryggande.',
  },
  WarHammer: {
    name: 'krigshammare',
    info: 'Få varelser kan stå emot det krossande slaget från denna väldiga massa av bly och stål, men bara de starkaste äventyrarna kan använda den väl.',
  },
} satisfies Translation<typeof en, 'sv'>;
