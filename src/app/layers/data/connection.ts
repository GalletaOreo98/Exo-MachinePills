import { Layer } from '../layer.model';

export const connection: Layer = {
  slug: 'connection',
  name: 'Connection',
  number: 5,
  symbol: '⌘',
  accent: '#e3ebb6',
  text: 'No existe un lugar para esconderte. Donde sea que vayas, todos están conectados.',
  cover: { file: 'main.webp', width: 660, height: 471, alt: 'Primer plano de Lain iluminada por una luz azul', still: 'main-still.webp' },
  posts: [
    {
      date: '10/01/2021',
      text: 'La red es "vida", la red no es "irreal". Las sensaciones y cosas que experimentamos, no solo se basan en lo que podemos sentir físicamente; la información puede causar reacciones en nuestro estado, según el tipo, y según la interpretación que le hagamos, los sentimientos estarán presentes.',
      image: { file: '0.webp', width: 735, height: 560, alt: 'Lain hablando por un teléfono rojo' },
    },
    {
      date: '05/12/2020',
      text: 'Una mirada que rebosa en alegría, aunque su final material tendrá algún día ¿cómo tú puedes percibir felicidad en algo que yo miro con desprecio o indiferencia? Eso me hace ver que tan distintas son nuestras realidades, aún así me alegro de que siendo de mundos tan diferentes podamos interactuar e intentar comprender nuestros pensamientos.',
      image: { file: '1.webp', width: 736, height: 736, alt: 'Lain junto a una amiga sonriente' },
    },
    {
      date: '06/10/2020',
      text: '¿Puedes sentir la conexión? ¿Te has sentido en sincronía con alguien más?',
    },
    {
      date: '24/02/2023',
      text: 'Al cuidar a los que queremos, estamos creando un legado de amor que trascenderá más allá de nuestra propia existencia.',
      image: { file: '2.webp', width: 577, height: 1040, alt: 'Dos escenas de Lain abrazando a alguien' },
    },
    {
      date: '17/02/2025',
      image: { file: '3.webp', width: 709, height: 709, alt: 'Lain y otra chica con alas tomadas de las manos, sobre fondo rojo' },
      effect: 'hearts',
      glow: ['rgba(0, 255, 255, 0.5)', 'rgba(123, 6, 33, 0.6)', 'rgba(255, 192, 203, 0.8)'],
    },
    {
      date: '29/03/2020',
      text: 'En un universo infinito, la amistad es un vínculo que puede mantenernos conectados en la vastedad del tiempo y el espacio.',
    },
  ],
};
