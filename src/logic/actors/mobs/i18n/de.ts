// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Du hörst wie etwas in der Ferne stirbt',
    description: 'Richtige Beschreibung folgt!',
    yell: '{name}: „{line}“ ',
    exp: '{exp} EP',
  },
  Sleeping: {
    status: '{name}: schläft',
  },
  Wandering: {
    status: '{name}: läuft herum',
  },
  Hunting: {
    status: '{name}: jagt',
  },
  Fleeing: {
    status: '{name}: flüchtet',
  },
  Passive: {
    status: '{name}: wartet ab',
  },
  Acidic: {
    name: 'ätzender Skorpion',
  },
  Albino: {
    name: 'Albinoratte',
  },
  Bandit: {
    name: 'verrückter Bandit',
  },
  Bat: {
    name: 'Vampirfledermaus',
    defenseVerb: 'ausgewichen',
    desc: 'Diese flinken und zähen Fledermäuse können sogar deutlich größere Gegner besiegen, in dem sie mit jedem erfolgreichen Angriff ihre eigene Gesundheit wieder herstellen.',
  },
  Brute: {
    name: 'Gnoll-Grobian',
    desc: 'Schläger sind die größten, stärksten und zähesten unter den Gnollen. Wenn sie ernsthaft verletzt sind, fallen sie in einen Berserkerzustand und fügen ihren Feinden sogar noch mehr Schaden zu.',
    enraged: '{name} bekommt einen Wutanfall!',
    enragedStatus: 'rasend',
  },
  Crab: {
    name: 'Kanalkrabbe',
    defenseVerb: 'pariert',
    desc: 'Diese riesigen Krabben stehen in den Abwasserkanälen an der Spitze der Nahrungskette. Sie sind extrem schnell und ihr dicker Panzer kann selbst schwere Schläge aushalten.',
  },
  CursePersonification: {
    name: 'Verkörperung des Fluchs',
    desc: 'Dieses Wesen ähnelt dem traurigen Geist, doch Dunkelheit umwirbelt es. Sein Gesicht trägt einen Ausdruck der Verzweiflung.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Diese Maschine wurde vor vielen Jahrhunderten von den Zwergen erschaffen. Die Zwerge begannen damit, ihre Maschinen durch Golems, Elementare und sogar Dämonen zu ersetzen. Dies führte möglicherweise zum Niedergang ihrer Zivilisation. Die DM-300 und andere Maschinen wurden üblicherweise für Bau- und Minenarbeiten genutzt, manchmal auch zur Stadtverteidigung.',
    otherName: 'DM-350',
    repairs: 'Der DM-300 repariert sich selbst!',
    missionFailed: 'Mission gescheitert. Herunterfahren eingeleitet.',
    unauthorised: 'Unbefugtes Personal entdeckt.',
  },
  Elemental: {
    name: 'Feuerelementar',
    desc: 'Umherziehende Feuerelementare sind ein Nebenprodukt von mächtigeren Beschwörungen. Ihre chaotische Natur macht es selbst den mächtigsten Dämonologen nahezu unmöglich, sie zu kontrollieren.',
  },
  Eye: {
    name: 'Übles Auge',
    desc: 'Ein anderer Name dieses Dämons ist "Kugel des Hasses". Wenn er einen Feind erblickt, benutzt er seinen Todesblick ohne Rücksicht auf Verbündete in der Nähe und verwundet diese dabei oft.',
    deathgaze: '{name}: Der Todesblick hat dich getötet...',
  },
  FetidRat: {
    name: 'verfaulende Ratte',
    defenseVerb: 'ausgewichen',
    desc: 'Diese Beutelratte ist viel größer als normal. Sie wird von einer fauligen Aura umgeben.',
  },
  Gnoll: {
    name: 'Gnoll-Späher',
    desc: 'Gnolle sind Hyänen-ähnliche Humanoide. Sie hausen in der Kanalisation dieses Dungeons und wagen sich manchmal hinauf an die Oberfläche, um diese zu überfallen. Gnoll-Späher sind normale Mitglieder ihres Stammes, sie sind nicht so stark wie Rohlinge und nicht so intelligent wie Schamanen.',
  },
  Golem: {
    name: 'Golem',
    defenseVerb: 'geblockt',
    desc: 'Die Zwerge versuchten, ihr technisches Wissen mit ihrer neu gewonnen Kraft der elementaren Beschwörung zu kombinieren. Sie nutzen Erdelementare, um ihre mechanischen Golemkörper zu "beseelen" welche als besonders einfach zu kontrollieren galten. Allerdings konnte schon der kleinste Fehler im Bindungsritual eine Katastrophe herbeiführen.',
  },
  Goo: {
    name: 'Schleim',
    desc: 'Über den Schleim ist wenig bekannt. Gut möglich, dass er nicht einmal ein Lebewesen ist, sondern eher eine Anhäufung von Stoffen aus der Kanalisation, die Ansätze eines freien Willens entwickelt hat.',
    spawnName: 'Schleimbrut',
    pumping: 'Der Schleim bläht sich auf!',
    glurp: 'glupp.... glupp...',
    glurpGlurp: 'GLUCK-GLUCK!',
  },
  King: {
    name: 'Zwergenkönig',
    defenseVerb: 'pariert',
    desc: 'Der letzte König der Zwerge war für sein tiefes Verständnis der Vorgänge von Leben und Tod bekannt. Er überredete Mitglieder seines Hofes zu einem Ritual, das ihnen ewige Jugend verleihen sollte. Am Ende war er der Einzige, der sie bekam – und eine Armee von Untoten als Zugabe.',
    otherName: 'untoter Zwergenkönig',
    cannotKill: 'Du kannst mich nicht töten, {hero}... ich bin... unsterblich...',
    arise: 'Erhebt euch, Sklaven!',
    howDare: 'Wie kannst du es wagen!',
  },
  Undead: {
    name: 'Untoter Zwerg',
    defenseVerb: 'geblockt',
    desc: 'Diese untoten Zwerge, erschaffen durch den Willen des Zwergenkönigs, waren einst Mitglieder seines Rates. Sie sehen aus wie Skelette mit einer beeindruckenden Gesichtsbehaarung.',
  },
  Mimic: {
    name: 'Mimik',
    desc: 'Mimiks sind magische Wesen, die jede beliebige Gestalt annehmen können. In Verliesen wählen sie fast immer die Gestalt einer Schatztruhe, weil sie wissen, wie man Abenteurer anlockt.',
  },
  Monk: {
    name: 'Zwergenmönch',
    defenseVerb: 'pariert',
    desc: 'Diese Mönche sind Fanatiker, die sich dem Schutz der Geheimnisse ihrer Stadt vor allen Fremden verschrieben haben. Sie benutzen keine Rüstung oder Waffen und verlassen sich ausschließlich auf die Kunst des unbewaffneten Kampfes.',
    disarm: '{name} hat dich entwaffnet. Aus deiner Hand geschlagen: {weapon}!',
  },
  Piranha: {
    name: 'Riesenpiranha',
    desc: 'Diese fleischfressenden Fische sind keine natürlichen Bewohner der Untergrundbecken. Sie wurden extra dafür gezüchtet, überschwemmte Schatzgewölbe zu bewachen.',
  },
  Rat: {
    name: 'Beutelratte',
    desc: 'Beutelratten sind aggressive, aber eher schwache Bewohner der Abwasserkanäle. Sie werden nur in großer Zahl gefährlich.',
  },
  Scorpio: {
    name: 'Skorpion',
    desc: 'Diese riesigen, spinnenartigen dämonischen Wesen vermeiden Nahkampf mit allen Mitteln. Sie verschießen aus großer Entfernung gezackte Dornen, die ihre Opfer lähmen.',
  },
  Senior: {
    name: 'Ältesten-Mönch',
  },
  Shaman: {
    name: 'Gnoll-Schamane',
    desc: 'Die intelligentesten Gnolle können schamanische Magie meistern. Gnoll-Schamanen bevorzugen Kampfzauber um ihre fehlende Stärke auszugleichen. Sie zögern nicht, sie auf jeden anzuwenden der ihre Stellung im Stamm anzweifelt.',
    lightning: '{name}: Der Blitzschlag hat dich getötet...',
  },
  Shielded: {
    name: 'Schildschläger',
    defenseVerb: 'geblockt',
  },
  Skeleton: {
    name: 'Skelett',
    defenseVerb: 'geblockt',
    desc: 'Skelette bestehen aus den Knochen unglücklicher Abenteurer und Bewohner des Dungeons, belebt durch Einflüsse dunkler Magie aus den tieferen Ebenen. Wenn sie genug Schaden genommen haben, lösen sie sich in einer Knochenexplosion auf.',
    explosion: 'Du wurdest durch eine Knochenexplosion getötet...',
  },
  Spinner: {
    name: 'Höhlenspinner',
    desc: 'Diese grünliche, ängstliche Höhlenspinne versucht es, direkten Kampf zu vermeiden, bevorzugt es in einiger Entfernung zu warten, während ihre Opfer, eingewickelt in ihr klebriges Spinnennetz, langsam an ihrem giftigen Biss sterben.',
  },
  Statue: {
    name: 'belebte Statue',
    desc: 'Man könnte meinen, es sei nur eine weitere hässliche Statue in diesem Dungeon, doch ihre rot glühenden Augen verraten sie. Die Statue selbst ist aus Stein, aber die Waffe, die sie führt, sieht echt aus: _{weapon}_.',
  },
  Succubus: {
    name: 'Succubus',
    desc: 'Die Succubus, eine verführerische Dämonin (auf eine gothische Art), benutzt ihren Zauber um den Helden zu betören. Durch diesen Zauber kann der Held nicht angreifen, bis der Zauber aufhört.',
  },
  Swarm: {
    name: 'Fliegenschwarm',
    defenseVerb: 'ausgewichen',
    desc: 'Der tödliche Fliegenschwarm summt verärgert. Jeder nicht-magische Angriff wird ihn in zwei kleinere aber genau so gefährliche Schwärme teilen.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengus sind Mitglieder eines alten Attentäterclans, der ebenfalls Tengu heißt. Diese Attentäter sind für den ausgiebigen Einsatz von Wurfsternen und Fallen bekannt.',
    otherName: 'Erinnerung an Tengu',
    freeAtLast: 'Endlich frei...',
    gotcha: "Hab' ich dich, {hero}!",
  },
  Thief: {
    name: 'verrückter Dieb',
    desc: 'Die tieferen Ebenen des Dungeons waren schon immer ein Versteck für Verbrecher aller Art. Nicht alle konnten während ihres langen Aufenthalts fern vom Tageslicht einen klaren Verstand bewahren. Längst haben diese verrückten Diebe und Banditen vergessen, wer sie sind und warum sie stehlen.',
    stole: '{name} hat dich bestohlen: {item}!',
    carries: '\n\n{name} trägt etwas bei sich: _{item}_. Offensichtlich gestohlen.',
  },
  Warlock: {
    name: 'Zwergenhexer',
    desc: 'Als sich das Interesse der Zwerge von der Technik den arkanen Künsten zuwandte, kamen in der Stadt die Hexenmeister an die Macht. Sie begannen mit Elementarmagie, gingen aber bald zu Dämonologie und Nekromantie über.',
    shadowBolt: '{name}: Der Schattenblitz hat dich getötet...',
  },
  Wraith: {
    name: 'Spuk',
    defenseVerb: 'ausgewichen',
    desc: 'Ein Spuk ist das rachsüchtige Gespenst eines Sünders, dessen Grabstätte gestört wurde. Da es ein ätherisches Wesen ist, ist es sehr schwer, es mit gewöhnlichen Waffen zu treffen.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'Echo von Yog-Dzewa',
    desc: 'Yog-Dzewa ist eine alte Gottheit, ein mächtiges Wesen aus dem Reich des Chaos. Ein Jahrhundert zuvor konnten die alten Zwerge den Krieg gegen seine Armeen von Dämonen endlich gewinnen, waren aber nicht in der Lage, die Gottheit selbst zu töten. Stattdessen haben sie ihn in den Hallen unter ihrer Stadt eingesperrt, daran glaubend, dass er zu schwach sei, sich jemals wieder zu erheben',
    hope: 'Hoffnung ist eine Illusion...',
  },
  RottingFist: {
    name: 'Faust der Fäulnis',
  },
  BurningFist: {
    name: 'brennende Faust',
  },
  Larva: {
    name: 'Gotteslarve',
  },
} satisfies Translation<typeof en, 'de'>;
