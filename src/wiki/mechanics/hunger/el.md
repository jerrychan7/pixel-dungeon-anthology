<!-- en: 861ac6730dc1 -->

## Πώς μεγαλώνει η πείνα {#growth}

Κάθε ήρωας έχει μια τιμή πείνας. Ξεκινά από το μηδέν, αυξάνεται κατά {gain} κάθε {interval} γύρους και μειώνεται όταν ο ήρωας τρώει.

| Στάδιο | Τιμή | Στον γύρο | {rogue} |
|---|---|---|---|
| Πείνα | {hungry} | {hungryAfter} | {rogue.hungry} |
| Λιμοκτονία | {starving} | {starvingAfter} | {rogue.starving} |

Για την κλάση {rogue} η πείνα αυξάνεται μόνο κάθε {rogue.interval} γύρους. Ο πίνακας δείχνει τον γύρο στον οποίο ένας νέος ήρωας φτάνει σε κάθε στάδιο. Η πρώτη αύξηση γίνεται στον γύρο μηδέν. Αν φας μέχρι να μηδενιστεί η πείνα, η νέα μέτρηση αργεί το πολύ ένα διάστημα παραπάνω. Όσο έχεις την κατάσταση {shadows} (στέκεσαι στο φως από το {garden} χωρίς κανέναν εχθρό στο οπτικό σου πεδίο), το διάστημα είναι {shadows.interval} γύροι αντί για {interval} ({rogue}: {shadows.rogue}).

## Τι κάνει κάθε στάδιο {#stages}

**Πείνα**: ένα μήνυμα και ένα εικονίδιο, τίποτα άλλο.

**Λιμοκτονία**:

- Κάθε {interval} γύρους ({rogue}: {rogue.interval}) υπάρχει πιθανότητα {starve.chance} να χάσεις {starve.damage} ζωή, και αυτό διακόπτει ό,τι κάνεις. Μπορεί να πεθάνεις από την πείνα. Η μοναδική εξαίρεση: δεν σε βλάπτει όσο έχεις την επίδραση {paralysis} και σου μένει μόνο ένας πόντος ζωής. Κατά μέσο όρο χάνεται ένας πόντος ζωής περίπου κάθε {starve.average} γύρους (πιο αργά για την κλάση {rogue}).
- Η ζωή δεν αναπληρώνεται πια, και η ανάπαυση μέχρι να γίνεις καλά σταματά.
- Χάνονται τα μπόνους αποφυγής και ταχύτητας της εξειδίκευσης {freerunner}.

## Αναπλήρωση ζωής {#regeneration}

Όσο δεν λιμοκτονείς και η ζωή σου δεν είναι γεμάτη, ανακτάς έναν πόντο ζωής κάθε {regen.interval} γύρους. Το {ringMending} μικραίνει το διάστημα. Ένα τέτοιο δαχτυλίδι με αρνητικό επίπεδο το μεγαλώνει:

| Επίπεδο δαχτυλιδιού | Γύροι ανά πόντο ζωής |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Τι χορταίνει και πόσο {#food}

Το φαγητό διαρκεί {eat.turns} γύρους. Ο πίνακας δείχνει πόσο πέφτει η τιμή της πείνας. Δεν μπορεί να πέσει κάτω από το μηδέν, το υπόλοιπο πάει χαμένο. Για παράδειγμα, αν φας μια {ration.name} με πείνα {meal.before}, μένει {meal.after}.

| Φαγητό | Μείωση της πείνας |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: πιθανότητα {mystery.side} να συμβεί κάτι κακό ({burning}, {roots}, {poison} ή {slowName}). Το ψήσιμο ή το πάγωμα του κρέατος το εξαλείφει.
- {carpaccio.name}: πιθανότητα {carpaccio.side} να συμβεί κάτι καλό ({invisibility}, {barkskin}, θεραπεία μιας κατάστασης ή ανάκτηση ζωής).
- Η κλάση {warrior} ανακτά με κάθε γεύμα έως και {warrior.heal} πόντους ζωής. Η κλάση {mage} επαναφορτίζει τα ραβδιά όταν τρώει.

## Άλλα πράγματα που αλλάζουν την πείνα {#other-changes}

- Αν πιεις από ένα πηγάδι της ζωής: η πείνα πέφτει στο μηδέν.
- Αν επιστρέψεις στη ζωή με το {ankh}: η πείνα ξεκινά ξανά από το μηδέν, ό,τι κι αν σε σκότωσε.
- Όταν η εξειδίκευση {warlock} κερδίζει εμπειρία (από σκοτωμό ή από φίλτρο εμπειρίας): η πείνα πέφτει κατά {warlock.energy} και αναπληρώνεται ζωή (έως {warlock.heal} στον όροφο {warlock.depth}, περισσότερη σε βαθύτερους ορόφους).
- Αν ανέβεις ή κατέβεις σκάλα: η πείνα αυξάνεται κατά {stairs}.
- Εξόρυξη σκοτεινού χρυσού με την {pickaxe}: αυξάνεται κατά {pickaxeCost}.
- Όταν η {metabolism} σε θεραπεύει με τον γλύφο της: αυξάνεται κατά {metabolismCost}.

Τα τρία τελευταία δεν προσθέτουν τίποτα όταν ήδη λιμοκτονείς, και τότε ο γλύφος δεν θεραπεύει.

## {ringSatiety} {#ring-of-satiety}

Κάθε αύξηση είναι {gain} μείον το επίπεδο του δαχτυλιδιού, και δύο δαχτυλίδια αθροίζονται. Για παράδειγμα, με ένα δαχτυλίδι +{satiety.example} κάθε αύξηση είναι {satiety.exampleGain}. Ένα δαχτυλίδι με αρνητικό επίπεδο σε κάνει να πεινάς πιο γρήγορα. Τα υψηλότερα επίπεδα ακολουθούν τον ίδιο κανόνα. Ο πίνακας αφορά τους ήρωες εκτός από την κλάση {rogue}.

| Επίπεδο δαχτυλιδιού | Κάθε αύξηση | Πείνα στον γύρο | Λιμοκτονία στον γύρο |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Από πού έρχεται το φαγητό {#food-sources}

- Κάθε ήρωας ξεκινά με μία {ration.name}.
- Σε κάθε όροφο τοποθετείται ένα φαγητό όταν δημιουργείται ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), εκτός από τους ορόφους: {floors.none}.
- Οι αποθήκες και τα δωμάτια του λάκκου μπορεί να έχουν και άλλο φαγητό.
- Τα καταστήματα στους ορόφους {shops.all} πουλούν το είδος {overpriced.name}, {shops.rations} τεμάχια το καθένα. Όλα τα εμπορεύματά τους βρίσκονται στη [σελίδα των ορόφων](page:floors). {shopFloor21}
- Μερικά τέρατα αφήνουν φαγητό: δες τη [σελίδα των τεράτων](page:monsters).
- Στην πρόκληση «{noFood}», το φαγητό που θα βρισκόταν στο πάτωμα γίνεται χρυσός.
