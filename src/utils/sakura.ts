import 'sakura-js/dist/sakura.min.css';
import sakuraSource from 'sakura-js/dist/sakura.js?raw';

export interface SakuraColor {
  gradientColorStart: string;
  gradientColorEnd: string;
  gradientColorDegree: number;
}

export interface SakuraOptions {
  className?: string;
  fallSpeed?: number;
  maxSize?: number;
  minSize?: number;
  delay?: number;
  colors?: SakuraColor[];
  lifeTime?: number;
  position?: 'auto' | 'fixed' | 'absolute';
  hideScrollbars?: boolean;
}

export interface SakuraInstance {
  start: () => void;
  stop: (graceful?: boolean) => void;
}

type SakuraConstructor = new (
  selector: string,
  options?: SakuraOptions,
) => SakuraInstance;

let cachedSakuraCtor: SakuraConstructor | null = null;

/**
 * Loads the global-script `sakura-js` constructor safely in an ESM/Vite app.
 */
export function getSakuraConstructor(): SakuraConstructor {
  if (!cachedSakuraCtor) {
    const load = new Function(`${sakuraSource}\nreturn Sakura;`);
    cachedSakuraCtor = load() as SakuraConstructor;
  }
  return cachedSakuraCtor;
}
