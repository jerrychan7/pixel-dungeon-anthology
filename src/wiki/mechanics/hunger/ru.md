<!-- en: 861ac6730dc1 -->

## Как растёт голод {#growth}

У каждого героя есть показатель голода. Он начинается с нуля, растёт на {gain} каждые {interval} ходов и уменьшается, когда герой ест.

| Стадия | Показатель | На ходу | {rogue} |
|---|---|---|---|
| Голод | {hungry} | {hungryAfter} | {rogue.hungry} |
| Истощение | {starving} | {starvingAfter} | {rogue.starving} |

Если герой — {rogue}, голод растёт только раз в {rogue.interval} ходов. В таблице указан ход, на котором новый герой доходит до каждой стадии. Первый рост происходит на нулевом ходу; если показатель голода после еды упал до нуля, новый отсчёт занимает не более чем на один интервал дольше. Пока действует эффект «{shadows}» (герой стоит на свету в комнате «{garden}», а врагов в поле зрения нет), интервал равен {shadows.interval} ходов вместо {interval} ({rogue}: {shadows.rogue}).

## Что даёт каждая стадия {#stages}

**Голод**: только сообщение и значок, больше ничего.

**Истощение**:

- Каждые {interval} ходов ({rogue}: {rogue.interval}) с шансом {starve.chance} отнимается здоровье: {starve.damage}. Это также прерывает твоё действие. От голода можно умереть. Единственное исключение: урона нет, пока действует эффект «{paralysis}» и осталась только одна единица здоровья. В среднем теряется одна единица здоровья примерно за {starve.average} хода (если герой — {rogue}, то медленнее).
- Здоровье больше не восстанавливается, а отдых до полного здоровья прерывается.
- {freerunner} теряет прибавки к уклонению и скорости.

## Регенерация {#regeneration}

Пока нет истощения и здоровье неполное, ты восстанавливаешь одну единицу здоровья каждые {regen.interval} ходов. {ringMending} сокращает этот интервал, а с отрицательным уровнем удлиняет его:

| Уровень кольца | Ходов на единицу здоровья |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Сколько насыщает еда {#food}

Еда занимает ходов: {eat.turns}. В таблице указано, насколько уменьшается показатель голода. Ниже нуля он не опускается, излишек пропадает. Например, если съесть {ration.name} при показателе {meal.before}, останется {meal.after}.

| Еда | Уменьшение голода |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name} с шансом {mystery.side} приносит что-то плохое (эффект: «{burning}», «{roots}», «{poison}» или «{slowName}»). Если мясо поджарить или заморозить, этого не будет.
- {carpaccio.name} с шансом {carpaccio.side} приносит что-то хорошее (эффект «{invisibility}» или «{barkskin}», снятие вредного эффекта или лечение).
- {warrior} восстанавливает при каждой еде до {warrior.heal} здоровья. {mage} перезаряжает палочки, когда ест.

## Что ещё меняет голод {#other-changes}

- Если выпить из источника здоровья, показатель голода падает до нуля.
- После воскрешения с помощью предмета {ankh} голод начинается с нуля, что бы тебя ни убило.
- Когда {warlock} получает опыт (за убийство или от зелья опыта), голод уменьшается на {warlock.energy} и восстанавливается здоровье (на этаже {warlock.depth} до {warlock.heal}, на более глубоких этажах больше).
- Подъём или спуск по лестнице: голод растёт на {stairs}.
- Добыча тёмного золота с предметом {pickaxe}: голод растёт на {pickaxeCost}.
- Когда {metabolism} лечит тебя своей руной, голод растёт на {metabolismCost}.

Последние три пункта ничего не прибавляют, когда уже наступило истощение, и руна тогда не лечит.

## {ringSatiety} {#ring-of-satiety}

Каждый рост равен {gain} минус уровень кольца, а два кольца складываются. Например, +{satiety.example} кольцо даёт рост {satiety.exampleGain} за раз. Кольцо с отрицательным уровнем заставляет голодать быстрее. Для более высоких уровней действует то же правило. Таблица относится к героям всех классов, кроме такого: {rogue}.

| Уровень кольца | Рост за раз | Голод на ходу | Истощение на ходу |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Откуда берётся еда {#food-sources}

- Каждый герой начинает с одним предметом: {ration.name}.
- При создании на каждом этаже появляется одна порция еды ({floor.ration} — {ration.name}, {floor.pasty} — {pasty.name}), кроме этажей: {floors.none}.
- В кладовых и комнатах-ямах еды может быть больше.
- {overpriced.name} продаётся в магазинах на этажах {shops.all}, по {shops.rations} штуки в каждом; все товары магазинов указаны на [странице этажей](page:floors). {shopFloor21}
- Некоторые монстры роняют еду: смотри [страницу монстров](page:monsters).
- В испытании «{noFood}» еда, которая лежала бы на полу, превращается в золото.
