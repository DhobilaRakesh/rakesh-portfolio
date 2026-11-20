import { Injectable, NgZone, signal } from '@angular/core';

/**
 * One passive, rAF-throttled scroll listener for the whole app.
 * - `--scroll-progress` (0–1) is written straight to <html> (no change detection per frame).
 * - Boolean signals only fire when their value actually flips.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly scrolled = signal(false);
  readonly pastHero = signal(false);

  constructor(zone: NgZone) {
    zone.runOutsideAngular(() => {
      let ticking = false;
      const root = document.documentElement;

      const update = () => {
        ticking = false;
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--scroll-progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');

        const scrolled = y > 12;
        if (scrolled !== this.scrolled()) zone.run(() => this.scrolled.set(scrolled));
        const past = y > 640;
        if (past !== this.pastHero()) zone.run(() => this.pastHero.set(past));
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
          }
        },
        { passive: true }
      );
      window.addEventListener('resize', update, { passive: true });
      update();
    });
  }

  /** Smooth-scroll to a section and keep the URL hash in sync (no page reload, base-href safe). */
  scrollTo(id: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try {
      history.replaceState(null, '', `#${id}`);
    } catch {
      /* ignore */
    }
  }
}
