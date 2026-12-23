// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['r', 'r ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': ['remixed', 'Mob_StaSleepingStatus'],
  'Wandering.status': ['remixed', 'Mob_StaWanderingStatus'],
  'Hunting.status': ['remixed', 'Mob_StaHuntingStatus'],
  'Fleeing.status': ['remixed', 'Mob_StaFleeingStatus'],
  'Passive.status': ['remixed', 'Mob_StaPassiveStatus'],
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'Bu mağara kubbeleri altında yaşayan inatçı ve hareketli yaratıklar kendilerinde çok büyük düşmanları başarılı her saldırılarında canlarını yenileyerek atl edebilir',
        'Mağara kubbelerinin bu çevik ve inatçı sakinleri, her başarılı saldırılarında canlarını yenileyerek kendilerinden çok daha büyük rakipleri yenebilir.',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Brute.name': {
    from: ['shattered', 'actors.mobs.brute.name'],
    edits: [['canavar gnoll', 'gnoll zorbası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'Yabaniler en büyük ve güçlü gnoll türüdür. Çok kötü yaralandıklarında çılgına döner ve düşmanlarına çok büyük zarar verebili',
        'Zorbalar tüm gnollerin en iri, en güçlü ve en dayanıklı olanlarıdır. Ağır yaralandıklarında çılgına döner ve düşmanlarına daha da büyük hasar verirle',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Brute.enraged': {
    from: ['remixed', 'Brute_Enraged'],
    edits: [['%s öfkelendi', '{name} öfkeden deliye döndü']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Brute.enragedStatus': {
    from: ['shattered', 'actors.mobs.brute.enraged'],
    edits: [['öfkelendi', 'çılgına döndü']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['uldu', 'ma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Crab.desc': { own: '自译，未经母语者审校' },
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': { own: '自译，未经母语者审校' },
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      [
        ' Cüceler golemleri, elementalleri ve hatta şeytanları makineler yerine kullanmaya başladı. Bu eninde sonunda onların uygarlıklarını düşüşe zorladı. DM-300 ve benzeri makineler genellikle inşaat ve madencilikte ve bazı durumlarda şehir savunmasında kullanıl',
        'dan Cüceler makinelerin yerine golemleri, elementalleri ve hatta iblisleri kullanmaya başladı. Bu, sonunda uygarlıklarını çöküşe sürükledi. DM-300 ve benzeri makineler genellikle inşaat ve madencilikte, bazen de şehir savunmasında kullanılır',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': {
    from: ['remixed', 'DM300_Info2'],
    edits: [['tıl', 'n']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': ['remixed', 'FireElemental_Desc'],
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [
      [
        'isimlerinden biri de "nefret küresi "dir, çünkü bir düşman gördüğünde ölüm bakışını pervasızca kullanır, genellikle müttefiklerini görmezden gelir ve onları',
        'adlarından biri "nefret küresi"dir, çünkü bir düşman gördüğünde ölüm bakışını pervasızca kullanır, çoğu zaman müttefiklerine aldırmaz ve onları da',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['%s ölümcül bakış ile', '{name} ölüm bakışı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'diğerlerinden daha büyük. Kokuşmuş bir bulut ile çevrili',
        'sıradan olanlardan çok daha iri. Etrafını pis kokulu bir bulut sarmış',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['shattered', 'actors.mobs.gnoll.desc'],
    edits: [
      [
        '-benzeri insansı yaratıklardır. Lağımlar ve zindanlarda cirit atarlar, zaman zaman yeryüzüne soygun için çıkarlar. Gözcü gnoller türlerinin sıradan üyeleridir, canavarlar kadar güçlü ve',
        'a benzeyen insansılardır. Lağımlarda ve zindanlarda yaşar, zaman zaman yeryüzünü yağmalamaya çıkarlar. Gözcü gnoller sürünün sıradan üyeleridir; zorbalar kadar güçlü,',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Golem.name': { own: '自译，未经母语者审校' },
  'Golem.defenseVerb': {
    from: ['shattered', 'actors.mobs.golem.def_verb'],
    edits: [['ndi', 'me']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        "elementler üzerinde yeni keşfettikleri bilgieri mekanik bilgileri ile birleştirmeyi denediklerinde , yerin ruhlarını mekanik vücutlar ile birleştirerek Golem'leri yarattılar.Bu ritueldeki en ufak bir hata bir isyan başlatabilirdi",
        'mekanik bilgilerini yeni edindikleri element bağlama gücüyle birleştirmeye çalıştı. Golemlerin mekanik bedenlerine "ruh" olarak toprak ruhlarını yerleştirdiler; bunların en kolay denetlenen ruhlar olduğuna inanılıyordu. Buna rağmen ayindeki en küçük hata bir felakete yol açabiliyordu',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': {
    from: ['shattered', 'actors.mobs.goo.pumpup'],
    edits: [['pompalı', 'şişiri']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Goo.glurp': {
    from: ['remixed', 'Goo_Info2'],
    edits: [[' gluk', '... gluk...']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Goo.glurpGlurp': {
    from: ['remixed', 'Goo_Info3'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'King.name': {
    from: ['remixed', 'King_Name'],
    edits: [['lerin', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'King.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['uldu', 'ma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'King.desc': { own: '自译，未经母语者审校' },
  'King.otherName': { own: '自译，未经母语者审校' },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [['m öldüremezsin, %s', ' öldüremezsin, {hero}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['öleler, kalkın', 'alkın, köleler']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': {
    from: ['remixed', 'Undead_Name'],
    edits: [['Ölümsüz C', 'ölümsüz c']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Undead.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ndi', 'me']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'Bu ölümsüz cücler , Cüce Kralının çağrısı üzerne mezarlarından kalkmış. Hatırı sayılır bir sakal ve kemiklerden oluşan bir iskelet görünümünde',
        "Cüce Kralı'nın iradesiyle dirilen bu ölümsüz cüceler onun saray halkındandı. Şaşırtıcı derecede gür sakallı iskeletler gibi görünür",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': { own: '自译，未经母语者审校' },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['uldu', 'ma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      [
        ' korumaya adamış fanatiklerdir.Yakın dövüş yeteneklerine güvenir ve hiç bir zırh veya silah kullanmazla',
        'n sırlarını tüm yabancılardan korumaya adamış fanatiklerdir. Zırh da silah da kullanmaz, yalnızca yakın dövüş sanatına güvenirle',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [['%1$s, %2$s eşyasını elinden aldı', '{name} silahını elinden düşürdü: {weapon}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [
      [
        'obur balıklar yeraltı sularının doğal canlıları değildir, hazineleri korumak için özel olarak üretilmişlerdi',
        'çil balıklar yeraltı göllerinin doğal sakinleri değildir. Su basmış hazine odalarını korumak için özel olarak yetiştirildile',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'inirli ancak zayıf müdavimleridir.Çok fazla sayıda',
        'aldırgan ama epey zayıf sakinleridir. Yalnızca kalabalık',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'Bu devasa örümcek benzeri yaratık her koşulda yakın dövüşten kaçınmasa ile ünlüdür.Uzaktan felce uğratan oklar fırlatarak düşmanı ile savaş',
        'Örümceğe benzeyen bu devasa iblis yaratıklar yakın dövüşten her ne pahasına olursa olsun kaçınır ve uzaktan sakatlayıcı, testere dişli dikenler fırlat',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'lerinde uzmanlaşabilir. Gnoll şamanlar kabilelerinde onları sorgulayanlar üzerinde bu büyülerini kullanmaktan çekinmezler',
        'sünde ustalaşabilir. Gnoll şamanları güç eksikliğini telafi etmek için savaş büyülerini yeğler ve kabiledeki konumlarını sorgulayanlara karşı kullanmaktan çekinmez',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [["%s'nın yıldırımı seni öldürdü", '{name} yıldırımı seni öldürdü..']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['vahşi', 'zorba']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Shielded.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ndi', 'me']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': {
    from: ['shattered', 'actors.mobs.skeleton.def_verb'],
    edits: [['ndi', 'me']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        ' şansız maceracılar ve mağarının eski sakinlerinin kemiklerinin bir araya gelmesinden oluşur. Derinlerden fışkıran şeytani büyü sayesinde hayat bulurlar. Yeterince hasar görürlerse kemikler patlayarak iskelet yok olu',
        ', şanssız maceracıların ve zindan sakinlerinin kemiklerinden oluşur; derinlerden yayılan kötü büyü onlara can verir. Yeterince hasar aldıklarında kemikleri patlayarak dağılı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Skeleton.explosion': {
    from: ['shattered', 'actors.mobs.skeleton.explo_kill'],
    edits: [[' tarafından öldürü', 'yla ö']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'öfkeli, yeşil örümcekler direkt dövüşten kaçınır, kurbanlarını ördükleri ağ ile tuzağa düşürerek zehirleyip öldürmeyi tercih ed',
        'yeşilimsi, tüylü mağara örümcekleri doğrudan dövüşten kaçınır; kurbanları ördükleri ağa dolanmış halde zehirli ısırıklarıyla yavaş yavaş ölürken uzakta beklemeyi yeğl',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Statue.name': ['shattered', 'actors.mobs.statue.name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'Ne kadar çirkin bir heykel olduğunu düşünmeden edemiyorsun, sadece parlayan kırmızı gözleri değil , kim böyle bir şeyin üstüne _%s_ koya',
        'Bunun zindandaki çirkin heykellerden biri olduğunu sanırsın, ama kızıl parlayan gözleri onu ele veriyor. Heykel taştan olsa da elinde tuttuğu _{weapon}_ gerçek görünüyo',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Succubus.name': {
    from: ['remixed', 'Succubus_Name'],
    edits: [['dişi şeytan', 'sukubus']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'ccubi(Dişi şeytanlar ) baştan çıkarıcı (biraz gotik bir şekilde) kızlara benzeyen iblislerdir. Succubus, büyüsünü kullanarak bir kahramanı etkileyebilir ve kahraman, büyüsü geçene kadar hiçbir şeye saldıramaz hale gelir',
        'kubuslar (biraz gotik bir havayla) baştan çıkarıcı kızlara benzeyen iblislerdir. Sukubus büyüsüyle kahramanı etkisi altına alabilir; kahraman büyü geçene kadar hiçbir şeye saldıramaz',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Swarm.name': ['shattered', 'actors.mobs.swarm.name'],
  'Swarm.defenseVerb': {
    from: ['remixed', 'Swarm_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Swarm.desc': {
    from: ['shattered', 'actors.mobs.swarm.desc'],
    edits: [
      [
        'Sineklerin ölümcül grubu öfke ile vızıldıyor. Her büyüsel olmayan saldırı onları daha küçük fakat eşit derecede tehlikeli sinek gruplarına ayırı',
        'Ölümcül sinek sürüsü öfkeyle vızıldıyor. Büyüsel olmayan her saldırı onu daha küçük ama aynı derecede tehlikeli iki sürüye böle',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': { own: '自译，未经母语者审校' },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': {
    from: ['shattered', 'actors.mobs.tengu.notice_gotcha'],
    edits: [[', %s', ' seni, {hero}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': { own: '自译，未经母语者审校' },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['%1$s senden %2$s çaldı', '{name} senden bir şey çaldı: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        '%1$s _%2$s_ üzerinde taşıyor. Çalıntı olduğu kesin',
        '{name} üzerinde bir şey taşıyor: _{item}_. Belli ki çalıntı',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Warlock.name': {
    from: ['shattered', 'actors.mobs.warlock.name'],
    edits: [['sihirbaz cüce', 'cüce sihirbaz']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Warlock.desc': { own: '自译，未经母语者审校' },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [["%s'in/un gölge yıldırımı seni öldürdü", '{name} gölge oku seni öldürdü..']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': {
    from: ['remixed', 'Wraith_Defense'],
    edits: [['savuşturdu', 'kaçınma']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [
      [
        ', günahkar birisinin mezarlarını veya mezar taşlarını rahatsız edenlere karşı intikam isteğiyle dolu ruhudur. Tam somut bir varlık olmadığından sıradan bir silahla on',
        'imsi intikam ruhu, mezarı veya kabri rahatsız edilmiş bir günahkârın kindar ruhudur. Cisimsiz bir varlık olduğundan sıradan bir silahl',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'Yog.name': { own: '自译，未经母语者审校' },
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        '.Kaos diyarının güçlü varlığı.Bir asır önce , antik cüceler zorla da olsa onun şeytani ordularını yenmişti, ancak tanrının kendisini öldürememişlerdi. Tekrar yükselmek için çok güçsüz olduğuna inanıp onu burad şehirlerinin altında hapsetmişlerdi',
        ', kaos diyarlarından gelen güçlü bir varlık. Bir asır önce kadim cüceler onun iblis ordusuna karşı savaşı kıl payı kazandı, ama tanrının kendisini öldüremedi. Bunun yerine onu bir daha ayağa kalkamayacak kadar zayıf olduğuna inanarak şehirlerinin altındaki salonlara hapsettiler',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Yog.hope': {
    from: ['remixed', 'Yog_Info2'],
    edits: [['arım bu bir hayaldi', 'ut bir yanılsamadı']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': ['shattered', 'actors.mobs.yogfist$burningfist.name'],
  'Larva.name': {
    from: ['shattered', 'actors.mobs.yogdzewa$larva.name'],
    edits: [['Tanrının kurtçuğu', 'tanrının larvası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
