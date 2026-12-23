// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': {
    from: ['shattered', 'items.potions.potion.yes'],
    edits: [['نعم, أنا أعرف ما أفعله', 'نعم، أنا أعرف ما أفعله']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Potion.no': {
    from: ['shattered', 'items.potions.potion.no'],
    edits: [['لا لقد غيرت راي', 'لا، لقد غيرت رأيي']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      [
        'هل أنت متأكد أنك تريد شربها? في معظم الحالات يجب عليك رمي مثل هذه الجرعات على أعدائك.',
        'أمتأكد أنك تريد شربها؟ في معظم الحالات ينبغي رمي مثل هذه الجرعات على الأعداء.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [
      [
        'هل أنت متأكد أنك تريد رميها? في معظم الحالات من المنطقي شربها.',
        'أمتأكد أنك تريد رميها؟ في معظم الحالات يكون شربها هو المعقول.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Potion.shatter': { own: '自译，未经母语者审校' },
  'Potion.unknownName': { own: '自译，未经母语者审校' },
  'Potion.unknownInfo': { own: '自译，未经母语者审校' },
  'Potion.colors.turquoise': { own: '自译，未经母语者审校' },
  'Potion.colors.crimson': { own: '自译，未经母语者审校' },
  'Potion.colors.azure': { own: '自译，未经母语者审校' },
  'Potion.colors.jade': { own: '自译，未经母语者审校' },
  'Potion.colors.golden': { own: '自译，未经母语者审校' },
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': { own: '自译，未经母语者审校' },
  'Potion.colors.ivory': ['remixed', 'Potion_Colors_7'],
  'Potion.colors.amber': ['remixed', 'Potion_Colors_8'],
  'Potion.colors.bistre': { own: '自译，未经母语者审校' },
  'Potion.colors.indigo': { own: '自译，未经母语者审校' },
  'Potion.colors.silver': { own: '自译，未经母语者审校' },
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': {
    from: ['shattered', 'items.potions.potionofexperience.desc'],
    edits: [
      [
        'الخبرات العريقة لعدد لا يحصى من المعارك مختزلة في شكل سائل, سترفع هذه الجرعة مستوى خبرتك على الفور.',
        'خبرات معارك لا تحصى مختزلة في سائل، سترفع هذه الجرعة مستوى خبرتك على الفور.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'PotionOfFrost.name': ['shattered', 'items.potions.potionoffrost.name'],
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'عند تعرضها للهواء المفتوح، ستتبخر هذه المادة الكيميائية إلى سحابة متجمدة، مما يتسبب في تجمد أي كائن يلامسها في مكانه، غير قادر على التحرك أو التصرف.',
        'عند تعرضها للهواء الطلق تتبخر هذه المادة الكيميائية إلى سحابة متجمدة، فيتجمد كل مخلوق يلامسها في مكانه عاجزًا عن الفعل والحركة.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['تشفى جراحك تماماً.', 'تلتئم جراحك تمامًا.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfInvisibility.name': ['shattered', 'items.potions.potionofinvisibility.name'],
  'PotionOfInvisibility.desc': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['ترى يديك تتحولان إلى غير مرئيتين!', 'ترى يديك تختفيان عن الأنظار!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'PotionOfLevitation.name': ['shattered', 'items.potions.potionoflevitation.name'],
  'PotionOfLevitation.desc': { own: '自译，未经母语者审校' },
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['تطفو في الهواء!', 'ارتفعت طافيًا في الهواء!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': {
    from: ['shattered', 'items.potions.potionofliquidflame.desc'],
    edits: [
      [
        'تحتوي هذه القارورة على مركب غير مستقر سينفجر بعنف في شكل لهب عند تعرضه للهواء الطلق.',
        'في هذه القارورة مركب غير مستقر ينفجر لهبًا بعنف عند تعرضه للهواء الطلق.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['جرعة القوة', 'جرعة الجبروت']],
    reason: '术语统一',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['قوة جديدة تدفق عبر جسدك.', 'تسري في جسدك قوة جديدة.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfMight.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.status': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.name': ['shattered', 'items.potions.potionofmindvision.name'],
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      [
        'بعد شرب هذا المشروب, سيصبح عقلك متناغمًا مع البصمة النفسية للكائنات البعيدة, مما يُمكّنك من استشعار وجود الكائنات الحية عبر الجدران. كما سيسمح لك هذا المشروب بالرؤية عبر الجدران والأبواب القريبة',
        'بعد شربها يتناغم عقلك مع البصمة النفسية للمخلوقات البعيدة، فتستشعر وجود الأحياء عبر الجدران. كما ستتيح لك هذه الجرعة الرؤية عبر الجدران والأبواب القريبة.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [
      [
        'يمكنك بطريقة ما الشعور بوجود عقول المخلوقات الأخرى!',
        'يمكنك بطريقة ما الإحساس بوجود عقول مخلوقات أخرى!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfMindVision.alone': ['shattered', 'items.potions.potionofmindvision.see_none'],
  'PotionOfParalyticGas.name': ['shattered', 'items.potions.potionofparalyticgas.name'],
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'عند تعرض السائل الموجود في هذه القارورة للهواء الطلق, يتبخر متحولًا إلى ضباب أصفر مخدر. أي شخص يستنشق هذا الضباب يُصاب بالشلل فورًا, ويعجز عن الحركة لفترة بعد تبدد الضباب. يمكن رمي هذه القارورة على الأعداء البعيدين لإصابتهم بتأثير الغاز.',
        'عند تعرض السائل في هذه القارورة للهواء الطلق يتبخر ضبابًا أصفر مخدرًا. ومن يستنشقه يصاب بالشلل فورًا ويعجز عن الحركة مدة بعد تبدد الضباب. ويمكن رمي القارورة على الأعداء البعيدين لإيقاعهم في أثر الغاز.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'PotionOfPurity.name': ['shattered', 'items.potions.potionofpurity.name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      [
        'سيعمل هذا الترياق بسرعة على تحييد جميع الغازات الضارة في نطاق التأثير. شربه سيمنحك مناعة مؤقتة ضد هذه الغازات.',
        'سيبطل هذا المحلول بسرعة كل الغازات الضارة في نطاق تأثيره. وشربه يمنحك مناعة مؤقتة ضد هذه الغازات.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': { own: '自译，未经母语者审校' },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      [
        'سيسري هذا السائل القوي عبر عضلاتك, مما يزيد من قوتك بشكل دائم بمقدار نقطة واحدة.',
        'سيسري هذا السائل القوي في عضلاتك، فيزيد قوتك بنقطة واحدة زيادةً دائمة.',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['قوة جديدة تدفق عبر جسدك.', 'تسري في جسدك قوة جديدة.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'PotionOfStrength.status': { own: '自译，未经母语者审校' },
  'PotionOfToxicGas.name': ['shattered', 'items.potions.potionoftoxicgas.name'],
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [
      [
        'سيؤدي فتح أو تحطيم هذا الزجاج المضغوط إلى انفجار محتوياته وتحولها إلى سحابة قاتلة من الغاز الأخضر السام. يمكنك قذف هذا المشروب على الأعداء البعيدين بدلاً من فتحه باليد',
        'فتح هذا الزجاج المضغوط أو تحطيمه يفجر محتواه سحابةً قاتلة من غاز أخضر سام. ولعلك تفضل قذف هذه الجرعة على الأعداء البعيدين بدلًا من فتحها بيدك.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
