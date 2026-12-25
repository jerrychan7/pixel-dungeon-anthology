<!-- en: 861ac6730dc1 -->
## كيف يزداد الجوع {#growth}

لكل بطل قيمة جوع. تبدأ من صفر، وتزيد بمقدار {gain} كل {interval} من الأدوار، وتنقص حين يأكل البطل.

| المرحلة | القيمة | عند الدور | {rogue} |
|---|---|---|---|
| الجوع | {hungry} | {hungryAfter} | {rogue.hungry} |
| تضور جوعًا | {starving} | {starvingAfter} | {rogue.starving} |

أما فئة {rogue} فلا تزيد لديها إلا كل {rogue.interval} من الأدوار. يبين الجدول الدور الذي يبلغ فيه البطل الجديد كل مرحلة. تحدث الزيادة الأولى في الدور صفر؛ وعند العد من جديد بعد الأكل حتى الصفر يستغرق الأمر أطول بفترة واحدة على الأكثر. ما دمت تحت تأثير {shadows} (واقفًا في ضوء {garden} دون عدو في مجال رؤيتك) تكون الفترة {shadows.interval} من الأدوار بدلًا من {interval} (فئة {rogue}: {shadows.rogue}).

## تأثير كل مرحلة {#stages}

**الجوع**: رسالة وأيقونة، ولا شيء غير ذلك.

**تضور جوعًا**:

- كل {interval} من الأدوار (فئة {rogue}: {rogue.interval}) احتمال {starve.chance} أن تفقد {starve.damage} من نقاط الصحة، ويقطع ذلك ما تفعله. يمكن أن تموت جوعًا. الاستثناء الوحيد: لا يؤذيك الجوع ما دام يصيبك {paralysis} ولم يبق لك إلا نقطة صحة واحدة. في المتوسط تفقد نقطة صحة كل نحو {starve.average} من الأدوار (وأبطأ لفئة {rogue}).
- لا تتجدد الصحة بعد ذلك، وتتوقف الراحة حتى الشفاء.
- تضيع مكافأتا التفادي والسرعة لدى الفئة الفرعية ({freerunner}).

## تجدد الصحة {#regeneration}

ما دمت لا تتضور جوعًا وصحتك دون القصوى، تستعيد نقطة صحة واحدة كل {regen.interval} من الأدوار. يقصّر {ringMending} هذه الفترة؛ أما الخاتم ذو المستوى السالب فيطيلها:

| مستوى الخاتم | الأدوار لكل نقطة صحة |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## مقدار ما يسدّه كل طعام {#food}

يستغرق الأكل {eat.turns} من الأدوار. يبين الجدول مقدار انخفاض قيمة الجوع. لا يمكن أن تنزل عن صفر؛ وما يزيد يضيع. مثلًا: تناول {ration.name} عند القيمة {meal.before} يترك {meal.after}.

| الطعام | مقدار تقليل الجوع |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: احتمال {mystery.side} أن يحدث شيء سيئ ({burning} أو {roots} أو {poison} أو {slowName}). طهيه أو تجميده يزيل ذلك.
- {carpaccio.name}: احتمال {carpaccio.side} أن يحدث شيء جيد ({invisibility} أو {barkskin} أو زوال حالة ضارة أو الشفاء).
- تستعيد فئة {warrior} ما يصل إلى {warrior.heal} من نقاط الصحة مع كل وجبة. وتعيد فئة {mage} شحن العصي بالأكل.

## أمور أخرى تغير الجوع {#other-changes}

- الشرب من بئر الصحة: ينزل الجوع إلى صفر.
- العودة إلى الحياة باستخدام {ankh}: يبدأ الجوع من صفر من جديد، أيًا كان ما قتلك.
- حصول الفئة الفرعية ({warlock}) على خبرة (من قتل وحش أو من جرعة الخبرة): ينخفض الجوع بمقدار {warlock.energy} وتُستعاد الصحة (ما يصل إلى {warlock.heal} في الطابق {warlock.depth}، وأكثر في الطوابق الأعمق).
- صعود الدرج أو نزوله: يزيد الجوع بمقدار {stairs}.
- استخراج خام الذهب الداكن باستخدام {pickaxe}: يزيد بمقدار {pickaxeCost}.
- حين يشفيك {metabolism} بنقشه: يزيد بمقدار {metabolismCost}.

لا تضيف الأمور الثلاثة الأخيرة شيئًا متى كنت تتضور جوعًا، ولا يشفي النقش حينئذ.

## {ringSatiety} {#ring-of-satiety}

كل زيادة تساوي {gain} ناقص مستوى الخاتم، ويُجمع أثر خاتمين. مثلًا: خاتم بمستوى ⁦+{satiety.example}⁩ يجعل كل زيادة {satiety.exampleGain}. والخاتم ذو المستوى السالب يجعلك تجوع أسرع. والمستويات الأعلى تتبع القاعدة نفسها. الجدول للأبطال ما عدا فئة {rogue}.

| مستوى الخاتم | الزيادة في كل مرة | الجوع عند الدور | تضور جوعًا عند الدور |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## من أين يأتي الطعام {#food-sources}

- يبدأ كل بطل ومعه {ration.name} واحدة.
- يوضع في كل طابق عند توليده طعام واحد ({ration.name} باحتمال {floor.ration}، و{pasty.name} باحتمال {floor.pasty})، ما عدا هذه الطوابق: {floors.none}.
- قد تحوي غرف المؤن وغرف الحفرة طعامًا أكثر.
- تبيع المتاجر في الطوابق {shops.all} الصنف ({overpriced.name})، وعدده في كل متجر {shops.rations}؛ وكل بضائعها في [صفحة الطوابق](page:floors). {shopFloor21}
- بعض الوحوش يسقط منها طعام: انظر [صفحة الوحوش](page:monsters).
- مع تحدي «{noFood}» يتحول الطعام الذي كان سيوضع على الأرض إلى ذهب.
