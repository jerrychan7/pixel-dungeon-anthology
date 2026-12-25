import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Un mostro attacca gli altri mostri che vede; se non ne vede nessuno, se la prende comunque con te.',
    Barkskin: 'Assorbimento in più che svanisce col tempo.',
    Bleeding: 'Perdi salute a ogni turno, sempre meno.',
    Blindness: 'Vedi solo le caselle accanto a te e non puoi leggere pergamene.',
    Burning: 'Subisci danni da fuoco.',
    Charm:
      'Non puoi colpire in mischia chi ti ha ammaliato; le armi da lancio e le bacchette funzionano come al solito.',
    Combo: 'I colpi di un gladiatore in rapida successione infliggono danni extra.',
    Cripple: 'I movimenti sono rallentati.',
    Disguise: "Sembri di un'altra classe. Cambia solo l'aspetto.",
    Frost: 'Sei in un blocco di ghiaccio: non puoi agire.',
    Hunger: 'Hai bisogno di mangiare.',
    Invisibility: 'I mostri non ti vedono.',
    Levitation: 'Fluttui sopra trappole, baratri e acqua.',
    Light: 'Vedi più lontano nei luoghi bui.',
    MindVision: 'Percepisci tutti i mostri del piano.',
    Ooze: 'La melma caustica ti corrode finché non la lavi via.',
    Paralysis: 'Non puoi agire.',
    Poison: 'Perdi salute a ogni turno; più tempo resta, più fa male.',
    Rage: 'Un mostro si precipita verso il rumore e attraversa anche caselle che di solito evita, come le trappole.',
    Roots: 'Non puoi muoverti, ma puoi ancora attaccare.',
    Shadows: 'I mostri non ti vedono e tu vedi solo le caselle accanto a te.',
    Terror: "Un mostro fugge da chi l'ha spaventato.",
    Vertigo:
      'Ogni passo va in una direzione casuale; se da quella parte la strada è bloccata, resti dove sei.',
    Slow: 'Tutto quello che fai richiede più tempo.',
    Health: 'Le erbe ti curano lentamente finché resti sul posto.',
    HerbalArmor: 'Le radici intorno a te assorbono danni finché resti sul posto.',
    Marked: 'Segno per il fuoco sacrificale.',
    DeferedDamage: "Danni trattenuti da un glifo, da scontare un po' alla volta.",
  },
  does: {
    barkskin:
      'Perde un punto di intensità a ogni turno. Con intensità {level}, per esempio, aggiunge fino a {armor} ai danni assorbiti e dura {turns} turni.',
    barkskinFrom:
      "Un guardiano che entra nell'erba alta o su una pianta ottiene un'intensità pari a un terzo della salute massima (arrotondato per difetto); mangiare il {carpaccio} a volte dà un quarto (arrotondato per difetto). Ottenerlo di nuovo lo porta al nuovo valore solo se è più alto; i valori non si sommano.",
    bleeding:
      "A ogni turno l'intensità scende a un valore casuale tra la metà e poco meno di quella attuale, e perdi altrettanta salute.",
    burning:
      'Può distruggere una pergamena nel tuo zaino o cuocere la carne misteriosa, e incendia il terreno infiammabile. Più salute hai perso, più è probabile che si spenga in anticipo; con la salute al massimo non succede mai.',
    charm:
      "Di solito un mostro ammaliato non può attaccare chi l'ha ammaliato, ma alcuni lo fanno lo stesso. Sono elencati alla voce {glyph}.",
    combo:
      'La serie si interrompe se il colpo successivo arriva troppo tardi. La tabella è in questa pagina: {page}',
    cripple: 'Gli attacchi non ne risentono.',
    disguise:
      'Bere di nuovo dal {well} aggiunge {again} turni e cambia il travestimento con un altro, mai quello della tua classe.',
    fury: 'La ottiene solo un berserker, con la salute a {health} o meno.',
    gases:
      'Il gas tossico non fa danni e non puoi ricevere nessuno di questi stati: {list}. Quelli che hai già restano.',
    hunger:
      "La fame viene controllata all'inizio e poi all'intervallo qui sotto. Mentre stai morendo di fame, la salute non si rigenera più e a ogni controllo puoi subire {damage} danni (probabilità: {chance}). L'intervallo è più lungo mentre hai lo stato {shadows}.",
    paralysis:
      'Mentre hai lo stato paralizzato o congelato, la tua evasione è pari a {evasion} di quella normale; un mostro paralizzato non può schivare affatto. I danni possono porre fine alla paralisi: più sono alti rispetto alla tua salute, più è probabile.',
    shadows:
      'Si ottiene stando nella luce del {garden} senza nemici in vista e svanisce {turns} turni dopo che te ne vai. Mentre hai questo stato, la fame avanza più lentamente (tempo moltiplicato per {slower}).',
    slowness:
      'Più turni restano, maggiore è la lentezza; torna verso il normale man mano che lo stato si esaurisce.',
    sniper:
      'La prossima arma lanciata contro il nemico nel mirino richiede {time} del tempo abituale.',
    terror: 'I danni vi pongono fine, tranne se restano ancora {turns} turni o più.',
    weakness: 'Quando inizia, tutte le bacchette restano senza cariche.',
    marked:
      "Morire mentre si ha il segno conta come sacrificio per un fuoco sacrificale presente sul piano. Un mostro conta solo se ti darebbe ancora esperienza. Un eroe segnato passa il segno a tutto ciò che colpisce con un attacco in mischia o con un'arma da lancio, ma non usando una bacchetta.",
    herbalArmor:
      'Se viene dalla pianta, può assorbire danni pari a {share} della tua salute massima. Non ha effetto sui mostri.',
    deferred:
      'Continua finché tutti i danni rimandati non sono stati scontati. I nuovi danni rimandati si aggiungono.',
    amok: 'Come un mostro con lo stato {rage}, attraversa anche caselle che di solito evita, come le trappole.',
    blindness: 'Anche un mostro accecato vede solo le caselle accanto a sé.',
    frost: 'La carne misteriosa nel tuo zaino può diventare carpaccio congelato.',
    levitation:
      'Quando finisce, atterri e attivi quello che hai sotto di te: una trappola scatta e sopra un baratro cadi.',
  },
  value: {
    upTo: 'fino a {turns}',
    ofNormal: '{speed} del normale',
    atLeast: 'almeno {distance} caselle',
    ofMaximum: '{share} della salute massima',
  },
  ends: {
    reload: 'Si perde quando si carica una partita salvata.',
    burningWater: 'Entrare in acqua, tranne se stai fluttuando.',
    burningFrost: 'Essere congelati.',
    anyDamage: 'Subire un danno qualsiasi.',
    fury: 'La salute risale sopra la soglia.',
    invisibility:
      "Con un nemico in vista: un attacco in mischia, usare una bacchetta, leggere una pergamena o il balzo dell'armatura del guerriero. Lanciare oggetti non vi pone fine.",
    ooze: 'Entrare in acqua.',
    roots: 'La levitazione. Chi sta già fluttuando non può ricevere lo stato radicato.',
    shadows: 'Un nemico che entra nella visuale.',
    sniper: "Lanciare un'arma contro un nemico qualsiasi lo consuma.",
    herbalHealing: 'Muoversi o raggiungere la salute massima.',
    herbalArmor: 'Muoversi o esaurire la quantità di danni che può assorbire.',
  },
  ring: 'Accorcia alcuni effetti negativi (fonti segnate con ◆) e può ridurre a un valore casuale più basso i danni di fuoco, veleno, gas tossico, fulmini e della magia di alcuni mostri.',
  ringCursed: 'Un anello con livello negativo non accorcia nulla.',
  stack: {
    adds: 'il tempo si somma',
    replaces: 'sostituisce il vecchio valore',
    larger: 'resta il valore più alto',
  },
  from: {
    always: "L'eroe ce l'ha sempre",
    berserker: 'Berserker che scende a {percent}% di salute o meno',
    gladiator: 'Colpi in mischia del gladiatore',
    sniper: "Colpire con un'arma da lancio come cecchino o mago da battaglia",
    markedHero: 'Ricevere un colpo da un eroe segnato',
    warlock: 'Stregone che guadagna esperienza',
  },
  condition: {
    heroOnly: "solo l'eroe",
    sniperTime: "durata: tempo di attacco abituale dell'arma moltiplicato per {factor}",
  },
  strength: 'intensità',
  damageOf: '{damage} danni con {health} di salute',
  hero: {
    rogue: 'Ladro',
    others: 'Altre classi',
  },
  head: {
    ringDuration: "Durata dell'effetto",
    ringResist: 'Probabilità di resistere ai danni',
    ends: 'Finisce prima',
    immune: 'Immuni',
    level: 'Intensità iniziale',
    total: 'Danno totale',
    average: 'Media',
    healthLeft: 'Salute rimasta',
    goesOut: 'Si spegne a ogni turno',
    hero: 'Eroe',
    hungry: 'Affamato dopo',
    starving: 'Morendo di fame dopo',
    damageTaken: 'Danni subiti',
    breaks: 'Probabilità che finisca',
    left: 'Turni rimasti',
    now: 'Danni in questo turno',
    actionTime: 'Tempo per azione',
    every: 'Controllo ogni',
    food: 'Cibo',
    restores: 'Fame rimandata di',
  },
  rules: {
    title: "Quando un effetto si ripete, e l'{ring}",
    repeat: 'Se una fonte non dice altro, ricevere un effetto che hai già funziona così:',
  },
  food: {
    all: 'tutta',
  },
  hunger: {
    more: 'Altro in questa pagina: {page}',
  },
  fact: {
    damagePerTurn: 'Danni per turno',
    damageDealt: 'Danni inflitti',
    speed: 'Velocità di movimento',
    view: 'Distanza visiva',
    strength: 'Forza',
    restores: 'Salute recuperata ogni volta',
    restoresEvery: 'Cura ogni',
  },
} satisfies WikiTranslation<typeof en>;
