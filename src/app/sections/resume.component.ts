import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../core/reveal.directive';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="wrap" id="resume" aria-labelledby="resume-title">
      <div class="container">
        <div class="band" appReveal revealFrom="scale">
          <div class="text">
            <span class="eyebrow">Resume</span>
            <h2 id="resume-title">The full picture, <span class="serif">one download away.</span></h2>
            <p>My resume and cover letter cover experience, skills and the ABDM projects in detail.</p>
          </div>
          <div class="actions">
            <a class="file" [href]="profile.resume" download="Rakesh_Dhobila_Resume.pdf">
              <span class="ic"><app-icon name="file" [size]="22" /></span>
              <span class="lbl"><strong>Resume</strong><small>PDF · download</small></span>
              <app-icon name="download" [size]="20" class="dl" />
            </a>
            <a class="file" [href]="profile.coverLetter" download="Rakesh_Dhobila_Cover_Letter.pdf">
              <span class="ic"><app-icon name="file" [size]="22" /></span>
              <span class="lbl"><strong>Cover letter</strong><small>PDF · download</small></span>
              <app-icon name="download" [size]="20" class="dl" />
            </a>
            <a class="view" [href]="profile.resume" target="_blank" rel="noopener">View resume online <app-icon name="arrow-up-right" [size]="16" /></a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .wrap { padding-block: clamp(24px, 4vw, 48px); }
      .band {
        position: relative; overflow: hidden; display: grid; gap: 28px; align-items: center;
        padding: clamp(28px, 5vw, 64px); border-radius: clamp(24px, 3vw, 36px);
        background: var(--grad); color: var(--on-accent); box-shadow: var(--sh-lg);
      }
      .band::before, .band::after { content: ''; position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.14); pointer-events: none; }
      .band::before { width: 340px; height: 340px; right: -90px; top: -140px; }
      .band::after { width: 220px; height: 220px; left: 30%; bottom: -130px; }
      .text, .actions { position: relative; z-index: 1; min-width: 0; }
      .eyebrow { display: inline-block; margin-bottom: 14px; font-family: var(--font-mono); font-size: 12.5px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.85; }
      h2 { font-size: clamp(1.8rem, 1.2rem + 2.6vw, 3.1rem); line-height: 1.08; font-weight: 800; letter-spacing: -0.035em; text-wrap: balance; }
      h2 .serif { font-size: 1.06em; }
      p { margin-top: 14px; max-width: 46ch; opacity: 0.88; line-height: 1.65; }
      .actions { display: grid; gap: 12px; }
      .file {
        display: flex; align-items: center; gap: 14px; padding: 14px 18px 14px 14px; border-radius: 18px;
        background: var(--glass-strong); color: var(--text); border: 1px solid var(--line);
        box-shadow: var(--sh-md); transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
      }
      .file:hover { transform: translateY(-3px); box-shadow: var(--sh-lg); }
      .ic { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px; background: var(--grad); color: var(--on-accent); flex: none; }
      .lbl { display: grid; flex: 1; min-width: 0; line-height: 1.3; }
      .lbl small { color: var(--faint); font-size: 12.5px; }
      .dl { color: var(--accent); transition: transform 0.3s var(--ease); }
      .file:hover .dl { transform: translateY(3px); }
      .view { display: inline-flex; align-items: center; gap: 6px; justify-self: start; padding: 4px 6px; font-size: 14px; font-weight: 700; border-bottom: 1px solid currentColor; opacity: 0.92; }
      .view:hover { opacity: 1; }
      @media (min-width: 900px) { .band { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); gap: 48px; } }
    `
  ]
})
export class ResumeComponent {
  readonly profile = PROFILE;
}
