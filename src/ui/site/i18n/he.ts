import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: מהדורת רשת',
    pageTitle: 'Pixel Dungeon Anthology: מהדורת רשת',
    description:
      'אפשר לשחק ב־Pixel Dungeon בחינם בדפדפן, ויש גם ויקי מלא בכמה שפות. אוסף רשת לא רשמי של Pixel Dungeon והגרסאות שלו.',
    language: 'שפה',
    unreviewed: 'חלקים לא נבדקו בידי דוברי השפה מלידה',
    close: 'סגירה',
    sourceCode: 'קוד המקור של המהדורה הזו',
    licenses: 'רישיונות',
    unofficial: 'זהו פרויקט מעריצים לא רשמי, ללא קשר ל־Watabou או ליוצרי הגרסאות.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'משחק',
    wiki: 'ויקי',
    portedFrom: 'הוסב מ־{game}',
  },
} satisfies Translation<typeof en, 'he'>;
