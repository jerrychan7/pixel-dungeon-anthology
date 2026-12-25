import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'O monstro ataca outros monstros à vista; sem nenhum à vista, ainda vai atrás de você.',
    Barkskin: 'Armadura extra que vai diminuindo.',
    Bleeding: 'Você perde vida a cada turno, cada vez menos.',
    Blindness: 'Você só vê as células vizinhas e não consegue ler pergaminhos.',
    Burning: 'Você sofre dano de fogo.',
    Charm:
      'Você não pode atacar corpo a corpo quem lançou o encanto em você; armas de arremesso e varinhas funcionam normalmente.',
    Combo: 'Golpes do gladiador em sequência rápida causam dano extra.',
    Cripple: 'O movimento fica mais lento.',
    Disguise: 'Você parece ser de outra classe. Só a aparência muda.',
    Frost: 'Congelamento total: você não pode agir.',
    Hunger: 'Você precisa comer.',
    Invisibility: 'Os monstros não veem você.',
    Levitation: 'Você flutua sobre armadilhas, abismos e água.',
    Light: 'Você enxerga mais longe em lugares escuros.',
    MindVision: 'Você sente todos os monstros do andar.',
    Ooze: 'O muco cáustico corrói você até ser lavado.',
    Paralysis: 'Você não pode agir.',
    Poison: 'Você perde vida a cada turno; quanto mais tempo resta, maior o dano.',
    Rage: 'O monstro corre em direção ao barulho e passa por células que normalmente evita, como armadilhas.',
    Roots: 'Você não pode sair do lugar, mas ainda pode atacar.',
    Shadows: 'Os monstros não veem você, e você só vê as células adjacentes.',
    Terror: 'O monstro foge de quem o assustou.',
    Vertigo:
      'Cada passo vai numa direção aleatória; se o caminho estiver bloqueado, você fica no lugar.',
    Slow: 'Tudo o que você faz demora mais.',
    Health: 'Ervas curam você devagar enquanto você não sai do lugar.',
    HerbalArmor: 'Raízes ao seu redor absorvem dano enquanto você não sai do lugar.',
    Marked: 'Marca para o fogo sacrificial.',
    DeferedDamage: 'Dano adiado por um glifo, cobrado aos poucos.',
  },
  does: {
    barkskin:
      'Perde um ponto de intensidade a cada turno. Com intensidade {level}, por exemplo, soma até {armor} ao dano absorvido e dura {turns} turnos.',
    barkskinFrom:
      'Uma Guardiã que pisa em grama alta ou numa planta recebe uma intensidade de um terço da vida máxima (arredondado para baixo); comer {carpaccio} às vezes dá um quarto (arredondado para baixo). Receber o efeito de novo só sobe para o valor novo se ele for maior; não se soma.',
    bleeding:
      'A cada turno, a intensidade cai para um valor aleatório entre a metade e um pouco menos que a atual, e você perde essa quantidade de vida.',
    burning:
      'Pode destruir um pergaminho guardado na mochila ou assar carne misteriosa, e incendeia o chão inflamável. Quanto mais vida você tiver perdido, mais provável é o fogo apagar antes do tempo; com a vida cheia, isso nunca acontece.',
    charm:
      'Um monstro sob encanto normalmente não pode atacar quem lançou o encanto, mas alguns ainda atacam. Eles estão listados em {glyph}.',
    combo:
      'A sequência acaba se o próximo golpe demorar demais. A tabela está nesta página: {page}',
    cripple: 'O ataque não é afetado.',
    disguise:
      'Beber de novo do {well} acrescenta {again} turnos e troca para outro disfarce, nunca o da sua própria classe.',
    fury: 'Só o berserker recebe este efeito, com {health} de vida ou menos.',
    gases:
      'O gás tóxico não causa dano, e você não recebe nenhum destes efeitos: {list}. Os que você já tem continuam.',
    hunger:
      'A fome é verificada no começo e depois no intervalo da tabela abaixo. Enquanto você está morrendo de fome, a vida para de se regenerar e cada verificação tem {chance} de chance de causar {damage} de dano. O intervalo é maior enquanto você está com o efeito {shadows}.',
    paralysis:
      'Durante a paralisia ou o congelamento, a esquiva do herói é {evasion} do normal; um monstro paralisado não consegue se esquivar. Sofrer dano pode encerrar a paralisia: quanto maior o dano em relação à vida, mais provável.',
    shadows:
      'Vem de ficar na luz do {garden} sem inimigo à vista e desaparece {turns} turnos depois que você sai. Com este efeito, a fome avança {slower} vezes mais devagar.',
    slowness:
      'Quanto mais turnos restam, maior a lentidão; a velocidade volta ao normal conforme o efeito acaba.',
    sniper: 'O próximo arremesso no inimigo marcado leva {time} do tempo normal.',
    terror: 'Sofrer dano encerra o efeito, a não ser que ainda restem {turns} turnos ou mais.',
    weakness: 'Quando o efeito começa, todas as varinhas perdem as cargas.',
    marked:
      'Morrer com a marca conta como sacrifício a um fogo sacrificial no andar. Um monstro só conta se ainda der experiência a você. Um herói com a marca passa a marca para quem ele acertar com um ataque corpo a corpo ou uma arma de arremesso, mas não ao atirar com uma varinha.',
    herbalArmor:
      'Obtido pela planta, o efeito pode absorver um dano igual a {share} da sua vida máxima. Em monstros, não faz nada.',
    deferred: 'Continua até todo o dano adiado ser sofrido. Mais dano adiado se soma ao que falta.',
    amok: 'Como um monstro com o efeito {rage}, ele passa por células que normalmente evita, como armadilhas.',
    blindness: 'Um monstro cego também só vê as células vizinhas.',
    frost: 'A carne misteriosa na mochila pode virar carpaccio congelado.',
    levitation:
      'Quando acaba, você pousa e ativa o que está embaixo: uma armadilha dispara e, sobre um abismo, você cai.',
  },
  value: {
    upTo: 'até {turns}',
    ofNormal: '{speed} do normal',
    atLeast: 'pelo menos {distance} células',
    ofMaximum: '{share} da vida máxima',
  },
  ends: {
    reload: 'Carregar um jogo salvo.',
    burningWater: 'Pisar na água, a não ser que você esteja levitando.',
    burningFrost: 'Sofrer congelamento.',
    anyDamage: 'Sofrer qualquer dano.',
    fury: 'A vida voltar a ficar acima do limite.',
    invisibility:
      'Com um inimigo à vista: atacar corpo a corpo, usar uma varinha, ler um pergaminho ou usar o salto da armadura do guerreiro. Arremessar não encerra o efeito.',
    ooze: 'Pisar na água.',
    roots: 'Levitar. Nada que já esteja flutuando pode ficar enraizado.',
    shadows: 'Um inimigo aparecer à vista.',
    sniper: 'Arremessar uma arma em qualquer inimigo gasta o efeito.',
    herbalHealing: 'Sair do lugar ou chegar à vida máxima.',
    herbalArmor: 'Sair do lugar ou esgotar o que pode absorver.',
  },
  ring: 'Encurta alguns efeitos negativos (fontes marcadas com ◆) e pode reduzir o dano de fogo, envenenamento, gás tóxico, relâmpago e da magia de alguns monstros a um valor menor aleatório.',
  ringCursed: 'Um anel com nível negativo não encurta nada.',
  stack: {
    adds: 'o tempo se soma',
    replaces: 'substitui o valor anterior',
    larger: 'fica o valor maior',
  },
  from: {
    always: 'O herói sempre tem',
    berserker: 'Berserker cuja vida cai a {percent}% ou menos',
    gladiator: 'Golpes corpo a corpo do gladiador',
    sniper: 'Acerto com arma de arremesso da atiradora ou do mago de batalha',
    markedHero: 'Ser atingido por um herói marcado',
    warlock: 'Ganho de experiência do bruxo',
  },
  condition: {
    heroOnly: 'só o herói',
    sniperTime: 'dura {factor} vezes o tempo normal de ataque da arma',
  },
  strength: 'intensidade',
  damageOf: '{damage} de dano com {health} de vida',
  hero: {
    rogue: 'Ladino',
    others: 'Outras classes',
  },
  head: {
    ringDuration: 'Duração do efeito',
    ringResist: 'Chance de resistir ao dano',
    ends: 'Como termina antes',
    immune: 'Imunes',
    level: 'Intensidade inicial',
    total: 'Dano total',
    average: 'Média',
    healthLeft: 'Vida restante',
    goesOut: 'Chance de apagar por turno',
    hero: 'Herói',
    hungry: 'Fome após',
    starving: 'Morrendo de fome após',
    damageTaken: 'Dano sofrido',
    breaks: 'Chance de acabar',
    left: 'Turnos restantes',
    now: 'Dano neste turno',
    actionTime: 'Tempo por ação',
    every: 'Verificação a cada',
    food: 'Alimento',
    restores: 'Adia a fome em',
  },
  rules: {
    title: 'Efeito repetido e o {ring}',
    repeat:
      'A não ser que a fonte diga outra coisa, receber um efeito que você já tem funciona assim:',
  },
  food: {
    all: 'toda a fome',
  },
  hunger: {
    more: 'Mais nesta página: {page}',
  },
  fact: {
    damagePerTurn: 'Dano por turno',
    damageDealt: 'Dano causado',
    speed: 'Velocidade de movimento',
    view: 'Distância de visão',
    strength: 'Força',
    restores: 'Vida recuperada por vez',
    restoresEvery: 'Recupera a cada',
  },
} satisfies WikiTranslation<typeof en>;
