// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Esta fina varita de {wood} está caliente al tacto. ¿Quién sabe qué hará cuando sea utilizada?',
    damage:
      'Cuando esta varita es utilizada como arma cuerpo a cuerpo, su promedio de daño es de {damage} puntos por golpe.',
    weapon: 'Puedes usar esta varita como arma cuerpo a cuerpo.',
    fizzles: 'tu varita chisporrotea; debe de haberse quedado sin cargas',
    selfTarget: '¡No puedes elegirte como objetivo!',
    identify: 'Ya conoces bien este objeto: {item}.',
    merged: 'combinaste dos de tus varitas para crear una: {item}',
    selectToMerge: 'Selecciona una varita para combinar',
    prompt: 'Escoge una dirección para disparar',
    broken: '{item} (se rompió)',
    unknownName: 'varita de {wood}',
    woods: {
      holly: 'acebo',
      yew: 'tejo',
      ebony: 'ébano',
      cherry: 'cerezo',
      teak: 'teca',
      rowan: 'serbal',
      willow: 'sauce',
      mahogany: 'caoba',
      bamboo: 'bambú',
      purpleheart: 'amaranto',
      oak: 'roble',
      birch: 'abedul',
    },
  },
  WandOfAmok: {
    name: 'Varita de Locura',
    nothing: 'no ha pasado nada',
    info: 'La luz morada de esta varita hará que el objetivo enloquezca y ataque al azar a las criaturas cercanas.',
  },
  WandOfAvalanche: {
    name: 'Varita de Avalancha',
    killed: 'Te has suicidado con tu propia Varita de Avalancha...',
    info: 'Cuando un proyectil de esta varita golpee un muro (u otro objeto sólido) causará una avalancha de piedras, dañando y aturdiendo a todas las criaturas del área afectada.',
  },
  WandOfBlink: {
    name: 'Varita de Destello',
    info: 'Esta varita te permite teletransportarte en la dirección elegida. Las criaturas y los obstáculos bloquearán el teletransporte.',
  },
  WandOfDisintegration: {
    name: 'varita de desintegración',
    info: 'Esta varita emite un haz de energía destructiva, que atraviesa todas las criaturas en su camino. Cuantos más blancos golpee, más daño causará a cada uno de ellos.',
  },
  WandOfFirebolt: {
    name: 'Varita de Fuego',
    killed: 'Te has suicidado con tu propia Varita de Fuego...',
    info: 'Esta varita desata ráfagas de fuego mágico. Prenderá el terreno inflamable, y hará daño y quemará a las criaturas a las que golpee.',
  },
  WandOfFlock: {
    baa1: '¡Beee!',
    baa2: '¿Beee?',
    baa3: 'Beee.',
    baa4: 'Beee...',
    name: 'Varita de Rebaño',
    info: 'Un movimiento de esta varita convoca un rebaño de ovejas mágicas, creando temporalmente un obstáculo impenetrable.',
    sheep: 'oveja',
    sheepInfo:
      'Esta es una oveja mágica. ¿Qué tiene de mágica? No la puedes matar. Se quedará ahí hasta que por arte de magia se desvanezca, rumiando todo el rato con la mirada perdida.',
  },
  WandOfLightning: {
    name: 'varita de relámpago',
    killed: 'Te has suicidado con tu propia Varita de Relámpago...',
    info: 'Esta varita evoca arcos mortales de electricidad, que hacen daño a varias criaturas que estén paradas cerca una de otra.',
  },
  WandOfMagicMissile: {
    selectWand: 'Selecciona una varita para mejorar',
    disenchanted:
      'desencantaste la varita de proyectiles mágicos y usaste su esencia para mejorar tu {item}',
    name: 'varita de proyectiles mágicos',
    killed: 'Te has suicidado con tu propia varita de proyectiles mágicos...',
    info: 'Esta varita lanza misiles de energía mágica pura, haciendo daño moderado a una criatura objetivo.',
  },
  WandOfPoison: {
    name: 'Varita de Veneno',
    nothing: 'no ha pasado nada',
    info: 'El vil disparo de este retorcido pedazo de madera impregnará a su objetivo con un veneno mortal. Una criatura que ha sido envenenada sufrirá daño periódico hasta que el efecto termine. La duración del efecto se incrementa con el nivel de la varita.',
  },
  WandOfReach: {
    transported: 'Has transportado mágicamente {item} a tu mochila',
    name: 'Varita de Alcance',
    info: 'Esta varita utilitaria sirve para agarrar objetos a distancia y para intercambiar tu posición con la de un enemigo. Las olas de fuerza mágica que irradia afectan a todas las casillas a su paso: activan trampas, pisan la vegetación alta, abren las puertas cerradas y cierran las abiertas.',
  },
  WandOfRegrowth: {
    name: 'varita de recrecimiento',
    nothing: 'no ha pasado nada',
    info: '"Cuando la vida termina, nueva vida siempre empieza a crecer... ¡El ciclo eterno siempre permanece!"',
  },
  WandOfSlowness: {
    name: 'Varita de Lentitud',
    nothing: 'no ha pasado nada',
    info: 'Esta varita hará que una criatura se mueva y ataque a la mitad de su velocidad normal hasta que el efecto termine.',
  },
  WandOfTeleportation: {
    name: 'Varita de Teletransportación',
    teleported: '{name} ha teletransportado a {target} a algún lugar',
    nothing: 'no ha pasado nada',
    info: 'Un disparo de esta varita teletransportará a una criatura en contra de su voluntad a un lugar al azar en el mismo piso.',
  },
} satisfies Translation<typeof en, 'es'>;
