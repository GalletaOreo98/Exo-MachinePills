import { Layer } from '../layer.model';

export const crypt: Layer = {
  slug: 'crypt',
  name: 'Crypt',
  number: 7,
  symbol: '✞︎',
  accent: '#ff6fae',
  ink: '#ffa6bc',
  text: 'Creí poder ocultar mis actos, pero siempre alguien me observaba.',
  cover: { file: 'main.webp', width: 1000, height: 492, alt: 'Dos versiones de Lain mirando al frente' },
  hidden: true,
  ambience: '/assets/audio/creepy-cavern-ambience.mp3',
  posts: [
    {
      date: '11/05/2023',
      text: '¿Por qué estás en la red? ¿Buscas algo? ¿A alguien? ¿Te buscas a tí mismo? ¿Buscas tu identidad? ¿Buscas proyectar tu identidad en otros? ¿Por qué estás en la red? ¿Quieres ser uno contigo mismo? ¿Quieres ser uno con el mundo? ¿Quieres ser uno con Dios? ¿Quieres ser uno con todos? ¿Por qué estás en la red? ¿Quieres saber como encontrar el camino? ¿Quieres guiar a otros en su camino? ¿Hacer un pacto oscuro? ¿Por qué estás en la red? ¿Quieres encontrar el amor? ¿Encontrar amor en los otros? ¿Quieres encontrar la red? ¿Crees que es un pacto oscuro con Dios? ¿Por qué estás en la red? ¿Eres un fantasma en la red? ¿Eres tú la red?',
    },
    {
      date: '07/02/2021',
      text: '¿En verdad quieres dejar de ser observado completamente? Siempre hay alguien que te observa, donde sea que vayas. Me pregunto si quieres que ese alguien desaparezca...',
      image: { file: '0.webp', width: 736, height: 607, alt: 'Lain rodeada de ojos que la observan' },
    },
    {
      date: '26/03/2023',
      text: '<code>*Wired sound*</code>',
      image: { file: '1.webp', width: 736, height: 736, alt: 'Rostro distorsionado de Lain en blanco, negro y rojo' },
    },
    {
      date: '18/02/2022',
      text: 'Durante mucho tiempo mi dolor he ocultado, <br> Y quizá fue un gran error el haberme engañado, <br> Pues ya no hay redención para quien en las sobras mucho tiempo ha estado. <br> <br> Es una gran mentira decir que todo sana con el tiempo, <br> Pues no toda herida sana sin un tratamiento. <br> Siento como lentamente mi corazón se va muriendo, <br> Como una vieja máquina a la cual ya no puedes dar mantenimiento. <br> <br> Con mis últimas palabras te pido disculpas, <br> Aunque probablemente jamás entenderás, <br> Pues mi excusa es un simple “ya no puedo más”.',
      image: { file: '2.webp', width: 736, height: 1054, alt: 'Lain abrazada a un monitor en la oscuridad' },
    },
    {
      date: '21/09/2024',
      text: 'Como un viejo recuerdo que lentamente se te olvida, y que tratando de recordarlo, de repente, se te va la vida.',
      image: { file: '3.webp', width: 735, height: 722, alt: 'Retrato sombrío de Lain' },
    },
  ],
};
