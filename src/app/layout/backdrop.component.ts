import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Subtle animated aurora + dot grid. Transform-only animation, fixed layer, no layout cost. */
@Component({
  selector: 'app-backdrop',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="bd" aria-hidden="true"><i class="b b1"></i><i class="b b2"></i><i class="b b3"></i><i class="dots"></i></div>`,
  styles: [
    `
      :host { position: fixed; inset: 0; z-index: 0; pointer-events: none; contain: strict; overflow: hidden; }
      .bd { position: absolute; inset: 0; }
      .b {
        position: absolute; border-radius: 50%; will-change: transform;
        width: max(60vmax, 520px); height: max(60vmax, 520px);
      }
      .b1 { top: -30%; left: -15%; background: radial-gradient(circle, var(--aur-1), transparent 65%); animation: drift-a 26s ease-in-out infinite alternate; }
      .b2 { top: 10%; right: -25%; background: radial-gradient(circle, var(--aur-2), transparent 65%); animation: drift-b 32s ease-in-out infinite alternate; }
      .b3 { bottom: -35%; left: 20%; background: radial-gradient(circle, var(--aur-3), transparent 65%); animation: drift-a 38s ease-in-out infinite alternate-reverse; }
      .dots {
        position: absolute; inset: 0;
        background-image: radial-gradient(var(--grid-dot) 1px, transparent 1px);
        background-size: 28px 28px;
        -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 0%, transparent 75%);
        mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 0%, transparent 75%);
      }
      @keyframes drift-a { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(8vw, 6vh, 0) scale(1.12); } }
      @keyframes drift-b { from { transform: translate3d(0, 0, 0) scale(1.05); } to { transform: translate3d(-9vw, 8vh, 0) scale(0.92); } }
    `
  ]
})
export class BackdropComponent {}
