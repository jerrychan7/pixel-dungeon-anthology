import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Hub: {
    title: 'Pixel Dungeon Anthology: نسخة الويب',
    pageTitle: 'Pixel Dungeon Anthology: نسخة الويب',
    description:
      'العب Pixel Dungeon مجانًا في المتصفح، مع ويكي كامل بعدة لغات. مجموعة ويب غير رسمية تضم Pixel Dungeon ونسخها المعدلة.',
    language: 'اللغة',
    unreviewed: 'لم يراجع بعضها متحدث أصلي',
    close: 'إغلاق',
    sourceCode: 'الكود المصدري لهذه النسخة',
    licenses: 'التراخيص',
    unofficial:
      'مشروع غير رسمي من صنع المعجبين، ولا صلة له بالمطور Watabou أو بمؤلفي النسخ المعدلة.',
  },
  PixelDungeon: {
    name: 'Pixel Dungeon',
    play: 'العب',
    wiki: 'ويكي',
    portedFrom: 'منقولة من {game}',
  },
} satisfies Translation<typeof en, 'ar'>;
