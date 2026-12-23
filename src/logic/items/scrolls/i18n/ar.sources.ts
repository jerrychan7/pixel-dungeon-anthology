// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['لا يمكنك قراءة لفافة وأنت أعمى.', 'لا يمكنك قراءة لفافة وقد أصابك العمى']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Scroll.unknownName': { own: '自译，未经母语者审校' },
  'Scroll.unknownInfo': { own: '自译，未经母语者审校' },
  'InventoryScroll.warning': { own: '自译，未经母语者审校' },
  'InventoryScroll.yes': {
    from: ['shattered', 'items.scrolls.inventoryscroll.yes'],
    edits: [['نعم, أنا متأكد', 'نعم، بكل تأكيد']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'InventoryScroll.no': {
    from: ['shattered', 'items.scrolls.inventoryscroll.no'],
    edits: [['لا لقد غيرت راي', 'لا، لقد غيرت رأيي']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'InventoryScroll.title': {
    from: ['shattered', 'items.quest.escapecrystal.prompt'],
    edits: [['اختر عنصر', 'اختر غرضًا']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfChallenge.name': { own: '自译，未经母语者审校' },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [
      [
        'يصدر المقطع رنة تحدٍ تتردد صداها في أرجاء الزنزانة!',
        'تطلق اللفافة زئير تحدٍّ يتردد صداه في أرجاء الزنزانة!',
      ],
    ],
    reason: 'scroll 译成“المقطع”（片段），roar 译成 رنة（叮当声）',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'عند قراءته بصوت عالٍ، سيطلق هذا اللفظة زئيراً متحدياً يوقظ جميع الوحوش وينبههم لموقع القارئ.',
        'عند قراءتها بصوت عالٍ تطلق هذه اللفافة زئير تحدٍّ يوقظ كل الوحوش وينبهها إلى موقع القارئ.',
      ],
    ],
    reason: 'scroll 译成“اللفظة”（词语）',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.itIs': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.info': { own: '自译，未经母语者审校' },
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['يتلو اللفافة لحناً هادئاً.', 'تتلو اللفافة لحنًا هادئًا.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfLullaby.one': { own: '自译，未经母语者审校' },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      ['القرطاس ينطق بلحن هادئ والوحوش تنام!', 'تتلو اللفافة لحنًا هادئًا، فتغط الوحوش في النوم!'],
    ],
    reason: '术语统一',
  },
  'ScrollOfLullaby.info': { own: '自译，未经母语者审校' },
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'عند قراءة هذه المخطوطة, ستُحفر صورة فائقة الوضوح في ذاكرتك, تُنبهك إلى التصميم الدقيق للمستوى وتكشف لك جميع الأسرار الخفية. وستبقى مواقع العناصر والمخلوقات مجهولة.',
        'عند قراءة هذه اللفافة تنطبع في ذاكرتك صورة صافية كالبلور، تعرّفك على التخطيط الدقيق للطابق وتكشف كل الأسرار الخفية. أما أماكن الأغراض والمخلوقات فتبقى مجهولة.',
      ],
    ],
    reason: '术语统一',
  },
  'ScrollOfMirrorImage.name': {
    from: ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
    edits: [['لفافة الصورة المعكوسة', 'لفافة الصورة المرآتية']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'سيؤدي التعويذة الموجودة على هذه اللفافة إلى إنشاء توأم وهمي للقارئ، والذي سيطارد أعداءه.',
        'ستصنع التعويذة المكتوبة على هذه اللفافة توائم وهمية للقارئ تطارد أعداءه.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfPsionicBlast.name': ['shattered', 'items.scrolls.exotic.scrollofpsionicblast.name'],
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'تحتوي هذه اللفيفة على طاقة مدمرة، يمكن توجيهها نفسانياً لإلحاق ضرر هائل بجميع المخلوقات في نطاق الرؤية. ستُصاحبها ومضة ضوء تُعمى مؤقتاً كل من في منطقة التأثير، بما في ذلك قارئ اللفيفة.',
        'تحتوي هذه اللفافة على طاقة مدمرة يمكن توجيهها بالعقل لإلحاق ضرر هائل بكل المخلوقات في مجال الرؤية. وتصاحبها ومضة ضوء تعمي مؤقتًا كل من في منطقة التأثير، بمن فيهم قارئ اللفافة.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.info': {
    from: ['shattered', 'items.scrolls.scrollofrecharging.desc'],
    edits: [
      [
        'ستقوم القوة السحرية الخام المقيدة في هذا الرق بشحن جميع عصي المستخدم السحرية بمرور الوقت عند إطلاقها.',
        'القوة السحرية الخام المحبوسة في هذا الرق ستعيد عند إطلاقها شحن كل عصي القارئ إلى أقصاها.',
      ],
    ],
    reason: '“بمرور الوقت”——原版是立即充满',
  },
  'ScrollOfRecharging.charged.zero': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.two': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.few': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.many': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.notCleansed': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': { own: '自译，未经母语者审校' },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [
      [
        'في غمضة عين تم نقلك آنيًا إلى موقع آخر في الطابق.',
        'في طرفة عين انتقلت آنيًا إلى موقع آخر في الطابق.',
      ],
    ],
    reason: '术语统一',
  },
  'ScrollOfTeleportation.noTeleport': { own: '自译，未经母语者审校' },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': { own: '自译，未经母语者审校' },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [['تصدر اللفافة ومضة ساطعة من الضوء الأحمر.', 'تصدر اللفافة ومضة ساطعة من الضوء الأحمر']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        'تصدر اللفافة ومضة ساطعة من الضوء الأحمر ويهرب %s!',
        'تصدر اللفافة ومضة ساطعة من الضوء الأحمر، ونتيجتها فرار {name}!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [
      [
        'تصدر اللفافة ومضة ساطعة من الضوء الأحمر وتهرب الوحوش!',
        'تصدر اللفافة ومضة ساطعة من الضوء الأحمر وتفرّ الوحوش!',
      ],
    ],
    reason: '术语统一',
  },
  'ScrollOfTerror.info': { own: '自译，未经母语者审校' },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [['أصبح %s بالتأكيد يبدو أفضل الآن', 'صار غرضك ({item}) يبدو أفضل بلا شك']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': { own: '自译，未经母语者审校' },
  'ScrollOfUpgrade.info': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['لا يمكنك قراءة لفافة وأنت أعمى.', 'لا يمكنك قراءة لفافة وقد أصابك العمى']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
