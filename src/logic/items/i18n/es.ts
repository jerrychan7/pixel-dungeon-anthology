// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Tu mochila está demasiado llena para {item}',
    throwPrompt: 'Elige la dirección para lanzar',
    broken: 'Por el uso frecuente se ha roto un objeto tuyo: {item}.',
    goingToBreak: 'Por el uso frecuente, pronto se romperá un objeto tuyo: {item}.',
  },
  Amulet: {
    name: 'amuleto de yendor',
    info: 'El Amuleto de Yendor es el artefacto de origen desconocido más poderoso que existe. Se dice que el amuleto es capaz de cumplir cualquier deseo si la fuerza de voluntad del dueño es suficiente para "persuadirlo" de que lo haga.',
  },
  Ankh: {
    name: 'ankh',
    info: 'El antiguo símbolo de inmortalidad concede la habilidad de volver después de la muerte. Cuando resucitas pierdes todos los objetos que no tenías equipados.',
  },
  ArmorKit: {
    selectArmor: 'Escoge una armadura para mejorar',
    upgraded: 'has usado el kit para armaduras para mejorar tu {item}',
    name: 'Kit para armadura',
    info: 'Usando este kit de pequeñas herramientas y materiales cualquiera puede transformar una armadura en una "armadura épica", que mantendrá las propiedades de la original pero también tendrá una habilidad especial que dependerá de la clase del portador. Para usar este objeto no necesitas habilidad en sastrería, peletería o herrería.',
  },
  Bomb: {
    name: 'bomba',
    killed: 'Te has suicidado con una bomba...',
    info: 'Es una bomba relativamente pequeña, llena de pólvora negra. Por comodidad, su mecha se enciende sola al lanzarla.',
  },
  DewVial: {
    autoDrink: 'Has vaciado el frasco de rocío para curar tus heridas.',
    collected: 'Has recogido una gota de rocío en el frasco de rocío.',
    full: '¡El frasco de rocío está lleno!',
    empty: '¡El frasco de rocío está vacío!',
    name: 'frasco de rocío',
    info: 'Puedes guardar rocío en este tarro para beberlo después. Si el frasco está lleno, cuando estés a punto de morir, consumirás todo el rocío automáticamente.',
  },
  Dewdrop: {
    name: 'gota de rocío',
    info: 'Una gota de rocío cristalina.',
  },
  EquipableItem: {
    unequipCursed: '¡No puedes quitarte un objeto maldito: {item}!',
  },
  Gold: {
    name: 'oro',
    collect: 'Recoge monedas de oro para gastarlas luego en una tienda.',
    pile: 'Un montón de {amount} monedas de oro. {hint}',
    one: 'Una moneda de oro. {hint}',
  },
  Heap: {
    mimic: '¡Es un mímico!',
  },
  Honeypot: {
    name: 'tarro de miel',
    info: 'No queda mucha miel en este pequeño tarro, pero dentro hay una abeja dorada que no quiere dejarlo.',
  },
  KindOfWeapon: {
    equipCursed: 'haces una mueca de dolor cuando involuntariamente agarras con fuerza tu {item}',
  },
  LloydsBeacon: {
    preventing: '¡La fuerte aura mágica de este lugar evita que uses la baliza de lloyd!',
    creatures:
      'El aura psíquica de las criaturas cercanas no te permite usar la baliza de lloyd en este momento.',
    set: 'La baliza de lloyd está correctamente fijada en tu ubicación actual, ahora puedes regresar aquí en cualquier momento.',
    info: 'La baliza de Lloyd es un complicado aparato mágico, que te permite regresar a un lugar en el que ya habías estado.',
    setAt: '\n\nEsta baliza fue fijada en alguna parte del nivel {depth} de la mazmorra.',
    name: 'baliza de lloyd',
  },
  TomeOfMastery: {
    blinded: 'No puedes leer mientras estás cegado.',
    mastery: '¿Qué camino seguirás?',
    decideLater: 'Lo decidiré más tarde',
    remastery: '¿Quieres cambiar tu especialización a {way}?',
    ok: 'Sí, quiero cambiar',
    maybeLater: 'Quizá más tarde',
    remasteryName: 'Tomo de Nueva Maestría',
    name: 'Tomo de Maestría',
    info: 'Este libro de cuero usado no es muy gordo, pero de alguna manera sientes que puedes conseguir mucho de él. Recuerda que leer este tomo puede llevarte algo de tiempo.',
    chosen: '¡Has escogido el camino del {way}!',
  },
  Torch: {
    name: 'antorcha',
    info: 'Es un objeto indispensable en los Pasillos Demoníacos, que son conocidos por su pobre iluminación.',
  },
  Weightstone: {
    selectWeapon: 'Escoge un arma para equilibrar',
    fast: 'Equilibraste tu {item} para hacerla más rápida',
    accurate: 'Equilibraste tu {item} para hacerla más certera',
    choice: '¿Qué te gustaría equilibrar de tu {item}?',
    forSpeed: 'Velocidad',
    forAccuracy: 'Puntería',
    cancel: 'Olvídalo',
    name: 'piedra pesada',
    info: 'Usando una piedra pesada puedes equilibrar tu arma cuerpo a cuerpo para mejorar su velocidad o su puntería.',
  },
  Trade: {
    sale: 'EN VENTA: {item} - {price} de oro',
    buy: 'Comprar por {price}g',
    sell: 'Vender por {price}g',
    sellOne: 'Vender 1 por {price}g',
    sellAll: 'Vender todo por {price}g',
    cancel: 'Olvídalo',
    sold: 'Has vendido tu {item} por {price}g',
    bought: 'Has comprado {item} por {price}g',
    selectItem: 'Selecciona un objeto para vender',
  },
} satisfies Translation<typeof en, 'es'>;
