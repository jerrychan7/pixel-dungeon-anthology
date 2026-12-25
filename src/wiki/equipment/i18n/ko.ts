import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: '무기',
  meleeTitle: '근접 무기',
  strengthTitle: '힘 요구치',
  upgradeTitle: '강화',
  wearTitle: '내구도',
  foundTitle: '무작위로 얻는 장비',
  changeTitle: '무기 개조',
  thrownTitle: '투척 무기',
  classTitle: '직업 갑옷',
  missing: '부족한 힘',
  accuracy: '정확도',
  attackTime: '공격에 걸리는 턴',
  timeFactor: '공격 시간',
  dodge: '회피',
  moveSpeed: '이동 속도',
  spare: '초과 힘',
  extraDamage: '명중당 추가 피해',
  upTo: '최대 {n}',
  strengthNeed: '힘 요구치',
  hits: '망가지기까지의 횟수',
  blocks: '공격당 막는 피해',
  blocksGlyph: '상형문자가 있을 때',
  quantity: '묶음당 개수',
  each: '개당 판매 가격',
  throwTime: '투척에 걸리는 턴',
  onHit: '명중 시',
  getTitle: '얻는 곳',
  sold: '{depth}층 상점: 금화 {price}개',
  randomFind: '던전에서 무작위 무기로 나올 수 있습니다.',
  randomArmor: '던전에서 무작위 갑옷으로 나올 수 있습니다.',
  rooms: '나오는 방',
  source: '원래 갑옷',
  madeCell: '힘 {str}, 막는 피해 {blocks}',
  weaponShort: '힘이 무기의 요구치보다 부족하면 덜 명중하고 공격이 느려집니다.',
  weaponSpare:
    '초과한 힘은 근접 공격이 명중할 때 무작위 추가 피해를 줍니다. 사냥꾼은 근접 공격이 아니라 투척 공격이 명중할 때 이 추가 피해를 줍니다.',
  thrownNeed:
    '투척할 때 전사가 온전한 정확도를 얻으려면 표시된 것보다 힘이 {warrior} 더 필요합니다. 사냥꾼은 정확도에 필요한 힘이 {huntress}, 속도에 필요한 힘이 {speed} 적습니다.',
  adjacent: '옆 칸의 적에게 투척하면 정확도가 평소의 {factor}입니다.',
  thrownLoss:
    '투척 무기는 명중하면 소모됩니다. 빗나가면 바닥에 떨어지며 다시 주울 수 있습니다. 부메랑은 명중하든 빗나가든 돌아옵니다.',
  upgradeWeapon:
    '근접 무기를 한 번 강화할 때마다 힘 요구치가 하나 줄고 피해가 늘어납니다. 역강화된 무기는 힘이 더 필요하고 피해가 적습니다.',
  upgradeArmorText: '갑옷을 한 번 강화할 때마다 힘 요구치가 하나 줄고 피해를 더 많이 막습니다.',
  wear: '강화한 장비만 닳습니다. 강화되지 않았거나 역강화된 아이템은 절대 망가지지 않습니다. 강화한 무기로 명중시킬 때마다, 강화한 갑옷을 입고 맞을 때마다 내구도가 한 번분 닳습니다. 강화 수치를 아는 아이템은 망가지기 직전과 망가졌을 때 경고가 나옵니다. 강화 수치를 모르는 아이템은 경고가 전혀 없습니다.',
  brokenEffect:
    '망가진 아이템은 강화되지 않은 아이템과 같은 성능을 냅니다. 힘 요구치는 그대로이며 판매 가격은 절반입니다.',
  identifyWeapon: '감정되지 않은 무기는 {hits}번 명중시키면 강화 수치를 알게 됩니다.',
  identifyArmor: '감정되지 않은 갑옷은 입은 채로 {hits}번 맞으면 강화 수치를 알게 됩니다.',
  cursed:
    '저주받은 아이템은 벗거나 뺄 수 없습니다. 저주받은 것을 알게 되면 판매 가격이 절반이 됩니다.',
  enchantedPrice:
    '마법이 부여된 무기와 상형문자가 새겨진 갑옷은 표에 적힌 가격의 {factor}에 팔립니다.',
  shopRule: '판매 가격은 저주받지 않은 아이템 기준입니다. 상점은 깊은 층일수록 비싸게 팝니다.',
  stone:
    '{stone}는 무기의 무게중심을 둘 중 한쪽으로 조절합니다. 속도에 맞추면 공격 시간이 평소의 {time}가 되고, 정확도에 맞추면 정확도가 {accuracy}가 됩니다.',
  rogueSpare: '도적은 초과한 힘 하나마다 레벨 업 {levels}번만큼 회피에 도움이 됩니다.',
  armorShort: '힘이 갑옷의 요구치보다 부족하면 회피가 떨어지고 이동이 느려집니다.',
  classMade:
    '직업 갑옷은 {king}이 떨어뜨리는 {kit}를 아무 갑옷에나 사용해 만듭니다. 만드는 순간 그 갑옷의 힘 요구치, 막는 피해, 상형문자가 그대로 유지됩니다.',
  classFixed:
    '만든 뒤에는 강화할 수 없고, 닳지 않으며, 판매 가격이 없습니다. 해당 직업만 입을 수 있습니다.',
  incendiaryFire: '칸이 탈 수 있으면 불이 붙습니다.',
  bleedingFromDamage: '강도는 그 공격의 피해량과 같습니다.',
  thrownHeld:
    '사냥꾼과 도적만 투척 무기를 장착할 수 있습니다. 근접 공격에 쓰면 명중할 때마다 하나씩 소모됩니다. 단, 부메랑은 소모되지 않습니다.',
  foundWeapon:
    '무작위로 생성되는 근접 무기는 이미 강화되었거나 역강화되어 있을 수 있으며, 역강화된 것은 저주받았습니다. 약 {special}는 마법이 부여되어 있습니다. 게임은 무작위 후보 둘 중에서 힘 요구치가 그 시점에 당신이 가졌을 만한 힘에 더 가까운 것을 남깁니다.',
  foundArmor:
    '무작위로 생성되는 갑옷은 이미 강화되었거나 역강화되어 있을 수 있으며, 역강화된 것은 저주받았습니다. {special}에는 상형문자가 있습니다. 게임은 무작위 후보 둘 중에서 힘 요구치가 그 시점에 당신이 가졌을 만한 힘에 더 가까운 것을 남깁니다.',
  ratKing:
    '예외: {king}의 보물 상자에 든 무기와 갑옷은 저주가 추가되지 않은 채 강화 수치가 더 내려갑니다. 최저 {lowest}까지 내려갈 수 있고 저주받지 않았을 수도 있습니다. 그곳의 투척 무기는 한 개씩 나옵니다.',
  statueWeapon:
    '{statue}이 떨어뜨리는 무기는 항상 마법이 부여되어 있고, 저주받았거나 역강화된 경우가 없습니다.',
  equipSpeed:
    '갑옷이 너무 무거울 때처럼 이동이 느려진 상태에서는 갑옷을 갈아입는 시간도 길어집니다.',
  equipTime: '착용에 걸리는 턴: {one}. 사용 중인 것과 교체: {swap}.',
  beforePick:
    '무작위 후보 하나가 각 강화 수치로 나올 확률입니다. 둘 중 하나를 남기므로 실제 확률은 조금 달라집니다.',
  repair:
    '어떤 방법으로든 강화하면 내구도가 모두 회복됩니다. 망가진 아이템에 {upgrade}를 쓰면 수리만 되고 강화 수치는 오르지 않습니다.',
  repairEnchant: '{enchant}도 수리하지만, 부여된 마법이나 상형문자가 다른 것으로 바뀝니다.',
  repairStone: '{stone}로도 무기를 수리할 수 있지만, 지금과 다른 무게중심을 골라야 합니다.',
  repairTempering: '{tempering}는 명중할 때마다 내구도를 한 번분 회복합니다.',
  repairAuto:
    '{autoRepair}은 맞을 때마다 금화 {gold}개를 써서 내구도를 한 번분 회복합니다. 무거운 갑옷일수록 많이 듭니다. 금화가 부족하면 수리되지 않습니다.',
  beyondHits:
    '{top} 초과에서는 강화 수치가 하나 오를 때마다 {step}번씩 더 줄고, {level}부터는 {floor}번입니다.',
  reforge:
    '한 번 이상 강화한 {sword}는 재련할 수 있습니다. 재련에 쓴 이 검은 사라지고 다른 근접 무기의 강화 수치가 하나 오르며, 그 무기에 부여된 마법은 유지됩니다.',
  smith:
    '{smith}는 퀘스트를 마치면 같은 종류의 아이템 두 개를 한 번 합쳐 줍니다. 둘 다 감정되어 있어야 하고, 저주받거나 역강화되지 않아야 합니다. 강화 수치가 높은 쪽은 하나 오르고 다른 하나는 사라집니다. 일반 강화처럼 부여된 마법이나 상형문자가 사라질 수 있습니다.',
  classWorn: '갑옷 능력은 갑옷을 입고 있을 때만 쓸 수 있습니다. 막는 피해는 만들 때 고정됩니다.',
  classNpc:
    '갑옷 능력은 적이 아닌 캐릭터에게도 적용됩니다. {shopkeeper}이 이렇게 맞으면 달아나고, 판매 중인 상품이 모두 사라집니다.',
  healthCost:
    '갑옷 능력을 쓰면 현재 체력의 삼분의 일이 소모되며, 체력이 {minimum} 이상이어야 합니다.',
  warriorArmor:
    '영웅의 도약: 선택한 칸으로 뛰어듭니다. 착지 지점 옆의 모두가 {turns}턴 동안 {paralysis} 상태가 됩니다. 남은 체력이 {share}% 이하인 {berserker}는 {fury} 상태가 됩니다.',
  mageArmor:
    '용암 분출: 시야 안의 모두가 {burning} 상태가 되고, {turns}턴 동안 {roots} 상태가 됩니다.',
  rogueArmor:
    '연막탄: 시야 안의 빈 칸으로 뛰어갑니다. 당신에게 보였던 모두가 {turns}턴 동안 {blindness} 상태가 되고, 적은 당신을 놓칩니다.',
  huntressArmor: '귀검: 시야 안의 모두를 손에 든 무기로 공격하며, 공격 한 번의 시간이 걸립니다.',
  onEmptyCell: '빈 칸에 던질 때',
  lasts: '{status}: {turns}턴',
  bleeds: '{status}(시작 강도는 입힌 피해량)',
  furyCondition: '광전사 전용. 도약 후 남은 체력이 충분히 낮을 때.',
  starts: '처음부터 가진 직업',
  labelled: '{label}: {value}',
  rulesTitle: '공통 규칙',
  seeNotes: '{line}(공통 규칙 참고)',
  soldSometimes: '{depth}층 상점: 금화 {price}개, {chance} 확률로 진열',
  beyondTable:
    '표는 {top}까지만 있습니다. 그보다 위에서는 강화 수치가 하나 오를 때마다 마지막 두 행의 차이만큼 변합니다.',
  losesEnchantment:
    '마법이 부여된 무기를 강화하면 부여된 마법이 사라질 수 있습니다. 강화 수치가 높을수록 사라지기 쉽습니다. 확률: {page}.',
  losesGlyph:
    '상형문자가 새겨진 갑옷을 강화하면 상형문자가 사라질 수 있습니다. 강화 수치가 높을수록 사라지기 쉽습니다. 확률: {page}.',
} satisfies WikiTranslation<typeof en>;
