// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Esta fina varita de {wood} está caliente al tacto. ¿Quién sabe que hará cuando sea utilizada?',
    damage:
      'Cuando esta varita es utilizada como arma cuerpo a cuerpo, su promedio de daño es de {damage} puntos por golpe.',
    weapon: 'Puedes usar esta vara como arma cuerpo a cuerpo.',
    fizzles: 'tu varita chisporrotea; debe de haberse quedado sin cargas',
    selfTarget: '¡No puedes apuntarte a ti mismo!',
    prompt: 'Escoge una dirección para disparar',
    unknownName: 'varita {wood}',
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
  },
  WandOfAvalanche: {
    name: 'Varita de Avalancha',
    info: 'Cuando un proyectil de esta varita golpee un muro (u otro objeto sólido) causará una avalancha de piedras, dañando y aturdiendo a todas las criaturas del área afectada.',
  },
  WandOfBlink: {
    name: 'Varita de Destello',
    info: 'Esta varita te permite teletransportarte en la dirección elegida. Las criaturas y los obstáculos bloquearán el teletransporte.',
  },
  WandOfDisintegration: {
    name: 'varita de desintegración',
    info: 'Esta varita emite un haz de energía destructiva, que atraviesa todas las criaturas en su camino. Cuantas más blancos golpee, más daño causará a cada uno de ellos.',
  },
  WandOfFirebolt: {
    name: 'Varita de Fuego',
    info: 'Esta varita desata ráfagas de fuego mágico. Se prenderá el terreno inflamable y dañará y quemará las criaturas a las que golpee.',
  },
  WandOfFlock: {
    baa1: '¡Baa!',
    baa2: '¿Baa?',
    name: 'Varita de Rebaño',
    sheep: 'oveja',
  },
  WandOfLightning: {
    name: 'varita de relámpago',
    killed: 'Te has suicidado con tu propia Varita de Relámpago...',
  },
  WandOfMagicMissile: {
    selectWand: 'Selecciona una varita para mejorar',
    disenchanted:
      'desencantaste la Varita de Misil Mágico y usaste su esencia para mejorar tu {item}',
    name: 'varita de proyectiles mágicos',
    killed: 'Te has suicidado con tu propia Varita de Misil Mágico...',
  },
  WandOfPoison: {
    name: 'Varita de Veneno',
    nothing: 'no ha pasado nada',
  },
  WandOfReach: {
    transported: 'Has transportado mágicamente {item} a tu mochila',
  },
  WandOfRegrowth: {
    name: 'varita de recrecimiento',
    nothing: 'no ha pasado nada',
    info: '"Cuando la vida termina, nueva vida siempre empieza a crecer... ¡El ciclo eterno siempre permanece!"',
  },
  WandOfSlowness: {
    name: 'Varita de Lentitud',
    nothing: 'no ha pasado nada',
    info: 'Esta vara provocará que una criatura se mueva y ataque a la mitad de su velocidad normal hasta que el efecto termine.',
  },
  WandOfTeleportation: {
    name: 'Varita de Teletransportación',
    teleported: '{name} ha teletransportado {target} a algún lugar',
    nothing: 'no ha pasado nada',
    info: 'Un disparo de esta varita teletransportará a una criatura en contra de su voluntad a un lugar al azar en el mismo nivel.',
  },
} satisfies Translation<typeof en, 'es'>;
