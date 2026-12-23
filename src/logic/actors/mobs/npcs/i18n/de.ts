// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'goldene Biene',
    desc: 'Trotz ihrer geringen Größe beschützen goldene Bienen ihren Herrn erbittert. Sie leben allerdings nicht lange.',
  },
  Blacksmith: {
    name: 'Trollschmied',
    gold1:
      'Hey Mensch! Willst du dich nützlich machen? Nimm diese Spitzhacke und baue etwas _Dunkelgold-Erz_ für mich ab, _15 Stück_ sollten genügen. Was willst du? Wie ich dich bezahle? Du gieriger...\nOkay, okay, ich habe kein Geld um dich zu bezahlen, aber ich kann etwas für dich schmieden. Du kannst dich glücklich schätzen, ich bin der einzige Schmied in der Gegend.',
    blood1:
      'Hey Mensch! Willst du dich nützlich machen? Nimm diese Spitzhacke und _töte eine Fledermaus_ damit, ich brauche ihr Blut an der Spitze.  Was willst du? Wie ich dich bezahle? Du gieriger...\nOkay, okay, ich habe kein Geld um dich zu bezahlen, aber ich kann etwas für dich schmieden. Du kannst dich glücklich schätzen, ich bin der einzige Schmied in der Gegend.',
    noPickaxe: 'Ist dat´ dein Ernst? Wo ist meine Spitzhacke?!',
    gold2: 'Dunkelgold-Erz. 15 Stück. Ernsthaft, ist das so schwer?',
    blood2: 'Ich sagte ich brauche Fledermausblut auf der Spitzhacke. Hopp, hopp!',
    completed: 'Oh, du bist zurückgekommen... Besser spät als nie.',
    getLost: 'Ich bin beschäftigt. Zisch ab!',
    looksBetter: '{item} schaut nun besser aus',
    differentItems: 'Wähle 2 verschiedene Gegenstände aus, nicht zweimal den Selben!',
    sameType: 'Wähle 2 Gegenstände derselben Art aus!',
    identify: 'Ich muss wissen, womit ich arbeite. Identifiziere sie erst!',
    cursed: 'Ich arbeite nicht mit verfluchten Gegenständen!',
    junk: 'Das ist Müll, die Qualität ist zu schlecht!',
    cannotReforge: 'Ich kann diese Gegenstände nicht wiederverwerten!',
    desc: 'Dieser Trollschmied sieht so aus wie alle Trolle auch: Er ist groß und dürr, und seine Haut gleicht Stein, in beidem: Farbe und Beschaffenheit. Der Trollschmied arbeitet mit unproportional kleinen Werkzeugen.',
  },
  Ghost: {
    name: 'Trauriger Geist',
    defenseVerb: 'ausgewichen',
    desc: 'Der Geist ist kaum sichtbar. Er sieht wie ein formloser, schwächlicher Lichtfleck mit einem trauernden Gesicht aus.',
    rose1:
      'Hallo Abenteurer... Einst war ich wie du - stark und selbstbewusst... Und nun bin ich tot... Aber ich kann diesen Platz nicht verlassen... nicht bevor ich meine _Vertrocknete Rose_ wieder habe... Es ist sehr wichtig für mich... Einige Monster haben sie von meinem Körper gestohlen...',
    rose2: 'Bitte... Hilf mir... _Finde die Rose_...',
    rose3:
      'Ja! Ja!!! Das ist es! Bitte gebe es mir! Und du kannst einen dieser beiden Gegenstände nehmen, vielleicht werden sie dir noch von nutzen sein...',
    rat1: 'Hallo Abenteurer... Einst war ich wie du - stark und selbstbewusst... Und nun bin ich tot... Aber ich kann diesen Platz nicht verlassen... Nicht bevor ich mich gerächt habe... Erlege die _verfaulende Ratte_, die mir das Leben genommen hat...',
    rat2: 'Bitte... Hilf mir... _Erschlage die Abscheulichkeit_...',
    rat3: 'Ja! Diese scheußliche Kreatur ist tot und nun kann ich endlich ruhen... Bitte nehme zum Dank einen dieser Gegenstände, vielleicht werden sie dir später von nutzen sein...',
    curse1:
      'Hallo Abenteurer... Einst war ich wie du – stark und selbstbewusst... Und nun bin ich tot... Aber ich kann diesen Ort nicht verlassen, denn ein schrecklicher Fluch bindet mich... Bitte... Hilf mir... _Vernichte den Fluch_...',
    curse2:
      'Danke, {hero}! Der Fluch ist gebrochen und ich kann endlich ruhen... Bitte nimm einen dieser Gegenstände, vielleicht sind sie dir auf deiner Reise von Nutzen...',
    yes: 'Ja, ich tue es für dich',
    no: 'Nein, ich kann dir nicht helfen',
    weapon: 'Waffe des Geists',
    armor: 'Rüstung des Geists',
    farewell: 'Auf Wiedersehen, Abenteurer!',
  },
  Imp: {
    name: 'Ehrgeiziger Wicht',
    defenseVerb: 'ausgewichen',
    desc: 'Kobolde sind niedrige Dämonen. Sie sind weder bekannt wegen ihrer Stärke oder ihrem magischen Talent, aber sie sind recht intelligent und gesellig. Viele Kobolde bevorzugen es unter Nicht-Dämonen zu leben.',
    golems1:
      'Bist du ein Abenteurer? Ich liebe Abenteurer! Auf sie ist immer Verlass, wenn etwas getötet werden muss. Hab ich recht? Gegen Belohnung, versteht sich ;)\nIn meinem Fall sind es _Golems_, die getötet werden müssen. Weißt du, ich will hier ein kleines Geschäft aufmachen, aber diese dummen Golems sind schlecht fürs Geschäft! Mit wandelnden Granitbrocken lässt sich sehr schlecht verhandeln, verdammt! Also bitte töte... sagen wir _6 von ihnen_, und die Belohnung gehört dir.',
    monks1:
      'Bist du ein Abenteurer ? Ich mag Abenteurer. Du kannst dich immer auf sie verlassen wenn etwas getötet werden muss. Hab ich recht ? Natürlich nur für eine Belohnung ;)\nIn. In meinem Fall sind es _Mönche_ die getötet werden müssen. Wie du siehst bau ich mir hier gerade ein kleines Geschäft auf, aber diese Mönche kaufen nie etwas und verschrecken nur andere Kunden. Also ... könntest du _ 8 von denen_ töten, dann bekommst du eine Belohnung.',
    golems2: 'Wie läuft die Golemjagd ?',
    monks2:
      'Oh, du lebst noch. Ich wusste doch das dein Kung-Fu besser ist als ihres :) Aber vergiss nicht, dir die Mönch-Abzeichen zu holen.',
    cya: 'Bis bald, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'Oh ja! Du bist mein Held!\nBezüglich deiner Belohnung, ich hab zwar gerade kein Geld bei mir, aber ich habe etwas viel besseres für dich. Dieser Ring ist mein Familienerbstück: Mein Großvater hat ihn vom Finger eines toten Paladins abgestreift.',
    reward: 'Nimm den Ring',
  },
  ImpShopkeeper: {
    greetings: 'Hallo, Freund!',
    name: 'Ehrgeiziger Wicht',
    desc: 'Kobolde sind niedere Dämonen. Sie sind weder bekannt wegen ihrer Stärke, noch wegen ihres magischen Talents. Dennoch sind sie recht intelligent und gesellig. Viele Kobolde bevorzugen es unter Nicht-Dämonen zu leben und mit ihnen Geschäfte zu machen.',
  },
  MirrorImage: {
    name: 'Spiegelbild',
    desc: 'Diese Illusion kommt nahe an dich heran, ist jedoch ein bisschen blasser und flackert ein wenig.',
  },
  RatKing: {
    name: 'König der Ratten',
    notSleeping: 'Ich schlafe nicht!',
    nonsense:
      'Was ist? Ich habe keine Zeit für deinen Unsinn. Mein Königreich regiert sich nicht von alleine!',
    desc: 'Diese Ratte ist ein wenig größer als andere Beutelratten und sie trägt eine kleine Krone auf ihrem Kopf.',
  },
  Shopkeeper: {
    name: 'Händler',
    desc: 'Dieser stämmige Typ würde von seinem Erscheinungsbild her eher ins Handelsviertel einer größeren Stadt passen als in ein Dungeon. Seine Preise erklären aber, warum er den Handel hier bevorzugt.',
  },
  Wandmaker: {
    name: 'Alter Stabmacher',
    defenseVerb: 'absorbiert',
    desc: 'Dieser alte aber kräftige Gentleman schaut leicht verstört aus. Er wird durch ein magisches Schild beschützt.',
    message:
      'Oh, wie ich sehe, warst du erfolgreich! Ich hoffe doch, dass dir das nicht viel Ärger gebracht hat. Aber ich halte mein versprechen: Du kannst einen meiner hoch qualitativen Zauberstäbe haben.',
    battle: 'Kampf-Zauberstab',
    nonBattle: 'Kampffremder Stab',
    farewell: 'Möge dir das Glück bei deinem Abenteuer hold sein, {hero}!',
    berry1:
      'Oh was für eine angenehme Überraschung eine so anständige Person an so einem Ort zu treffen. Ich bin hier weil ich eine seltene Zutat suche: einen _Faulbeerensamen_. Da ich mich der Kunst des Zaubern bediene, kann ich mich zwar gegen die Monster verteidigen, würde mich aber ganz schnell verlaufen. Das ist echt beschämend. Vielleicht könntest du mir ja helfen. Ich würde liebend gerne diesen Dienst mit meinem besten Zauberstab vergüten.',
    berry2:
      'Hattest du Glück mit dem _Faulbeere-Samen_, {hero}? Nein? Keine Sorge, ich habe es nicht eilig.',
    dust1:
      'Oh was für eine angenehme Überraschung eine so anständige Person in so einem Dungeon zu treffen. Ich bin hier weil ich eine seltene Zutat suche _Leichenstaub_. Meistens bei Überresten von Skeletten auffindbar von denen es hier eine Menge gibt. Da ich mich der Kunst des Zaubern bediene, kann ich mich zwar gegen die Monster verteidigen, würde mich aber ganz schnell verlaufen. Das ist echt beschämend. Vielleicht könntest du mir ja helfen. Ich würde liebend gerne diesen Dienst mit meinem besten Zauberstab vergüten.',
    dust2:
      'Hattest du Glück mit dem _Leichenstaub_, {hero}? Knochenhaufen sind die naheliegendsten Orte zum Suchen.',
    fish1:
      'Oh, was für eine angenehme Überraschung, an so einem Ort eine anständige Person zu treffen! Ich bin wegen einer seltenen Zutat hier: einem _Phantomfisch_. Man kann ihn mit bloßen Händen fangen, aber im Wasser ist er sehr schwer zu erkennen. Als Magiebegabter kann ich mich gut gegen die hiesigen Monster wehren, aber ich verlaufe mich im Nu, wie peinlich. Vielleicht könntest du mir helfen? Ich würde deinen Dienst gern mit einem meiner besten Zauberstäbe vergüten.',
    fish2:
      'Hattest du Glück mit dem _Phantomfisch_, {hero}? Such ihn doch in einem der Becken hier.',
  },
} satisfies Translation<typeof en, 'de'>;
