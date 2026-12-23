// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Megvakulva nem tudsz tekercset olvasni.',
    unknownName: '„{rune}” tekercs',
    unknownInfo:
      'Ezt a pergament megfejthetetlen írás borítja, és címként {rune} rúna áll rajta. Ki tudja, mi történik, ha hangosan felolvassák?',
  },
  InventoryScroll: {
    warning: 'Tényleg meg akarod szakítani a tekercs használatát? A tekercs így is elhasználódik.',
    yes: 'Igen, biztos',
    no: 'Nem, meggondoltam magam',
    title: 'Válassz egy tárgyat',
  },
  ScrollOfChallenge: {
    name: 'kihívás tekercse',
    roar: 'A tekercsből kihívó üvöltés tör elő, amely az egész kazamatában visszhangzik!',
    info: 'Ha hangosan felolvassák, a tekercs kihívó üvöltést ereszt szabadjára, amely minden szörnyet felébreszt, és elárulja nekik az olvasó helyét.',
  },
  ScrollOfEnchantment: {
    glows: 'a sötétben felragyog: {item}',
    name: 'bűbájtekercs',
    title: 'Válassz egy elbűvölhető tárgyat',
    info: 'Ez a tekercs véletlenszerű bűbájjal tud felruházni egy fegyvert vagy páncélt, különleges erőt adva neki.',
  },
  ScrollOfIdentify: {
    name: 'azonosítótekercs',
    title: 'Válassz egy azonosítandó tárgyat',
    itIs: 'Ez nem más, mint: {item}',
    info: 'Végleg feltárja egy tárgy összes titkát.',
  },
  ScrollOfLullaby: {
    name: 'altatódaltekercs',
    melody: 'A tekercsből megnyugtató dallam csendül fel.',
    one: 'A tekercsből megnyugtató dallam csendül fel, és álomba merül: {name}!',
    many: 'A tekercsből megnyugtató dallam csendül fel, és a szörnyek álomba merülnek!',
    info: 'A megnyugtató dallam mély álomba ringat minden lényt a látóteredben, így elmenekülhetsz, vagy rajtuk üthetsz.',
  },
  ScrollOfMagicMapping: {
    layout: 'Megismerted az emelet alaprajzát.',
    name: 'varázstérképtekercs',
    info: 'A tekercs felolvasásakor kristálytiszta kép vésődik az emlékezetedbe az emelet pontos alaprajzáról, valamint a rejtett titkokról. A tárgyak és lények helye viszont ismeretlen marad számodra.',
  },
  ScrollOfMirrorImage: {
    name: 'tükörképtekercs',
    info: 'A tekercsen lévő varázsige az olvasó káprázatból való ikertestvéreit hozza létre, akik üldözőbe veszik az ellenségeit.',
  },
  ScrollOfPsionicBlast: {
    name: 'pszionikus robbanás tekercse',
    info: 'Ez a tekercs pusztító energiát rejt, amelyet az elme erejével irányítva súlyos sebzést lehet okozni a látótéren belül minden lénynek. A kísérő fényvillanás ideiglenesen mindenkit elvakít a hatóterületen, a tekercs olvasóját is.',
  },
  ScrollOfRecharging: {
    name: 'energiatekercs',
    nothing: 'energialöket járja át a hátizsákodat, de semmi sem történik',
    info: 'A pergamenbe kötött nyers mágikus erő felszabadulva teljesen feltölti az olvasó összes pálcáját.',
    charged: {
      one: 'energialöket járja át a hátizsákodat, és feltölti a pálcádat',
      other: 'energialöket járja át a hátizsákodat, és feltölti a pálcáidat',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'A hátizsákod tisztító fénnyel ragyog fel, és egy rosszindulatú erő szertefoszlik.',
    notCleansed: 'A hátizsákod tisztító fénnyel ragyog fel, de semmi sem történik.',
    name: 'átoklevétel-tekercs',
    info: 'A tekercsen lévő varázsige azonnal lefejt az olvasó fegyveréről, páncéljáról, gyűrűiről és hordott tárgyairól minden gonosz bűbájt, amely megakadályozná, hogy levegye őket.',
  },
  ScrollOfTeleportation: {
    teleported: 'Egy szempillantás alatt az emelet egy másik pontjára teleportáltál.',
    noTeleport: 'Ennek a helynek az erős mágikus aurája megakadályozza a teleportálást!',
    name: 'teleporttekercs',
    info: 'A pergamenen lévő varázslat azonnal átviszi az olvasót az emelet egy véletlenszerű pontjára. Segítségével el lehet menekülni egy veszélyes helyzetből, de a balszerencsés olvasó még veszélyesebb helyen is kiköthet.',
  },
  ScrollOfTerror: {
    name: 'rémülettekercs',
    flash: 'A tekercsből ragyogó piros fény villan fel.',
    one: 'A tekercsből ragyogó piros fény villan fel, és elmenekül: {name}!',
    many: 'A tekercsből ragyogó piros fény villan fel, és a lények elmenekülnek!',
    info: 'A vörös fény villanása rettegéssel tölt el minden lényt a látóteredben, és azok megfordulva elmenekülnek. Ha megtámadsz egy menekülő ellenséget, a hatás megszűnik.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'most határozottan jobban néz ki: {item}',
    name: 'fejlesztéstekercs',
    title: 'Válassz ki egy tárgyat a fejlesztéshez',
    info: 'Ez a tekercs egyetlen tárgyat fejleszt, javítva a minőségét. A pálcának nő az ereje és a tölteteinek száma; a fegyver nagyobb sebzést okoz vagy gyakrabban talál; a páncél több ütést hárít; a gyűrű hatása felerősödik. A fegyverekhez és páncélokhoz kevesebb erő is kell majd, és a tárgyon lévő átok feloldódik.',
  },
  ScrollOfWipeOut: {
    blinded: 'Megvakulva nem tudsz tekercset olvasni.',
    name: 'eltörlés tekercse',
    info: 'Olvasd fel ezt a tekercset, hogy szabadjára engedd a kazamata szellemeinek haragját, amely mindent megöl az emeleten. Nos, majdnem mindent. Néhány erősebb lényre talán nem hat.',
  },
} satisfies Translation<typeof en, 'hu'>;
