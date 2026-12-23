// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Vad gör du här?!',
    tip1: 'Överskatta inte din styrka, använd vapen och rustningar som du klarar av.',
    tip2: 'Alla dörrar i fängelsehålan syns inte vid första anblicken. Om du har kört fast, leta efter lönndörrar.',
    tip3: 'Kom ihåg att det inte bara är mer styrka som ger tillgång till bättre utrustning. Man kan gå andra vägen och sänka styrkekravet med skriftrullar av uppgradering.',
    tip4: 'Du kan göra av med ditt guld i butiker på de djupare våningarna. Den första ligger på 6:e våningen.',
    tip5: 'Akta dig för Klegget!',
    tip6: 'Pixel-Mart - allt du behöver för ett lyckat äventyr!',
    tip7: 'Identifiera dina drycker och skriftrullar så snart som möjligt. Skjut inte upp det tills du verkligen behöver dem.',
    tip8: 'Att vara hungrig skadar inte, men att svälta gör det.',
    tip9: 'En överraskningsattack har större chans att träffa. Du kan till exempel ligga i bakhåll bakom en stängd dörr när du vet att fienden närmar sig.',
    tip10: 'Släpp inte ut Tengu!',
    tip11: 'Pixel-Mart. Spendera pengar. Lev längre.',
    tip12: 'När flera monster angriper dig samtidigt, försök dra dig tillbaka bakom en dörr.',
    tip13: 'Om du brinner kan du inte släcka elden i vattnet medan du svävar.',
    tip14:
      'Det är ingen idé att ha mer än en ankh på samma gång, eftersom du förlorar dem när du återuppstår.',
    tip15: 'FARA! Tunga maskiner kan orsaka skador, förlust av lemmar eller död!',
    tip16: 'Pixel-Mart. Ett tryggare liv i fängelsehålan.',
    tip17: 'När du uppgraderar ett förtrollat vapen kan förtrollningen förstöras.',
    tip18:
      'Vapen och rustningar slits fortare än trollstavar och ringar, men det finns fler sätt att laga dem.',
    tip19:
      'Det enda sättet att få en utplåningens skriftrulle är som gåva från fängelsehålans andar.',
    tip20: 'Inga vapen tillåtna i Hans Majestäts närvaro!',
    tip21: 'Pixel-Mart. Specialpriser för demonjägare!',
    burn: 'När du försöker läsa skylten slår gröna lågor upp ur den.',
  },
  Chasm: {
    title: 'Klyfta',
    yes: 'Ja, jag vet vad jag gör',
    no: 'Nej, jag ändrade mig',
    jump: 'Vill du verkligen hoppa ner i klyftan? Du dör förmodligen.',
    onDeath: 'Du föll mot döden...',
  },
  AlchemyPot: {
    selectSeed: 'Välj ett frö att kasta i',
  },
} satisfies Translation<typeof en, 'sv'>;
