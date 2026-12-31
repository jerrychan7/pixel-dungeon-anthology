// ko 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: '언어',
    saveFailed: '게임을 저장하지 못해 언어를 바꾸지 않았습니다.',
    unreviewed: '일부 번역 원어민 미검수',
    cancel: '취소',
    keep: '언어 바꾸지 않기',
    reload: '페이지 새로 고침',
  },
  WndItem: {
    durability: '내구도',
  },
  WndHero: {
    catalogus: '도감',
    hero: '영웅',
    stats: '능력치',
    buffs: '버프',
    journal: '일지',
    strength: '힘',
    health: '체력',
    experience: '경험치',
    goldCollected: '획득한 골드',
    maximumDepth: '최대 도달 층수',
  },
  WndCatalogus: {
    title: '도감',
    potions: '물약',
    scrolls: '주문서',
  },
  BadgesList: {
    title: '배지',
  },
  WndBag: {
    bags: '가방',
    backpack: '배낭',
    noWeapon: '무기 없음',
    noArmor: '갑옷 없음',
    noRing: '반지 없음',
  },
  WndBlacksmith: {
    name: '트롤 대장장이',
    prompt:
      '알았다구, 약속은 약속이니깐, 내가 해줄 수 있는 건 이거야: 아이템 2개를 재련해서 더 나은 하나로 만들어주지.',
    select: '재련할 아이템을 선택하세요',
    firstItem: '첫 번째 아이템',
    secondItem: '두 번째 아이템',
    reforge: '재련하기',
  },
  WndChallenges: {
    title: '도전',
  },
  WndClass: {
    mastery: '마스터리',
  },
  WndError: {
    title: '오류',
  },
  WndGame: {
    menuLabel: '메뉴',
    settings: '설정',
    challenges: '도전',
    start: '새 게임',
    rankings: '랭킹',
    mainMenu: '메인 메뉴',
    return: '게임으로 돌아가기',
  },
  WndJournal: {
    title: '일지',
  },
  WndStory: {
    label: '이야기',
  },
  WndRanking: {
    label: '랭킹',
    stats: '능력치',
    items: '아이템',
    badges: '배지',
    levelTitle: '레벨 {level} 의 {className}',
    challenges: '도전 항목',
    strength: '힘',
    health: '체력',
    gameDuration: '게임 시간',
    maximumDepth: '최대 도달 층수',
    mobsKilled: '죽인 몬스터 수',
    goldCollected: '획득한 골드',
    foodEaten: '먹은 음식 수',
    potionsCooked: '제조된 물약',
    ankhsUsed: '사용한 앙크',
    error: '추가 정보를 불러 올 수 없습니다.',
  },
  WndSettings: {
    label: '설정',
    zoomOut: '축소',
    defaultZoom: '기본 배율',
    zoomIn: '확대',
    scaleUp: '확대 UI',
    immersive: '실감 모드',
    brightness: '밝기',
    quickslot: '두 번째 퀵 슬롯',
    music: '음악',
    sound: '효과음',
    agent: '브라우저의 AI가 게임을 보고 조작하도록 허용',
  },
  WndLicenses: {
    originalGame: '원작 게임',
    translations: '번역',
    languageIcon: '언어 버튼 아이콘',
    fonts: '글꼴',
    libraries: '라이브러리',
    fullRecord: '전체 라이선스 기록',
    loading: '불러오는 중…',
    loadFailed: '라이선스 원문을 불러오지 못했습니다.',
    openFile: '파일 직접 열기',
  },
} satisfies Translation<typeof en, 'ko'>;
