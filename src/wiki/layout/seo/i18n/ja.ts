import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  anthology: {
    full: 'Pixel Dungeon Anthology: Web Edition',
    short: 'Pixel Dungeon Anthology',
  },
  image: {
    alt: 'Pixel Dungeonのヒーロー、モンスター、アイテム',
  },
  directory: {
    title: 'Wiki一覧',
    description:
      'Pixel Dungeon Anthologyの各ゲームのWiki。ゲームごとのアイテム、モンスター、階層、ルールを掲載。',
  },
  home: {
    title: 'Pixel Dungeon Wiki：バージョン{version}のアイテム、モンスター、ルール',
    description:
      '原作Pixel Dungeon（{version}）の解説。アイテム、モンスター、階層、状態変化、攻略を、ゲームのコードから取った数値で掲載。',
  },
  'interface/screen': {
    title: 'ダンジョン画面：全アイコンとボタン',
    description:
      'Pixel Dungeonの画面にあるバー、アイコン、地図の印、浮かぶ数字の意味と、タップしたときの動作。説明付きの画像あり。',
  },
  'interface/controls': {
    title: '操作方法：タッチ、マウス、キーボード',
    description:
      'ブラウザ版Pixel Dungeonをタッチ、マウス、キーボードで遊ぶ方法。タップ、休息、投げる、杖を振る、移動と拡大縮小。',
  },
  'interface/windows': {
    title: 'ウィンドウとメニュー：荷物と各画面',
    description:
      'Pixel Dungeonの荷物に表示される数字と色の意味、アイテム、ヒーロー、図鑑、日誌、設定の各ウィンドウの内容。',
  },
  heroes: {
    title: 'ヒーロー：職業、サブクラス、鎧の能力',
    description:
      '戦士、魔術師、盗賊、女猟師の初期装備、職業の特性、鎧の能力、それぞれ二つのサブクラスと習熟の学術本。',
  },
  weapons: {
    title: '武器：ダメージ、必要な力、命中',
    description:
      'Pixel Dungeonの全{n}種類の武器のダメージ、必要な力、速さ、命中。近接と投擲の一覧表と入手場所。',
  },
  armor: {
    title: '鎧：防ぐダメージ、必要な力、強化',
    description:
      'Pixel Dungeonの全{n}種類の鎧が防ぐダメージ、必要な力、強化による変化、入手場所のまとめ。',
  },
  potions: {
    title: 'ポーション：効果、価格、出やすさ',
    description:
      'Pixel Dungeonの全{n}種類のポーションを飲んだとき、投げたときの効果と価格、出やすさ、見つかる階。',
  },
  scrolls: {
    title: '巻物：効果、価格、出やすさ',
    description:
      'Pixel Dungeonの全{n}種類の巻物の効果、価格、出やすさと、各地域にある強化の巻物の数。',
  },
  wands: {
    title: '杖：強化値ごとのダメージと効果',
    description:
      'Pixel Dungeonの全{n}種類の杖の強化値ごとのダメージ、持続ターン、リチャージ、魔法弾の飛び方、入手場所。',
  },
  rings: {
    title: '指輪：強化値ごとの効果',
    description:
      'Pixel Dungeonの全{n}種類の指輪の強化値ごとの効果、同じ指輪二つの効果が重なるかどうか、入手場所。',
  },
  food: {
    title: '食料と種：空腹、回復、植物',
    description:
      'Pixel Dungeonの食料が空腹を満たす量と副作用、{n}種類の種から育つ植物の効果、入手場所のまとめ。',
  },
  'other-items': {
    title: 'その他のアイテム：鍵、バッグ、クエスト品',
    description:
      'Pixel Dungeonの鍵、バッグ、クエスト品、爆弾、雫、松明の用途、アンクで復活しても残る物、売れない物、入手元。',
  },
  monsters: {
    title: 'モンスター：体力、ダメージ、命中率、戦利品',
    description:
      'Pixel Dungeonの通常のモンスター全{n}種類の体力、ダメージ、命中率、防御力、出現階、戦利品、耐性、特殊攻撃。',
  },
  bosses: {
    title: 'ボス：能力値、攻撃、戦利品',
    description:
      '原作Pixel Dungeonの全ボスの体力、ダメージ、攻撃、無効、戦利品。ネタバレを含み、表示前に確認がある。',
  },
  characters: {
    title: 'NPC：クエスト、報酬、小売店主',
    description:
      'Pixel Dungeonの四体の依頼主が現れる場所、頼みごとと報酬、さらに小売店主、鼠の王、金の蜂、鏡像のまとめ。',
  },
  effects: {
    title: '状態変化：原因と続くターン数',
    description:
      '毒、燃焼、麻痺、不可視など、Pixel Dungeonの状態変化の効果、原因、続くターン数、途中で終わる条件のまとめ。',
  },
  enchantments: {
    title: 'エンチャントと刻印：確率と効果',
    description:
      'Pixel Dungeonの全ての武器エンチャントと鎧の刻印の効果、強化値ごとの発動確率、出やすさのまとめ。',
  },
  floors: {
    title: '階層：各階の敵、罠、アイテム',
    description:
      'Pixel Dungeonの各階のモンスター、罠、店の商品、アイテム、新しいモンスターが現れる間隔、夜の変化。',
  },
  rooms: {
    title: '部屋：特殊な部屋にあるもの',
    description:
      'Pixel Dungeonの店、図書室、宝物庫、墓室、魔法の井戸などの特殊な部屋が現れる階と、中にある物。',
  },
  badges: {
    title: 'バッジ：全バッジの獲得方法',
    description:
      '原作Pixel Dungeonの全バッジの獲得方法を分類別に掲載。バッジで解放される内容も。ネタバレを含み、表示前に確認がある。',
  },
  challenges: {
    title: '挑戦と得点：ルール変更と計算方法',
    description:
      'Pixel Dungeonの各挑戦で変わるルール、取れなくなるバッジ、得点の計算方法。ネタバレを含み、表示前に確認がある。',
  },
  'mechanics/combat': {
    title: '命中とダメージ：命中率と防御力',
    description:
      'Pixel Dungeonの攻撃が当たるかの判定、ダメージと防御力の決まり方、奇襲や力の不足による変化。',
  },
  'mechanics/hunger': {
    title: '空腹：いつ空腹や飢餓になるか',
    description:
      'Pixel Dungeonの空腹度が増える速さ、空腹になる時期と体力が減り始める時期、食料がもつ長さ、盗賊の違い。',
  },
  'mechanics/levelling': {
    title: 'レベルアップ：経験値、強化、耐久度',
    description:
      'Pixel Dungeonの各レベルに必要な経験値と上がる能力、アイテムの強化、耐久度、呪いの仕組みのまとめ。',
  },
  'mechanics/identification': {
    title: '識別：ポーション、巻物、装備',
    description:
      'Pixel Dungeonのポーション、巻物、杖、指輪、武器、鎧の識別方法、拾う物の状態、呪いの解き方。',
  },
  'tactics/start': {
    title: '攻略：序盤の階の生き残り方',
    description:
      'Pixel Dungeonの序盤の階を生き残る方法。奇襲、探索、休息、未識別のポーションの試し方を、根拠のルール付きで解説。',
  },
  'tactics/regions': {
    title: '攻略：五つの地域の危険とクエスト',
    description:
      'Pixel Dungeonの五つの地域の危険、クエスト、備え方をルール付きで解説。ネタバレを含み、表示前に確認がある。',
  },
  'tactics/bosses': {
    title: '攻略：ボスとその戦い方',
    description:
      'Pixel Dungeonの各ボスの行動、戦い方、効く状態変化をルール付きで解説。ネタバレを含み、表示前に確認がある。',
  },
  'tactics/classes': {
    title: '攻略：職業ごとの戦い方',
    description:
      'Pixel Dungeonの戦士、魔術師、盗賊、女猟師の強み、序盤の進め方、サブクラスを、根拠のルール付きで解説。',
  },
  example: {
    title: '例：ページで使える部品',
    description:
      'ローカルのプレビューだけにあるページで、Wikiのページを作るのに使える部品を表示する。',
  },
} satisfies WikiTranslation<typeof en>;
