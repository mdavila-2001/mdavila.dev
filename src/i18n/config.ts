export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

/** Texto disponible en todos los idiomas del sitio. */
export type Localized<T = string> = Record<Lang, T>;

export const routes = {
  home: '',
  about: 'about/',
  projects: 'projects/',
  experience: 'experience/',
  contact: 'contact/',
} as const;
export type RouteKey = keyof typeof routes;

/** Ruta a un archivo de `public/`. */
export const assetPath = (file: string) => `/${file}`;

/** Ruta interna, siempre bajo el prefijo del idioma. */
export const pagePath = (route: RouteKey, lang: Lang) => `/${lang}/${routes[route]}`;

/** Una página por idioma para las rutas `[lang]`. */
export const getLangPaths = () => languages.map((lang) => ({ params: { lang }, props: { lang } }));
