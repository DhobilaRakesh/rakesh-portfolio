import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';
const META_COLORS: Record<Theme, string> = { light: '#fbfaf7', dark: '#08080d' };

/**
 * Light is the default. A visitor's explicit choice is remembered in localStorage.
 * The initial attribute is also set by an inline script in index.html (no flash).
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.read());

  constructor() {
    this.apply(this.theme());
  }

  /** Toggle theme. With View Transitions support, the new theme expands from the click point. */
  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this.theme() === 'light' ? 'dark' : 'light';
    const commit = () => {
      this.theme.set(next);
      this.apply(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable (private mode) — still works for this visit */
      }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

    if (reduce) {
      commit();
      return;
    }

    if (!doc.startViewTransition) {
      const root = document.documentElement;
      root.classList.add('theme-fade');
      commit();
      window.setTimeout(() => root.classList.remove('theme-fade'), 450);
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(commit);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      })
      .catch(() => undefined);
  }

  private read(): Theme {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }

  private apply(theme: Theme): void {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
  }
}
