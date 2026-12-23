// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['"%s" tekercs', '„{rune}” tekercs']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'Ezt a pergamaent kibetűzhetetlen írás borítja és a %s rúna címet viseli. Ki tudja mi történik, ha hangosan kimondod?',
        'Ezt a pergament megfejthetetlen írás borítja, és címként {rune} rúna áll rajta. Ki tudja, mi történik, ha hangosan felolvassák?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        'Komolyan nem akarod befejezni ennek a tekercsnek a használatát? Mindenképp fel fog használódni.',
        'Tényleg meg akarod szakítani a tekercs használatát? A tekercs így is elhasználódik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': {
    from: ['shattered', 'items.scrolls.inventoryscroll.no'],
    edits: [['Nem, meggondoltam', 'Nem, meggondoltam magam']],
    reason: '对照英文改正，未经母语者审校',
  },
  'InventoryScroll.title': ['shattered', 'items.quest.escapecrystal.prompt'],
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['A Kihívás Tekercse', 'kihívás tekercse']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [
      [
        'A tekercs egy kihívó kiáltást bocsájt ki amely bezengi az egész kazamatát!',
        'A tekercsből kihívó üvöltés tör elő, amely az egész kazamatában visszhangzik!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Ha hangosan felolvasod, ez a tekercs egy hangos kihívó üvöltést enged szabadjára, amely minden szunnyadó szörnyet felébreszt, akik azonnal elindulnak a hang forrása felé.',
        'Ha hangosan felolvassák, a tekercs kihívó üvöltést ereszt szabadjára, amely minden szörnyet felébreszt, és elárulja nekik az olvasó helyét.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [
      ['Válassz ki egy tárgyat amit meg akarsz ismerni.', 'Válassz egy azonosítandó tárgyat'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfIdentify.itIs': {
    from: ['remixed', 'ScrollOfIdentify_Info1'],
    edits: [['Ez egy %s', 'Ez nem más, mint: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfIdentify.info': {
    from: ['remixed', 'ScrollOfIdentify_Info'],
    edits: [
      ['Minden titkot elárul egy adott tárgyról.', 'Végleg feltárja egy tárgy összes titkát.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [
      [
        'A tekercs egy kellemes dallamot idézett meg.',
        'A tekercsből megnyugtató dallam csendül fel.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        'A tekercs egy kellemes dallamot idézett meg, amitől a(z) %s álomba szenderült!',
        'A tekercsből megnyugtató dallam csendül fel, és álomba merül: {name}!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      [
        'A tekercs egy kellemes dallamot idézett meg, amitől a szörnyek álomba szenderültek!',
        'A tekercsből megnyugtató dallam csendül fel, és a szörnyek álomba merülnek!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      [
        'Egy kellmes dallamot idéz meg ami az összes látótávon belüli szörnyet mély álomba ringatja, ezáltal adva esélyt neked a menekülésre vagy egy meglepetés szerű támadásra.',
        'A megnyugtató dallam mély álomba ringat minden lényt a látóteredben, így elmenekülhetsz, vagy rajtuk üthetsz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['Megismerted a szint alaprajzát.', 'Megismerted az emelet alaprajzát.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'A tekercs felolvasásakor kristálytiszta kép vésődik az emlékezetedbe a szint pontos alaprajzáról, valamint a rejtett titkokról. A tárgyak és lények helye viszont ismeretlen marad számodra.',
        'A tekercs felolvasásakor kristálytiszta kép vésődik az emlékezetedbe az emelet pontos alaprajzáról, valamint a rejtett titkokról. A tárgyak és lények helye viszont ismeretlen marad számodra.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      [
        'Ennek a tekercsnek az aktiválása során az olvasó két tökéletes mása jelenik meg akik azonnal elkezdik üldözni az elennségeket.',
        'A tekercsen lévő varázsige az olvasó káprázatból való ikertestvéreit hozza létre, akik üldözőbe veszik az ellenségeit.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [['A Pszionikus Robbanás Tekercse', 'pszionikus robbanás tekercse']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'Ez a tekercs egy nagy erejű pusztító energiát rejt magában, amit mentálisan ki lehet vetíteni az összes látótávolságon belüli teremtményre. A robbanás következtében fellépő villanás egy időre mindenkit megvakít az olvasóval egyetemben.',
        'Ez a tekercs pusztító energiát rejt, amelyet az elme erejével irányítva súlyos sebzést lehet okozni a látótéren belül minden lénynek. A kísérő fényvillanás ideiglenesen mindenkit elvakít a hatóterületen, a tekercs olvasóját is.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [
      [
        'az energia lökés átjár minden nálad levő tárgyat, de semmi nem történik',
        'energialöket járja át a hátizsákodat, de semmi sem történik',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'A nyers mágikus erő amit ebbe a pergamenbe zártak olvasás hatására felszabadul és az olvasó összes pálcáját maximálisan feltölti.',
        'A pergamenbe kötött nyers mágikus erő felszabadulva teljesen feltölti az olvasó összes pálcáját.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRecharging.charged.one': { own: '自译，未经母语者审校' },
  'ScrollOfRecharging.charged.other': { own: '自译，未经母语者审校' },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      [
        'Egy tisztító fénysugár járja át a tárgyaidat, és minden gonosz energia azonnal elpárolog.',
        'A hátizsákod tisztító fénnyel ragyog fel, és egy rosszindulatú erő szertefoszlik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [
      [
        'Egy tisztító fénysugár járja át a tárgyaidat, de semmi nem történik.',
        'A hátizsákod tisztító fénnyel ragyog fel, de semmi sem történik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'A tekercs hangos kántálásának hatására az olvasó fegyvere, páncélja, gyűrűje és minden táskájában levő tárgy megtisztul a gonosz ártó varázslatoktól, ami eddig megakadályozta hogy a tárgyat eltávolítsák.',
        'A tekercsen lévő varázsige azonnal lefejt az olvasó fegyveréről, páncéljáról, gyűrűiről és hordott tárgyairól minden gonosz bűbájt, amely megakadályozná, hogy levegye őket.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [
      [
        'Egy erős mágikus aura megakadályozza hogy itt teleportálj!',
        'Ennek a helynek az erős mágikus aurája megakadályozza a teleportálást!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      [
        'A varázsige ami a pergamenen van azonnal elteleportálja a használóját egy véletlenszerű helyre a kazamata jelenlegi szintjén. Jól jöhet a meneküléshez egy veszélyes helyzetből, de a szerencsétlen olvasó akár még rosszab helyzetben is találhatja magát.',
        'A pergamenen lévő varázslat azonnal átviszi az olvasót az emelet egy véletlenszerű pontjára. Segítségével el lehet menekülni egy veszélyes helyzetből, de a balszerencsés olvasó még veszélyesebb helyen is kiköthet.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        'A tekercsből ragyogó piros fény villan fel, és egy %s elmenekül!',
        'A tekercsből ragyogó piros fény villan fel, és elmenekül: {name}!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'Egy vörös villanás a körülötted levő összes teremtményt halálra rémíti, aminek hatására az összes fejvesztve menekülni kezd. Ha maegtámadod a menekülő lényeket a hatás azonnal szertefoszlik.',
        'A vörös fény villanása rettegéssel tölt el minden lényt a látóteredben, és azok megfordulva elmenekülnek. Ha megtámadsz egy menekülő ellenséget, a hatás megszűnik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [['A/Az %s határozottan jobban néz ki.', 'most határozottan jobban néz ki: {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'Ez a tekercs egy tárgyat fog fejleszteni növelve a minőségét. Hatására a pálca ereje és tölteteinek száma fog nőni; a fizikai fegyverek pontosabbak lesznek és nagyobb sebzést fognak okozni; a pácélok nagyobb védelmet fognak nyújtani; a gyűrűk pozitív hatásai erősődni fognak. A fegyverek és páncélok használatához kevesebb erőre lesz szükség, és bármely elátkozott tárgy megtisztul.',
        'Ez a tekercs egyetlen tárgyat fejleszt, javítva a minőségét. A pálcának nő az ereje és a tölteteinek száma; a fegyver nagyobb sebzést okoz vagy gyakrabban talál; a páncél több ütést hárít; a gyűrű hatása felerősödik. A fegyverekhez és páncélokhoz kevesebb erő is kell majd, és a tárgyon lévő átok feloldódik.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
