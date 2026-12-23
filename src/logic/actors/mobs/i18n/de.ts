// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Du hörst wie etwas in der Ferne stirbt',
    description: 'Richtige Beschreibung folgt!',
  },
  Sleeping: {
    status: 'Dieser {name} schläft',
  },
  Wandering: {
    status: 'Dieser {name} läuft herum',
  },
  Hunting: {
    status: 'Dieser {name} jagd',
  },
  Fleeing: {
    status: 'Dieser {name} flüchtet',
  },
  Passive: {
    status: 'Dieser {name} wartet ab',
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
    enraged: 'Der {name} bekommt einen Wutanfall!',
    enragedStatus: 'rasend',
  },
  Crab: {
    name: 'Kanalkrabbe',
    defenseVerb: 'pariert',
    desc: 'Diese riesigen Krabben stehen in den Abwasserkanälen an der Spitze der Nahrungskette. Sie sind extrem schnell und ihr dicker Panzer kann selbst schwere Schläge aushalten.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Diese Maschine wurde vor vielen Jahrhunderten von den Zwergen erschaffen. Die Zwerge begannen damit, ihre Maschinen durch Golems, Elementare und sogar Dämonen zu ersetzen. Dies führte möglicherweise zum Niedergang ihrer Zivilisation. Die DM-300 und andere Maschinen wurden üblicherweise für Bau- und Minenarbeiten genutzt, manchmal auch zur Stadtverteidigung.',
    repairs: 'Der DM-300 repariert sich selbst!',
    missionFailed: 'Mission gescheitert. Herunterfahren eingeleitet.',
  },
  Elemental: {
    name: 'Feuerelementar',
    desc: 'Umherziehende Feuergeister sind ein Nebenprodukt von mächtigeren Beschwörungen. Ihre chaotische Natur macht es selbst den mächtigsten Dämonologen nahezu unmöglich, sie zu kontrollieren. ',
  },
  Eye: {
    name: 'Übles Auge',
    desc: 'Ein anderer Name dieses Dämons ist "Kugel des Hasses". Wenn er einen Feind erblickt, benutzt er seinen Todesblick ohne Rücksicht auf Verbündete in der Nähe und verwundet diese dabei oft.',
    deathgaze: 'Der Todesblick des {name} hat dich getötet...',
  },
  FetidRat: {
    name: 'verfaulende Ratte',
    defenseVerb: 'ausgewichen',
    desc: 'Diese Beutelratte ist viel größer als normal. Sie wird von einer fauligen Aura umgeben.',
  },
  Gnoll: {
    name: 'Gnoll-Späher',
    desc: 'Gnolle sind Hyänen-ähnliche Humanoide. Sie hausen in der Kanalisation dieses Dungeons und wagen sich manchmal hinauf an die Oberfläche, um diese zu überfallen. Gnoll-Späher sind normale Mitglieder ihres Stammes,; Sie sind nicht so stark wie Rohlinge und nicht so intelligent wie Schamanen.',
  },
  Golem: {
    name: 'Golem',
    defenseVerb: 'geblockt',
    desc: 'Die Zwerge versuchten, ihr technisches Wissen mit ihrer neu gewonnen Kraft der elementaren Beschwörung zu kombinieren. Sie nutzen Erdelementare, um ihre mechanischen Golemkörper zu "beseelen" welche als besonders einfach zu kontrollieren galten. Allerdings konnte schon der kleinste Fehler im Bindungsritual eine Katastrophe herbeiführen.',
  },
  Goo: {
    name: 'Schleim',
    pumping: 'Der Schleim bläht sich auf!',
    glurp: 'glupp.... glupp...',
  },
  King: {
    name: 'König der Zwerge',
    defenseVerb: 'pariert',
    cannotKill: 'Ihr könnt mich nicht töten, {hero}... ich bin... unsterblich...',
    arise: 'Erhebt euch, Sklaven!',
    howDare: 'Wie könnt Ihr es wagen!',
  },
  Undead: {
    name: 'Untoter Zwerg',
    defenseVerb: 'geblockt',
    desc: 'Diese untoten Zwerge, erschaffen durch den Willen des Zwergenkönigs, waren einst Mitglieder seines Rates. Sie sehen aus wie Skelette mit einer beeindruckenden Gesichtsbehaarung.',
  },
  Mimic: {
    name: 'Mimik',
  },
  Monk: {
    name: 'Zwergenmönch',
    defenseVerb: 'pariert',
    desc: 'Diese Mönche sind Fanatiker, die sich dem Schutz der Geheimnisse ihrer Stadt vor allen Fremden verschrieben haben. Sie benutzen keine Rüstung oder Waffen und verlassen sich ausschließlich auf die Kunst des unbewaffneten Kampfes.',
    disarm: 'Der {name} hat dein {weapon} aus deinen Händen geschmettert!',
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
    desc: 'Die intelligentesten Gnolle können schamanische Magie meistern. Gnollschamanen bevorzugen Kampfzauber um ihre fehlende Stärke auszugleichen. Sie zögern nicht, sie auf jeden anzuwenden der ihre Stellung im Stamm anzweifelt.',
    lightning: 'Der Blitzschlag des {name} hat dich getötet...',
  },
  Shielded: {
    name: 'Schildschläger',
    defenseVerb: 'geblockt',
  },
  Skeleton: {
    name: 'Skelett',
    defenseVerb: 'geblockt',
    desc: 'Skelette bestehen aus den Knochen unglücklicher Abenteurer und Bewohner des Verlieses, belebt durch Einflüsse dunkler Magie aus den tieferen Ebenen. Wenn sie stark genug geschädigt wurden, lösen sie sich in einer Knochenexplosion auf.',
    explosion: 'Du wurdest durch eine Knochenexplosion getötet...',
  },
  Spinner: {
    name: 'Höhlenspinner',
    desc: 'Diese grünliche, ängstliche Höhlenspinne versucht es, direkten Kampf zu vermeiden, bevorzugt es in einiger Entfernung zu warten, während ihre Opfer, eingewickelt in ihr klebriges Spinnennetz, langsam an ihrem giftigen Biss sterben.',
  },
  Statue: {
    name: 'belebte Statue',
    desc: 'Während du denkst, dass es wieder nur eine hässliche Statue ist, stellst du fest, dass die Augen rot leuchten.\nDie Statue ist aus Stein während das _{weapon}_ echt aussieht.',
  },
  Succubus: {
    name: 'Succubus',
    desc: 'Die verführerische Dämonin (auf eine gothische Art ) benutzt ihren Zauber um den Helden zu betören. Durch diesen Zauber kann der Held nicht angreifen, bis der Zauber aufhört.',
  },
  Swarm: {
    name: 'Fliegenschwarm',
    defenseVerb: 'ausgewichen',
    desc: 'Der tödliche Schwarm Fliegen summt verärgert. Jeder nicht-magischer Angriff wird ihn in zwei kleinere aber genau so gefährliche Schwärme teilen.',
  },
  Tengu: {
    name: 'Tengu',
    freeAtLast: 'Endlich frei...',
    gotcha: "Hab' ich dich, {hero}!",
  },
  Thief: {
    name: 'verrückter Dieb',
    stole: '{name} hat {item} von dir gestohlen!',
    carries: '\n\n{name} trägt ein _{item}_. Wahrscheinlich gestolen.',
  },
  Warlock: {
    name: 'Zwergenhexer',
    shadowBolt: "{name}'s Schattenblitz hat dich getötet...",
  },
  Wraith: {
    name: 'Spuk',
    defenseVerb: 'ausgewichen',
    desc: 'Dies ist ein rachsüchtiges Gespenst eines Sünders, dessen Grabstätte gestört wurde. Da es ein ätherisches Wesen ist, ist es sehr schwer, es mit gewöhnlichen Waffen zu treffen.',
  },
  Yog: {
    name: 'Yog-Dzewa',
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
