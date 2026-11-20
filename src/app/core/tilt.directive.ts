import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';

/**
 * Pointer-follow spotlight (always) + optional 3D tilt (`appTilt="6"` = max degrees).
 * Writes CSS variables only (--mx, --my, --rx, --ry); disabled on touch and for reduced motion.
 */
@Directive({ selector: '[appTilt]', standalone: true })
export class TiltDirective implements OnInit, OnDestroy {
  @Input('appTilt') maxTilt: number | string = 0;
  private cleanup: Array<() => void> = [];

  constructor(private readonly host: ElementRef<HTMLElement>, private readonly zone: NgZone) {}

  ngOnInit(): void {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduce) return;

    const el = this.host.nativeElement;
    const max = Number(this.maxTilt) || 0;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        if (max) {
          el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
          el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
        }
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    this.zone.runOutsideAngular(() => {
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', onLeave, { passive: true });
    });
    this.cleanup.push(
      () => el.removeEventListener('pointermove', onMove),
      () => el.removeEventListener('pointerleave', onLeave)
    );
  }

  ngOnDestroy(): void {
    this.cleanup.forEach((fn) => fn());
  }
}
