import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'As quatro classes',
  classColumn: 'Classe',
  health: 'Vida',
  strength: 'Força',
  weapon: 'Arma',
  carried: 'Também leva',
  quickslot: 'Atalho',
  known: 'Conhecidos no início',
  unlock: 'Desbloqueio',
  none: 'nada',
  always: 'já liberada',
  unlockShort: 'após derrotar o {boss}',
  quantity: '{item} × {n}',
  common:
    'Toda classe também começa com a {armor} (equipada), uma {food} e um {keyring}. Todo o equipamento inicial já vem identificado.',
  unlockHuntress:
    'A classe {huntress} fica bloqueada até que o {boss} (andar {depth}) seja morto uma vez, em qualquer partida e com qualquer classe.',
  traits: 'Características da classe',
  quoted: '“{text}”',
  warrior1: 'A força inicial é {str}; as outras classes começam com {base}.',
  warrior2: 'A {sword} pode ser reforjada: veja {upgrading}.',
  warrior3:
    'Ao arremessar, a precisão é calculada como se a arma exigisse {points} pontos a mais de força. O dano e o tempo de arremesso não mudam.',
  warrior4: 'Comer qualquer alimento também recupera até {heal} de vida.',
  warrior5: 'Já conhecida no início: {potion}.',
  mage1: 'A {wand} pode ser desencantada: veja {upgrading}.',
  mage2:
    'Para o mago, só as varinhas aprimoradas recarregam mais rápido: o tempo de uma carga é de {base} turnos dividido pela raiz quadrada da soma do nível da varinha com um. Uma varinha sem aprimoramento recarrega exatamente tão rápido quanto para as outras classes, inclusive a varinha inicial, embora o texto do jogo não diga isso. Uma varinha quebrada conta como não aprimorada.',
  chargeLevel: 'Nível da varinha',
  chargeMage: 'Mago: turnos por carga',
  chargeOther: 'Outras classes',
  mage3:
    'Comer qualquer alimento recupera {charge} de carga em cada varinha que você leva, equipada ou na mochila.',
  mage4:
    'Só o mago pode equipar uma varinha como arma. Ela não tem requisito de força; o dano dela corpo a corpo está em {wands}.',
  mage5: 'Já conhecido no início: {scroll}.',
  rogue1: 'O anel inicial é o {ring} +{level}, já colocado.',
  rogue2: 'Colocar um anel de tipo desconhecido revela o tipo dele, mas não o nível.',
  rogue3:
    'Cada ponto de força acima do requisito da armadura usada aumenta a esquiva em {bonus}. Vale para qualquer armadura; uma armadura mais leve só deixa mais pontos sobrando. O texto do jogo só fala em armaduras leves.',
  rogue4:
    'A chance de notar uma célula escondida ao caminhar é maior: {low} no nível {first} e {high} a partir do nível {last}, contra {otherLow} e {otherHigh} nas outras classes. Depois de carregar um jogo salvo, ela é calculada como no nível {first}; veja {noticing}.',
  rogue5: 'A fome aumenta uma vez a cada {rogue} turnos, em vez de a cada {other}. Veja {hunger}.',
  rogue6: 'Já conhecido no início: {scroll}.',
  huntress1: 'A vida inicial é {health}, em vez de {base}.',
  huntress2:
    'O {boomerang} volta depois de arremessado e, ao contrário das outras armas de arremesso, pode ser aprimorado.',
  huntress3:
    'A força excedente aumenta o dano das armas de arremesso, mas não o das armas corpo a corpo, o contrário das outras classes. Ao arremessar, a precisão e a velocidade também são calculadas como se a arma exigisse {points} pontos a menos de força.',
  huntress4:
    'Uma gota de orvalho cura {extra} a mais: {near} nos andares de {first} a {every} e {far} a partir do andar {from}, onde as outras classes recuperam {otherNear} e {otherFar}.',
  huntress5: 'Monstros a exatamente {distance} células são visíveis mesmo através de paredes.',
  throwEquip:
    'O {rogue} e a {huntress} também podem equipar armas de arremesso no espaço da arma; as outras classes não podem.',
  armorTitle: 'Habilidade da armadura de classe',
  armorFrom: 'Item que dá a habilidade: {armor}.',
  subclassTitle: 'Subclasses e o Livro Mestre',
  tomeWhere:
    'A subclasse vem da leitura do {tome}; cada classe tem duas à escolha. Quem o deixa cair é o {tengu}, o chefe do andar {depth}, com a exceção abaixo.',
  tomeBadge: 'Pegar um desses livros pela primeira vez dá o emblema de maestria da classe.',
  choices: 'Subclasses: {first}, {second}.',
  gladiator:
    'Só contam os golpes com arma corpo a corpo (mãos vazias, varinhas e armas de arremesso não contam). A partir do golpe número {from} de uma sequência, cada golpe soma uma proporção do próprio dano, já descontada a armadura: {bonus} no começo e mais {step} a cada golpe seguinte. A sequência se quebra se o próximo golpe demorar demais. Veja {combo}.',
  berserkerFury:
    'Depois de perder vida, se restar {share} da vida máxima ou menos, você fica com o efeito {fury}: dano × {factor}, com armas corpo a corpo, mãos vazias e armas de arremesso, até a vida voltar a ficar acima de {share}. Você também fica com o efeito se escolher esta subclasse com {share} ou menos, ou se a vida paga pelo salto heroico deixar você nesse ponto.',
  berserkerSpeed:
    'Com pelo menos {from} criaturas nas células ao redor, aliados incluídos (o texto do jogo diz inimigos), os ataques corpo a corpo ficam mais rápidos: {two} a menos de tempo com {from}, {each} a menos para cada criatura além disso, {eight} a menos com as oito células ocupadas. O arremesso não muda. Veja {speed}.',
  warlock:
    'É ativado sempre que você ganha experiência, inclusive com {experience}; o texto do jogo diz depois de matar um inimigo, mas uma morte que não dá experiência não faz nada. Recupera {min} de vida nos andares de {first} a {every}, mais {step} a cada {every} andares depois disso, {max} a partir do andar {from}, e faz a fome recuar {hunger} turnos.',
  battlemage:
    'Precisa de uma varinha no espaço da arma. Um golpe que causa dano primeiro recupera {charge} de carga na varinha e depois soma as cargas atuais dela ao dano: de {empty}, com a varinha vazia, até o máximo de cargas da varinha ({cap} na varinha inicial, no máximo {most} depois de aprimoramentos). Uma varinha cheia não ganha carga e, se for aprimorada, perde um ponto de durabilidade.',
  battlemageMark: 'Um arremesso que acerta também marca o alvo, como faz a {sniper}.',
  assassin:
    'Ataques corpo a corpo (mãos vazias incluídas) e armas de arremesso causam dano extra a um monstro que não notou você, e um golpe mais forte pode somar mais: um golpe que causaria {damage}, por exemplo, ganha de {min} a {max} a mais. Atirar com uma varinha não dá bônus. Não sofrem esse dano extra: {exempt}. Veja {surprise}.',
  freerunnerSpeed:
    'Enquanto você não estiver morrendo de fome e a sua força cobrir a armadura, você se move a {speed} vezes a velocidade normal.',
  freerunnerEvasion:
    'Nas mesmas condições, a esquiva é × {evasion} enquanto você está a caminho de algum lugar, inclusive indo atacar ou pegar algo. Ser atingido interrompe a caminhada, e o bônus some até você caminhar de novo. Não há bônus sem sair do lugar, seja esperando ou atacando.',
  sniper:
    'Armas de arremesso ignoram a armadura do alvo. Um arremesso que acerta marca o alvo por {mark} vezes o tempo normal de ataque da arma; se o próximo arremesso for no alvo marcado, ele leva {half} do tempo normal. O próximo arremesso contra qualquer criatura gasta a marca antiga. Ataques corpo a corpo, inclusive as lâminas espectrais, não ganham nada.',
  wardenBark:
    'Pisar em grama alta ou em uma planta dá o efeito {barkskin} no valor de um terço da vida máxima (arredondado para baixo); ele se soma à armadura e diminui em um ponto a cada turno.',
  wardenLoot:
    'Sempre que uma planta é ativada, por quem ou o que for, ela pode deixar uma semente ({seed}) e uma gota de orvalho ({dew}). A grama alta não dá nada a mais.',
  allTitle: 'Comum a todos os heróis',
  growth:
    'Cada nível aumenta a vida máxima, a precisão e a esquiva, mas não a força. Os valores e a experiência que cada nível exige estão em {levels}.',
  cap: 'Não existe nível máximo. Acima do nível {limit}, nenhum monstro dá mais experiência; {experience} ainda faz você subir de nível.',
  searching:
    'Procurar verifica as células até a distância de {distance} e sempre encontra o que está escondido nelas. Leva {turns} turnos se nada for encontrado; quando algo é encontrado, pode levar {long} turnos: a chance disso é {low} no nível {first} e {high} a partir do nível {last} ({rogueLow} e {rogueHigh} para o {rogue}). O {ring} muda o alcance. Sobre notar coisas ao caminhar: {noticing}.',
  regeneration:
    'Você recupera {health} de vida a cada {turns} turnos, a não ser que esteja morrendo de fome. Veja {regen}.',
  strengthLinks: 'Força: aumenta com {potion}; veja {short} e {damage}.',
  lowStrength: 'força insuficiente',
  spareStrength: 'o seu dano',
  comboLink: 'a tabela de combos',
  armorShared: 'Todas as habilidades da armadura de classe',
  armorKit: 'A armadura de classe é feita com o {kit} que o {king} deixa cair no andar {depth}.',
  upgradingSection: '“Aprimoramento de itens”',
  noticingSection: '“Como notar coisas escondidas”',
  levelsSection: '“Experiência e níveis do herói”',
  wandsLink: 'a página das varinhas',
} satisfies WikiTranslation<typeof en>;
