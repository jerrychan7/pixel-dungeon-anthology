// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: '가방이 가득차서 {item}을(를) 넣을 수 없습니다.',
    throwPrompt: '던질 방향을 선택하세요',
    broken: '잦은 사용으로 {item}이(가) 망가졌습니다.',
    goingToBreak: '잦은 사용으로 {item}이(가) 곧 망가질 것 같습니다.',
  },
  Amulet: {
    name: '옌더의 부적',
    info: '옌더의 부적은 정체불명의 가장 강력한 유물입니다. 이 부적은 소유자의 의지가 충분하다면 어떤 소원이든 성취할 수 있다고 합니다.',
  },
  Ankh: {
    name: '앙크',
    info: '영생을 상징하는 고대의 물건으로 소유자의 생명을 되살릴 수 있는 능력이 있습니다. 부활할 시 장착하지 않은 모든 아이템은 손실됩니다.',
  },
  ArmorKit: {
    selectArmor: '강화할 갑옷을 선택하세요.',
    upgraded: '방어구 키트로 {item}을(를) 강화했습니다.',
    name: '방어구 키트',
    info: '이 키트를 사용하면 기존 방어구의 모든 속성을 유지한 상태로 "에픽 방어구"로 변환할 수 있습니다. 이 키트를 사용하면 자신의 직업에 따른 특별한 기능을 제공하며,  여기에 재봉술이나 무두질 또는 대장장이 기술 같은 능력은 필요하지 않습니다.',
  },
  Bomb: {
    name: '폭탄',
    killed: '자신의 폭탄에 목숨을 잃었습니다...',
    info: '검은 화약이 가득 든 비교적 작은 폭탄입니다. 편리하게도 던지면 도화선에 자동으로 불이 붙습니다.',
  },
  DewVial: {
    autoDrink: '이슬병이 당신의 상처를 치유하기 위해 비워졌습니다.',
    collected: '이슬을 이슬병에 모았습니다.',
    full: '이슬병이 가득 찼습니다.',
    empty: '이슬병이 비어있습니다.',
    name: '이슬병',
    info: '이 작은 병에 넘치는 이슬을 저장할 수 있습니다. 나중에 병이 가득 차면, 치명적인 위험이 닥친 순간에 이슬이 자동으로 소비됩니다.',
  },
  Dewdrop: {
    name: '이슬',
    info: '수정처럼 맑은 이슬입니다.',
  },
  EquipableItem: {
    unequipCursed: '{item}은(는) 저주로 인해 해제 할 수 없습니다!',
  },
  Gold: {
    name: '금화',
    collect: '나중에 상점에서 사용할 수 있는 금화를 수집하세요.',
    pile: '금화 {amount}개가 쌓여 있습니다. {hint}',
    one: '금화 한 개. {hint}',
  },
  Heap: {
    mimic: '이것은 미믹입니다!',
  },
  Honeypot: {
    name: '꿀단지',
    info: '이 작은 꿀단지에는 꿀이 많지 않지만, 황금 벌 한 마리가 들어 있으며 떠나려 하지 않습니다.',
  },
  KindOfWeapon: {
    equipCursed: '당신은 움찔했습니다. 손이 저도 모르게 {item}을(를) 꽉 움켜쥡니다.',
  },
  LloydsBeacon: {
    preventing: '이 장소에 있는 강력한 마법 오라가 로이드의 신호기 사용을 방해했습니다!',
    creatures:
      '근처의 생물체가 내는 정신적인 오라 때문에 일시적으로 로이드의 신호기를 사용할 수가 없습니다.',
    set: '로이드의 신호기에 현재 위치를 등록시켰습니다. 언제라도 이 위치로 돌아갈 수 있습니다.',
    info: '로이드의 신호기는 저장된 위치로 귀환할 수 있는 복잡한 마법 장치 입니다.',
    setAt: '\n\n이 신호기는 픽셀 던전의 {depth}층 어딘가에 등록되어 있습니다.',
    name: '로이드의 신호기',
  },
  TomeOfMastery: {
    blinded: '눈이 먼 상태에서는 읽을 수 없습니다.',
    mastery: '어느 길을 걸으시겠습니까?',
    decideLater: '나중에 결정',
    remastery: '{way}(으)로 다시 전직하시겠습니까?',
    ok: '네, 다시 전직하겠습니다',
    maybeLater: '나중에',
    remasteryName: '재전직의 서',
    name: '전직의 서',
    info: '두껍지 않지만 가죽으로 마감된 이 책은 읽는데 시간이 좀 걸리겠지만 당신에게 많은 영감을 줄 수 있다는 걸 명심하세요.',
    chosen: '{way}의 길을 선택했습니다.',
  },
  Torch: {
    name: '횃불',
    info: '이건 어두침침한 악마의 회랑에서는 필수적인 아이템입니다.',
  },
  Weightstone: {
    selectWeapon: '무게중심을 조절할 무기를 선택하세요.',
    fast: '{item}의 무게중심을 공격 속도에 맞췄습니다.',
    accurate: '{item}의 무게중심을 정확성에 맞췄습니다.',
    choice: '{item} 의 무게중심을 어떻게 조절하시겠습니까?',
    forSpeed: '공격 속도',
    forAccuracy: '정확성',
    cancel: '나중에',
    name: '무게추',
    info: '무게추를 사용해 근접 무기의 무게중심을 조절하여 무기의 공격 속도나 정확성을 높일 수 있습니다.',
  },
  Trade: {
    sale: '판매 중: {item} - {price}g',
    buy: '구매 가격 {price}g',
    sell: '판매 가격 {price}g',
    sellOne: '1개당 판매 가격 {price}g',
    sellAll: '모두 판매 가격 {price}g',
    cancel: '돌아가기',
    sold: '{item}을(를) {price}g 에 판매했습니다.',
    bought: '{item}을(를) {price}g 에 구매했습니다.',
    selectItem: '판매할 아이템을 선택 하세요',
  },
} satisfies Translation<typeof en, 'ko'>;
