import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { CountUpDirective } from '../core/count-up.directive';
import { HeroVisualComponent } from './hero-visual.component';
import { TechMarqueeComponent } from './tech-marquee.component';
import { ScrollService } from '../core/scroll.service';
import { METRICS, PROFILE, SOCIAL_LINKS } from '../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [IconComponent, CountUpDirective, HeroVisualComponent, TechMarqueeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="container grid">
        <div class="copy">
          <span class="badge enter" style="--e: 0"><i class="pulse"></i>Available for New Opportunities</span>

          <p class="role enter" style="--e: 1">{{ profile.role }}</p>

          <h1 id="hero-title" [attr.aria-label]="profile.name + ' — ' + profile.headline">
            <span class="name" aria-hidden="true">
              @for (w of nameWords; track w; let i = $index) {
                <span class="w"><span class="wi" [style.--i]="i">{{ w }}</span></span>{{ ' ' }}
              }
            </span>
            <span class="sub serif" aria-hidden="true">
              @for (w of roleWords; track w; let i = $index) {
                <span class="w"><span class="wi" [style.--i]="i + 2">{{ w }}</span></span>{{ ' ' }}
              }
            </span>
          </h1>

          <p class="lede enter" style="--e: 5">{{ profile.lede }}</p>

          <div class="cta enter" style="--e: 6">
            <a class="btn btn-primary" [href]="profile.resume" target="_blank" rel="noopener">
              Resume <app-icon name="arrow-up-right" [size]="18" class="up" />
            </a>
            <a class="btn btn-ghost" href="#contact" (click)="go($event)">
              Let's talk <app-icon name="arrow-right" [size]="18" class="go" />
            </a>
          </div>

          <div class="social enter" style="--e: 7">
            @for (s of socials; track s.label) {
              <a [href]="s.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="s.label" [attr.title]="s.label">
                <app-icon [name]="s.icon" [size]="19" />
              </a>
            }
          </div>

          <dl class="metrics enter" style="--e: 8">
            @for (m of metrics; track m.label) {
              <div class="metric">
                <dt class="sr-only">{{ m.label }}</dt>
                <dd class="val"><span class="num" [appCountUp]="m.value">{{ m.value }}</span><span class="suf">{{ m.suffix }}</span></dd>
                <dd class="lab" aria-hidden="true">{{ m.label }}</dd>
              </div>
            }
          </dl>
        </div>

        <app-hero-visual class="visual enter-visual" />
      </div>

      <app-tech-marquee />
    </section>
  `,
  styles: [
    `
      :host { display: block; }

      .hero {
        position: relative;
        padding-top: calc(var(--nav-h) + 12px + clamp(24px, 5vw, 64px));
        padding-bottom: clamp(32px, 5vw, 56px);
      }
      .grid { display: grid; gap: clamp(24px, 5vw, 56px); align-items: center; }

      /* ---------- entrance choreography ---------- */
      .enter { animation: enter 1s var(--ease) both; animation-delay: calc(120ms + var(--e, 0) * 85ms); }
      @keyframes enter { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }

      .w { display: inline-block; overflow: hidden; vertical-align: top; padding: 0 0.06em 0.16em; margin: 0 -0.06em -0.16em; }
      .wi { display: inline-block; transform: translateY(115%); animation: rise 1s var(--ease) forwards; animation-delay: calc(180ms + var(--i, 0) * 90ms); }
      @keyframes rise { to { transform: none; } }

      /* ---------- copy ---------- */
      .copy { min-width: 0; }
      .badge {
        display: inline-flex; align-items: center; gap: 10px;
        padding: 8px 16px 8px 13px; border-radius: 999px;
        border: 1px solid rgba(var(--ok-rgb), 0.35); background: rgba(var(--ok-rgb), 0.1);
        color: var(--ok); font-family: var(--font-mono); font-size: 12px; font-weight: 600;
      }
      .pulse { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); animation: pulse 2.2s infinite; }
      @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(var(--ok-rgb), 0.55); }
        70% { box-shadow: 0 0 0 9px rgba(var(--ok-rgb), 0); }
        100% { box-shadow: 0 0 0 0 rgba(var(--ok-rgb), 0); }
      }
      .role { margin-top: 18px; font-family: var(--font-mono); font-size: clamp(11.5px, 0.7rem + 0.25vw, 13.5px); color: var(--faint); letter-spacing: 0.01em; overflow-wrap: anywhere; }

      h1 { margin-top: 12px; font-weight: 800; letter-spacing: -0.04em; line-height: 1.02; }
      .name { display: block; font-size: clamp(2.15rem, 1.4rem + 3.4vw, 4rem); }
      .sub { display: block; max-width: 15em; margin-top: 0.3em; font-size: clamp(1.3rem, 0.95rem + 1.5vw, 2.2rem); line-height: 1.18; letter-spacing: -0.015em; text-wrap: balance; }
      /* gradient is painted per word: background-clip:text breaks on the clipped, animated wrappers */
      .sub .wi { background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; padding-right: 0.04em; }

      .lede { margin-top: clamp(18px, 2.6vw, 26px); max-width: 54ch; color: var(--muted); font-size: clamp(0.98rem, 0.93rem + 0.25vw, 1.08rem); line-height: 1.75; }

      .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: clamp(24px, 3.5vw, 34px); }
      .social { display: flex; gap: 10px; margin-top: 22px; }
      .social a {
        display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
        border: 1px solid var(--line-strong); background: var(--surface); color: var(--muted);
        transition: transform 0.3s var(--ease), color 0.25s var(--ease), border-color 0.25s var(--ease), box-shadow 0.3s var(--ease);
      }
      .social a:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-4px); box-shadow: var(--sh-md); }

      .metrics { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; margin: clamp(24px, 3.2vw, 36px) 0 0; padding-top: 22px; border-top: 1px solid var(--line); }
      .metric { padding-right: clamp(16px, 3.4vw, 40px); margin-right: clamp(16px, 3.4vw, 40px); border-right: 1px solid var(--line); min-width: 0; }
      .metric:last-child { border: 0; margin: 0; padding: 0; }
      .metric dd { margin: 0; }
      .val { font-size: clamp(1.7rem, 1.2rem + 1.8vw, 2.6rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1; font-variant-numeric: tabular-nums; }
      .val .suf { color: var(--accent); }
      .lab { margin-top: 8px; font-size: clamp(11px, 0.68rem + 0.2vw, 13px); color: var(--faint); font-weight: 500; line-height: 1.35; max-width: 16ch; }

      /* ---------- visual ---------- */
      .visual { display: flex; justify-content: center; order: -1; min-width: 0; }
      .enter-visual { animation: visual-in 1.3s var(--ease) 0.15s both; }
      @keyframes visual-in { from { opacity: 0; transform: translateY(30px) scale(0.94); } to { opacity: 1; transform: none; } }

      /* ---------- breakpoints ---------- */
      /* two columns from tablet-portrait up; photo stays medium/small and never dominates */
      @media (min-width: 720px) {
        .grid { grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr); }
        .visual { order: 0; justify-content: flex-end; }
      }
      @media (max-width: 380px) {
        .metrics { grid-template-columns: repeat(3, 1fr); }
        .metric { padding-right: 10px; margin-right: 10px; }
        .btn { padding: 0 20px; }
      }
    `
  ]
})
export class HeroComponent {
  private readonly scroll = inject(ScrollService);

  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly metrics = METRICS;
  readonly nameWords = [PROFILE.firstName, PROFILE.lastName];
  readonly roleWords = PROFILE.headline.split(' ');

  go(e: Event): void {
    e.preventDefault();
    this.scroll.scrollTo('contact');
  }
}
