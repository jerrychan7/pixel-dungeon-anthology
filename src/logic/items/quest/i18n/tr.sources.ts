// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        ', diğer toz topaklarından farklı görünmüyor. Belkide bir şekilde bundan kurtulman en iyisi',
        'topağı görünüşte sıradan bir toz topağından farksız. Yine de ondan bir an önce kurtulmanın iyi olacağını bir şekilde biliyorsun.',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      [
        'in adı kara, ama rengi yüzünden değil (normal altından farksız), daha çok güneş ışığı altında eriyip yeryüzünde işe yaramaz olması yüzünden',
        'e renginden dolayı değil (normal altından farkı yoktur), gün ışığında eridiği ve bu yüzden yeryüzünde işe yaramadığı için kara denir',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': {
    from: ['shattered', 'items.quest.dwarftoken.name'],
    edits: [['jetonu', 'nişanı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      [
        'Çoğu cüce ve onların bazı büyük yapıtları bu küçük metal parçalarını bilinmeyen bir nedenden dolayı taşıyordu. Belki de bir çeşit mücevher veya kimlik görevi görüyorlardı. Cüceler garip bir halk',
        'Pek çok cüce ve onların bazı büyük yapıtları, amacı bilinmeyen bu küçük metal parçalarını taşır. Belki takıdır, belki de bir tür kimlik. Cüceler tuhaf bir halktır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [['da kazılacak bir', 'ında kazılacak']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
