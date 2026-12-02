export interface Post {
  slug: string;
  title: string;
  /** Bajada opcional que se muestra debajo del título. */
  subtitle?: string;
  date: string;
  summary: string;
  image?: string;
  /** Texto alternativo de la imagen de portada. */
  imageAlt?: string;
}
