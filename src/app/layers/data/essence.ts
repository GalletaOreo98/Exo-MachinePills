import { Layer } from '../layer.model';

export const essence: Layer = {
  slug: 'essence',
  name: 'Essence',
  number: 1,
  symbol: '♨︎',
  accent: '#f08a75',
  text: 'Detrás de las cosas que vemos parecen existir ideas gracias a las cuales entendemos ese caos de materia cambiante que conforma los paisajes por los que nos movemos. Cuando vemos un olivo sabemos que eso es un árbol, y cuando vemos un pino, que es muy diferente, también sabemos que es un árbol. <br> Las ideas sirven para permitirnos pensar correctamente y no perdernos en la confusión constante, ya que, si están bien fundamentadas, son válidas en todas partes.',
  cover: { file: 'main.webp', width: 720, height: 960, alt: 'Chica esperando en el andén de una estación de tren' },
  posts: [
    {
      date: '14/09/2020',
      text: 'Tus distintas personalidades conforman una sola persona, ese eres tú. No solo eso, sino que tu "yo" del pasado, no piensa exactamente igual que tu "yo" del ahora, es decir, eres este momento y no otro.',
    },
    {
      date: '20/09/2020',
      text: 'Llegarán momentos en que debes confrontar tus antiguas ideas.',
      image: { file: '0.webp', width: 563, height: 400, alt: 'Lain inclinada sobre otra figura idéntica a ella' },
    },
    {
      date: '30/09/2020',
      text: 'La realidad depende del observador, habrá tantas realidades como observadores. Sin embargo dichas realidades estan percibidas por nuestros sentidos, los cuales no son de fiar del todo, por lo tanto nuestra realidad no es lo real. Tu realidad se crea gracias a tu percepción. Si tú no percibes algo, no formara parte de tu realidad; sin embargo no significa que no exista. Poco a poco iras desarrollando tu capacidad de razonar, y cada vez, posiblemente, te acerques más a lo real.',
      image: { file: '1.webp', width: 735, height: 522, alt: 'Primer plano de un ojo' },
    },
    {
      date: '04/10/2020',
      text: '¿Cuántas partes de tu cuerpo necesitas cambiar para ya no ser tú? ¿Cuántas piezas de tu automóvil necesitas cambiar para ya no considerarlo el mismo? La esencia es lo que te hace, mientras mantengas eso, podrás cambiar muchas partes pero seguiras siendo tú.',
    },
    {
      date: '08/09/2020',
      text: 'Si perdieras los datos de tu memoria, ¿Seguirías siendo tú?',
    },
    {
      date: '19/03/2021',
      text: 'Quizá no tomes lo abstracto como algo real, cuando es más real que lo que ves con tus propios ojos.',
      image: { file: '2.webp', width: 735, height: 522, alt: 'Chica acostada mirando hacia un lado' },
    },
    {
      date: '19/07/2021',
      text: 'Puedes decidir fácilmente la imagen que quieres proyectar, pero la interpretación de los observadores es difícil de manejar, y aún más cuando usas la misma proyección para todo un grupo y a la vez cada elemento del grupo influye a otros elementos del mismo.',
    },
    {
      date: '23/12/2021',
      image: { file: '3.webp', width: 1000, height: 1000, alt: 'Lain frente a otra Lain que le dice: That\'s right! Lain is Lain, and I\'m me.' },
    },
  ],
};
