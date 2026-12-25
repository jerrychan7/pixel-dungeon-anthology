// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ActionLabel.drink': ['shattered', 'items.potions.potion.ac_drink'],
  'ActionLabel.drop': {
    from: ['shattered', 'items.item.ac_drop'],
    edits: [['FALLEN LASS', 'WEGLEG']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ActionLabel.throw': ['shattered', 'items.item.ac_throw'],
  'ActionLabel.endTheGame': ['shattered', 'items.amulet.ac_end'],
  'ActionLabel.apply': ['remixed', 'ArmorKit_ACAplly'],
  'ActionLabel.equip': ['shattered', 'items.equipableitem.ac_equip'],
  'ActionLabel.unequip': ['shattered', 'items.equipableitem.ac_unequip'],
  'ActionLabel.shatter': ['shattered', 'items.honeypot.ac_shatter'],
  'ActionLabel.set': ['shattered', 'items.artifacts.lloydsbeacon.ac_set'],
  'ActionLabel.return': ['shattered', 'items.artifacts.lloydsbeacon.ac_return'],
  'ActionLabel.read': ['shattered', 'items.scrolls.scroll.ac_read'],
  'ActionLabel.light': ['shattered', 'items.torch.ac_light'],
  'ActionLabel.spectralBlades': {
    from: ['remixed', 'HuntressArmor_ACSpecial'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.moltenEarth': ['remixed', 'MageArmor_ACSpecial'],
  'ActionLabel.smokeBomb': {
    from: ['remixed', 'RogueArmor_ACSpecial'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.heroicLeap': {
    from: ['remixed', 'WarriorArmor_ACSpecial'],
    edits: [['HAFTER ', '']],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按评审意见订正拼写、标点、语法和误译',
  },
  'ActionLabel.open': ['remixed', 'Bag_ACOpen'],
  'ActionLabel.eat': ['shattered', 'items.food.food.ac_eat'],
  'ActionLabel.mine': ['remixed', 'Pickaxe_ACMine'],
  'ActionLabel.merge': { own: '自译，未经母语者审校' },
  'ActionLabel.zap': ['shattered', 'items.wands.wand.ac_zap'],
  'ActionLabel.disenchant': ['remixed', 'WandOfMagicMissile_ACDisenchant'],
  'ActionLabel.reforge': {
    from: ['remixed', 'ShortSword_ACReforge'],
    edits: [['WIEDERVERWERT', 'UMSCHMIED']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ActionLabel.plant': ['shattered', 'plants.plant$seed.ac_plant'],
  'About.sourceCode': {
    own: '自译，未经母语者审校',
  },
  'About.licenses': {
    own: '自译，未经母语者审校',
  },
  'Language.loadFailed': {
    own: '自译，未经母语者审校',
  },
  'Language.retry': {
    own: '自译，未经母语者审校',
  },
  'Language.retrying': {
    own: '自译，未经母语者审校',
  },
  'Language.connectionFailed': {
    own: '自译，未经母语者审校',
  },
  'Language.refresh': {
    own: '自译，未经母语者审校',
  },
  'Language.close': ['shattered', 'windows.wndsupportprompt.close'],
  'App.newVersion': { own: '本项目自写的文字' },
  'App.update': { own: '按钮上要用动词，或这种语言在破碎版里没有这一条、用的是英文' },
  'App.pageTitle': {
    own: '自译，未经母语者审校',
  },
  'App.readingSaves': {
    own: '自译，未经母语者审校',
  },
  'App.loadingImages': {
    own: '自译，未经母语者审校',
  },
  'App.imageProgress': {
    own: '自译，未经母语者审校',
  },
  'App.retry': {
    own: '自译，未经母语者审校',
  },
  'App.slow': {
    own: '自译，未经母语者审校',
  },
  'App.saveFailed': {
    own: '自译，未经母语者审校',
  },
  'App.saveFull': { own: '自译，未经母语者审校' },
  'App.newerSave': { own: '自译，未经母语者审校' },
  'App.refresh': { own: '自译，未经母语者审校' },
  'App.close': {
    own: '自译，未经母语者审校',
  },
  'App.pageFailed': { own: '自译，未经母语者审校' },
  'Failure.openSavesDetail': {
    own: '自译，未经母语者审校',
  },
  'Failure.saveSlowDetail': {
    own: '自译，未经母语者审校',
  },
  'Failure.seeConsole': {
    own: '自译，未经母语者审校',
  },
  'Failure.startFailed': {
    own: '自译，未经母语者审校',
  },
  'Failure.unsupported': {
    own: '自译，未经母语者审校',
  },
  'Failure.unsupportedDetail': {
    own: '自译，未经母语者审校',
  },
  'Failure.tooOldDetail': { own: '自译，未经母语者审校' },
  'Failure.readSaves': {
    own: '自译，未经母语者审校',
  },
  'Failure.openElsewhere': {
    own: '自译，未经母语者审校',
  },
  'Failure.images': {
    own: '自译，未经母语者审校',
  },
  'Failure.imagesDetail': {
    own: '自译，未经母语者审校',
  },
  'Failure.crashed': {
    own: '自译，未经母语者审校',
  },
  'Failure.screen': {
    own: '自译，未经母语者审校',
  },
  'Failure.screenStart': {
    own: '自译，未经母语者审校',
  },
  'Failure.webgl2': {
    own: '自译，未经母语者审校',
  },
  'Failure.endRun': {
    own: '自译，未经母语者审校',
  },
  'Failure.listSeparator': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
