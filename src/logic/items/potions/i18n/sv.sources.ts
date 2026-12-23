// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': {
    from: ['shattered', 'items.potions.potion.harmful'],
    edits: [['Skadlig trolldryck!', 'Skadlig dryck!']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': ['shattered', 'items.potions.potion.sure_drink'],
  'Potion.sureThrow': ['shattered', 'items.potions.potion.sure_throw'],
  'Potion.shatter': { own: '自译，未经母语者审校' },
  'Potion.unknownName': { own: '自译，未经母语者审校' },
  'Potion.unknownInfo': { own: '自译，未经母语者审校' },
  'Potion.colors.turquoise': { own: '自译，未经母语者审校' },
  'Potion.colors.crimson': { own: '自译，未经母语者审校' },
  'Potion.colors.azure': { own: '自译，未经母语者审校' },
  'Potion.colors.jade': { own: '自译，未经母语者审校' },
  'Potion.colors.golden': { own: '自译，未经母语者审校' },
  'Potion.colors.magenta': { own: '自译，未经母语者审校' },
  'Potion.colors.charcoal': { own: '自译，未经母语者审校' },
  'Potion.colors.ivory': { own: '自译，未经母语者审校' },
  'Potion.colors.amber': { own: '自译，未经母语者审校' },
  'Potion.colors.bistre': { own: '自译，未经母语者审校' },
  'Potion.colors.indigo': { own: '自译，未经母语者审校' },
  'Potion.colors.silver': { own: '自译，未经母语者审校' },
  'PotionOfExperience.name': ['shattered', 'items.potions.potionofexperience.name'],
  'PotionOfExperience.desc': ['shattered', 'items.potions.potionofexperience.desc'],
  'PotionOfFrost.name': {
    from: ['shattered', 'items.potions.potionoffrost.name'],
    edits: [['Dryck av frost', 'dryck av frost']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfFrost.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.name': ['shattered', 'items.potions.potionofhealing.name'],
  'PotionOfHealing.desc': { own: '自译，未经母语者审校' },
  'PotionOfHealing.apply': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.name': {
    from: ['shattered', 'items.potions.potionofinvisibility.name'],
    edits: [['Dryck för osynlighet', 'dryck för osynlighet']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfInvisibility.desc': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.apply': ['shattered', 'items.potions.potionofinvisibility.invisible'],
  'PotionOfLevitation.name': {
    from: ['shattered', 'items.potions.potionoflevitation.name'],
    edits: [['trolldryck för levitation', 'dryck för levitation']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfLevitation.desc': { own: '自译，未经母语者审校' },
  'PotionOfLevitation.apply': ['shattered', 'items.potions.potionoflevitation.float'],
  'PotionOfLiquidFlame.name': ['shattered', 'items.potions.potionofliquidflame.name'],
  'PotionOfLiquidFlame.desc': {
    from: ['shattered', 'items.potions.potionofliquidflame.desc'],
    edits: [
      [
        'Den här flaskan innehåller en instabil förening som kommer att brinna upp våldsamt vid exponering för öppen luft.',
        'Den här kolven innehåller en instabil förening som våldsamt fattar eld vid kontakt med öppen luft.',
      ],
    ],
    reason: 'burst into flame 原译作 brinna upp（烧光）',
  },
  'PotionOfMight.name': { own: '自译，未经母语者审校' },
  'PotionOfMight.apply': { own: '自译，未经母语者审校' },
  'PotionOfMight.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.status': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.name': {
    from: ['shattered', 'items.potions.potionofmindvision.name'],
    edits: [['Dryck för sinnesvision', 'dryck för sinnessyn']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfMindVision.desc': ['shattered', 'items.potions.potionofmindvision.desc'],
  'PotionOfMindVision.others': ['shattered', 'items.potions.potionofmindvision.see_mobs'],
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      [
        'Du kan på något sätt se att du är ensam på den här nivån just nu.',
        'Du kan på något sätt se att du är ensam på den här våningen just nu.',
      ],
    ],
    reason: '英文 level 指楼层，原译作“等级”（nivå）',
  },
  'PotionOfParalyticGas.name': {
    from: ['shattered', 'items.potions.potionofparalyticgas.name'],
    edits: [['dryck av paralytisk gas', 'dryck av förlamande gas']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'Vid exponering för utomhusluft kommer vätskan i denna kolv att förångas till en bedövande gul dimma. Den som andas in molnet blir omedelbart förlamad och kan inte röra sig under en tid efter att molnet har skingrats. Detta föremål kan kastas mot avlägsna fiender för att fånga dem inom gasens effekt.',
        'Vid exponering för öppen luft kommer vätskan i denna kolv att förångas till en bedövande gul dimma. Den som andas in molnet blir omedelbart förlamad och kan inte röra sig under en tid efter att molnet har skingrats. Detta föremål kan kastas mot avlägsna fiender för att fånga dem inom gasens effekt.',
      ],
    ],
    reason: 'open air 原译作“户外空气”',
  },
  'PotionOfPurity.name': { own: '自译，未经母语者审校' },
  'PotionOfPurity.desc': { own: '自译，未经母语者审校' },
  'PotionOfPurity.freshness': ['shattered', 'items.potions.potionofpurity.freshness'],
  'PotionOfPurity.noSmell': { own: '自译，未经母语者审校' },
  'PotionOfStrength.name': ['shattered', 'items.potions.potionofstrength.name'],
  'PotionOfStrength.desc': ['shattered', 'items.potions.potionofstrength.desc'],
  'PotionOfStrength.apply': { own: '自译，未经母语者审校' },
  'PotionOfStrength.status': { own: '自译，未经母语者审校' },
  'PotionOfToxicGas.name': {
    from: ['shattered', 'items.potions.potionoftoxicgas.name'],
    edits: [['Dryck av giftig gas', 'dryck av giftig gas']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [
      [
        'Om du tömmer eller krossar detta trycksatta glas kommer innehållet att explodera i ett dödligt moln av giftig grön gas. Du kanske väljer att kasta den här drycken mot avlägsna fiender istället för att öppna den för hand.',
        'Om du korkar upp eller krossar den här trycksatta glasflaskan exploderar innehållet i ett dödligt moln av giftig grön gas. Du kanske vill kasta drycken mot avlägsna fiender istället för att korka upp den för hand.',
      ],
    ],
    reason: '英文是“拔塞”，原译作“倒空”',
  },
} satisfies TranslationSources<typeof en>;
