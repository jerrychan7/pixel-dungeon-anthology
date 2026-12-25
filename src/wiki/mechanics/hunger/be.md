<!-- en: 861ac6730dc1 -->

## Як расце голад {#growth}

У кожнага героя ёсць значэнне голаду. Яно пачынаецца з нуля, расце на {gain} кожныя {interval} хадоў і памяншаецца, калі герой есць.

| Стадыя | Значэнне | На якім ходзе | {rogue} |
|---|---|---|---|
| Галодны | {hungry} | {hungryAfter} | {rogue.hungry} |
| Знясілены | {starving} | {starvingAfter} | {rogue.starving} |

Калі герой — {rogue}, значэнне расце толькі кожныя {rogue.interval} хадоў. Табліца паказвае, на якім ходзе новы герой дасягае кожнай стадыі. Першы прырост адбываецца на нулявым ходзе; калі вы з'елі столькі, што значэнне стала нулявым, новы адлік займае не больш чым на адзін прамежак даўжэй. Пакуль на вас эфект «{shadows}» (вы стаіце ў святле пакоя «{garden}», і ворагаў не відаць), прамежак складае {shadows.interval} хадоў замест {interval} (персанаж «{rogue}»: {shadows.rogue}).

## Што робіць кожная стадыя {#stages}

**Галодны**: паведамленне і значок, больш нічога.

**Знясілены**:

- Кожныя {interval} хадоў (персанаж «{rogue}»: {rogue.interval}) з шанцам {starve.chance} вы губляеце {starve.damage} здароўя, і гэта таксама перапыняе тое, што вы робіце. Ад голаду можна памерці. Ёсць толькі адно выключэнне: голад не шкодзіць, пакуль на вас эфект «{paralysis}» і засталася толькі адна адзінка здароўя. У сярэднім губляецца адна адзінка здароўя прыкладна за {starve.average} хады (у персанажа «{rogue}» павольней).
- Здароўе больш не аднаўляецца, а адпачынак да поўнага здароўя спыняецца.
- Бонусы да ўхілення і хуткасці падкласа «{freerunner}» знікаюць.

## Аднаўленне здароўя {#regeneration}

Пакуль вы не знясілены і здароўе няпоўнае, вы аднаўляеце адну адзінку здароўя кожныя {regen.interval} хадоў. Прадмет «{ringMending}» скарачае гэты прамежак, а пярсцёнак з адмоўным узроўнем падаўжае:

| Узровень пярсцёнка | Хадоў на адзінку здароўя |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Колькі насычае ежа {#food}

Прыём ежы займае час (хадоў: {eat.turns}). Табліца паказвае, на колькі памяншаецца значэнне голаду. Яно не можа стаць меншым за нуль; лішак прападае. Напрыклад, калі з'есці прадмет «{ration.name}» пры значэнні {meal.before}, застанецца {meal.after}.

| Ежа | Голад памяншаецца на |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: з шанцам {mystery.side} здарыцца нешта дрэннае (эфект «{burning}», «{roots}», «{poison}» або «{slowName}»). Калі прыгатаваць або замарозіць яго, гэтага не будзе.
- {carpaccio.name}: з шанцам {carpaccio.side} здарыцца нешта добрае (эфект «{invisibility}» або «{barkskin}», зняцце шкодных эфектаў або аднаўленне здароўя).
- Персанаж «{warrior}» з кожнай ежай аднаўляе не больш за {warrior.heal} здароўя. Персанаж «{mage}», калі есць, перазараджае палачкі.

## Што яшчэ мяняе голад {#other-changes}

- Калі напіцца з калодзежа здароўя, голад падае да нуля.
- Вяртанне з дапамогай прадмета «{ankh}»: голад зноў пачынаецца з нуля, што б вас ні забіла.
- Калі падклас «{warlock}» атрымлівае досвед (за забойства або ад зелля досведу), голад памяншаецца на {warlock.energy}, а здароўе аднаўляецца (не больш за {warlock.heal} на паверсе {warlock.depth}, на больш глыбокіх паверхах больш).
- Пераход па сходах уверх або ўніз: голад расце на {stairs}.
- Здабыча цёмнага золата, калі прылада — «{pickaxe}»: голад расце на {pickaxeCost}.
- Калі прадмет «{metabolism}» аднаўляе вам здароўе сваёй рунай, голад расце на {metabolismCost}.

Апошнія тры пункты нічога не дадаюць, калі вы ўжо знясілены, і тады руна не аднаўляе здароўя.

## {ringSatiety} {#ring-of-satiety}

Кожны прырост роўны {gain} мінус узровень пярсцёнка, а два пярсцёнкі складваюцца. Напрыклад, з пярсцёнкам +{satiety.example} кожны прырост складае {satiety.exampleGain}. Пярсцёнак з адмоўным узроўнем прымушае галадаць хутчэй. Для вышэйшых узроўняў правіла тое самае. Табліца — для герояў іншых класаў, чым «{rogue}».

| Узровень пярсцёнка | Прырост за раз | Галодны на ходзе | Знясілены на ходзе |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Адкуль бярэцца ежа {#food-sources}

- Кожны герой пачынае з адным прадметам «{ration.name}».
- Пры стварэнні кожнага паверха на ім з'яўляецца адна порцыя ежы ({floor.ration} — {ration.name}, {floor.pasty} — {pasty.name}), акрамя паверхаў {floors.none}.
- У складах і пакоях-ямах можа быць дадатковая ежа.
- Крамы на паверхах {shops.all} прадаюць прадмет «{overpriced.name}», у кожнай па {shops.rations} шт.; усе іх тавары паказаны на [старонцы паверхаў](page:floors). {shopFloor21}
- Некаторыя монстры пакідаюць ежу: гл. [старонку монстраў](page:monsters).
- З выклікам «{noFood}» ежа, якая ляжала б на зямлі, ператвараецца ў золата.
