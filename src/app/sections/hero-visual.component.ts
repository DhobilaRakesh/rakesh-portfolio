import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { TiltDirective } from '../core/tilt.directive';
import { PROFILE } from '../data/portfolio.data';

/** Profile photo composition: gradient plate, floating photo (no border), glass skill chips. */
@Component({
  selector: 'app-hero-visual',
  standalone: true,
  imports: [IconComponent, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
      <div class="stage" [appTilt]="5">
        <span class="halo" aria-hidden="true"></span>
        <span class="plate" aria-hidden="true"></span>
        <div class="float">
          <picture class="photo">
            <source type="image/webp" [attr.srcset]="profile.photo.webp" />
            <img [src]="profile.photo.fallback" [width]="profile.photo.width" [height]="profile.photo.height"
              [alt]="profile.name + ' — profile photo'" fetchpriority="high" decoding="async" />
          </picture>
        </div>

        <div class="chip-float a" aria-hidden="true"><app-icon name="code" [size]="16" /><span>Angular · TypeScript</span></div>
        <div class="chip-float b" aria-hidden="true"><app-icon name="server" [size]="16" /><span>Node.js · MongoDB</span></div>
        <div class="chip-float c" aria-hidden="true"><app-icon name="award" [size]="16" /><span>ABDM M1–M3 integrated</span></div>
      </div>
  `,
  styles: [
    `
      :host { display: flex; justify-content: center; min-width: 0; }
      .stage {
        --rx: 0deg; --ry: 0deg;
        position: relative; width: min(52vw, 200px); aspect-ratio: 4 / 5;
        transform: perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));
        transition: transform 0.5s var(--ease);
      }
      .halo {
        position: absolute; inset: -26%; z-index: 0;
        background: radial-gradient(closest-side at 36% 36%, var(--aur-1), transparent), radial-gradient(closest-side at 64% 64%, var(--aur-2), transparent);
        animation: spin 22s linear infinite; will-change: transform;
      }
      @keyframes spin { to { transform: rotate(360deg); } }

      .plate {
        position: absolute; inset: 0; z-index: 1;
        border-radius: 50% 50% 26px 26px / 38% 38% 26px 26px;
        background: var(--grad); opacity: 0.92;
        transform: translate(4%, 3%) rotate(3deg);
        box-shadow: var(--sh-lg);
      }
      .float { position: absolute; inset: 0; z-index: 2; animation: bob 7s ease-in-out infinite; }
      @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
      .photo {
        position: relative; display: block; width: 100%; height: 100%; overflow: hidden;
        border-radius: 50% 50% 26px 26px / 38% 38% 26px 26px;
        background: var(--surface-2); box-shadow: var(--sh-lg);
        animation: photo-reveal 1.4s var(--ease) 0.25s both;
      }
      @keyframes photo-reveal { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
      .photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 12%; transform: scale(1.02); transition: transform 1.2s var(--ease); }
      .stage:hover .photo img { transform: scale(1.07); }

      .chip-float {
        position: absolute; z-index: 3; display: inline-flex; align-items: center; gap: 8px;
        padding: 9px 14px 9px 11px; border-radius: 14px; white-space: nowrap;
        background: var(--glass-strong); border: 1px solid var(--line); box-shadow: var(--sh-md);
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        font-size: 12px; font-weight: 700; color: var(--text);
        animation: chip-in 0.9s var(--ease) both, bob 6s ease-in-out infinite;
      }
      .chip-float app-icon { color: var(--accent); }
      .chip-float.a { top: 8%; left: -12%; animation-delay: 0.9s, 0s; }
      .chip-float.b { bottom: 16%; right: -12%; animation-delay: 1.05s, -2s; }
      .chip-float.c { display: none; }
      @keyframes chip-in { from { opacity: 0; transform: translateY(14px) scale(0.9); } to { opacity: 1; transform: none; } }

      /* Floating skill chips only where the photo is large enough to carry them (never over a small photo) */
      .chip-float, .chip-float.c { display: none; }

      @media (min-width: 480px) {
        .stage { width: min(44vw, 230px); }
      }
      /* tablet portrait: two columns, photo column stays narrow */
      @media (min-width: 720px) {
        :host { justify-content: flex-end; }
        .stage { width: min(100%, 250px); }
      }
      @media (min-width: 900px) {
        .stage { width: min(100%, 290px); }
      }
      /* laptop / desktop */
      @media (min-width: 1100px) {
        .stage { width: min(100%, 330px); }
        .chip-float, .chip-float.c { display: inline-flex; font-size: 13px; padding: 10px 15px 10px 12px; }
        .chip-float.a { left: -22%; }
        .chip-float.b { right: -10%; }
        .chip-float.c { left: -14%; bottom: 6%; }
      }
      @media (min-width: 1280px) {
        .stage { width: min(100%, 350px); }
      }
    `
  ]
})
export class HeroVisualComponent {
  readonly profile = PROFILE;
}
