// ko 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: '소개',
    text: '코드 & 그래픽: Watabou\n음악: Cube_Code\n\n이 게임은 Brian Walker의 Brogue에서 영감을 받았습니다. Windows, Mac OS, Linux에서 해 보세요. 정말 멋집니다! ;)\n\n자세한 정보는 공식 웹사이트를 방문하세요:',
    portedFrom: '{game}에서 이식',
    edition:
      '이 버전은 Pixel Dungeon을 TypeScript로 처음부터 다시 만든 것으로, GPLv3로 배포됩니다. 이미지는 Watabou의 Pixel Dungeon(GPLv3)에서 가져와 한 장으로 합치고 WebP로 변환했습니다.',
    translations:
      '번역은 Shattered Pixel Dungeon, Easier Sprouted PD, Remixed Dungeon에서 가져와 수정하고 보충했습니다.',
  },
  AmuletScene: {
    amulet: '옌더의 부적',
    text: '당신은 마침내 옌더의 부적을 거머쥐었습니다. 이 힘을 이용해서 당신은 세상을 손에 넣거나 아니면 평화와 번영을 가져다 주는 등 여러 가지 일을 할 수 있습니다. 어쨌든, 당신의 인생은 완전히 바뀔 것이고, 게임은 여기서 끝날 겁니다. 아니면, 아주 잠시 필멸자로 남을 수도 있고요.',
    exit: '오늘은 여기까지',
    stay: '아직 할 일이 남았다',
  },
  BadgesScene: {
    title: '당신이 획득한 배지',
    locked: '잠긴 배지',
  },
  ExitButton: {
    back: '뒤로',
  },
  InterlevelScene: {
    descending: '내려가는 중',
    ascending: '올라가는 중',
    loading: '로드 중',
    resurrecting: '부활 중',
    returning: '돌아오는 중',
    falling: '떨어지는 중!',
    fileNotFound: '파일을 찾지 못함. 어떠한 이유로...',
    error: '무언가 잘못되었습니다...',
  },
  RankingsScene: {
    title: '최고 랭킹',
    noGames: '아직 한 번도 모험하지 않았습니다.',
    total: '총 모험 횟수: ',
    noInfo: '추가 정보가 없습니다.',
    unreadable: '랭킹을 읽지 못했습니다.',
  },
  StartScene: {
    selectHero: '영웅을 선택하세요',
    challenges: '도전',
    unlock: '이 직업을 해금하려면 다른 직업으로 세 번째 보스를 처치하세요',
    load: '불러 오기',
    newGame: '새 게임 시작',
    erase: '현재 게임 삭제',
    depthLevel: '층: {depth}, 레벨: {level}',
    really: '정말 게임을 새로 시작 하시겠습니까?',
    warning: '현재 게임 진행 상황은 지워집니다.',
    yes: '네, 새로운 게임 시작',
    no: '아니오, 메인 메뉴로',
    winTheGame: '"도전"을 해제하려면, 아무 직업으로 게임을 클리어 하세요.',
    damagedSave: '이 직업의 저장 게임을 읽을 수 없습니다. 새 게임을 시작하면 사본이 보관됩니다.',
  },
  SurfaceScene: {
    pet: '반려동물',
    gameOver: '게임 오버',
  },
  TitleScene: {
    name: '픽셀 던전',
    play: '시작',
    rankings: '랭킹',
    badges: '배지',
    about: '소개',
    settings: '설정',
    exit: '게임 나가기',
    stay: '머무르기',
    leaveAnyway: '그래도 나가기',
  },
} satisfies Translation<typeof en, 'ko'>;
