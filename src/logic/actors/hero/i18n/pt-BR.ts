// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'você',
    levelUp: 'Subiu de nível!',
    catchFire: 'Você está pegando fogo!',
    paralysed: 'Você foi paralisado!',
    poisoned: 'Você foi envenenado!',
    cantMove: 'Você não consegue se mover!',
    weakened: 'Você se sente enfraquecido!',
    blinded: 'Você está cegado!',
    furious: 'Você ficou furioso!',
    furiousStatus: 'furioso',
    charmed: 'Você foi encantado!',
    crippled: 'Você foi aleijado!',
    bleeding: 'Você está sangrando!',
    spinning: 'Tudo está girando em torno de você!',
    somethingElse: 'Há algo mais aqui',
    lockedChest: 'Este baú está bloqueado e você não tem a chave para abri-lo',
    lockedDoor: 'Você não tem uma chave correspondente.',
    noticed: 'Você percebeu algo.',
  },
  WndResurrect: {
    yes: 'Sim, vou lutar!',
    no: 'Não, eu desisto.',
  },
  HeroClass: {
    warrior: 'guerreiro',
    warriorPerk1: 'Guerreiros começam com 11 pontos de força.',
    warriorPerk2:
      'Guerreiros começam com uma espada curta única. Esta espada pode ser posteriormente "reforjada" para aprimorar outra arma corpo a corpo.',
    warriorPerk3: 'Guerreiros são menos hábeis com armas de arremesso.',
    warriorPerk4: 'Qualquer pedaço de comida recupera um pouco de vida quando comidos.',
    warriorPerk5: 'Poções de Força são identificadas desde o início.',
    mage: 'mago',
    magePerk1:
      'Magos começam com uma única Varinha de Mísseis Mágicos. Esta varinha pode ser posteriormente "desencantada" para melhorar outra varinha.',
    magePerk2: 'Magos recarregam suas varinhas mais rápido.',
    magePerk3:
      'Quando ingerido, qualquer pedaço de comida recupera 1 carga de todas as varinhas no inventário.',
    magePerk4: 'Magos podem usar varinhas como uma arma de combate.',
    magePerk5: 'Pergaminhos de Identificação são identificados desde o início.',
    rogue: 'ladino',
    roguePerk1: 'Ladrões começam com um Anel de Sombras +1.',
    roguePerk4: 'Ladrões são peritos na detecção de portas e armadilhas escondidas.',
    roguePerk5: 'Ladrões podem ficar sem comida por mais tempo.',
    roguePerk6: 'Pergaminhos de Mapeamento de Magia são identificados desde o início.',
    huntress: 'caçadora',
    huntressPerk1: 'Caçadoras começam com 15 pontos de vida.',
    huntressPerk2: 'Caçadoras começam com um Bumerangue, mas ele é atualizável.',
    huntressPerk3:
      'Caçadoras são peritas em armas de aremesso, e tem bonus de ataque quando usadas.',
    huntressPerk4: 'Caçadoras ganham mais vida a partir de gotas de orvalho.',
    huntressPerk5:
      'Caçadoras podem sentir monstros por perto, mesmo que eles estejam escondidos atrás de obstáculos.',
  },
  HeroSubClass: {
    gladiator: 'gladiador',
    gladiatorDesc:
      'Um ataque bem sucedido com arma branca permite que o _Gladiador_ inicie um combo, onde no próximo ataque causa mais danos',
    berserker: 'berserker',
    berserkerDesc:
      'Quando gravemente ferido, o _Furia_ entra em um estado de fúria selvagem aumentando significativamente seu potencial de dano.',
    warlock: 'bruxo',
    warlockDesc:
      'Depois de matar um inimigo o _Bruxo_ consome a sua alma. Ele cura as feridas e preenche sua fome.',
    battlemage: 'mago de batalha',
    battlemageDesc:
      'Ao lutar com uma varinha, o _Mago_ causa dano adicional, dependendo do número atual de cargas. Cada ataque bem sucedido restaura 1 carga para esta varinha.',
    assassin: 'assassino',
    assassinDesc:
      'Ao realizar um ataque surpresa, o _Assassino_ inflige danos adicionais ao seu alvo.',
    freerunner: 'corredor',
    freerunnerDesc:
      'O _Corredor_ pode se mover quase duas vezes mais rápido do que a maioria dos monstros. Quando ele estiver em correndo, é muito mais difícil de acertá-lo. Para isso, ele deve estar livre e não ficar com fome.',
    sniper: 'atiradora',
    sniperDesc:
      '_Atirador_ é capaz de detectar pontos fracos na armadura de um inimigo mais efetivamente quando estiver usando uma arma de mísseis.',
    warden: 'Guardiã',
    wardenDesc:
      'Tendo uma forte ligação com as forças da natureza o _Guarda_ tem uma capacidade de conseguir gotas de orvalho e sementes de plantas. Também, pisar em grama alta concede um escudo temporário.',
  },
  Backpack: {
    name: 'mochila',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
