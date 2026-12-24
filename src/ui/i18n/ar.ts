// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'شرب',
    drop: 'إسقاط',
    throw: 'رمي',
    endTheGame: 'إنهاء اللعبة',
    apply: 'تطبيق',
    equip: 'تجهيز',
    unequip: 'نزع',
    shatter: 'تحطيم',
    set: 'وضع',
    return: 'عودة',
    read: 'قراءة',
    light: 'إشعال',
    spectralBlades: 'النصال الشبحية',
    moltenEarth: 'أرض منصهرة',
    smokeBomb: 'قنبلة دخان',
    heroicLeap: 'القفزة البطولية',
    open: 'فتح',
    eat: 'أكل',
    mine: 'تعدين',
    zap: 'إطلاق',
    merge: 'دمج',
    disenchant: 'نزع السحر',
    reforge: 'إعادة الصهر',
    plant: 'زرع',
  },
  About: {
    sourceCode: 'الكود المصدري لهذه النسخة',
    licenses: 'التراخيص',
  },
  Language: {
    loadFailed: 'تعذر تحميل {name}. تُعرض الإنجليزية.',
    retry: 'إعادة المحاولة',
    retrying: 'جارٍ إعادة المحاولة…',
    connectionFailed: 'تعذّر تحميل {name}. تحقق من اتصالك.',
    refresh: 'حُدّثت اللعبة. يرجى تحديث الصفحة.',
    close: 'إغلاق',
  },
  App: {
    newVersion: 'النسخة الجديدة جاهزة.',
    update: 'تحديث',
    pageTitle: 'Pixel Dungeon Anthology: نسخة الويب',
    readingSaves: 'جارٍ قراءة الألعاب المحفوظة...',
    loadingImages: 'جارٍ تحميل الصور',
    imageProgress: 'تقدم تحميل الصور',
    retry: 'إعادة المحاولة',
    slow: 'يستغرق هذا وقتًا طويلًا. يمكنك مواصلة الانتظار أو تحديث الصفحة.',
    saveFailed: 'تعذر حفظ اللعبة. إذا أغلقت الصفحة الآن فستفقد تقدمك.',
    saveFull:
      'تعذّر الحفظ: مساحة التخزين في المتصفح ممتلئة. أفرغ بعض المساحة. لا تمسح بيانات هذا الموقع وإلا ضاعت ألعابك المحفوظة.',
    close: 'إغلاق',
    pageFailed: 'تعذّر تحميل الصفحة. تحقق من اتصالك ثم أعد المحاولة.',
  },
  Failure: {
    openSavesDetail: 'لم يستطع المتصفح فتح قاعدة بيانات الألعاب المحفوظة.',
    saveSlowDetail: 'يستغرق حفظ اللعبة وقتًا أطول من اللازم.',
    seeConsole: 'التفاصيل في وحدة التحكم في المتصفح.',
    startFailed: 'فشل تشغيل اللعبة. يرجى تحديث الصفحة.',
    unsupported: 'هذا المتصفح لا يستطيع تشغيل اللعبة.',
    unsupportedDetail:
      'يفتقر المتصفح إلى ميزات يحتاجها الحفظ (navigator.locks وIndexedDB). يحدث هذا عندما يكون المتصفح قديمًا جدًا، أو عندما تُفتح اللعبة من عنوان http على شبكة محلية: استخدم https أو localhost.',
    tooOldDetail: 'هذا المتصفح قديم جدًا. يرجى تحديثه أو استخدام متصفح آخر.',
    readSaves: 'تعذرت قراءة الألعاب المحفوظة.',
    openElsewhere: 'اللعبة مفتوحة بالفعل في علامة تبويب أخرى. أغلق تلك، ثم اضغط «إعادة المحاولة».',
    images: 'تعذر تحميل الصور. إذا لم تنفع إعادة المحاولة فيرجى تحديث الصفحة.',
    imagesDetail: 'صور تعذر تحميلها: {count} ({names}).',
    crashed: 'حدث خطأ ما في اللعبة. يرجى تحديث الصفحة.',
    screen: 'حدث خطأ ما في الشاشة. يرجى تحديث الصفحة.',
    screenStart: 'تعذر تشغيل الشاشة.',
    webgl2:
      'لا يستطيع هذا المتصفح فتح WebGL2، لذا لا يمكن رسم الزنزانة. استخدم متصفحًا أحدث، أو فعّل تسريع العتاد في إعدادات المتصفح.',
    endRun: 'حدث خطأ ما أثناء إنهاء هذه الجولة. يرجى تحديث الصفحة.',
    listSeparator: '، ',
  },
} satisfies Translation<typeof en, 'ar'>;
