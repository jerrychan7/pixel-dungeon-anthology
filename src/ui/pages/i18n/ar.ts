// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'حول اللعبة',
    text: 'البرمجة والرسوم: Watabou\nالموسيقى: Cube_Code\n\nهذه اللعبة مستوحاة من لعبة Brogue التي صنعها Brian Walker. جربها على Windows أو Mac OS أو Linux، إنها رائعة! ;)\n\nيرجى زيارة الموقع الرسمي لمزيد من المعلومات:',
    portedFrom: 'منقولة من {game}',
    edition:
      'هذه النسخة إعادة كتابة كاملة من الصفر للعبة Pixel Dungeon بلغة TypeScript، وتُنشر برخصة GPLv3. الرسوم من Pixel Dungeon من صنع Watabou (GPLv3)، مجمّعة في صورة واحدة ومحوّلة إلى WebP.',
    translations:
      'الترجمات مأخوذة من Shattered Pixel Dungeon وEasier Sprouted PD وRemixed Dungeon، مع تعديلات وإضافات.',
  },
  AmuletScene: {
    amulet: 'تميمة يندور',
    text: 'أخيرًا صارت تميمة يندور بين يديك. بقوتها يمكنك السيطرة على العالم أو جلب السلام والرخاء للناس أو ما شئت. في كل الأحوال ستتغير حياتك إلى الأبد وستنتهي هذه اللعبة هنا. أو يمكنك أن تبقى من البشر الفانين مدة أطول قليلًا.',
    exit: 'لنكتفِ بهذا اليوم',
    stay: 'لم أنتهِ بعد',
  },
  BadgesScene: {
    title: 'شاراتك',
    locked: 'شارة مقفلة',
  },
  ExitButton: {
    back: 'رجوع',
  },
  InterlevelScene: {
    descending: 'جارٍ النزول...',
    ascending: 'جارٍ الصعود...',
    loading: 'جارٍ التحميل...',
    resurrecting: 'جارٍ البعث...',
    returning: 'جارٍ العودة...',
    falling: 'جارٍ السقوط...',
    fileNotFound: 'لم يُعثر على الملف. لسبب ما.',
    error: 'حدث خطأ ما...',
  },
  RankingsScene: {
    title: 'أعلى التصنيفات',
    noGames: 'لم تُلعب أي ألعاب بعد.',
    total: 'الجولات الملعوبة: ',
    noInfo: 'لا توجد معلومات إضافية',
    unreadable: 'تعذرت قراءة التصنيفات.',
  },
  StartScene: {
    selectHero: 'اختر بطلك',
    challenges: 'تحديات',
    unlock: 'لفتح فئة هذه الشخصية، اقضِ على الزعيم الثالث بأي فئة أخرى',
    load: 'تحميل اللعبة',
    newGame: 'لعبة جديدة',
    erase: 'مسح اللعبة الحالية',
    depthLevel: 'الطابق: {depth}، المستوى: {level}',
    really: 'هل تريد حقًا بدء لعبة جديدة؟',
    warning: 'سيُمحى تقدمك في اللعبة الحالية.',
    yes: 'نعم، ابدأ لعبة جديدة',
    no: 'لا، العودة إلى القائمة الرئيسية',
    winTheGame: 'لفتح «التحديات»، أكمل اللعبة فائزًا بأي فئة شخصية.',
    damagedSave: 'تعذرت قراءة اللعبة المحفوظة لهذه الفئة. سيُحتفظ بنسخة منها عند بدء لعبة جديدة.',
  },
  SurfaceScene: {
    pet: 'مداعبة',
    gameOver: 'انتهت اللعبة',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'العب',
    rankings: 'التصنيفات',
    badges: 'الشارات',
    about: 'حول اللعبة',
    settings: 'إعدادات',
    exit: 'مغادرة اللعبة',
    stay: 'البقاء',
    leaveAnyway: 'المغادرة على أي حال',
  },
} satisfies Translation<typeof en, 'ar'>;
