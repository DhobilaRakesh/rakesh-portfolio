import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { EDUCATION, HOBBIES, LANGUAGES } from '../data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="education" aria-labelledby="edu-title">
      <div class="container">
        <app-section-heading index="06" kicker="Background">
          <span id="edu-title">Education &amp; <span class="serif grad-text">more</span></span>
        </app-section-heading>

        <div class="grid">
          <article class="card box" appReveal [appTilt]="0">
            <header><span class="icon-tile"><app-icon name="graduation" [size]="22" /></span><h3>Education</h3></header>
            <ul>
              @for (e of education; track e.degree) {
                <li><strong>{{ e.degree }}</strong><span>{{ e.university }}</span></li>
              }
            </ul>
          </article>

          <article class="card box" appReveal [revealDelay]="100" [appTilt]="0">
            <header><span class="icon-tile"><app-icon name="globe" [size]="22" /></span><h3>Languages</h3></header>
            <ul>
              @for (l of languages; track l.name) {
                <li class="lang"><strong>{{ l.name }}</strong><span class="pill">{{ l.level }}</span></li>
              }
            </ul>
          </article>

          <article class="card box" appReveal [revealDelay]="200" [appTilt]="0">
            <header><span class="icon-tile"><app-icon name="heart" [size]="22" /></span><h3>Hobbies &amp; interests</h3></header>
            <div class="chips">
              @for (h of hobbies; track h) { <span class="chip">{{ h }}</span> }
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .grid { display: grid; gap: 18px; }
      .box { padding: clamp(22px, 3vw, 30px); display: flex; flex-direction: column; gap: 22px; }
      header { display: flex; align-items: center; gap: 14px; }
      h3 { font-size: 1.15rem; font-weight: 800; letter-spacing: -0.025em; }
      ul { display: grid; }
      li { display: flex; flex-direction: column; gap: 2px; padding: 14px 0; border-top: 1px solid var(--line); }
      li:first-child { border-top: 0; padding-top: 0; }
      li:last-child { padding-bottom: 0; }
      li strong { font-weight: 700; letter-spacing: -0.01em; }
      li span { color: var(--faint); font-size: 14px; }
      li.lang { flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .pill { padding: 5px 12px; border-radius: 999px; background: var(--accent-soft); color: var(--accent) !important; font-size: 12.5px !important; font-weight: 600; }
      @media (min-width: 700px) { .grid { grid-template-columns: repeat(2, 1fr); } .box:last-child { grid-column: 1 / -1; } }
      @media (min-width: 1040px) { .grid { grid-template-columns: repeat(3, 1fr); } .box:last-child { grid-column: auto; } }
    `
  ]
})
export class EducationComponent {
  readonly education = EDUCATION;
  readonly languages = LANGUAGES;
  readonly hobbies = HOBBIES;
}
