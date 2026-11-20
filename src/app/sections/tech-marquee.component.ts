import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { TECH_MARQUEE } from '../data/portfolio.data';

/** Seamless infinite tech ticker (pure CSS transform animation; pauses on hover). */
@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="marquee" aria-hidden="true">
    <div class="track">
      @for (n of loop; track $index) {
        <span class="m-item"><app-icon name="sparkle" [size]="14" />{{ n }}</span>
      }
    </div>
  </div>
  `,
  styles: [
    `
      :host { display: block; margin-top: clamp(40px, 6vw, 72px); }
      .marquee {
        overflow: hidden; border-block: 1px solid var(--line); background: var(--glass);
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
      }
      .track { display: flex; width: max-content; animation: marquee 38s linear infinite; }
      .marquee:hover .track { animation-play-state: paused; }
      .m-item { display: inline-flex; align-items: center; gap: 12px; padding: 18px clamp(18px, 3vw, 34px); font-family: var(--font-mono); font-size: 13px; font-weight: 500; color: var(--muted); white-space: nowrap; }
      .m-item app-icon { color: var(--accent); }
      @keyframes marquee { to { transform: translateX(-50%); } }
    `
  ]
})
export class TechMarqueeComponent {
  /** Duplicated so the loop can translate by -50% without a visible jump. */
  readonly loop = [...TECH_MARQUEE, ...TECH_MARQUEE, ...TECH_MARQUEE, ...TECH_MARQUEE];
}
