<!-- en: 861ac6730dc1 -->
## איך הרעב גדל {#growth}

לכל גיבור יש ערך רעב. הוא מתחיל באפס, עולה ב־{gain} בכל {interval} תורות ויורד כשהגיבור אוכל.

| שלב | ערך | בתור | {rogue} |
|---|---|---|---|
| רעב | {hungry} | {hungryAfter} | {rogue.hungry} |
| מורעב | {starving} | {starvingAfter} | {rogue.starving} |

אצל {rogue} הערך עולה רק בכל {rogue.interval} תורות. הטבלה מראה באיזה תור גיבור חדש מגיע לכל שלב. העלייה הראשונה היא בתור אפס; כשהספירה מתחילה שוב אחרי אכילה שהורידה את הערך לאפס, זה נמשך לכל היותר מרווח אחד נוסף. בזמן שההשפעה {shadows} פועלת עליך (עמידה באור של {garden} בלי אויב בשדה הראייה), המרווח הוא {shadows.interval} תורות במקום {interval} ({rogue}: {shadows.rogue}).

## ההשפעה של כל שלב {#stages}

**רעב**: הודעה וסמל, ותו לא.

**מורעב**:

- בכל {interval} תורות ({rogue}: {rogue.interval}) יש סיכוי של {starve.chance} לאבד בריאות ({starve.damage}), וזה גם קוטע את הפעולה שבאמצעה. אפשר למות מרעב. יש רק מקרה יוצא אחד: הרעב לא פוגע בזמן שההשפעה {paralysis} פועלת עליך ונשארה לך נקודת בריאות אחת בלבד. בממוצע זו נקודת בריאות אחת בכל {starve.average} תורות בערך (אצל {rogue} לאט יותר).
- הבריאות כבר לא מתחדשת, ומנוחה עד להחלמה נפסקת.
- תוספות ההתחמקות והמהירות של {freerunner} אובדות.

## התחדשות {#regeneration}

כל עוד לא במצב מורעב והבריאות לא מלאה, נקודת בריאות אחת חוזרת בכל {regen.interval} תורות. {ringMending} מקצרת את המרווח; טבעת ברמה שלילית מאריכה אותו:

| רמת הטבעת | תורות לנקודת בריאות |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## כמה כל מזון משביע {#food}

אכילה אורכת {eat.turns} תורות. הטבלה מראה בכמה יורד ערך הרעב. הוא לא יכול לרדת מתחת לאפס; העודף מתבזבז. לדוגמה, אכילת {ration.name} כשהערך הוא {meal.before} משאירה {meal.after}.

| מזון | ירידה ברעב |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: יש סיכוי של {mystery.side} שיקרה משהו רע (אחת ההשפעות {burning}, {roots}, {poison} או {slowName}). בישול או הקפאה מבטלים את זה.
- {carpaccio.name}: יש סיכוי של {carpaccio.side} שיקרה משהו טוב (ההשפעה {invisibility}, ההשפעה {barkskin}, ריפוי ממצב שלילי או שחזור בריאות).
- בכל ארוחה {warrior} משחזר עד {warrior.heal} נקודות בריאות. אצל {mage} אכילה טוענת את השרביטים.

## דברים נוספים שמשנים את הרעב {#other-changes}

- שתייה מבאר הבריאות: ערך הרעב יורד לאפס.
- חזרה לחיים בעזרת {ankh}: הרעב מתחיל שוב מאפס, בלי קשר לסיבת המוות.
- {warlock} שמקבל ניסיון (מהריגה או משיקוי ניסיון): הרעב יורד ב־{warlock.energy} והבריאות משתקמת (עד {warlock.heal} בקומה {warlock.depth}, ויותר בקומות עמוקות יותר).
- עלייה או ירידה במדרגות: הרעב עולה ב־{stairs}.
- כריית עפרת זהב אפלה בעזרת {pickaxe}: הרעב עולה ב־{pickaxeCost}.
- ריפוי באמצעות החריטה של {metabolism}: הרעב עולה ב־{metabolismCost}.

שלושת האחרונים לא מוסיפים כלום כשהגיבור כבר מורעב, ואז החריטה גם לא מרפאת.

## {ringSatiety} {#ring-of-satiety}

כל עלייה היא {gain} פחות רמת הטבעת, ושתי טבעות מצטברות. לדוגמה, טבעת ⁦+{satiety.example}⁩ הופכת כל עלייה ל־{satiety.exampleGain}. טבעת ברמה שלילית מגבירה את קצב הרעב. רמות גבוהות יותר פועלות לפי אותו כלל. הטבלה מתאימה לגיבורים שאינם {rogue}.

| רמת הטבעת | עלייה בכל פעם | רעב בתור | מורעב בתור |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## מאיפה מגיע המזון {#food-sources}

- כל גיבור מתחיל עם {ration.name} אחת.
- בכל קומה נוצר פריט מזון אחד כשהיא נבנית ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), חוץ מהקומות האלה: {floors.none}.
- במחסנים ובחדרי בור עשוי להיות מזון נוסף.
- בחנויות שבקומות {shops.all} מוכרים {overpriced.name}, {shops.rations} בכל חנות; כל הסחורה שלהן מופיעה ב[דף הקומות](page:floors). {shopFloor21}
- יש מפלצות שמפילות מזון: פרטים ב[דף המפלצות](page:monsters).
- כשהאתגר "{noFood}" פעיל, מזון שהיה אמור להיות מונח על הרצפה הופך לזהב.
