import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
  }
  return sharedObserver;
}

/**
 * Scroll-triggered reveal. Usage: <div appReveal [revealDelay]="120">…</div>
 * Variants via `revealFrom`: 'up' (default) | 'left' | 'right' | 'scale'.
 * Styles live in styles.scss (.reveal). Reduced-motion users get content immediately.
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelay = 0;
  @Input() revealFrom: 'up' | 'left' | 'right' | 'scale' = 'up';

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const el = this.host.nativeElement;
    el.classList.add('reveal', `reveal-${this.revealFrom}`);
    el.style.setProperty('--d', `${this.revealDelay}ms`);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return;
    }
    getObserver().observe(el);
  }

  ngOnDestroy(): void {
    sharedObserver?.unobserve(this.host.nativeElement);
  }
}
