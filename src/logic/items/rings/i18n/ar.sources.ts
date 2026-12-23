// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': { own: '自译，未经母语者审校' },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [['خاتمك %1$s يضيق حول إصبعك بشكل مؤلم', 'يضيق {item} حول إصبعك ضيقًا مؤلمًا']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': { own: '自译，未经母语者审校' },
  'Ring.unknownInfo': { own: '自译，未经母语者审校' },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': { own: '自译，未经母语者审校' },
  'Ring.lurking': { own: '自译，未经母语者审校' },
  'Ring.gems.diamond': { own: '自译，未经母语者审校' },
  'Ring.gems.opal': { own: '自译，未经母语者审校' },
  'Ring.gems.garnet': { own: '自译，未经母语者审校' },
  'Ring.gems.ruby': { own: '自译，未经母语者审校' },
  'Ring.gems.amethyst': { own: '自译，未经母语者审校' },
  'Ring.gems.topaz': { own: '自译，未经母语者审校' },
  'Ring.gems.onyx': { own: '自译，未经母语者审校' },
  'Ring.gems.tourmaline': { own: '自译，未经母语者审校' },
  'Ring.gems.emerald': { own: '自译，未经母语者审校' },
  'Ring.gems.sapphire': { own: '自译，未经母语者审校' },
  'Ring.gems.quartz': ['remixed', 'Potion_Colors_13'],
  'Ring.gems.agate': {
    from: ['remixed', 'Ring_Gems_11'],
    edits: [['العقيق', 'عقيق']],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfAccuracy.name': ['shattered', 'items.rings.ringofaccuracy.name'],
  'RingOfAccuracy.info': { own: '自译，未经母语者审校' },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['حلقة الاكتشاف', 'خاتم الاكتشاف']],
    reason: '术语统一',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'ارتداء هذه الخاتم سيمكنك من ملاحظة الأسرار المخفية - الفخاخ والأبواب السرية - دون الحاجة لأخذ وقت للبحث. الخواتم المتدهورة من الكشف ستبلد حواسك، مما يجعل ملاحظة الأسرار أصعب حتى عند البحث عنها بفعالية.',
        'ارتداء هذا الخاتم يتيح لك ملاحظة الأسرار المخفية، من فخاخ وأبواب سرية، دون قضاء وقت في البحث. أما خواتم الاكتشاف المتدهورة فتبلّد حواسك، فيصعب ملاحظة الأسرار حتى مع البحث عنها.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfElements.name': ['shattered', 'items.rings.ringofelements.name'],
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      [
        'يوفر هذا الخاتم مقاومة للعناصر المختلفة مثل النار والكهرباء والغازات وغيرها. كما أنه يقلل من مدة الآثار السلبية.',
        'يوفر هذا الخاتم مقاومة لعناصر مختلفة مثل النار والكهرباء والغازات. كما يقلل مدة الآثار السلبية.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'RingOfEvasion.name': ['shattered', 'items.rings.ringofevasion.name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      [
        'هذا الخاتم يزيد من فرصتك في تفادي هجمات الأعداء.',
        'يزيد هذا الخاتم فرصتك في تفادي هجوم العدو.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'RingOfHaggler.name': { own: '自译，未经母语者审校' },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'في الواقع، هذا الخاتم لا يوفر أي تأثير سحري، لكنه يُظهر للتجار والبائعين أن مالك الخاتم عضو في نقابة اللصوص. عادةً ما يسعدون بتقديم خصم مقابل ضمان حصانة مؤقتة. ترقية هذا الخاتم لن تمنح أي مكافآت إضافية.',
        'في الحقيقة لا يمنح هذا الخاتم أي أثر سحري، لكنه يبين للتجار والبائعين أن صاحبه عضو في نقابة اللصوص. وعادةً ما يسرهم منح خصم مقابل ضمان حصانة مؤقتة. ولن تمنح ترقيته أي مزايا إضافية.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'RingOfHaste.name': ['shattered', 'items.rings.ringofhaste.name'],
  'RingOfHaste.info': { own: '自译，未经母语者审校' },
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      [
        'يزيد هذا الخاتم من فرصك في جمع الندى والبذور من العشب المفرود.',
        'يزيد هذا الخاتم فرصتك في جمع الندى والبذور من العشب المدوس.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfMending.name': { own: '自译，未经母语者审校' },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'هذا الخاتم يزيد من خصائص التجدد الجسدي، مما يسمح للشخص باستعادة الصحة المفقودة بمعدل متسارع. الخواتم المتدهورة ستقلل أو حتى توقف التجدد الطبيعي.',
        'يزيد هذا الخاتم قدرة الجسم على التجدد، فيتيح استعادة الصحة المفقودة بمعدل أسرع. أما الخواتم المتدهورة فتقلل التجدد الطبيعي أو توقفه.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['خاتم القوة', 'خاتم الطاقة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'ستصبح عصيك السحرية أكثر قوة في مجال الطاقة المنبعث من هذا الخاتم. الخواتم المضعفة ستضعف عصيك بدلاً من ذلك.',
        'ستصير عصيّك أقوى في مجال الطاقة المنبعث من هذا الخاتم. أما خواتم الطاقة المتدهورة فتضعف عصيّك بدلًا من ذلك.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': { own: '自译，未经母语者审校' },
  'RingOfShadows.name': { own: '自译，未经母语者审校' },
  'RingOfShadows.info': { own: '自译，未经母语者审校' },
  'RingOfThorns.name': { own: '自译，未经母语者审校' },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'على الرغم من أن هذا الخاتم لا يوفر أشواكاً حقيقية، فإن أي عدو يهاجمك سيُجرح بجزء من الضرر الذي يلحقه بك. تحسين هذا الخاتم لن يمنح أي مكافآت إضافية.',
        'مع أن هذا الخاتم لا يمنح أشواكًا حقيقية، فإن العدو الذي يهاجمك يصاب هو بجزء من الضرر الذي يلحقه بك. ولن تمنح ترقيته أي مزايا إضافية.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
