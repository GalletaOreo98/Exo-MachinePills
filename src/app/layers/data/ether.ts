import { Layer } from '../layer.model';

export const ether: Layer = {
  slug: 'ether',
  name: 'Ether',
  number: 6,
  symbol: '❀',
  accent: '#c9c9c9',
  text: 'Con el suficiente poder, incluso el corazón más puro puede caer. <br> A más poder, más peligro de perder esa pureza que esta en tu corazón, si es que la hay. Ten cuidado.',
  cover: { file: 'main.webp', width: 637, height: 637, alt: 'Lain vestida de blanco con grandes alas' },
  posts: [
    {
      date: '05/10/2020',
      text: 'El bien y el mal van perdiendo sentido y quizá se van mezclando tus ideas a medida vas de una sociedad a otra. Pues al final dichas palabras dependen de la sociedad en que estés.',
    },
    {
      date: '20/04/2021',
      image: { file: '0.webp', width: 640, height: 457, alt: 'Lain con gorro al teléfono' },
    },
    {
      date: '09/05/2023',
      image: { file: '1.webp', width: 656, height: 984, alt: 'Lain con armadura dorada' },
    },
    {
      date: '05/11/2020',
      text: 'La luz de la luna a culpables e inocentes ilumina por igual',
    },
    {
      date: '19/02/2025',
      image: { file: '3.webp', width: 735, height: 743, alt: 'Lain conectada por cables a una máquina que extiende sus manos' },
    },
    {
      date: '08/06/2021',
      text: '[[=◈^◈=]] Goodbye To A World',
      image: { file: '2.webp', width: 735, height: 689, alt: 'Lain pelirroja pidiendo silencio' },
    },
  ],
};
