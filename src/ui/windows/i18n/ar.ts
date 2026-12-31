// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'اللغة',
    saveFailed: 'تعذر حفظ اللعبة، لذلك لم تتغير اللغة.',
    unreviewed: 'لم يراجع بعضها متحدث أصلي',
    cancel: 'إلغاء',
    keep: 'عدم تغيير اللغة',
    reload: 'تحديث الصفحة',
  },
  WndItem: {
    durability: 'المتانة',
  },
  WndHero: {
    catalogus: 'دليل الأغراض',
    hero: 'البطل',
    stats: 'الإحصائيات',
    buffs: 'التأثيرات',
    journal: 'اليوميات',
    strength: 'القوة',
    health: 'الصحة',
    experience: 'الخبرة',
    goldCollected: 'الذهب المجموع',
    maximumDepth: 'أعمق طابق',
  },
  WndCatalogus: {
    title: 'دليل الأغراض',
    potions: 'الجرعات',
    scrolls: 'اللفائف',
  },
  BadgesList: {
    title: 'الشارات',
  },
  WndBag: {
    bags: 'الحقائب',
    backpack: 'حقيبة الظهر',
    noWeapon: 'لا سلاح',
    noArmor: 'لا درع',
    noRing: 'لا خاتم',
  },
  WndBlacksmith: {
    name: 'حدّاد الترول',
    prompt:
      'حسنًا، الاتفاق اتفاق، وهذا ما أقدر أن أفعله لك: أعيد صهر غرضين وأحولهما إلى غرض واحد أعلى جودة.',
    select: 'اختر غرضًا لإعادة صهره',
    firstItem: 'الغرض الأول',
    secondItem: 'الغرض الثاني',
    reforge: 'أعد صهرهما',
  },
  WndChallenges: {
    title: 'تحديات',
  },
  WndClass: {
    mastery: 'الإتقان',
  },
  WndError: {
    title: 'خطأ',
  },
  WndGame: {
    menuLabel: 'القائمة',
    settings: 'إعدادات',
    challenges: 'تحديات',
    start: 'ابدأ لعبة جديدة',
    rankings: 'التصنيفات',
    mainMenu: 'القائمة الرئيسية',
    return: 'العودة إلى اللعبة',
  },
  WndJournal: {
    title: 'اليوميات',
  },
  WndStory: {
    label: 'القصة',
  },
  WndRanking: {
    label: 'الترتيب',
    stats: 'الإحصائيات',
    items: 'الأغراض',
    badges: 'الشارات',
    levelTitle: '{className}، المستوى {level}',
    challenges: 'تحديات',
    strength: 'القوة',
    health: 'الصحة',
    gameDuration: 'مدة اللعبة',
    maximumDepth: 'أعمق طابق',
    mobsKilled: 'المخلوقات المقتولة',
    goldCollected: 'الذهب المجموع',
    foodEaten: 'الطعام المأكول',
    potionsCooked: 'الجرعات المطبوخة',
    ankhsUsed: 'مفاتيح الحياة المستخدمة',
    error: 'تعذر تحميل معلومات إضافية',
  },
  WndSettings: {
    label: 'إعدادات',
    zoomOut: 'تصغير',
    defaultZoom: 'التكبير الافتراضي',
    zoomIn: 'تكبير',
    scaleUp: 'تكبير واجهة المستخدم',
    immersive: 'وضع الغمر',
    brightness: 'الإضاءة',
    quickslot: 'الخانة السريعة الثانية',
    music: 'الموسيقى',
    sound: 'المؤثرات الصوتية',
    agent: 'السماح للذكاء الاصطناعي في المتصفح برؤية اللعبة ولعبها',
  },
  WndLicenses: {
    originalGame: 'اللعبة الأصلية',
    translations: 'الترجمات',
    languageIcon: 'أيقونة زر اللغة',
    fonts: 'الخطوط',
    libraries: 'المكتبات البرمجية',
    fullRecord: 'سجل التراخيص الكامل',
    loading: 'جارٍ التحميل…',
    loadFailed: 'تعذر تحميل نص الترخيص.',
    openFile: 'فتح الملف',
  },
} satisfies Translation<typeof en, 'ar'>;
