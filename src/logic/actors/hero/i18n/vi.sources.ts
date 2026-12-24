// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': ['shattered', 'actors.hero.hero.level_up'],
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': ['shattered', 'actors.buffs.fury.name'],
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['Mọi thứ đang quay xoay quanh bạn!', 'Mọi thứ đang quay cuồng quanh bạn!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Hero.leave': { own: '自译，未经母语者审校' },
  'Hero.somethingElse': { own: '自译，未经母语者审校' },
  'Hero.lockedChest': { own: '自译，未经母语者审校' },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['Bạn không có chìa khoá trùng khớp.', 'Bạn không có chìa khóa trùng khớp.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Hero.noticed': ['shattered', 'actors.hero.hero.noticed_smth'],
  'Hero.search': ['shattered', 'actors.hero.hero.search'],
  'Hero.newLevel': ['remixed', 'Hero_NewLevel'],
  'Hero.youNowHave': ['remixed', 'Hero_YouNowHave'],
  'WndResurrect.message': { own: '自译，未经母语者审校' },
  'WndResurrect.yes': ['remixed', 'WndResurrect_Yes'],
  'WndResurrect.no': { own: '自译，未经母语者审校' },
  'HeroClass.warrior': ['shattered', 'actors.hero.heroclass.warrior'],
  'HeroClass.warriorPerk1': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk2': ['remixed', 'HeroClass_WarPerks_1'],
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [
      [
        'Chiến binh kém thành thạo hơn với vũ khí tầm xa.',
        'Chiến binh kém thành thạo hơn với vũ khí ném.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.warriorPerk4': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk5': { own: '自译，未经母语者审校' },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'Pháp sư bắt đầu với Đũa Phép Tên Lửa độc đáo. Đũa này sau đó có thể được "phân giải" để nâng cấp đũa khác.',
        'Pháp sư bắt đầu với một Đũa phép Đạn Ma thuật độc nhất. Sau này có thể "giải trừ phép" đũa này để nâng cấp một đũa phép khác.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['Pháp sư nạp lại gậy nhanh hơn.', 'Pháp sư nạp lại đũa phép nhanh hơn.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'Khi ăn, bất kỳ món ăn nào cũng khôi phục 1 sạc cho tất cả cây gậy phép trong túi đồ.',
        'Ăn bất kỳ món nào cũng hồi 1 lượt dùng cho mọi đũa phép trong túi đồ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [
      [
        'Pháp sư có thể sử dụng phép thuật như vũ khí cận chiến.',
        'Pháp sư có thể dùng đũa phép làm vũ khí cận chiến.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [
      [
        'Cuộn giấy Nhận diện đã được nhận diện ngay từ đầu.',
        'Cuộn Nhận diện được nhận diện ngay từ đầu.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.rogue': ['shattered', 'actors.hero.heroclass.rogue'],
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [
      ['Kẻ lừa đảo bắt đầu với Nhẫn Bóng Tối+1.', 'Kẻ cướp bắt đầu với một Nhẫn Bóng tối+1.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.roguePerk2': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk3': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [
      [
        'Kẻ trộm thành thạo trong việc phát hiện cửa và bẫy ẩn giấu.',
        'Kẻ cướp giỏi phát hiện cửa ẩn và bẫy.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.roguePerk5': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk6': ['remixed', 'HeroClass_RogPerks_5'],
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [['Thợ săn bắt đầu với 15 điểm Sức khỏe.', 'Nữ thợ săn bắt đầu với 15 điểm Máu.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [
      [
        'Các Nữ Thợ Săn bắt đầu với một bumerang độc đáo có thể nâng cấp.',
        'Nữ thợ săn bắt đầu với một chiếc bumerang độc nhất có thể nâng cấp.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntressPerk3': { own: '自译，未经母语者审校' },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [
      [
        'Các Nữ Thợ Săn hồi phục nhiều máu hơn từ giọt sương.',
        'Nữ thợ săn hồi được nhiều máu hơn từ giọt sương.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'Các Nữ Săn Bắt có thể cảm nhận quái vật lân cận ngay cả khi chúng bị che khuất bởi chướng ngại vật.',
        'Nữ thợ săn cảm nhận được quái vật ở gần ngay cả khi chúng nấp sau vật cản.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'Một cú đánh thành công bằng vũ khí cận chiến cho phép _Gladiator_ bắt đầu một combo, trong đó mỗi đòn đánh thành công tiếp theo gây sát thương lớn hơn.',
        'Đánh trúng bằng vũ khí cận chiến cho phép _Đấu sĩ_ bắt đầu một chuỗi đòn, trong đó mỗi cú đánh trúng tiếp theo gây sát thương cao hơn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.berserker': ['shattered', 'actors.hero.herosubclass.berserker'],
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'Khi bị thương nặng, _Berzerker_ rơi vào trạng thái cuồng nộ dữ dội, tăng đáng kể lượng sát thương gây ra.',
        'Khi bị thương nặng, _Kẻ điên cuồng_ rơi vào trạng thái cuồng nộ, tăng đáng kể sát thương gây ra.',
      ],
      ['Khi bị t', 'Càng nhiều kẻ địch vây quanh _Kẻ điên cuồng_, hắn ra đòn càng nhanh. Khi bị t'],
    ],
    reason: '对照英文改正，未经母语者审校；1.9.2a 在前面加了一句，这一句自译，未经母语者审校',
  },
  'HeroSubClass.warlock': ['shattered', 'actors.hero.herosubclass.warlock'],
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'Sau khi giết một kẻ thù, _Pháp Sư_ sẽ hấp thụ linh hồn của nó. Điều này chữa lành vết thương và làm no đói của hắn.',
        'Sau khi giết một kẻ địch, _Hắc pháp sư_ hấp thụ linh hồn của nó. Việc này chữa lành vết thương và làm hắn hết đói.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.battlemage': ['shattered', 'actors.hero.herosubclass.battlemage'],
  'HeroSubClass.battlemageDesc': { own: '自译，未经母语者审校' },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'Khi thực hiện một đòn tấn công bất ngờ, _Sát Thủ_ gây thêm sát thương lên mục tiêu của mình.',
        'Khi tấn công bất ngờ, _Sát thủ_ gây thêm sát thương lên mục tiêu.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        '_Kẻ Vượt Rào_ có thể di chuyển gần gấp đôi so với hầu hết quái vật. Khi đang chạy, kẻ vượt rào khó bị đánh trúng hơn nhiều. Nhưng để làm được điều đó, anh ta không được quá tải và phải no bụng.',
        '_Vận động viên_ di chuyển nhanh gần gấp đôi hầu hết quái vật. Khi đang chạy, họ khó bị đánh trúng hơn nhiều. Muốn vậy, họ không được mang quá nặng và không bị chết đói.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        '_Xạ thủ_ có khả năng phát hiện điểm yếu trong giáp của kẻ địch, hiệu quả bỏ qua nó khi sử dụng vũ khí tầm xa.',
        '_Xạ thủ_ có thể phát hiện điểm yếu trên giáp của kẻ địch, gần như bỏ qua giáp khi dùng vũ khí ném.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Với sự kết nối mạnh mẽ với các lực lượng thiên nhiên, _Kiến Trùm_ có khả năng thu thập giọt sương và hạt giống từ các cây cỏ. Ngoài ra, đi qua bụi cỏ cao cũng ban cho họ một đợt tăng giáp tạm thời.',
        'Mối liên kết bền chặt với sức mạnh thiên nhiên cho _Hộ vệ_ khả năng thu thập giọt sương và hạt giống từ cây cỏ. Ngoài ra, giẫm lên cỏ cao còn cho họ một lớp giáp tạm thời.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Backpack.name': ['shattered', 'items.bags.bag.name'],
} satisfies TranslationSources<typeof en>;
