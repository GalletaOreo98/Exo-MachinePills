import { Layer } from '../layer.model';

export const immersion: Layer = {
  slug: 'immersion',
  name: 'Immersion',
  number: 2,
  symbol: '✺︎',
  accent: '#a98bff',
  text: 'Es innegable que el mundo va cambiando. Desarrollo tecnológico, avances ya sea científicos o conceptuales; poco a poco se presenta una nueva visión de la realidad. Un enfoque reduccionista se queda corto al explicar ciertos comportamientos complejos. El pensamiento sistémico es una nueva forma para enfrentar la realidad.',
  cover: { file: 'main.webp', width: 640, height: 799, alt: 'Lain sosteniendo un chip luminoso entre las manos' },
  posts: [
    {
      date: '22/09/2021',
      text: 'Todo está conectado y todo interactúa. A medida cambiamos nuestra visión, notaremos como nuestro mundo se interconecta, y como es posible que acontecimientos lejanos nos afecten. Manejar sistemas es algo más complicado, y no funcionan las lógicas lineales simples. Existen problemas que solo pueden ser explicados tomando en cuenta el “todo” que los comprende y del que forman parte a través de su interacción. He aquí donde necesitamos dejar de lado un enfoque reduccionista y pasar a un enfoque de sistemas.',
      image: { file: '0.webp', width: 580, height: 573, alt: 'Lain mirando una pantalla' },
    },
    {
      date: '21/09/2020',
      text: 'Si pasas mucho tiempo en la oscuridad, cuando salgas de ella es muy probable que te moleste ver la luz. Verás cosas que antes no podías, y cosas que veías ya no se verán. Pasar de la oscuridad a la luz y viceversa requiere un esfuerzo similar, así que donde sea que vayas es mejor no regresar',
    },
    {
      date: '26/09/2020',
      text: 'Escucha las pequeñas voces, ellas también tienen algo que decir.',
    },
    {
      date: '03/11/2021',
      text: 'La tecnología no espera por nadie, seguirá avanzando aunque no todos la entiendan.',
      image: { file: '1.webp', width: 735, height: 650, alt: 'Viñetas de Lain tecleando con furia' },
    },
    {
      date: '03/09/2022',
      text: 'La Web 3.0 trae consigo nuevos términos, nuevas tecnologías. No pueden detener el avance, por el miedo o incomprensión de éste. Blockchain, DApps, la descentralización de los datos, machine learning, procesamiento del lenguaje natural, y más...',
    },
    {
      date: '28/12/2022',
      image: { file: '2.webp', width: 1000, height: 695, alt: 'Lain cansada en su cuarto lleno de computadoras' },
    },
    {
      date: '31/03/2025',
      text: '<code>Technology waits for no one; it will keep advancing even if not everyone understands it.</code> <br> <br> You can\'t stop progress out of fear or lack of understanding. Will you cling to fear and irrational rejection, or will you adapt and turn it to your advantage?',
      image: { file: '3.webp', width: 990, height: 1400, alt: 'Lain en tonos azules con gorro de oso' },
    },
  ],
};
