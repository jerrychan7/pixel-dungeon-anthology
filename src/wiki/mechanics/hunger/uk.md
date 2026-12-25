<!-- en: 861ac6730dc1 -->

## Як росте голод {#growth}

Кожен герой має показник голоду. Він починається з нуля, кожні {interval} ходів зростає на {gain} і зменшується, коли герой їсть.

| Стадія | Показник | На ході | {rogue} |
|---|---|---|---|
| Голод | {hungry} | {hungryAfter} | {rogue.hungry} |
| Виснаження | {starving} | {starvingAfter} | {rogue.starving} |

Коли це {rogue}, показник зростає лише кожні {rogue.interval} ходів. Таблиця показує хід, на якому новий герой досягає кожної стадії. Перше зростання відбувається на нульовому ході; якщо наїстися до нуля, новий відлік триватиме щонайбільше на один інтервал довше. Поки на тобі ефект «{shadows}» (ти стоїш у світлі рослини «{garden}» і не бачиш ворогів), інтервал становить {shadows.interval} ходів замість {interval} ({rogue}: {shadows.rogue}).

## Що робить кожна стадія {#stages}

**Голод**: повідомлення та значок, і більше нічого.

**Виснаження**:

- Кожні {interval} ходів ({rogue}: {rogue.interval}) із шансом {starve.chance} ти втрачаєш {starve.damage} здоров'я, і це також перериває твою дію. Від голоду можна померти. Єдиний виняток: шкоди немає, поки на тобі ефект «{paralysis}» і лишилося тільки одне очко здоров'я. У середньому це одне очко здоров'я приблизно за {starve.average} ходи (коли це {rogue}, повільніше).
- Здоров'я більше не відновлюється, а відпочинок до повного здоров'я припиняється.
- Бонуси ухиляння та швидкості, які має {freerunner}, зникають.

## Регенерація {#regeneration}

Поки ти не виснажений голодом і здоров'я неповне, ти відновлюєш одне очко здоров'я кожні {regen.interval} ходів. {ringMending} скорочує цей інтервал, а з від'ємним рівнем — подовжує:

| Рівень персня | Ходів на очко здоров'я |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Скільки насичує їжа {#food}

Їжа забирає ходів: {eat.turns}. Таблиця показує, на скільки зменшується показник голоду. Нижче нуля він не опускається; надлишок пропадає. Наприклад, якщо з'їсти предмет «{ration.name}» за показника {meal.before}, лишиться {meal.after}.

| Їжа | Зменшення голоду |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: із шансом {mystery.side} стається щось погане ({burning}, {roots}, {poison} або {slowName}). Якщо м'ясо приготувати чи заморозити, цієї небезпеки немає.
- {carpaccio.name}: із шансом {carpaccio.side} стається щось добре ({invisibility}, {barkskin}, зцілення від негативного стану або відновлення здоров'я).
- Коли це {warrior}, кожна їжа відновлює до {warrior.heal} здоров'я. Коли це {mage}, їжа заряджає палички.

## Що ще змінює голод {#other-changes}

- Випити з колодязя здоров'я: голод падає до нуля.
- Воскреснути, бо спрацював предмет «{ankh}»: голод починається знову з нуля, хоч би що тебе вбило.
- Коли {warlock} отримує досвід (за вбивство або із зілля Досвіду): голод зменшується на {warlock.energy}, а здоров'я відновлюється (на поверсі {warlock.depth} щонайбільше на {warlock.heal}, на глибших поверхах більше).
- Підйом або спуск сходами: голод зростає на {stairs}.
- Видобування темного золота предметом «{pickaxe}»: зростає на {pickaxeCost}.
- Зцілення від руни, яку має {metabolism}: зростає на {metabolismCost}.

Останні три нічого не додають, коли ти вже виснажений голодом, і руна тоді не зцілює.

## {ringSatiety} {#ring-of-satiety}

Кожне зростання дорівнює {gain} мінус рівень персня, а два персні додаються. Наприклад, перстень +{satiety.example} дає зростання на {satiety.exampleGain} щоразу. Перстень із від'ємним рівнем робить тебе голодним швидше. Вищі рівні діють за тим самим правилом. Таблиця стосується всіх героїв, крім випадків, коли це {rogue}.

| Рівень персня | Зростання щоразу | Голод на ході | Виснаження на ході |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Звідки береться їжа {#food-sources}

- Кожен герой починає з одним предметом «{ration.name}».
- На кожному поверсі під час створення з'являється одна порція їжі ({floor.ration} — {ration.name}, {floor.pasty} — {pasty.name}), крім таких поверхів: {floors.none}.
- У коморах і в кімнатах-ямах може бути додаткова їжа.
- У крамницях на поверхах {shops.all} продають предмет «{overpriced.name}», по {shops.rations} штуки в кожній; увесь їхній товар — на [сторінці поверхів](page:floors). {shopFloor21}
- Деякі монстри залишають їжу: див. [сторінку монстрів](page:monsters).
- У випробуванні «{noFood}» їжа, яка мала б лежати на землі, перетворюється на золото.
