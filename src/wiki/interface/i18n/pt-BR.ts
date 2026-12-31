import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'O que é cada coisa na tela e o que acontece ao tocar nela.',
    alt: 'A tela da masmorra com partes numeradas. A lista abaixo explica cada número.',
  },
  head: {
    parts: 'As partes da tela',
    more: 'Aparecem só às vezes',
    icons: 'Procurar pelo ícone',
    marks: 'Marcas no mapa',
    numbers: 'Cores do texto flutuante',
    messageColors: 'Cores das mensagens',
    tap: 'Tocar no mapa',
    gestures: 'Toque',
    mouse: 'Mouse',
    keyboard: 'Teclado',
    aiming: 'Arremessar e atirar pelo atalho',
    stopping: 'Parar, descansar e continuar',
    camera: 'Mover a tela e mudar o zoom',
    notAvailable: 'O que este jogo não tem',
    bag: 'Mochila',
    itemSlot: 'Números e cores em um item',
    item: 'Janela do item',
    wikiLink: 'Botão da Wiki nas janelas',
    gameMenu: 'Menu do jogo',
    settings: 'Ajustes',
    title: 'Tela inicial',
    chooseHero: 'Escolha do herói',
    rankings: 'Classificação',
    badges: 'Emblemas',
  },
  next: {
    controls: 'Próxima: {page}',
  },
  name: {
    hero: 'Retrato',
    compass: 'Bússola',
    level: 'Nível',
    experience: 'Barra de experiência',
    statusIcons: 'Ícones de efeito',
    depth: 'Número do andar',
    keys: 'Chaves',
    menu: 'Menu',
    enemies: 'Inimigos à vista',
    pickup: 'Pegar',
    resume: 'Continuar',
    attack: 'Atacar',
    messages: 'Mensagens',
    wait: 'Esperar',
    search: 'Procurar',
    examine: 'Examinar',
    backpack: 'Mochila',
    secondQuickslot: 'Segundo atalho',
    quickslot: 'Atalho',
    busy: 'Ocupado',
    prompt: 'Barra de instruções',
    cancel: 'Cancelar',
    gold: 'Ouro',
    banners: 'Letreiros e avisos',
    crosshair: 'Mira',
    asleep: 'Dormindo',
    alert: 'Notou você',
    targetHealth: 'Barra de vida sobre a cabeça',
    searched: 'Onde você procurou',
    fog: 'Células pretas e escurecidas',
    'tab-backpack': 'Aba da mochila',
    'tab-seeds': 'Aba da bolsa de sementes',
    'tab-scrolls': 'Aba do canudo de pergaminhos',
    'tab-wands': 'Aba do estojo de varinhas',
    'tab-keys': 'Aba do chaveiro',
    'journal-depth': 'Andar no diário',
    'title-settings': 'Ajustes na tela inicial',
    exit: 'Voltar ou sair',
    'challenges-off': 'Desafios, nenhum ativo',
    'challenges-on': 'Desafios, algum ativo',
    starving: 'Morrendo de fome',
  },
  part: {
    hero: 'O herói como está agora; a aparência muda com a armadura. Fica vermelho e pinga quando a vida está muito baixa. Toque nele para abrir a janela do herói.',
    compass:
      'Aponta do meio da tela para a escada para descer. Aparece depois que você a vê ou que um pergaminho de mapeamento mágico a revela.',
    level: 'O nível do herói.',
    experience: 'A linha fina no topo. Quando enche, você sobe de nível.',
    health: 'A vida do herói. Não tem número; a janela do herói tem.',
    statusIcons:
      'Os efeitos que estão agindo no herói agora. Não mostram quanto tempo falta. Os nomes estão na página {tab} da janela do herói.',
    depth: 'O andar em que você está.',
    keys: 'Quantas chaves de ferro deste andar você carrega. As outras chaves não são contadas aqui; veja na mochila.',
    menu: 'Abre o menu do jogo.',
    enemies:
      'Quantos inimigos você vê, contando os que dormem. Cada toque leva a tela ao próximo e põe uma barra de vida sobre ele; tocar quando ele já tem a barra a remove.',
    pickup: 'Há algo sob os seus pés. Toque para pegar ou abrir.',
    resume:
      'Aparece quando o jogo parou o herói, por exemplo porque um novo inimigo ficou à vista. Toque para continuar. Não aparece quando é você que o para com um toque.',
    attack:
      'Ataca o monstro mostrado, que está ao lado do herói. Com vários ao lado, um é escolhido ao acaso; ele continua sendo o alvo até sair de perto ou você acertar outro.',
    messages:
      'O que acabou de acontecer. As linhas novas empurram as antigas para fora, e não dá para voltar a elas. A imagem não mostra nenhuma mensagem.',
    wait: 'Toque para passar um turno. Segure para descansar até a vida ficar cheia, o herói começar a morrer de fome ou se ferir, ou um novo inimigo ficar à vista.',
    search: {
      one: 'Procura portas escondidas, armadilhas e objetos ocultos ao redor do herói. Sempre encontra o que está ao alcance e à vista. Leva pelo menos {n} turno.',
      other:
        'Procura portas escondidas, armadilhas e objetos ocultos ao redor do herói. Sempre encontra o que está ao alcance e à vista. Leva pelo menos {n} turnos.',
    },
    examine: 'Toque nele e depois em uma célula para ler o que há ali. Não gasta turno.',
    backpack: 'Toque para abrir a mochila. Segure para abrir o catálogo de poções e pergaminhos.',
    secondQuickslot:
      'Ative nos ajustes dentro do jogo. Se continuar vazio, volta a ficar desativado depois que você sai do jogo e continua.',
    quickslot:
      'Usa o item que está nele. Quando está vazio ou o item acabou, tocar deixa você escolher um. Segure para trocar.',
    busy: 'Pontos girando sob o retrato indicam que o herói está ocupado; a barra de ferramentas fica escurecida e não responde.',
    prompt: 'Aparece quando você precisa escolher uma célula e diz para quê. A cruz cancela.',
    gold: 'Quando o seu ouro muda, a quantia aparece por um momento sobre o botão da mochila. O que você pega voa para esse botão.',
    banners:
      'Letreiros grandes marcam um chefe derrotado e o fim da partida, e um botão abaixo do último começa outra. Um letreiro também aparece quando você ganha um emblema. Uma falha ao salvar é avisada abaixo da barra de status.',
  },
  mark: {
    asleep: 'Sobre um monstro: ele está dormindo. Sobre o herói: descansando.',
    alert:
      'O monstro acabou de notar algo: viu o herói ou foi atraído por um barulho. A marca some quando o monstro age no turno dele.',
    targetHealth:
      'O verde é a vida que resta. Aparece no monstro em que você bateu de perto, jogou algo ou atirou com a varinha, ou que escolheu com o botão de inimigos. Só um monstro a tem por vez.',
    crosshair: 'O atalho está mirando neste monstro.',
    searched: 'As células onde você acabou de procurar piscam em azul.',
    fog: 'Pretas: não visitadas e desconhecidas. Escurecidas: visitadas, mas fora de vista, e os monstros ali não aparecem. Escurecidas e azuladas: não visitadas, mas reveladas por um pergaminho de mapeamento mágico.',
    noLost:
      'Não há marca para um monstro que perdeu o herói de vista. Use o botão {button} para ver o que ele está fazendo.',
  },
  numbers: {
    intro: 'Texto que sobe sobre uma cabeça:',
  },
  floating: {
    default: 'Branco: esperar e procurar.',
    positive: 'Verde: cura, experiência, um novo nível e efeitos bons.',
    neutral: 'Amarelo: um ataque que foi esquivado ou absorvido, e ouro pego.',
    warning:
      'Laranja: dano que deixa mais da metade da vida. A cor mostra quanto resta, não a força do golpe.',
    negative: 'Vermelho: dano que deixa metade da vida ou menos, e efeitos ruins.',
  },
  log: {
    info: 'Branco: um acontecimento comum.',
    positive: 'Verde: algo bom.',
    warning: 'Laranja: um aviso.',
    negative: 'Vermelho: algo ruim.',
    highlight: 'Amarelo: algo em que prestar atenção.',
  },
  controls: {
    intro: 'Como fazer as coisas por toque, com mouse e com teclado.',
  },
  tap: {
    intro:
      'Toque ou clique em uma célula. A primeira linha que se aplicar decide o que o herói faz:',
    pot: 'Um caldeirão de alquimia: se estiver à vista, já se escolhe uma semente para cozinhar; se não, o herói primeiro caminha até ele.',
    char: 'Uma criatura à vista: atacar um monstro, ou ir até um personagem de missão ou vendedor e conversar.',
    heap: 'Um item à vista: ir até lá e pegar, comprar ou abrir, mesmo que ele esteja sob os seus pés.',
    door: 'Uma porta trancada: ir até lá e destrancar.',
    stairs:
      'Escada: ir até lá e subir ou descer, sem outra pergunta. A escada para subir do primeiro andar só deixa sair quando você carrega o amuleto.',
    else: 'Qualquer outra coisa: ir até lá. Não dá para alcançar células pretas, desconhecidas. Um abismo ao lado primeiro pergunta se você quer pular.',
    busy: 'Enquanto o herói já está fazendo algo, um toque em qualquer lugar só o interrompe.',
  },
  col: {
    want: 'Para',
    how: 'Faça isto',
  },
  want: {
    walk: 'Caminhar, atacar, pegar, abrir',
    pan: 'Mover a tela',
    zoom: 'Mudar o zoom do mapa',
    hold: 'Fazer um toque longo em um botão',
    stop: 'Interromper a ação do herói',
    close: 'Fechar uma janela',
    menu: 'Abrir o menu',
    bag: 'Abrir a mochila',
    focus: 'Passar de um botão a outro',
  },
  how: {
    tapCell: 'Toque na célula',
    clickCell: 'Clique na célula',
    noKeys: 'Não é possível; só funcionam a barra de ferramentas e os botões laterais',
    dragFinger: 'Arraste com um dedo',
    dragMouse: 'Arraste com o botão pressionado',
    pinch: 'Faça o gesto de pinça com dois dedos',
    zoomButtons: 'Use os botões de zoom nos ajustes',
    holdFinger: { one: 'Segure por {n} segundo', other: 'Segure por {n} segundos' },
    holdMouse: {
      one: 'Segure por {n} segundo ou clique com o botão direito',
      other: 'Segure por {n} segundos ou clique com o botão direito',
    },
    shiftEnter: 'Com o foco no botão, pressione Shift e Enter',
    tapAnywhere: 'Toque em qualquer lugar do mapa',
    clickAnywhere: 'Clique em qualquer lugar do mapa',
    esc: 'Pressione Esc',
    tapOutside: 'Toque fora dela',
    clickOutside: 'Clique fora dela',
    menuButton: 'Toque no botão do menu',
    clickMenuButton: 'Clique no botão do menu',
    escMenu: 'Pressione Esc quando não houver nada a cancelar',
    bagButton: 'Toque no botão da mochila',
    clickBagButton: 'Clique no botão da mochila',
    menuKey:
      'Pressione a tecla de menu de contexto; ela abre a bolsa que você viu por último, e pressionar de novo a fecha',
    tab: 'Tab e Shift com Tab; Enter ou Espaço aciona. Nas abas, use as setas, Home e End',
  },
  android:
    'O gesto ou botão de voltar do Android funciona como Esc quando o navegador permite. No iPhone, deslizar para voltar sai da página.',
  closableWhere:
    'Algumas perguntas exigem resposta: tocar fora ou pressionar Esc não fecha a janela delas.',
  longPressWhere:
    'Só os botões de esperar, da mochila e de atalho e os itens na mochila têm toque longo.',
  aiming: {
    first:
      'Com uma arma de arremesso ou uma varinha no atalho, toque nele uma vez para mirar. Se der para acertar um inimigo à vista, uma mira aparece no atalho e nesse inimigo.',
    second:
      'Toque no atalho de novo para arremessar ou atirar nele, ou toque você mesmo em uma célula. Sem a mira, é preciso escolher uma célula.',
    which:
      'O último alvo é mantido enquanto ainda der para acertá-lo; se não, o alvo é o primeiro inimigo que dá para acertar, nem sempre o mais próximo.',
    cancel: 'A cruz na barra de instruções, ou Esc, desiste.',
  },
  stopping: {
    text: 'O herói para sozinho quando um novo inimigo fica à vista; o botão {button} então faz seguir em frente. Um toque ou Esc também o para.',
    rest: 'Segure o botão {button} para descansar. Enquanto isso, um “Zz” aparece sobre o herói.',
    windows:
      'O jogo não pausa com uma janela aberta. Um herói em uma caminhada longa continua andando, até mesmo escada abaixo, e a janela mostra as coisas como estavam quando foi aberta.',
  },
  camera: {
    text: 'Depois que você arrasta a tela ou muda o zoom com dois dedos, ela deixa de seguir o herói; um passo faz voltar a segui-lo. O zoom do mapa muda com dois dedos ou com os botões nos ajustes.',
  },
  no: {
    bossBar:
      'Os chefes não têm uma barra de vida separada; a deles fica sobre a cabeça, como a de qualquer monstro.',
    turns: 'Os efeitos não mostram quantos turnos faltam.',
    minimap: 'Não há minimapa; arraste a tela para olhar ao redor.',
    keys: 'O teclado não faz o herói caminhar, e nenhuma tecla de letra serve para procurar ou esperar. A roda do mouse não muda o zoom. Não há suporte a controles de videogame.',
    tooltips: 'Passar o mouse sobre um botão não mostra dica.',
    scrollback: 'Não dá para voltar às mensagens antigas.',
  },
  windows: {
    intro: 'O que significam os números na mochila e o que há em cada janela e menu.',
  },
  bag: {
    text: 'Os quatro primeiros espaços são para arma, armadura e dois anéis; os vazios mostram o formato. O último espaço é o seu ouro. A bolsa de sementes, o canudo de pergaminhos, o estojo de varinhas e o chaveiro, quando você os tem, acrescentam abas.',
    hold: 'Segure um item que possa ir para o atalho para colocá-lo no primeiro atalho; a mochila se fecha.',
  },
  slot: {
    alt: 'Um item com um número em cada um de quatro lugares.',
    quantity:
      'Quantidade; cargas restantes e máximas de uma varinha (ponto de interrogação quando não se sabe); quanto o frasco de orvalho está cheio; o andar de uma chave.',
    strength:
      'Requisito de força de uma arma ou armadura. Depois de dois-pontos, o valor é exato, em vermelho quando falta força; em laranja com ponto de interrogação, é só o comum para esse tipo.',
    level:
      'Nível de aprimoramento: verde acima de zero, vermelho abaixo, laranja quando o item está quebrado. Em zero não aparece nada, a não ser que se saiba que há maldição.',
    durability:
      'Três quadradinhos mostram a durabilidade: quanto menos verdes, mais desgaste. Não aparecem enquanto o nível é desconhecido.',
    equipped: 'Fundo mais claro: o item está em uso.',
    unidentified: 'Roxo: sem identificar.',
    cursed: 'Vermelho: maldição conhecida.',
    faded: 'Ícone e números apagados: o item não pode ser escolhido agora.',
  },
  item: {
    text: 'O nome tem a cor do nível de aprimoramento, e a barra abaixo dele é a durabilidade. Os botões são o que dá para fazer; o amarelo é o que o atalho faz com o item.',
  },
  hero: {
    text: 'Força, vida, experiência, ouro coletado e andar máximo; uma segunda página lista os efeitos no herói. Daqui você abre o {catalogue} e o {journal}.',
  },
  catalogue: {
    text: 'Todas as poções e pergaminhos. Os conhecidos mostram a aparência e abrem com um toque; os que você carrega mostram a quantidade e podem ser usados daqui. Os desconhecidos mostram um ponto de interrogação com o nome e não abrem.',
    busy: 'Enquanto o herói está ocupado, os botões de ação abertos por aqui não fazem nada.',
  },
  journal: {
    text: 'Em que andar ficam os poços, caldeirões de alquimia, jardins, estátuas, fogos sacrificiais e personagens de missão que você encontrou; o andar atual fica destacado. Uma anotação some quando aquilo é gasto ou concluído. As lojas não são listadas.',
  },
  examine: {
    text: 'Um monstro mostra a descrição, a vida, os efeitos e o que está fazendo agora. Examinar o seu herói abre a janela do herói. Nos outros lugares, você lê sobre o item, a planta ou o terreno. Fora de vista, só o terreno é informado, e lugares não visitados são desconhecidos.',
  },
  wikiLink: {
    text: 'As janelas sobre um item, um monstro, uma planta ou alguns tipos de terreno, inclusive o que você abre pelo catálogo, têm um pequeno botão Wiki cinza na ponta direita da linha do título quando a Wiki trata daquilo. Ele abre a entrada em uma nova aba; o seu jogo fica onde está.',
    unknown:
      'Para uma poção, pergaminho, varinha ou anel sem identificar, ele só abre a página desse tipo. Baús, tumbas, restos de esqueleto e armadilhas ou portas ainda não encontradas não têm botão. As janelas de compra e venda da loja também não; examinar uma mercadoria à venda mostra um.',
  },
  menu: {
    settings: 'Abre os ajustes.',
    challenges: 'Mostra os desafios desta partida; só aparece quando há algum ativo.',
    wiki: 'Abre esta Wiki em uma nova aba.',
    start: 'Começa um novo jogo; só depois que o herói morre.',
    rankings: 'Abre a classificação; só depois que o herói morre.',
    mainMenu: 'Sai para a tela inicial. O jogo é salvo.',
    return: 'Fecha o menu.',
  },
  settings: {
    inGame: 'Dentro do jogo:',
    title: 'Na tela inicial:',
  },
  set: {
    zoomOut: 'Diminui o mapa.',
    defaultZoom: 'Volta ao tamanho normal.',
    zoomIn: 'Amplia o mapa.',
    scaleUp: 'Desenha a interface um tamanho maior.',
    immersive: 'Tela cheia. Não aparece quando o navegador não permite.',
    music: 'Liga ou desliga a música.',
    sound: 'Liga ou desliga os efeitos sonoros.',
    brightness: 'Deixa a masmorra mais clara.',
    quickslot: 'Mostra o segundo atalho.',
    language: 'Muda o idioma do jogo.',
    agent: 'Se uma IA no seu navegador pode ver o jogo e jogar. Ligado até você desligar.',
  },
  title: {
    text: 'Quatro opções: {play}, {rankings}, {badges} e {about}. O botão {settings}, o botão de idioma e um botão {wiki}, que abre esta Wiki em uma nova aba, ficam em um dos cantos de cima, e a seta no outro volta para a página inicial do site.',
  },
  choose: {
    text: 'Toque em uma classe para selecioná-la e toque de novo para ler sobre ela. Cada classe tem o próprio jogo salvo, e começar um novo jogo o apaga. O botão de desafios funciona depois que você vence uma partida. Algumas classes precisam ser desbloqueadas antes. Na primeira vez que você começa um novo jogo, uma história aparece em uma tela preta; feche-a para entrar na masmorra.',
  },
  rankings: {
    text: 'As melhores partidas por pontuação, uma por linha, com um brilho atrás da mais recente. Toque em uma linha para ver os números, o equipamento e os emblemas ganhos nela.',
  },
  badges: {
    text: 'Os emblemas que você tem vêm primeiro; toque em um para ler como o ganhou. Os outros ficam em cinza e não abrem.',
  },
  pages: {
    back: 'Nestas páginas, a seta no canto volta, e Esc também. Na tela inicial, Esc só fecha janelas.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Mais: {page}',
} satisfies WikiTranslation<typeof en>;
