import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { SKILLS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="skills" aria-labelledby="skills-title">
      <div class="container">
        <app-section-heading index="02" kicker="Toolkit" lead="My core stack first — grouped by where each tool is used.">
          <span id="skills-title">Technical <span class="serif grad-text">skills</span></span>
        </app-section-heading>

        <div class="bento">
          @for (g of groups; track g.title; let i = $index) {
            <article class="card group" [class.wide]="g.featured" appReveal [revealDelay]="i * 80" [appTilt]="0">
              <header>
                <span class="icon-tile"><app-icon [name]="g.icon" [size]="22" /></span>
                <div>
                  <h3>{{ g.title }}</h3>
                  <p>{{ g.blurb }}</p>
                </div>
              </header>
              <div class="chips">
                @for (item of g.items; track item) {
                  <span class="chip" [class.core]="g.title === 'Frontend' && $index < 3">{{ item }}</span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .bento { display: grid; gap: 18px; }
      .group { padding: clamp(22px, 3vw, 32px); display: flex; flex-direction: column; gap: 22px; }
      header { display: flex; align-items: center; gap: 16px; }
      h3 { font-size: 1.2rem; font-weight: 800; letter-spacing: -0.025em; }
      header p { margin-top: 2px; color: var(--faint); font-size: 14px; line-height: 1.5; }
      .chip { font-size: 13px; padding: 9px 15px; }
      .chip.core { color: var(--accent); background: var(--accent-soft); border-color: var(--accent-ring); font-weight: 600; }

      @media (min-width: 760px) {
        .bento { grid-template-columns: repeat(12, minmax(0, 1fr)); }
        .group { grid-column: span 6; }
        .group.wide { grid-column: span 7; }
        .group:not(.wide) { grid-column: span 5; }
      }
    `
  ]
})
export class SkillsComponent {
  readonly groups = SKILLS;
}
