export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  image?: string;
  /** Texto alternativo de la imagen de portada. */
  imageAlt?: string;
}
