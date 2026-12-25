import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '«{rules}» — тое, што робіць сама гульня. «{advice}» — прапановы гэтай Вікі, выведзеныя з гэтых правіл. Кожная парада мае прычыну са спасылкай на месца, дзе запісаны гэты факт.',
  rules: 'Правілы',
  advice: 'Парады',
  newcomer: 'Яшчэ не асвоіліся з экранам? Спачатку прачытайце: {screen}, {controls}.',
  spoilerBosses: 'На гэтай старонцы паказана, як паводзіць сябе кожны бос і як з ім біцца.',
  spoilerRegions: 'На гэтай старонцы паказаны небяспекі, заданні і босы кожнага рэгіёна.',
  boss: 'Бос',
  immune: 'Імунітэт',
  resists: 'Супраціўляльнасць',
  effect: {
    Paralysis: 'параліч',
    Terror: 'жах',
    Sleep: 'калыханка',
    Poison: 'атрута',
    Burning: 'агонь',
    ToxicGas: 'атрутны газ',
  },
} satisfies WikiTranslation<typeof en>;
