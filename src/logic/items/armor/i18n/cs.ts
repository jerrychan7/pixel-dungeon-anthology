// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'tvůj předmět ({item}) se kolem tebe bolestivě svírá',
    identify:
      'svůj předmět ({item}) teď znáš dost dobře na to, aby šel identifikovat. Je to {result}.',
    broken: 'rozbito: {item} :{str}',
    incompatible: 'Působením různých typů magie došlo ke smazání runy!',
    enchanted: 'Je očarovená.',
    absorb: '\n\n{name}: pohltí až {absorb} bodů poškození z jednoho útoku. ',
    encumberedWorn: '\n\nProtože nemáš dost síly, máš sníženou rychlost pohybu i obranu. ',
    encumberedUnworn:
      '\n\nProtože nemáš dost síly, nošení této zbroje ti sníží rychlost pohybu i obranu. ',
    typical:
      '\n\nObvyklý kus ({name}) pohltí až {absorb} bodů poškození z jednoho útoku a vyžaduje {str} bodů síly. ',
    tooHeavy: 'Tato zbroj je na tebe nejspíš příliš těžká. ',
    wearing: '\n\nMáš na sobě: {name}.',
    wearingCursed: '\n\nMáš na sobě: {name}. Protože je prokletá, nedá se sundat.',
    lurking: '\n\nCítíš, že v předmětu {name} číhá zlá magie.',
  },
  ClassArmor: {
    lowHealth: 'Máš příliš málo zdraví!',
    notEquipped: 'Pro použití speciální schopnosti musíš mít zbroj na sobě!',
    info: 'Ta věc vypadá úžasně!',
  },
  ClothArmor: {
    name: 'Látková zbroj',
    info: 'Lehká zbroj, která poskytuje pouze základní ochranu.',
  },
  HuntressArmor: {
    noEnemies: 'Žádní nepřátelé na dohled',
    notHuntress: 'Tuto zbroj může použít jen lovkyně!',
    name: 'lovkynin plášť',
    info: 'Lovkyně v takovém plášti dokáže vytvořit vějíř spektrálních čepelí. Každá z nich zamíří na jednoho nepřítele v jejím zorném poli a způsobí poškození podle zbraně na blízko, kterou má právě v ruce.',
  },
  LeatherArmor: {
    name: 'Kožená zbroj',
    info: 'Zbroj z vydělané kůže nějaké příšery. Není tak lehká jako látková zbroj, ale chrání lépe.',
  },
  MageArmor: {
    notMage: 'Tuto zbroj může použít jen mág!',
    name: 'mágova róba',
    info: 'V této nádherné róbě dokáže mág seslat kouzlo roztavené země: všichni nepřátelé v jeho zorném poli vzplanou a zároveň se nebudou moci hýbat.',
  },
  MailArmor: {
    name: 'Kroužková zbroj',
    info: 'Propojené kovové kroužky utváří pevnou, ale zároveň pohyblivou ochranu.',
  },
  PlateArmor: {
    name: 'Plátová zbroj',
    info: 'Obrovské kovové pláty spojené do pevného obleku poskytují bezkonkurenční ochranu každému dobrodruhovi, který je dostatečně silný, aby unesl jeho ohromnou hmotnost.',
  },
  RogueArmor: {
    fov: 'Můžeš skočit pouze na prázdné místo ve tvém zorném poli.',
    notRogue: 'Tuto zbroj může použít jen zloděj!',
    name: 'zlodějův háv',
    prompt: 'Vyber místo ke skoku',
    info: 'V tomto temném hávu dokáže zloděj provést trik zvaný „dýmovnice“ (i když žádné skutečné výbušniny se nepoužívají): oslepí nepřátele, kteří ho vidí, a uskočí stranou.',
  },
  ScaleArmor: {
    name: 'Šupinová zbroj',
    info: 'Kovové plátky našité na koženou vestu dávají dohromady flexibilní, avšak kvalitní obranu.',
  },
  WarriorArmor: {
    notWarrior: 'Tuto zbroj může použít jen válečník!',
    name: 'válečníkova zbroj',
    prompt: 'Vyber směr skoku',
    info: 'Tato zbroj sice vypadá těžce, ale umožňuje válečníkovi provést hrdinský skok na zvolené místo a dopadem omráčit všechny okolní nepřátele.',
  },
} satisfies Translation<typeof en, 'cs'>;
