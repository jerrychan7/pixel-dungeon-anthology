// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': {
    from: ['shattered', 'actors.mobs.bee.name'],
    edits: [['نحله', 'نحلة ذهبية']],
    reason: 'golden bee 译成只有“蜜蜂”，漏掉“金色”',
  },
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'يا إنسان! هل تريد أن تكون مفيداً، أليس كذلك؟ خذ هذا المعول واحفر لي بعض _خام الذهب الداكن_، _15 قطعة_ يجب أن تكفي. ماذا تقصد، كيف سأدفع؟ أنت جشع... حسناً، حسناً، ليس لدي مال لأدفع، لكن يمكنني القيام ببعض الحدادة لك. اعتبر نفسك محظوظاً، أنا الحدّاد الوحيد في الجوار.',
        'يا إنسان! تريد أن تكون نافعًا، ها؟ خذ هذا المعول واستخرج لي بعض _خام الذهب الداكن_، _15 قطعة_ تكفي. ماذا تقصد بكيف سأدفع؟ يا للجشع...\nحسنًا، حسنًا، ليس معي مال أدفعه، لكن يمكنني أن أؤدي لك بعض أعمال الحدادة. هذا من حسن حظك، فأنا الحداد الوحيد في الجوار.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'يا إنسان! تريد أن تكون مفيدًا، أليس كذلك؟ خذ هذا المعول و_اقتل خفاشاً_ به، أحتاج دمه على رأسه. ماذا تقصد، كيف سأدفع لك؟ أنت جشع... حسناً، حسناً، ليس لدي مال لأدفع لك، لكن يمكنني القيام ببعض الحدادة لك. اعتبر نفسك محظوظاً، أنا الحدّاد الوحيد في الجوار.',
        'يا إنسان! تريد أن تكون نافعًا، ها؟ خذ هذا المعول و_اقتل به خفاشًا_، أريد دمه على رأس المعول. ماذا تقصد بكيف سأدفع؟ يا للجشع...\nحسنًا، حسنًا، ليس معي مال أدفعه، لكن يمكنني أن أؤدي لك بعض أعمال الحدادة. هذا من حسن حظك، فأنا الحداد الوحيد في الجوار.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [['هل تستهزئ بي? أين معولي?!', 'أهذه مزحة؟ أين معولي؟!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        'خام الذهب الداكن. 15 قطعة. بجد، صعب كده؟',
        'خام الذهب الداكن. 15 قطعة. بجد، أهو صعب إلى هذا الحد؟',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'قلت إنني بحاجة لدم الخفاش على المعول. بسرعة، بسرعة!',
        'قلت إنني أحتاج إلى دم الخفاش على المعول. هيا بسرعة!',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.completed': { own: '自译，未经母语者审校' },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['عنصرك %s يبدو أفضل الآن', 'صار غرضك ({item}) يبدو أفضل بلا شك']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.differentItems': { own: '自译，未经母语者审校' },
  'Blacksmith.sameType': { own: '自译，未经母语者审校' },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      ['أحتاج لمعرفة ما أعمل عليه، حددهما أولاً!', 'يجب أن أعرف ما أعمل عليه، تعرّف عليهما أولًا!'],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['لا أعمل مع الأشياء الملعونة!', 'لا أعمل على الأغراض الملعونة!']],
    reason: '术语统一',
  },
  'Blacksmith.junk': { own: '自译，未经母语者审校' },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['لا يمكنني إعادة صياغة هذه العناصر!', 'لا أستطيع إعادة صهر هذه الأغراض!']],
    reason: '术语统一',
  },
  'Blacksmith.desc': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.desc'],
    edits: [
      [
        'يبدو حداد هذا العفريت كما تبدو جميع العفاريت: طويل القامة ونحيل, وبشرته تشبه الحجر في لونها وملمسها. ينشغل حداد العفريت بأدوات صغيرة الحجم بشكل غير متناسب',
        'يبدو حداد الترول هذا كما يبدو كل الترول: طويل نحيل، وبشرته تشبه الحجر لونًا وملمسًا. وهو منشغل بأدوات صغيرة على نحو لا يتناسب معه.',
      ],
    ],
    reason: 'troll 译成 عفريت（小鬼），和巨魔铁匠不是一回事',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ghost.desc': {
    from: ['shattered', 'actors.mobs.npcs.ghost.desc'],
    edits: [
      [
        'الشبح بالكاد مرئي. يبدو كبقعة ضوء باهتة بلا شكل لها وجه حزين.',
        'لا يكاد الشبح يُرى. يبدو كبقعة ضوء خافت بلا شكل لها وجه حزين.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'مرحباً أيها المغامر... يوماً ما كنت مثلك - قوياً واثقاً... والآن أنا ميت... لكنني لا أستطيع مغادرة هذا المكان... ليس قبل أن أستعيد _الوردة المجففة_ الخاصة بي... إنها مهمة جداً لي... سرقها مني وحش ما من جثتي...',
        'مرحبًا بك... كنت يومًا مثلك، قويًا واثقًا... وأنا الآن ميت... لكني لا أستطيع مغادرة هذا المكان... ليس قبل أن أستعيد _وردتي المجففة_... إنها مهمة جدًا لي... سرقها وحش ما من جثتي...',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': { own: '自译，未经母语者审校' },
  'Ghost.rat1': { own: '自译，未经母语者审校' },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'نعم! لقد قُتل هذا المخلوق القبيح وأستطيع أخيراً أن أرتاح... من فضلك خذ أحد هذه العناصر، ربما ستكون مفيدة لك في رحلتك...',
        'نعم! قُتل المخلوق القبيح وأستطيع أخيرًا أن أرتاح... أرجوك خذ أحد هذه الأغراض، لعلها تنفعك في رحلتك...',
      ],
    ],
    reason: '术语统一',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': { own: '自译，未经母语者审校' },
  'Ghost.farewell': {
    from: ['shattered', 'windows.wndsadghost.farewell'],
    edits: [['وداعاً, أيها المغامر!', 'رافقتك السلامة في مغامرتك!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Imp.name': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['شيطان طامع', 'عفريت طموح']],
    reason: '原译意思有误，按英文改正',
  },
  'Imp.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['تهرب', 'تهرّب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'العفاريت هي شياطين أقل شأناً. لا تتميز بقوتها أو موهبتها السحرية، لكنها ذكية واجتماعية تماماً. يفضل العديد من العفاريت العيش بين غير الشياطين.',
        'العفاريت شياطين أدنى شأنًا. لا تتميز بقوة ولا بموهبة سحرية، لكنها ذكية واجتماعية جدًا. ويفضّل كثير منها العيش بين غير الشياطين.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': { own: '自译，未经母语者审校' },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['كيف تسير سفاري الغوليم الخاصة بك؟', 'كيف تسير رحلة صيد الغولم؟']],
    reason: '术语统一',
  },
  'Imp.monks2': {
    from: ['shattered', 'actors.mobs.npcs.imp.old_monks_2'],
    edits: [
      [
        'أوه, ما زلت حيًا! كنت أعرف أن كونغ فو سيكون أقوى ;) فقط لا تنسَ أخذ تلك الرموز.',
        'أوه، ما زلت على قيد الحياة! كنت أعرف أن الكونغ فو عندك أقوى ;) فقط لا تنس أخذ رموز هؤلاء الرهبان.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Imp.cya': {
    from: ['shattered', 'actors.mobs.npcs.imp.cya'],
    edits: [['إلى اللقاء, %s!', 'إلى اللقاء يا {hero}!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Imp.hey': { own: '自译，未经母语者审校' },
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      [
        'أجل! أنت بطلي! بخصوص مكافأتك, ليس معي نقود الآن, لكن لديّ ما هو أفضل لك. هذا خاتم ورثته عن عائلتي: أخذه جدي من إصبع فارس ميت',
        'أجل! أنت بطلي!\nأما مكافأتك فليس معي نقود الآن، لكن لدي لك ما هو أفضل. هذا خاتم ورثته عن عائلتي: أخذه جدي من إصبع فارس مقدس ميت.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': {
    from: ['remixed', 'ImpShopkeeper_Greetings'],
    edits: [['مرحبًا، صديقي!', 'أهلًا وسهلًا!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ImpShopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
    edits: [['شيطان طامع', 'عفريت طموح']],
    reason: '原译意思有误，按英文改正',
  },
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'الجان هم شياطين أدنى. فهم لا يتميزون بقوتهم ولا بموهبتهم السحرية. لكنهم أذكياء واجتماعيون تماماً، ويفضل العديد من الجان العيش وممارسة التجارة بين غير الشياطين.',
        'العفاريت شياطين أدنى شأنًا. لا تتميز بقوة ولا بموهبة سحرية، لكنها ذكية واجتماعية جدًا، ويفضّل كثير منها العيش ومزاولة التجارة بين غير الشياطين.',
      ],
    ],
    reason: 'imps 译成“الجان”（精灵/妖精统称），和物种名不一致',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'هذا الوهم يشبهك كثيرًا، لكنه شاحب بعض الشيء ويومض قليلاً.',
        'هذا الوهم يشبهك كثيرًا، لكنه أشحب ويرتعش قليلًا.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RatKing.name': {
    from: ['shattered', 'actors.mobs.npcs.ratking.name'],
    edits: [['ملك الفئران', 'ملك الجرذان']],
    reason: '对照英文通读后改正语法和用词',
  },
  'RatKing.notSleeping': {
    from: ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
    edits: [['أنا لا أنام!', 'لست نائمًا!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [
      [
        'ما الأمر? ليس لديّ وقت لهذه التفاهات. مملكتي لن تحكم نفسها!',
        'ما الأمر؟ ليس لديّ وقت لهذه التفاهات. مملكتي لن تحكم نفسها!',
      ],
    ],
    reason: '标点用阿拉伯语的写法',
  },
  'RatKing.desc': { own: '自译，未经母语者审校' },
  'Shopkeeper.name': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
    edits: [['التاجر', 'تاجر']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Shopkeeper.desc': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
    edits: [
      [
        'هذا الرجل الممتلئ يبدو أكثر ملاءمة لحي تجاري في مدينة كبيرة من هذا الدهليز. أسعاره توضح لماذا يفضل التجارة هنا.',
        'يبدو هذا الرجل الممتلئ أليق بحي تجاري في مدينة كبيرة منه بزنزانة. وأسعاره تفسر لماذا يفضل التجارة هنا.',
      ],
    ],
    reason: '术语统一',
  },
  'Wandmaker.name': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['صانع عصي قديم', 'صانع عصي عجوز']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['امتص', 'امتصاص']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wandmaker.desc': { own: '自译，未经母语者审校' },
  'Wandmaker.message': { own: '自译，未经母语者审校' },
  'Wandmaker.battle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['عصا قتال', 'عصا قتالية']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': { own: '自译，未经母语者审校' },
  'Wandmaker.berry1': { own: '自译，未经母语者审校' },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'يا لها من مفاجأة سارة أن ألتقي بشخص لائق في مثل هذا المكان! جئت إلى هنا بحثاً عن مكون نادر - _غبار الجثث_. يمكن جمعه من الهياكل العظمية المتوفرة بكثرة في الزنزانة. بصفتي مستخدماً للسحر، أستطيع الدفاع عن نفسي ضد الوحوش المحلية، لكنني أضيع بسهولة بالغة، وهذا محرج جداً. هل يمكن أن تساعدني؟ سأكون سعيداً بدفع أجر خدمتك بإحدى أفضل عصاي السحرية.',
        'أوه، يا لها من مفاجأة سارة أن ألتقي بشخص محترم في مكان كهذا! جئت إلى هنا طلبًا لمكوّن نادر: _غبار الجثث_. ويمكن جمعه من بقايا الهياكل العظمية، وهي كثيرة في الزنزانة. وأنا، بحكم استخدامي للسحر، قادر تمامًا على الدفاع عن نفسي أمام وحوش المكان، لكني أضل طريقي في لمح البصر، وهذا محرج جدًا. لعلك تستطيع مساعدتي؟ يسرني أن أكافئ خدمتك بإحدى أفضل عصيّي.',
      ],
    ],
    reason: '术语统一',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
