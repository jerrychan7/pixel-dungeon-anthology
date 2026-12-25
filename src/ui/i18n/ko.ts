// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '마시기',
    drop: '떨어뜨리기',
    throw: '던지기',
    endTheGame: '게임 끝내기',
    apply: '적용',
    equip: '장착',
    unequip: '해제',
    shatter: '깨뜨리기',
    set: '위치 지정',
    return: '귀환',
    read: '읽기',
    light: '불 붙이기',
    spectralBlades: '귀검',
    moltenEarth: '용암 분출',
    smokeBomb: '연막탄',
    heroicLeap: '영웅의 도약',
    open: '열기',
    eat: '먹기',
    mine: '채굴',
    zap: '발사',
    merge: '합치기',
    disenchant: '마법 분해',
    reforge: '재주조',
    plant: '심기',
  },
  About: {
    sourceCode: '이 버전의 소스 코드',
    licenses: '라이선스',
  },
  Language: {
    loadFailed: '{name}을(를) 불러오지 못했습니다. 영어로 표시합니다.',
    retry: '다시 시도',
    retrying: '다시 시도 중…',
    connectionFailed: '{name}을(를) 불러오지 못했습니다. 네트워크 연결을 확인하세요.',
    refresh: '게임이 업데이트되었습니다. 페이지를 새로고침하세요.',
    close: '닫기',
  },
  App: {
    newVersion: '새 버전이 준비되었습니다.',
    update: '업데이트',
    pageTitle: 'Pixel Dungeon Anthology: 웹 에디션',
    readingSaves: '저장된 게임을 읽는 중...',
    loadingImages: '이미지 불러오는 중',
    imageProgress: '이미지 불러오기 진행률',
    retry: '다시 시도',
    slow: '시간이 오래 걸리고 있습니다. 계속 기다리거나 페이지를 새로고침하세요.',
    saveFailed: '게임을 저장하지 못했습니다. 지금 페이지를 닫으면 진행 상황을 잃게 됩니다.',
    saveFull:
      '저장하지 못했습니다: 브라우저 저장 공간이 부족합니다. 공간을 확보해 주세요. 이 사이트의 데이터를 지우면 저장 기록이 사라지니 지우지 마세요.',
    close: '닫기',
    pageFailed: '페이지를 불러오지 못했습니다. 네트워크 연결을 확인하고 다시 시도하세요.',
    newerSave:
      '이 저장 데이터는 더 새로운 버전의 게임에서 기록한 것입니다. 페이지를 새로 고쳐 최신 버전을 받으세요. 저장 데이터는 바뀌지 않았습니다. 새로 고친 뒤에도 이 안내가 보이면 잠시 후에 다시 시도하세요.',
    refresh: '새로 고침',
  },
  Failure: {
    openSavesDetail: '브라우저가 저장 데이터베이스를 열지 못했습니다.',
    saveSlowDetail: '게임 저장이 너무 오래 걸리고 있습니다.',
    seeConsole: '자세한 내용은 브라우저 콘솔에 있습니다.',
    startFailed: '게임을 시작하지 못했습니다. 페이지를 새로고침하세요.',
    unsupported: '이 브라우저에서는 게임을 실행할 수 없습니다.',
    unsupportedDetail:
      '저장에 필요한 기능(navigator.locks와 IndexedDB)이 브라우저에 없습니다. 브라우저가 너무 오래되었거나, 로컬 네트워크의 http 주소로 게임을 연 경우에 발생합니다. https 또는 localhost를 사용하세요.',
    tooOldDetail: '브라우저가 너무 오래되었습니다. 업데이트하거나 다른 브라우저를 사용하세요.',
    readSaves: '저장된 게임을 읽지 못했습니다.',
    openElsewhere: '게임이 이미 다른 탭에서 열려 있습니다. 그 탭을 닫은 뒤 다시 시도를 누르세요.',
    images: '이미지를 불러오지 못했습니다. 다시 시도해도 안 되면 페이지를 새로고침하세요.',
    imagesDetail: '불러오지 못한 이미지: {count}개 ({names}).',
    crashed: '게임에서 문제가 발생했습니다. 페이지를 새로고침하세요.',
    screen: '화면에서 문제가 발생했습니다. 페이지를 새로고침하세요.',
    screenStart: '화면을 시작하지 못했습니다.',
    webgl2:
      '이 브라우저는 WebGL2를 열 수 없어 던전을 그릴 수 없습니다. 최신 브라우저를 사용하거나 브라우저 설정에서 하드웨어 가속을 켜세요.',
    endRun: '이번 게임을 끝내는 중에 문제가 발생했습니다. 페이지를 새로고침하세요.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'ko'>;
