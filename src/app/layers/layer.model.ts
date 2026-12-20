export interface LayerImage {
  /** Archivo dentro de /assets/images/layers/<slug>/ */
  file: string;
  width: number;
  height: number;
  /** Descripcion para quien no puede ver la imagen */
  alt: string;
  /** Version sin movimiento de una imagen animada */
  still?: string;
}

export type PostEffect = 'xmas' | 'meow' | 'hearts' | 'swap';

export interface LayerPost {
  /** dd/mm/yyyy */
  date: string;
  /** Puede contener HTML sencillo: <br>, <i>, <code> */
  text?: string;
  image?: LayerImage;
  /** Lo que ocurre al pulsar la imagen */
  effect?: PostEffect;
  /** Imagen alternativa para el efecto 'swap' */
  swapFile?: string;
  /** Los tres colores del borde cromatico */
  glow?: [string, string, string];
  links?: { label: string, url: string }[];
}

export interface Layer {
  slug: string;
  name: string;
  number: number;
  symbol: string;
  accent: string;
  /** Color de los textos, si no es el normal */
  ink?: string;
  text: string;
  cover: LayerImage;
  /** Los posts se muestran en el orden del array */
  posts: LayerPost[];
  /** No aparece en los menus hasta tomar la pildora */
  hidden?: boolean;
  /** Audio de ambiente de la pagina */
  ambience?: string;
  /** Muestra el boton "Toma un descanso" al final */
  hasBreak?: boolean;
}
