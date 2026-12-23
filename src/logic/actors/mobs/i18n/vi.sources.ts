// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': ['remixed', 'Mob_Died'],
  'Mob.description': { own: '自译，未经母语者审校' },
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['%s này đang ngủ', 'Hiện tại {name} đang ngủ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['%s đang lang thang', 'Hiện tại {name} đang lang thang']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['Đây %s đang săn bắn', 'Hiện tại {name} đang săn mồi']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['%s đang bỏ chạy', 'Hiện tại {name} đang bỏ chạy']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['%s đang thụ động', 'Hiện tại {name} không tấn công']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': ['remixed', 'Bat_Desc'],
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'Quái nhân là những kẻ to lớn, mạnh mẽ và cứng rắn nhất trong tất cả các gnoll. Khi bị thương nặng, chúng phát cuồng và gây sát thương lớn hơn cho kẻ thù.',
        'Gnoll chiến binh là những kẻ to, khỏe và lì đòn nhất trong loài gnoll. Khi bị thương nặng, chúng phát cuồng và gây sát thương còn cao hơn cho kẻ địch.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Brute.enraged': {
    from: ['remixed', 'Brute_Enraged'],
    edits: [['%s trở nên điên cuồng!', '{name} nổi cơn thịnh nộ!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Brute.enragedStatus': ['shattered', 'actors.mobs.brute.enraged'],
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['chặn', 'đã đỡ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Crab.desc': { own: '自译，未经母语者审校' },
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': { own: '自译，未经母语者审校' },
  'DM300.desc': ['remixed', 'DM300_Desc'],
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [
      [
        'Các yếu tố lửa lang thang là sản phẩm phụ của việc triệu hồi các thực thể vĩ đại. Chúng quá hỗn loạn trong bản chất để có thể bị kiểm soát bởi ngay cả những demonologist mạnh nhất.',
        'Các nguyên tố lửa lang thang là sản phẩm phụ của việc triệu hồi những thực thể vĩ đại hơn. Bản chất của chúng quá hỗn loạn nên ngay cả nhà quỷ học hùng mạnh nhất cũng không điều khiển được.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [
      [
        'Một trong những cái tên khác của quỷ này là "cầu bóng căm thù", vì khi thấy kẻ thù, nó sử dụng cái nhìn tử thần một cách liều lĩnh, thường bỏ qua đồng minh và làm bị thương họ.',
        'Một trong những cái tên khác của quỷ này là "cầu bóng căm thù", vì khi thấy kẻ địch, nó sử dụng tia tử thần một cách liều lĩnh, thường bỏ qua đồng minh và làm bị thương họ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': { own: '自译，未经母语者审校' },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'Loài chuột túi này lớn hơn nhiều so với chuột thường. Nó bị bao quanh bởi một đám mây hôi thối.',
        'Loài chuột có túi này lớn hơn nhiều so với chuột thường. Nó bị bao quanh bởi một đám mây hôi thối.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': ['shattered', 'actors.mobs.gnoll.desc'],
  'Golem.name': { own: '自译，未经母语者审校' },
  'Golem.defenseVerb': ['shattered', 'actors.mobs.golem.def_verb'],
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'Người lùn đã cố gắng kết hợp kiến thức cơ khí của họ với sức mạnh mới tìm thấy được của việc ràng buộc nguyên tố. Họ sử dụng linh hồn của đất làm "linh hồn" cho thân thể cơ khí của golem, được cho là dễ kiểm soát nhất trong tất cả. Mặc dù vậy, sai sót nhỏ nhất trong nghi thức cũng có thể gây ra bùng nổ.',
        'Người lùn đã cố gắng kết hợp kiến thức cơ khí của họ với sức mạnh mới tìm thấy được của việc ràng buộc nguyên tố. Họ sử dụng linh hồn của đất làm "linh hồn" cho thân thể cơ khí của golem, được cho là dễ kiểm soát nhất trong tất cả. Mặc dù vậy, sai sót nhỏ nhất trong nghi thức cũng có thể khiến golem mất kiểm soát.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': {
    from: ['remixed', 'Goo_Info2'],
    edits: [['sụp... sụp...', 'ực... ực...']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Goo.glurpGlurp': {
    from: ['remixed', 'Goo_Info3'],
    edits: [['Ọp-ọp!', 'ỰC-ỰC!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.name': {
    from: ['shattered', 'actors.mobs.dwarfking.name'],
    edits: [['Vua của các Người lùn', 'Vua Người lùn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'King.desc': { own: '自译，未经母语者审校' },
  'King.otherName': { own: '自译，未经母语者审校' },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [
      [
        'Bạn không thể giết được tôi, %s... Tôi là... bất tử...',
        'Ngươi không giết được ta đâu, {hero}... Ta... bất tử...',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'King.arise': ['remixed', 'King_Info2'],
  'King.howDare': {
    from: ['remixed', 'King_Info3'],
    edits: [['Ngươi dám!', 'Sao ngươi dám!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'Những xác sống người lùn này, được hồi sinh bởi ý chí của Vua Người Lùn, từng là thành viên trong triều đình của ông. Họ xuất hiện như bộ xương với lượng râu mặt ấn tượng.',
        'Những người lùn xác sống này, được hồi sinh bởi ý chí của Vua Người lùn, từng là thành viên triều đình của ông. Họ trông như những bộ xương với lượng râu đáng kinh ngạc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Mimic.name': {
    from: ['remixed', 'Mimic_Name'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'Mimic.desc': { own: '自译，未经母语者审校' },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': ['shattered', 'actors.mobs.monk.parried'],
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      [
        'Những nhà sư này là những người cuồng tín, đã dấn thân bảo vệ bí mật của thành phố khỏi kẻ xâm lược. Họ không sử dụng giáp trụ hay vũ khí nào, chỉ dựa vào nghệ thuật chiến đấu tay không.',
        'Những thầy tu này là những người cuồng tín, đã dấn thân bảo vệ bí mật của thành phố khỏi mọi người ngoài. Họ không sử dụng giáp trụ hay vũ khí nào, chỉ dựa vào nghệ thuật chiến đấu tay không.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [['%1$s đã đánh rơi %2$s khỏi tay bạn!', '{name} đã đánh văng {weapon} khỏi tay bạn!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': ['remixed', 'Piranha_Desc'],
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'Chuột túi hung hãn nhưng khá yếu, thường sống trong cống rãnh. Chúng chỉ nguy hiểm khi số lượng lớn.',
        'Chuột có túi hung hăng nhưng khá yếu, sống trong cống rãnh. Chúng chỉ nguy hiểm khi đi thành đàn lớn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'Những sinh vật ác quỷ khổng lồ giống nhện này né tránh chiến đấu cận chiến bằng mọi giá, bắn ra những gai răng cưa làm tê liệt từ khoảng cách xa.',
        'Những sinh vật ác quỷ khổng lồ giống nhện này né tránh chiến đấu cận chiến bằng mọi giá, bắn ra những gai răng cưa gây què từ khoảng cách xa.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'Những gnoll thông minh nhất có thể làm chủ phép thuật shaman. Các shaman gnoll ưa thích các phép chiến đấu để bù đắp cho sự thiếu sức mạnh, không ngần ngại sử dụng chúng với những kẻ nghi ngờ vị trí của họ trong bộ tộc.',
        'Những gnoll thông minh nhất có thể làm chủ phép thuật của thầy tế. Các thầy tế gnoll ưa thích các phép chiến đấu để bù đắp cho sự thiếu sức mạnh, không ngần ngại sử dụng chúng với những kẻ nghi ngờ vị trí của họ trong bộ tộc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shaman.lightning': ['remixed', 'Shaman_Killed'],
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['côn đồ khiên thủ', 'gnoll chiến binh mang khiên']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shielded.defenseVerb': ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': ['shattered', 'actors.mobs.skeleton.def_verb'],
  'Skeleton.desc': ['remixed', 'Skeleton_Desc'],
  'Skeleton.explosion': ['shattered', 'actors.mobs.skeleton.explo_kill'],
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'Những con nhện hang xanh nhạt, lông xù này cố gắng tránh chiến đấu trực tiếp, thích đợi từ xa trong khi con mồi của chúng, bị mắc kẹt trong mạng nhện do spinner tiết ra, chậm chết vì cắn độc.',
        'Những con nhện hang lông xù màu lục này cố tránh giao chiến trực diện, thích đứng đợi từ xa trong khi nạn nhân, vướng vào mạng do nhện nhả ra, chết dần vì vết cắn có độc.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': { own: '自译，未经母语者审校' },
  'Succubus.name': { own: '自译，未经母语者审校' },
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'Succubus là những con quỷ trông giống những cô gái quyến rũ (theo phong cách gothic nhẹ). Bằng ma thuật của mình, succubus có thể mê hoặc anh hùng, khiến anh ta không thể tấn công cho đến khi hiệu ứng biến mất.',
        'Yêu nữ là loài quỷ có hình dáng những cô gái quyến rũ (theo phong cách hơi gothic). Bằng ma thuật, yêu nữ có thể mê hoặc anh hùng, khiến người đó không thể tấn công gì cho đến khi bùa mê tan.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': ['remixed', 'Swarm_Defense'],
  'Swarm.desc': ['shattered', 'actors.mobs.swarm.desc'],
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': { own: '自译，未经母语者审校' },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': { own: '自译，未经母语者审校' },
  'Thief.stole': { own: '自译，未经母语者审校' },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        '%1$s đang mang một _%2$s_. Rõ ràng là ăn cắp.',
        '\n\n{name} đang mang theo _{item}_. Rõ ràng là đồ ăn cắp.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': { own: '自译，未经母语者审校' },
  'Warlock.shadowBolt': ['remixed', 'Warlock_Killed'],
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Wraith_Defense'],
  'Wraith.desc': ['shattered', 'actors.mobs.wraith.desc'],
  'Yog.name': { own: '自译，未经母语者审校' },
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'Yog-Dzewa là một Vị Thần Cổ, một thực thể mạnh mẽ từ vương quốc hỗn loạn. Một thế kỷ trước, những người lùn cổ xưa gần như thắng chiến tranh chống lại đội quân quỷ của nó, nhưng không thể tiêu diệt chính vị thần đó. Thay vào đó, họ giam nó ở những đại sảnh dưới thành phố của họ, tin rằng nó quá yếu để từng trỗi dậy lại.',
        'Yog-Dzewa là một Cổ Thần, một thực thể hùng mạnh từ cõi hỗn mang. Một thế kỷ trước, người lùn cổ đại suýt soát mới thắng cuộc chiến chống đạo quân quỷ của nó, nhưng không giết được chính vị thần. Thay vào đó, họ giam nó trong các đại điện bên dưới thành phố, tin rằng nó đã quá yếu để có thể trỗi dậy lần nữa.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
