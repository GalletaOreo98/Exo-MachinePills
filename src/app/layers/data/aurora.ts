import { Layer } from '../layer.model';

export const aurora: Layer = {
  slug: 'aurora',
  name: 'Aurora',
  number: 3,
  symbol: '✰',
  accent: '#e9afa4',
  text: 'Let\'s color all the ways.',
  cover: { file: 'main.webp', width: 736, height: 1040, alt: 'Dibujo de Lain sobre fondo salmón' },
  hasBreak: true,
  posts: [
    {
      date: '25/10/2020',
      text: 'Antes de ayudar a los demás, concentrate en ti mismo.',
      image: { file: '0.webp', width: 736, height: 683, alt: 'Retrato glitch de Lain en rosa y cian' },
    },
    {
      date: '09/12/2020',
      text: 'Un pequeño descanso puede aumentar tu productividad.',
      image: { file: '1.webp', width: 735, height: 525, alt: 'Lain descansando' },
    },
    {
      date: '11/01/2023',
      text: 'Todo saldrá bien, no te preocupes, no eres una máquina.',
      image: { file: '2.webp', width: 1000, height: 710, alt: 'Lain de perfil apoyada en su mano' },
    },
    {
      date: '09/10/2020',
      image: { file: '3.webp', width: 659, height: 820, alt: 'Boceto a lápiz de Lain con capucha de oso' },
    },
    {
      date: '15/03/2021',
      image: { file: '4.webp', width: 698, height: 890, alt: 'Boceto a lápiz de Lain de perfil' },
    },
    {
      date: '28/09/2021',
      image: { file: '5.webp', width: 823, height: 763, alt: 'Boceto digital de Lain' },
    },
    {
      date: '05/03/2021',
      text: 'No te quedes en lo mismo, no esta mal refrescar tus ideas.',
      image: { file: '6.webp', width: 728, height: 484, alt: 'Chica frente a un atardecer rojo' },
    },
    {
      date: '20/12/2021',
      text: 'Lain Chikita App',
      image: { file: '7.webp', width: 891, height: 949, alt: 'Lain con traje de oso en pixel art' },
      links: [{ label: 'Download', url: 'https://play.google.com/store/apps/details?id=com.oreodev.lain_chikita&pcampaignid=web_share' }],
    },
    {
      date: '07/08/2022',
      image: { file: '8.webp', width: 1000, height: 1234, alt: 'Lain con capucha de oso abrazando a un mapache' },
    },
    {
      date: '24/12/2022',
      text: '¡Feliz navidad! Espero la pases bien, dónde sea que estes, todos estamos conectados <33',
      image: { file: '9.webp', width: 1000, height: 1333, alt: 'Lain con gorro navideño y un letrero de Merry Christmas' },
      effect: 'xmas',
      glow: ['rgba(0, 255, 0, 0.7)', 'rgba(255, 0, 0, 0.6)', 'rgba(255, 255, 255, 0.9)'],
    },
    {
      date: '24/12/2021',
      text: 'Merry Christmas! <br> Espero disfrutes este día, pasala bien con tus personas favoritas. Y recuerda que "Todos estamos conectados". ^^',
      image: { file: '10.webp', width: 1000, height: 708, alt: 'Grupo de chicas sentadas en un tren' },
    },
    {
      date: '24/12/2020',
      text: 'Me-merry Christmas u////u',
      image: { file: '11.webp', width: 736, height: 1133, alt: 'Dibujo de Lain con alas de ángel' },
    },
    {
      date: '24/12/2024',
      text: 'Les deseo una feliz navidad a todos, hice este edit con mucho amor. Ojalá podamos compartir muchos más momentos juntos, pero incluso si algún día dejara de compartir contenido, espero podamos mantener estos lindos recuerdos, y así de alguna forma, sin importar dónde estemos, todos estaremos conectados.❤️🎄🦌',
      image: { file: '18.webp', width: 1000, height: 1136, alt: 'Amigas con gorros navideños y un letrero de Merry Christmas' },
    },
    {
      date: '30/03/2023',
      image: { file: '12.webp', width: 564, height: 564, alt: 'Chica dormida en un autobús de noche' },
    },
    {
      date: '02/04/2023',
      text: 'You are doing your best.',
      image: { file: '13.webp', width: 764, height: 1080, alt: 'Lain sonriendo con los ojos cerrados' },
    },
    {
      date: '03/04/2023',
      text: 'Lain in early 20s',
      image: { file: '14.webp', width: 749, height: 731, alt: 'Silueta magenta de Lain' },
      links: [{ label: 'Install theme', url: 'https://chromewebstore.google.com/detail/gpaoobbkanaaeimicpjbghofdijmlmmk?utm_source=item-share-cb' }],
    },
    {
      date: '19/04/2023',
      text: 'Gato. ^^',
      image: { file: '15.webp', width: 736, height: 981, alt: 'Habitación de noche con un gato negro sobre la cama' },
    },
    {
      date: '10/05/2024',
      text: '<code>Rawr!</code>',
      image: { file: '17.webp', width: 1000, height: 1333, alt: 'Gatito negro junto a un dibujo de Lain con orejas de gato' },
      effect: 'meow',
      glow: ['rgba(255, 0, 255, 0.5)', 'rgba(0, 255, 255, 0.5)', 'rgba(255, 255, 0, 0.5)'],
    },
    {
      date: '05/05/2023',
      image: { file: '16.webp', width: 902, height: 1006, alt: 'Lain en un pasillo verde' },
    },
  ],
};
