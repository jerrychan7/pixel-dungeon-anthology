// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Oyes algo morir a lo lejos.',
    description: '¡Pronto tendremos una descripción más fiable!',
    yell: '{name}: "{line}" ',
    exp: '{exp}EXP',
  },
  Sleeping: {
    status: '{name} está durmiendo',
  },
  Wandering: {
    status: '{name} está deambulando',
  },
  Hunting: {
    status: '{name} está cazando',
  },
  Fleeing: {
    status: '{name} está huyendo',
  },
  Passive: {
    status: '{name} es pasivo',
  },
  Acidic: {
    name: 'escorpión ácido',
  },
  Albino: {
    name: 'rata albina',
  },
  Bandit: {
    name: 'bandido loco',
  },
  Bat: {
    name: 'murciélago vampiro',
    defenseVerb: 'esquivado',
    desc: 'Estos enérgicos y tenaces habitantes de los techos de las cuevas pueden derrotar a enemigos mucho mayores que ellos, ya que se curan vida con cada ataque consecutivo.',
  },
  Brute: {
    name: 'gnoll fiero',
    desc: 'Los brutos son los más grandes, fuertes y resistentes de los gnolls. Cuando están heridos de gravedad se vuelven locos, infligiendo más daño a sus enemigos.',
    enraged: '¡ {name} está furioso!',
    enragedStatus: 'enfurecido',
  },
  Crab: {
    name: 'cangrejo de alcantarilla',
    defenseVerb: 'desviado',
    desc: 'Estos grandes cangrejos están en lo alto de la cadena alimenticia de las alcantarillas. Son extremadamente rápidos y su duro exoesqueleto puede resistir flechas potentes.',
  },
  CursePersonification: {
    name: 'encarnación de la maldición',
    desc: 'Esta criatura se parece al fantasma triste, pero la envuelve un remolino de oscuridad. Su rostro muestra una expresión de desesperación.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Estas máquinas fueron creadas por los enanos hace siglos. Más tarde, los enanos las reemplazaron por golems, elementales e incluso demonios. Finalmente esto llevo al declive de su civilización. El DM-300 y otras máquinas similares eran usadas para la construcción y minería, y en algunos casos, para defender la ciudad.',
    otherName: 'DM-350',
    repairs: '¡El DM-300 se repara a sí mismo!',
    missionFailed: 'Misión fallida. Apagando sistema.',
    unauthorised: 'Detectado personal no autorizado.',
  },
  Elemental: {
    name: 'elemental de fuego',
    desc: 'Los elementales de fuego errantes son un subproducto de invocar entidades mayores. Su naturaleza es demasiado caótica para ser controlada incluso por el demonólogo más poderoso.',
  },
  Eye: {
    name: 'ojo del mal',
    desc: 'Otro de los nombres de estos demonios es "orbe del odio", porque al ver a un enemigo usa su mirada de la muerte de forma imprudente, a veces ignorando e hiriendo a sus aliados.',
    deathgaze: 'La mirada mortal del {name} te ha matado...',
  },
  FetidRat: {
    name: 'rata fétida',
    defenseVerb: 'esquivado',
    desc: 'Esta rata marsupial es mucho más grande que otras. Está rodeada por una nube fétida.',
  },
  Gnoll: {
    name: 'gnoll explorador',
    desc: 'Los gnolls son humanoides parecidos a las hienas. Se encuentran en las alcantarillas y las mazmorras, aventurándose a la superficie de vez en cuando. El gnoll explorador es un miembro regular de su manada: no es tan fuerte como el fiero ni tan inteligente como el chamán.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'bloqueado',
    desc: 'Los enanos trataron de combinar su conocimiento de la mecánica con la vinculación elemental que acababan de descubrir. Usaban los espíritus de la tierra como almas para los cuerpos mecánicos de los golems, pensando que podrían controlarlos mejor. A pesar de esto, el error más pequeño en el ritual podía echarlo todo a perder.',
  },
  Goo: {
    name: 'Gú',
    desc: 'Poco se sabe sobre Gú. Es muy posible que ni siquiera sea una criatura, sino un conglomerado de sustancias de las cloacas que adquirieron rudimentos de libre albedrío.',
    spawnName: 'engendro de Gú',
    pumping: '¡Gú se está bombeando a sí mismo!',
    glurp: 'glurp... glurp...',
    glurpGlurp: '¡GLURP-GLURP!',
  },
  King: {
    name: 'Rey de los Enanos',
    defenseVerb: 'desviado',
    desc: 'El último rey de los enanos fue conocido por su profundo conocimiento de los procesos de la vida y la muerte. Persuadió a miembros de su corte para que participasen en un ritual que debía haberles concedido la juventud eterna. Al final él fue el único que la consiguió... y además un ejército de no-muertos como premio.',
    otherName: 'Rey de los Enanos no-muerto',
    cannotKill: 'No puedes matarme, {hero}... Soy... inmortal...',
    arise: '¡Alzaos, esclavos!',
    howDare: '¡Cómo te atreves!',
  },
  Undead: {
    name: 'enano no-muerto',
    defenseVerb: 'bloqueado',
    desc: 'Estos enanos no muertos, resucitados por el Rey de los Enanos, fueron miembros de su corte. Parecen esqueletos con una increíble cantidad de vello facial.',
  },
  Mimic: {
    name: 'mímico',
    desc: 'Los mímicos son criaturas mágicas que pueden adoptar la forma que deseen. En las mazmorras casi siempre eligen la forma de cofres del tesoro, ya que saben cómo atraer a un aventurero.',
  },
  Monk: {
    name: 'enano monje',
    defenseVerb: 'desviado',
    desc: 'Estos monjes son fanáticos, que se dedicaron a proteger los secretos de su ciudad de cualquier extranjero. No usan armadura o armas, confiando plenamente en el arte del combate mano a mano.',
    disarm: '¡{name} te ha quitado {weapon} de las manos!',
  },
  Piranha: {
    name: 'piraña gigante',
    desc: 'Estos peces carnívoros no son naturales de las piscinas subterráneas. Fueron criadas específicamente para proteger las cámaras del tesoro sumergidas.',
  },
  Rat: {
    name: 'rata marsupial',
    desc: 'La rata marsupial es un habitante agresivo, pero bastante débil, de las alcantarillas. Solo es peligrosa cuando ataca en gran número.',
  },
  Scorpio: {
    name: 'escorpión',
    desc: 'Estos demonios arácnidos evitan el combate cercano a toda costa, disparando proyectiles paralizantes desde lejos.',
  },
  Senior: {
    name: 'monje mayor',
  },
  Shaman: {
    name: 'gnoll chamán',
    desc: 'Los gnolls más inteligentes pueden dominar la magia chamánica. El gnoll chamán prefiere luchar con hechizos para compensar su falta de fuerza, y no duda en usarlos contra quienes cuestionan su posición en la tribu.',
    lightning: 'El rayo del {name} te ha matado...',
  },
  Shielded: {
    name: 'bruto blindado',
    defenseVerb: 'bloqueado',
  },
  Skeleton: {
    name: 'esqueleto',
    defenseVerb: 'bloqueado',
    desc: 'Los esqueletos están compuestos de huesos de los cadáveres de desafortunados aventureros y habitantes de la mazmorra, y viven gracias a las emanaciones de magia maligna de las profundidades. Cuando reciben suficiente daño se desintegran en una explosión de huesos.',
    explosion: 'Fuiste asesinado por la explosión de huesos...',
  },
  Spinner: {
    name: 'araña de cueva',
    desc: 'Estas arañas verdes y peludas intentan evitar el combate directo, prefiriendo esperar en la distancia mientras su víctima, enredada en su telaraña, muere lentamente por el veneno de su mordisco.',
  },
  Statue: {
    name: 'estatua animada',
    desc: 'Podrías pensar que es solo otra fea estatua de esta mazmorra, pero sus brillantes ojos rojos te harían cambiar de opinión. A pesar de que la estatua está hecha de piedra, el _{weapon}_ que tiene entre sus manos parece real.',
  },
  Succubus: {
    name: 'súcubo',
    desc: 'Los súcubos son demonios con el aspecto de una atractiva mujer (góticamente hablando). Usando su magia, el súcubo puede encantar al héroe, que se volverá incapaz de atacar mientras dure el encantamiento.',
  },
  Swarm: {
    name: 'enjambre de moscas',
    defenseVerb: 'esquivado',
    desc: 'El mortal enjambre de moscas zumba enojado. Cada ataque no mágico lo dividirá en dos más pequeños pero igualmente peligrosos.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Los Tengu son miembros de un antiguo clan de asesinos, también llamado Tengu. Estos asesinos son conocidos por su uso del shuriken y las trampas.',
    otherName: 'recuerdo de Tengu',
    freeAtLast: 'Libre al fin...',
    gotcha: '¡Te atrapé, {hero}!',
  },
  Thief: {
    name: 'ladrón loco',
    desc: 'Los niveles más bajos de la mazmorra siempre han sido escondite de todo tipo de criminales. No todos ellos pueden mantener la mente lúcida durante sus largos periodos sin luz solar. Hace mucho que esos bandidos y ladrones olvidaron quiénes son y por qué roban.',
    stole: '¡ {name} te ha robado {item} !',
    carries: '\n\n{name} lleva un _{item}_. Obviamente, robado.',
  },
  Warlock: {
    name: 'enano brujo',
    desc: 'Cuando el interés de los enanos cambió de la ingeniería a las artes arcanas, los brujos ganaron poder en la ciudad. Empezaron con la magia elemental, pero pronto se cambiaron a la demonología y la necromancia.',
    shadowBolt: 'El rayo de {name} te ha matado...',
  },
  Wraith: {
    name: 'espectro',
    defenseVerb: 'esquivado',
    desc: 'Un espectro es un vengativo espíritu de un pecador, cuya tumba fue perturbada. Siendo una entidad etérea, es muy difícil golpearle con un arma regular.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'eco de Yog-Dzewa',
    desc: 'Yog-Dzewa es un antiguo dios, una poderosa entidad de los reinos del caos. Hace un siglo, los antiguos enanos ganaron con dificultad la guerra contra su ejército de demonios, pero fueron incapaces de matar al dios en sí. En cambio lo encarcelaron en los salones bajo la ciudad, creyendo que estaba demasiado débil para alzarse de nuevo.',
    hope: 'La esperanza es una ilusión...',
  },
  RottingFist: {
    name: 'puño podrido',
  },
  BurningFist: {
    name: 'puño ardiente',
  },
  Larva: {
    name: 'larva de dios',
  },
} satisfies Translation<typeof en, 'es'>;
