import * as icons from 'simple-icons';

/** Nombre visible de la herramienta → slug de Simple Icons, cuando no coinciden. */
const slugs: Record<string, string> = {
  'React Native': 'siReact',
  'Next.js': 'siNextdotjs',
  'Node.js': 'siNodedotjs',
  '.NET': 'siDotnet',
  Expo: 'siExpo',
  Express: 'siExpress',
  'Spring Boot': 'siSpringboot',
  'Google Cloud': 'siGooglecloud',
  'GitHub Actions': 'siGithubactions',
};

const defaultSlug = (name: string) => {
  const word = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return `si${word.charAt(0).toUpperCase()}${word.slice(1)}`;
};

/** Trazo SVG del logo, o `undefined` si la marca no está en Simple Icons. */
export function getTechIconPath(name: string): string | undefined {
  const slug = slugs[name] ?? defaultSlug(name);
  return (icons as unknown as Record<string, { path: string } | undefined>)[slug]?.path;
}
