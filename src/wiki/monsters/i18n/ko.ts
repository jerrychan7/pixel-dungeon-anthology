import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    '처치한 몬스터의 자리는 천천히 다시 채워지며, 밤에는 더 빨리 채워집니다. 참고: {page}.',
  introHit:
    '명중률은 아무것도 장착하지 않았고 레벨이 표시된 층수와 같은 전사를 기준으로 합니다. 당신을 발견하지 못한 몬스터는 회피할 수 없습니다.',
  introResist:
    '몬스터가 저항하는 원인의 피해는 아예 없는 것부터 원래 피해 전부까지 무작위로 정해집니다. 면역인 몬스터는 그 원인에서 피해를 받지 않고, 그에 따른 상태가 되지도 않습니다.',
  introLevel:
    '경험치 뒤에 적힌 레벨은 그 경험치를 받을 수 있는 가장 높은 영웅 레벨입니다. 영웅이 그보다 {n}레벨을 초과해 높아지면 평소의 전리품도 더는 나오지 않습니다.',
  monster: '몬스터',
  variantTag: '희귀 변종',
  rangedTag: '원거리',
  byWeapon: '무기에 따름',
  notSpawned:
    '층의 일반적인 출현 몬스터에 들어 있지 않습니다. 만나는 방법은 각 항목에 적혀 있습니다.',
  hitAgainst:
    '명중률은 아무것도 장착하지 않고, 몬스터가 흔해지기 시작하는 층만큼 레벨을 올린 전사를 기준으로 합니다. 몇 층인지는 각 항목에 적혀 있습니다.',
  meleeDamage: '근접 공격 피해',
  attackTime: '공격에 걸리는 턴',
  speed: '이동 속도',
  speedValue: '영웅의 {n}배',
  flying: '비행',
  yes: '예',
  resists: '저항',
  immune: '면역',
  experienceValue: '{n}, 영웅 레벨 {level}까지',
  none: '없음',
  byDepth: '층별 수치',
  weapon: '무기',
  accuracy: '정확도',
  anyScroll: '무작위 주문서',
  anyPotion: '무작위 물약',
  anyWeapon: '무작위 무기',
  gold: '금화 {n}개',
  variant:
    '{base}의 희귀 변종입니다. 층에 들어간 뒤에 새로 나타나는 몬스터 중에서만 나옵니다. 새로 나타날 {base}마다 {chance} 확률로 이 변종으로 바뀝니다.',
  hasVariant: '희귀 변종: {variant}.',
  bleed:
    '공격이 명중할 때마다 {chance} 확률로 당신을 {effect} 상태로 만듭니다. 그 세기는 해당 공격의 피해와 같습니다.',
  steal:
    '가진 것이 없을 때 공격이 명중하면 당신이 착용하지 않은 물건 하나를 훔쳐 달아납니다. 겹쳐 있는 물건은 통째로 가져가고, 가방은 안에 든 것까지 통째로 가져갈 수 있습니다. 처치하면 훔친 것을 떨어뜨립니다.',
  fleeGold: '도망치는 동안 무기 공격을 받을 때마다 금화 {n}개를 떨어뜨립니다.',
  blind: '훔치는 데 성공하면 {turns}턴 동안 당신을 {effect} 상태로도 만듭니다.',
  batHeal: '입힌 피해만큼 체력을 회복합니다. 단, 최대 체력을 넘지는 않습니다.',
  enraged:
    '체력이 {health} 미만으로 떨어지면 분노하여 {damage}의 피해를 줍니다. 분노할 때 한 턴을 소비합니다.',
  poison:
    '공격이 명중할 때마다 {chance} 확률로 {turns}턴 동안 당신을 {effect} 상태로 만듭니다. 그 뒤에는 효과가 끝나거나 궁지에 몰릴 때까지 뒤에 거미줄을 치며 물러납니다.',
  burn: '공격이 명중할 때마다 {chance} 확률로 최대 {burn}턴 동안 당신을 {effect} 상태로 만듭니다. 더 일찍 꺼질 수도 있으며 체력이 적을수록 그럴 가능성이 높습니다. 물에 들어가면 꺼집니다.',
  frost: '얼리면 {damage}의 피해를 받습니다.',
  disarm:
    '공격이 명중할 때마다 {chance} 확률로 당신의 무기를 쳐서 발밑 바닥에 떨어뜨립니다. {knuckles}와 저주받은 무기는 손에서 떨어지지 않습니다.',
  paralyse: '공격이 명중할 때마다 {chance} 확률로 {turns}턴 동안 당신을 {effect} 상태로 만듭니다.',
  charm:
    '공격이 명중할 때마다 {chance} 확률로 {turns}턴 동안 당신을 {effect} 상태로 만듭니다. 상태가 끝날 때까지 이 몬스터를 근접 공격할 수 없습니다. 투척 무기와 마법 막대는 평소처럼 쓸 수 있습니다.',
  blink:
    '가려는 곳이 보이고 그곳이 {n}칸을 초과해 떨어져 있으면 걷지 않고 순간이동합니다. 순간이동은 시간이 걸리지 않으므로 곧바로 공격할 수 있습니다. 그 뒤에는 {steps}칸을 걸어야 다시 순간이동할 수 있습니다.',
  keepAway: '옆 칸은 공격하지 못합니다. 떨어진 곳에서 쏘며 당신에게서 물러납니다.',
  cripple: '공격이 명중할 때마다 {chance} 확률로 {turns}턴 동안 당신을 {effect} 상태로 만듭니다.',
  splash:
    '무기로 맞히면 산이 당신에게 튑니다. 피해는 아예 없는 것부터 당신이 그 공격으로 준 피해 전부까지입니다.',
  gas: '무기 공격을 받을 때마다 마비 가스를 내뿜습니다.',
  explosion:
    '죽으면 터져서 옆 칸에 있는 모두(당신 포함)에게 {damage}의 피해를 줍니다. 갑옷이 일부를 막아 줍니다.',
  split:
    '무기 공격을 받고 죽지도 않고 빈사 상태가 되지도 않으면, 옆에 빈 칸이 있을 때 둘로 분열하여 남은 체력을 나눠 가집니다. {burning} 상태와 {poison} 상태는 분열한 쪽에도 이어집니다.',
  shamanZap:
    '떨어진 곳에서는 번개를 쏘아 {damage}의 피해를 줍니다(당신이 물에 서 있으면 {wet}). 방어력을 무시하고, 한 번에 {time}턴이 걸리며, 명중률은 {hit}입니다. 바로 옆에 있으면 번개를 쓰지 않고 근접 공격만 합니다.',
  warlockZap:
    '떨어진 곳에서는 암흑 화살을 쏘아 {damage}의 피해를 줍니다. 방어력을 무시하고, 한 번에 {time}턴이 걸리며, 명중률은 {hit}입니다. 바로 옆에 있으면 근접 공격만 합니다.',
  weaken: '화살이 명중하면 {chance} 확률로 {turns}턴 동안 당신을 {effect} 상태로 만듭니다.',
  gaze: '공격 수단은 죽음의 광선뿐입니다. {damage}의 피해를 주고, 방어력을 무시하고, 한 번에 {time}턴이 걸리며, 명중률은 {hit}입니다. 광선은 다른 몬스터와 캐릭터를 포함해 직선상의 모두를 맞힐 수 있습니다.',
  curse:
    '행동할 때마다 체력을 {n}씩 회복합니다. 공격하거나 가만히 있을 때는 턴마다, 걸을 때는 {turns}턴마다 한 번입니다. 공격이 명중하면 뒤 칸이 비어 있을 때 당신을 한 칸 밀어냅니다. 죽으면 그 자리에 {ghost}이 다시 나타납니다.',
  mimicGold: '공격이 명중할 때마다 {chance} 확률로 당신의 금화 중 {share}를 바닥에 떨어뜨립니다.',
  statueHit:
    '피해를 받거나, {terror} 또는 {amok} 상태가 되거나, {lullaby}로 잠들기 전까지는 움직이지 않습니다. 피해, 속도, 정확도는 들고 있는 마법 부여 무기에 따라 정해집니다.',
  whereStatue: '{room}에 서 있습니다.',
  wherePiranha: '{room}의 물속에 살며, 물 밖으로 나오면 죽습니다.',
  whereWraith:
    '무덤을 열면 당신의 위, 아래, 양옆 가운데 빈 칸마다 하나씩 나타납니다. 저주받은 아이템이 든 해골 잔해를 뒤지면 그 자리에 하나가 나타납니다.',
  whereMimic:
    '일부 보물 상자는 미믹입니다. {from}층부터의 일반 보물 상자가 미믹일 수 있고, {treasury}의 보물 상자 일부도 그렇습니다({first}층에서도). {king}층 {ratKing}에도 하나가 있습니다. 보물 상자에 들어 있던 것을 떨어뜨립니다.',
  whereFetid:
    '{ghost}의 {skull} 회수 퀘스트를 수락한 뒤, 그 층에서 다음에 {rat}, {gnoll}, {crab} 중 하나를 처치하면 나타납니다.',
  whereCurse: '{ghost}의 저주를 풀어 주겠다고 하면 유령이 있던 자리에 대신 나타납니다.',
  ifLevel: '영웅 레벨 {level} 이하',
  ifSkeletonWeapon: '영웅 레벨 {level} 이하',
  ifStatueWeapon: '들고 있던 무기',
  ifRose:
    '{ghost}의 {rose} 회수 퀘스트 중에만. 첫 처치 때의 확률이며, 확실히 나올 때까지 점점 오름',
  ifImp: '{imp}의 이 몬스터 사냥 퀘스트를 하는 중에만',
  onHit: '명중 시',
  source: {
    Electricity: '번개({wand}, {shock}, {potential}, {trap})',
    ToxicGas: '유독 가스',
    Sleep: '마법 수면',
  },
  aboutFigures: '수치 안내',
  introDuration: '지속 시간은 {ring}를 끼지 않았을 때의 값입니다. 끼면 일부는 짧아집니다.',
  statueDrop: '들고 있던 무기를 떨어뜨립니다(확률은 위의 표).',
  ifSkull: '{ghost}의 {skull} 회수 퀘스트 중에만. 이 몬스터는 그때만 나타남',
  statueTable:
    '표는 강화되지 않은 무기 기준입니다. 석상은 {chance} 확률로 강화된 무기를 들고 있으며, 이때는 피해가 더 큽니다. 수치는 지금까지 {potion}이 {count}개 나온 것으로 가정합니다.',
  betweenRows: '일부 층만 적었습니다. 나머지 층은 가까운 행과 비슷합니다. ',
  healthStep: '한 층 내려갈 때마다 체력이 {n}씩 늘어납니다.',
  pieces: '{n}개',
  enchantEffect: '{name}에 부여된 마법',
  hitRow: '명중률',
  hitValue: '{depth}층: 몬스터의 명중률 {hitsYou}, 당신의 명중률 {youHit}',
  floors: '출현 층',
  sameAsBase: '여기에 적지 않은 것은 {base}의 경우와 같습니다.',
  sameDrops: '전리품은 {base}의 것과 같습니다.',
  skeletonWeapon:
    '여러 번 뽑은 것 중 강화 수치가 가장 낮은 무기를 남깁니다. 당신의 힘에 가까운 무기가 더 자주 나옵니다. 수치는 지금까지 {potion}이 {count}개 나온 것으로 가정합니다.',
  splitChance: '{times}번 분열한 파리떼가 {potion}을 떨어뜨릴 확률: {list}.',
} satisfies WikiTranslation<typeof en>;
