import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { EXPERIENCES } from '../data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [IconComponent, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="experience" aria-labelledby="exp-title">
      <div class="container layout">
        <div class="side">
          <app-section-heading index="03" kicker="Career" lead="Enterprise healthcare engineering for the ABDM Digital Healthcare Services Portal.">
            <span id="exp-title">Work <span class="serif grad-text">experience</span></span>
          </app-section-heading>
        </div>

        <ol class="timeline">
          @for (e of items; track e.role; let i = $index) {
            <li class="item" appReveal [revealDelay]="i * 110">
              <span class="dot" [class.live]="e.current" aria-hidden="true"></span>
              <article class="card entry" [appTilt]="0">
                <div class="row">
                  <h3>{{ e.role }}</h3>
                  <span class="period"><app-icon name="briefcase" [size]="14" />{{ e.period }}</span>
                </div>
                <p class="company">{{ e.company }}</p>
                <p class="client"><span>Client</span>{{ e.client }}</p>
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .layout { display: grid; gap: 8px; }
      .timeline { position: relative; display: grid; gap: 22px; padding-left: 34px; }
      .timeline::before { content: ''; position: absolute; left: 9px; top: 12px; bottom: 12px; width: 2px; border-radius: 2px; background: linear-gradient(var(--accent), var(--line) 90%); opacity: 0.6; }
      .item { position: relative; }
      .dot { position: absolute; left: -34px; top: 26px; width: 20px; height: 20px; border-radius: 50%; background: var(--bg); border: 2px solid var(--accent); box-shadow: 0 0 0 5px var(--accent-soft); }
      .dot::after { content: ''; position: absolute; inset: 4px; border-radius: 50%; background: var(--accent); }
      .dot.live::before { content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--accent); animation: ping 2.4s var(--ease) infinite; }
      @keyframes ping { 0% { transform: scale(1); opacity: 0.7; } 80%, 100% { transform: scale(2.1); opacity: 0; } }

      .entry { padding: clamp(20px, 3vw, 30px); }
      .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 16px; }
      h3 { font-size: clamp(1.15rem, 1rem + 0.6vw, 1.45rem); font-weight: 800; letter-spacing: -0.03em; }
      .period { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-family: var(--font-mono); font-size: 12px; font-weight: 600; white-space: nowrap; }
      .company { margin-top: 10px; font-weight: 600; color: var(--text); overflow-wrap: anywhere; }
      .client { margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--line-strong); color: var(--muted); font-size: 14.5px; display: flex; flex-wrap: wrap; gap: 4px 12px; }
      .client span { font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--faint); align-self: center; }

      @media (min-width: 960px) {
        .layout { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 56px; align-items: start; }
        .side { position: sticky; top: calc(var(--nav-h) + 36px); }
      }
    `
  ]
})
export class ExperienceComponent {
  readonly items = EXPERIENCES;
}
