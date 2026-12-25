<!-- en: f7bc77697729 -->
## المباغتة والأبواب {#surprise}

{rules}

- الوحش الذي لم يلاحظك لا يتفادى: هجومك يصيبه دائمًا ([الهجوم المباغت](page:mechanics/combat#surprise)). والوحوش النائمة كذلك.
- الباب المغلق يحجب الرؤية.

{advice}

- حين يتبعك وحش فانتظر بجوار الباب المغلق مباشرة: وهو يعبره لا يكون قد رآك بعد، فضربتك [لا يمكن أن تخطئ](page:mechanics/combat#surprise). أما السريعة ({actors.mobs.Crab}، {actors.mobs.Bat}) فقد تراك أولًا.
- ارمِ شيئًا من بعيد على وحش نائم: [الوحش الذي لم ينتبه لا يتفادى](page:mechanics/combat#surprise). ما لم ترتدِ {items.rings.RingOfShadows} أو تكن طافيًا أو مختفيًا، فإن المشي إليه يوقظه حتمًا؛ والاستيقاظ يكلفه دورًا، فتظل أنت الضارب أولًا، لكنه يستطيع أن يتفادى.

## البحث {#searching}

{rules}

- الأبواب المخفية والفخاخ المخفية لا تُرى حتى تُكتشف. البحث يعثر دائمًا على ما هو بجوارك منها؛ أما المرور بها فمتروك للحظ ([ملاحظة الأشياء المخفية](page:mechanics/levelling#noticing)).

{advice}

- عند طريق مسدود أو على طول حائط طويل، ابحث: [الباب المخفي المجاور لك يُعثر عليه دائمًا](page:mechanics/levelling#noticing).

## الراحة {#resting}

{rules}

- تستعيد نقطة صحة واحدة كل {regen} من الأدوار، [لكن ليس وأنت تتضور جوعًا](page:mechanics/hunger#regeneration).
- تستمر الراحة حتى تكتمل الصحة؛ ويوقفها عدو جديد أو ضرر أو تضور جوعًا.
- الوحوش المقتولة [تُعوَّض تدريجيًا](page:floors).

{advice}

- بعد القتال، إذا لم تكن تتضور جوعًا، فاسترح قبل فتح الباب التالي: [الصحة تعود مع الوقت](page:mechanics/hunger#regeneration).
- لا تسترح أطول مما تحتاج: الوقت يمر و[الجوع يزداد](page:mechanics/hunger#growth) والطعام محدود.
- {items.food.Food} واحدة تكفي نحو {food.turns} من الأدوار، وهي لا [تعيد](page:mechanics/hunger#regeneration) خلالها إلا {food.heal} من نقاط الصحة: للخسارة الكبيرة استخدم وسائل الشفاء.

## الطعام {#food}

{rules}

- {items.food.Food} تنقص الجوع بمقدار {food.energy}. عند {hungry} تصير جائعًا؛ وعند {starving} تتضور جوعًا وتفقد الصحة ([المراحل](page:mechanics/hunger#stages)).
- طوابق الزعماء وطابق المتجر الأخير والطابق الأسفل لا يوضع فيها طعام؛ وكل طابق آخر يوضع فيه طعام واحد ([من أين يأتي الطعام](page:mechanics/hunger#food-sources)).

{advice}

- تناول الطعام متى جعت لا قبل ذلك: [الجوع لا ينزل عن صفر](page:mechanics/hunger#food)، فالأكل المبكر يضيع بعضه.
- تناول الطعام قبل أن تتضور جوعًا: البطل الذي يتضور جوعًا [لا تتجدد صحته بل يفقدها](page:mechanics/hunger#stages).
- لا تركض ذهابًا وإيابًا بين الطوابق: [كل مرور بالدرج يزيد الجوع](page:mechanics/hunger#other-changes).

## تجربة جرعة مجهولة {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas} و{items.potions.PotionOfLiquidFlame} و{items.potions.PotionOfParalyticGas} تؤذي شاربها أو تقيّده. ومتى عُرفت سألتك اللعبة قبل أن تشرب إحداها.
- بعضها تتعرف عليه برميه ([كيف تُعرف الجرعات](page:mechanics/identification#potions)).
- الغاز السام يلحق [ضررًا أكبر في الطوابق الأعمق](page:floors).

{advice}

- اقرأ اللفائف التي تنوي قراءتها قبل تجربة الجرعات: {items.potions.PotionOfLiquidFlame} [قد تحرق اللفائف في حقيبة ظهرك](entry:actors.buffs.Burning).
- اشرب ولا وحش حولك، واقفًا في الماء أو بجواره مباشرة: [الماء يطفئ النار](entry:actors.buffs.Burning).
- وجود باب قريب يساعد أيضًا: إذا كانت غازًا سامًا فاخرج؛ والباب المغلق [يحبس الغاز](page:floors). وإذا لم تستطع الجمع بينهما فاختر الماء.
- ما دمت مشلولًا لا يمكنك التحرك و[يضعف تفاديك](page:mechanics/combat#accuracy-evasion).
- لا تجرب الجرعات أو اللفائف أمام {actors.mobs.npcs.Shopkeeper}: [يغادر ومعه بضائعه](entry:actors.mobs.npcs.Shopkeeper).
- اشرب {items.potions.PotionOfStrength} فور أن تعرفها: [القوة دائمة](entry:items.potions.PotionOfStrength).
- جرّب الجرعات مبكرًا: [الغاز السام يؤذي أكثر كلما نزلت](page:floors).
- الرمي أكثر أمانًا، لكن [لا تتعرف بهذه الطريقة إلا على بعض الأنواع](page:mechanics/identification#potions)، و{items.potions.PotionOfStrength} التي ترميها تضيع.

## قراءة لفافة مجهولة {#testing-scrolls}

{rules}

- قراءة اللفافة تعرّفك عليها. واللفائف التي تعمل على غرض تتيح لك اختيار غرض ترتديه أو تحمله ([كيف تُعرف اللفائف](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} تجذب كل وحوش الطابق إليك؛ و{items.scrolls.ScrollOfTeleportation} تنقلك إلى مكان آخر في الطابق.
- لا يمكنك القراءة ما دام يصيبك [العمى](entry:actors.buffs.Blindness).

{advice}

- احمل معك حين تقرأ عتادًا غير معروف، أو عتادًا تريد ترقيته: [اللفافة التي تطلب غرضًا](page:mechanics/identification#scrolls) لا تنفع إلا بوجوده.
- اقضِ على الوحوش القريبة أولًا: {items.scrolls.ScrollOfChallenge} [تستدعي الطابق كله](entry:items.scrolls.ScrollOfChallenge).

## العتاد الملعون {#curses}

{rules}

- الأسلحة والدروع والخواتم الملعونة [لا يمكن نزعها](page:mechanics/identification#cursed). وبعض العتاد المولّد عشوائيًا ملعون ([مستويات الأغراض التي تجدها](page:mechanics/identification#found-levels)).

{advice}

- إذا لم تكن في عجلة فلا تلبس عتادًا غير معروف: [اللعنة التي تكتشفها بلبسه تبقيه عليك](page:mechanics/identification#cursed).
- إذا علقت بغرض ملعون فاستخدم {items.scrolls.ScrollOfRemoveCurse} أولًا. و{items.scrolls.ScrollOfUpgrade} [تحررك منه أيضًا](page:mechanics/identification#cursed)، لكنها قليلة: لا تستحق إلا على عتاد تنوي الاحتفاظ به.

## المفاتيح والغرف المميزة {#rooms}

{rules}

- {items.keys.IronKey} الخاص بغرفة مقفلة يُولَّد في الطابق نفسه.
- الطابق الذي فيه إحدى الغرف {rooms.STORAGE} أو {rooms.TRAPS} أو {rooms.POOL} يحصل أيضًا على الجرعة المناسبة: {items.potions.PotionOfLiquidFlame} أو {items.potions.PotionOfLevitation} أو {items.potions.PotionOfInvisibility}.

{advice}

- عند باب مقفل ابحث عن المفتاح في هذا الطابق: [إنه هنا](entry:items.keys.IronKey).
- في طابق فيه إحدى تلك الغرف الثلاث لا ترمِ الجرعات المجهولة التي تجدها هناك ولا تتسرع في شربها: [الجرعة التي تحتاجها للغرفة بينها](entry:items.potions.PotionOfLiquidFlame).
- لا تشتبك مع {actors.mobs.Piranha} من فتحة الباب: أول خانة في الداخل ماء ويمكنها أن تعضك هناك. ضع شيئًا في فتحة الباب ليبقى مفتوحًا، وتراجع خانة واحدة وارمِ: [لا تستطيع مغادرة الماء](entry:actors.mobs.Piranha).

## أين تنفق لفائف الترقية {#upgrading}

{rules}

- عدد ما تعطيه المنطقة الأولى من {items.scrolls.ScrollOfUpgrade} غير ثابت ([كم يظهر منها](entry:items.scrolls.ScrollOfUpgrade)).
- الترقية تخفض القوة التي يتطلبها السلاح أو الدرع؛ وكلما علت درجة السلاح زاد ما يضيفه كل مستوى إلى أقصى ضرر ([الترقية](page:mechanics/levelling#upgrading)).
- العتاد المرقّى [يبلى](page:mechanics/levelling#durability)؛ وترقية أخرى تصلحه.
- بدءًا من ⁦+{enchant.lose}⁩، ترقية سلاح ذي تعويذة أو درع منقوش [قد تزيل السحر](page:mechanics/levelling#enchantment-loss).

{advice}

- ضع اللفائف في عتاد عالي الدرجة تنوي الاحتفاظ به: [كل مستوى يعطيه أكثر](page:mechanics/levelling#upgrading). والثمن: [كلما ارتفع المستوى بلي أسرع](page:mechanics/levelling#durability).
- العتاد الذي لا تكفي قوتك له تفيده الترقيات: [كل مستوى يخفض القوة اللازمة](page:mechanics/levelling#upgrading).
- إذا ادخرت لفافة فاستخدمها قبل أن يتلف العتاد: [الترقية تعيد المتانة](page:mechanics/levelling#durability)، لكنها على العتاد التالف لا تفعل سوى إصلاحه و[لا تضيف مستوى](entry:items.scrolls.ScrollOfUpgrade).
- طرق أخرى: إعادة الصهر باستخدام {items.weapon.melee.ShortSword} إذا كان مرقّى، ودمج [العصي](page:wands)، و[إعادة الصهر](entry:actors.mobs.npcs.Blacksmith) لدى {actors.mobs.npcs.Blacksmith} (احتفظ بغرضين من النوع نفسه).

## القبور والبقايا والصناديق والتماثيل {#dangers}

{rules}

- عند فتح قبر يظهر {actors.mobs.Wraith} على كل خانة من الخانات الخالية فوقك وتحتك وإلى جانبيك؛ وبعض الصناديق من نوع ({actors.mobs.Mimic}).

{advice}

- اترك القبور مغلقة حتى تكون في عصاك شحنة لكل {actors.mobs.Wraith}، وافتحها حيث تقل الخانات الخالية حولك: [العصي لا تحتاج إلى حساب الإصابة](page:mechanics/combat#attack-order)، أما القتال القريب فنادرًا ما يصيبها.
- قبل تفتيش البقايا لاحظ أقرب باب: إذا كان داخلها غرض ملعون [ظهر](page:mechanics/identification#cursed) {actors.mobs.Wraith}. اخرج وانتظر بجوار الباب مباشرة، فضربتك وهو يدخل [لا يمكن أن تخطئ](page:mechanics/combat#surprise).
- إذا كنت مصابًا فاترك الصناديق مغلقة: [قد يكون أحدها مقلِّدًا](entry:actors.mobs.Mimic).
- أجّل التعامل مع {actors.mobs.Statue} حتى تكون مستعدًا: [يبقى ساكنًا حتى يتلقى ضررًا](entry:actors.mobs.Statue)، لكن قراءة {items.scrolls.ScrollOfTerror} أو {items.scrolls.ScrollOfLullaby} وهو في مجال رؤيتك تجعله يتحرك أيضًا.
- إذا كنت مصابًا فلا تقرب نار {rooms.ALTAR}: [إنها تجذب الوحوش](entry:rooms.ALTAR).

## قارورة الندى والصعود إلى الأعلى {#dew-vial}

{rules}

- لا تُشرب تلقائيًا حين تنفد صحتك إلا {items.DewVial} الممتلئة. وكلما كانت أكثر امتلاءً زاد ما يشفيه كل جزء منها.
- إذا كانت صحتك كاملة، فإن {items.Dewdrop} التي تمشي فوقها تدخل القارورة.
- الطوابق التي تغادرها تُحفظ كما كانت، بكل ما على الأرض.

{advice}

- اجمع الندى وصحتك كاملة، واحتفظ بقارورة توشك أن تمتلئ: [لا تنقذ حياتك إلا الممتلئة](entry:items.DewVial).
- اترك ما لا تستطيع حمله أو استخدامه بعد وعد إليه لاحقًا: تبقى الطوابق كما تركتها، وإن كان الدرج [يزيد الجوع](page:mechanics/hunger#other-changes).
