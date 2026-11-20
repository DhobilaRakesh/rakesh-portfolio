import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { ACHIEVEMENTS } from '../data/portfolio.data';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="achievements" aria-labelledby="ach-title">
      <div class="container">
        <app-section-heading index="05" kicker="Recognition">
          <span id="ach-title">Professional <span class="serif grad-text">achievements</span></span>
        </app-section-heading>

        <div class="grid">
          @for (a of items; track a; let i = $index) {
            <article class="card ach" appReveal [revealDelay]="i * 110" [appTilt]="0">
              <span class="big" aria-hidden="true">0{{ i + 1 }}</span>
              <span class="icon-tile"><app-icon name="award" [size]="24" /></span>
              <p>{{ a }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .grid { display: grid; gap: 18px; }
      .ach { padding: clamp(24px, 3.4vw, 40px); display: flex; flex-direction: column; gap: 22px; min-height: 220px; }
      .big { position: absolute; right: 22px; top: 6px; font-family: var(--font-serif); font-style: italic; font-size: clamp(5rem, 8vw, 7.5rem); line-height: 1; color: var(--accent); opacity: 0.12; pointer-events: none; }
      .icon-tile { width: 54px; height: 54px; border-radius: 16px; background: var(--grad); color: var(--on-accent); border: 0; box-shadow: var(--sh-accent); }
      p { margin-top: auto; font-size: clamp(1.05rem, 0.95rem + 0.5vw, 1.3rem); font-weight: 600; line-height: 1.5; letter-spacing: -0.015em; text-wrap: pretty; position: relative; }
      @media (min-width: 760px) { .grid { grid-template-columns: 1fr 1fr; } }
    `
  ]
})
export class AchievementsComponent {
  readonly items = ACHIEVEMENTS;
}
