// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'herói',
    levelUp: 'Subiu de nível!',
    catchFire: 'Você está pegando fogo!',
    paralysed: 'Você não consegue se mexer: paralisia!',
    poisoned: 'O veneno tomou conta de você!',
    ooze: 'O muco cáustico está devorando a sua carne. Lave-o!',
    cantMove: 'Você não consegue se mover!',
    weakened: 'Você se sente fraquejar!',
    blinded: 'Você não enxerga nada!',
    furious: 'A fúria tomou conta de você!',
    furiousStatus: 'furioso',
    charmed: 'Você está sob um encanto!',
    crippled: 'Suas pernas não obedecem!',
    bleeding: 'Você está sangrando!',
    spinning: 'Tudo está girando em torno de você!',
    leave: 'Não se sai de Pixel Dungeon assim tão facilmente.',
    somethingElse: 'Há algo mais aqui',
    lockedChest: 'Este baú está trancado e você não tem a chave para abri-lo',
    lockedDoor: 'Você não tem uma chave correspondente.',
    noticed: 'Você percebeu algo.',
    search: 'procurar',
    newLevel:
      'Boas-vindas ao nível {level}! Agora você tem mais saúde e concentração. Ficou mais fácil acertar os inimigos e se esquivar dos ataques deles.',
    youNowHave: 'Você obteve: {item}',
  },
  WndResurrect: {
    message: 'Você morreu, mas recebeu outra chance de vencer esta masmorra. Vai aproveitá-la?',
    yes: 'Sim, vou lutar!',
    no: 'Não, eu desisto.',
  },
  HeroClass: {
    warrior: 'guerreiro',
    warriorPerk1: 'Guerreiros começam com 11 pontos de força.',
    warriorPerk2:
      'Guerreiros começam com uma espada curta única. Esta espada pode ser posteriormente "reforjada" para aprimorar outra arma corpo a corpo.',
    warriorPerk3: 'Guerreiros são menos hábeis com armas de arremesso.',
    warriorPerk4: 'Qualquer pedaço de comida recupera um pouco de vida ao ser comido.',
    warriorPerk5: 'A poção da força é identificada desde o início.',
    mage: 'mago',
    magePerk1:
      'Magos começam com uma varinha de míssil mágico exclusiva. Esta varinha pode ser posteriormente "desencantada" para melhorar outra varinha.',
    magePerk2: 'Magos recarregam suas varinhas mais rápido.',
    magePerk3:
      'Quando ingerido, qualquer pedaço de comida recupera 1 carga de todas as varinhas no inventário.',
    magePerk4: 'Magos podem usar varinhas como uma arma corpo a corpo.',
    magePerk5: 'O pergaminho de identificação é identificado desde o início.',
    rogue: 'ladino',
    roguePerk1: 'Ladinos começam com um Anel das Sombras +1.',
    roguePerk2: 'Ladinos identificam o tipo de um anel ao equipá-lo.',
    roguePerk3: 'Ladinos são hábeis com armaduras leves e se esquivam melhor enquanto usam uma.',
    roguePerk4: 'Ladinos são peritos na detecção de portas e armadilhas escondidas.',
    roguePerk5: 'Ladinos podem ficar sem comida por mais tempo.',
    roguePerk6: 'O pergaminho de mapeamento mágico é identificado desde o início.',
    huntress: 'caçadora',
    huntressPerk1: 'Caçadoras começam com 15 pontos de vida.',
    huntressPerk2: 'Caçadoras começam com um bumerangue único que pode ser aprimorado.',
    huntressPerk3:
      'Caçadoras são peritas em armas de arremesso e ganham dano adicional pelo excesso de força ao usá-las.',
    huntressPerk4: 'Caçadoras ganham mais vida com cada gota de orvalho.',
    huntressPerk5:
      'Caçadoras podem sentir monstros por perto, mesmo que eles estejam escondidos atrás de obstáculos.',
  },
  HeroSubClass: {
    gladiator: 'gladiador',
    gladiatorDesc:
      'Um ataque bem-sucedido com arma corpo a corpo permite que o _Gladiador_ inicie um combo, em que cada golpe seguinte bem-sucedido causa mais dano.',
    berserker: 'berserker',
    berserkerDesc:
      'Quanto mais inimigos cercam o _Berserker_, mais rápido ele ataca. Quando gravemente ferido, o _Berserker_ entra em um estado de fúria selvagem aumentando significativamente seu potencial de dano.',
    warlock: 'bruxo',
    warlockDesc:
      'Depois de matar um inimigo, o _Bruxo_ consome a alma dele. Isso cura suas feridas e sacia sua fome.',
    battlemage: 'mago de batalha',
    battlemageDesc:
      'Ao lutar com uma varinha, o _Mago de Batalha_ causa dano adicional, dependendo do número atual de cargas. Cada ataque bem-sucedido restaura 1 carga desta varinha.',
    assassin: 'assassino',
    assassinDesc:
      'Ao realizar um ataque surpresa, o _Assassino_ inflige danos adicionais ao seu alvo.',
    freerunner: 'corredor',
    freerunnerDesc:
      'O _Corredor_ pode se mover quase duas vezes mais rápido que a maioria dos monstros. Quando está correndo, é muito mais difícil acertá-lo. Para isso, ele não pode estar sobrecarregado nem morrendo de fome.',
    sniper: 'atiradora',
    sniperDesc:
      'A _Atiradora_ é capaz de detectar pontos fracos na armadura do inimigo, ignorando-a ao usar armas de arremesso.',
    warden: 'Guardiã',
    wardenDesc:
      'A forte ligação com as forças da natureza permite à _Guardiã_ colher das plantas sementes e gotas de orvalho. Além disso, pisar em grama alta lhe concede um bônus temporário de armadura.',
  },
  Backpack: {
    name: 'mochila',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
