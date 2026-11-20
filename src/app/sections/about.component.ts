import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { ABOUT_CLOSING, ABOUT_LEAD, EDUCATION, PILLARS, PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="about" aria-labelledby="about-title">
      <div class="container">
        <app-section-heading index="01" kicker="About me">
          <span id="about-title">Clean, scalable code for <span class="serif grad-text">enterprise</span> &amp; government platforms.</span>
        </app-section-heading>

        <div class="layout">
          <div class="intro">
            <p class="lead" appReveal>{{ lead }}</p>

            <ul class="facts" appReveal [revealDelay]="100">
              <li><app-icon name="pin" [size]="18" /><span><small>Based in</small>{{ profile.location }}</span></li>
              <li><app-icon name="graduation" [size]="18" /><span><small>Education</small>{{ education[0].degree }}</span></li>
              <li><app-icon name="briefcase" [size]="18" /><span><small>Currently</small>MEAN Stack Developer</span></li>
            </ul>

            <blockquote class="quote" appReveal [revealDelay]="180">
              <app-icon name="quote" [size]="22" />
              <p>{{ closing }}</p>
            </blockquote>
          </div>

          <div class="pillars">
            @for (p of pillars; track p.title; let i = $index) {
              <article class="card pillar" appReveal [revealDelay]="i * 90" [appTilt]="0">
                <header>
                  <span class="icon-tile"><app-icon [name]="p.icon" [size]="22" /></span>
                  <h3>{{ p.title }}</h3>
                </header>
                <ul>
                  @for (pt of p.points; track pt) {
                    <li><app-icon name="check" [size]="16" /><span>{{ pt }}</span></li>
                  }
                </ul>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .layout { display: grid; gap: clamp(28px, 4vw, 48px); align-items: start; }
      .intro { display: grid; gap: 24px; min-width: 0; }
      .lead { font-size: clamp(1.2rem, 1rem + 1vw, 1.65rem); font-weight: 600; line-height: 1.45; letter-spacing: -0.02em; color: var(--text); text-wrap: pretty; }

      .facts { display: grid; gap: 10px; }
      .facts li { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--line); box-shadow: var(--sh-sm); }
      .facts app-icon { color: var(--accent); }
      .facts span { display: grid; font-weight: 600; font-size: 15px; line-height: 1.35; min-width: 0; overflow-wrap: anywhere; }
      .facts small { font-family: var(--font-mono); font-size: 11px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: var(--faint); }

      .quote { position: relative; margin: 0; padding: 26px 26px 26px 28px; border-radius: var(--radius); background: var(--grad); color: var(--on-accent); box-shadow: var(--sh-accent); overflow: hidden; }
      .quote app-icon { opacity: 0.5; margin-bottom: 10px; }
      .quote p { font-size: 15.5px; font-weight: 600; line-height: 1.6; text-wrap: pretty; }
      .quote::after { content: ''; position: absolute; right: -40px; top: -40px; width: 140px; height: 140px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); }

      .pillars { display: grid; gap: 18px; min-width: 0; }
      .pillar { padding: clamp(22px, 3vw, 30px); }
      .pillar header { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
      .pillar h3 { font-size: 1.2rem; font-weight: 800; letter-spacing: -0.025em; }
      .pillar ul { display: grid; gap: 14px; }
      .pillar li { display: grid; grid-template-columns: auto 1fr; gap: 12px; color: var(--muted); font-size: 15px; line-height: 1.65; }
      .pillar li app-icon { margin-top: 3px; color: var(--accent); }

      @media (min-width: 960px) {
        .layout { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
        .intro { position: sticky; top: calc(var(--nav-h) + 36px); }
      }
    `
  ]
})
export class AboutComponent {
  readonly profile = PROFILE;
  readonly lead = ABOUT_LEAD;
  readonly closing = ABOUT_CLOSING;
  readonly pillars = PILLARS;
  readonly education = EDUCATION;
}
