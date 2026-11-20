import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../data/portfolio.data';
import { ScrollService } from '../core/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="top">
          <div class="who">
            <span class="mark">RD</span>
            <div>
              <strong>{{ profile.name }}</strong>
              <p>{{ profile.headline }} · {{ profile.location }}</p>
            </div>
          </div>
          <ul class="links">
            @for (l of links; track l.id) {
              <li><a [href]="'#' + l.id" (click)="go(l.id, $event)">{{ l.label }}</a></li>
            }
          </ul>
          <div class="social">
            @for (s of socials; track s.label) {
              <a [href]="s.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="s.label"><app-icon [name]="s.icon" [size]="18" /></a>
            }
          </div>
        </div>
        <div class="bottom">
          <span>© {{ year }} {{ profile.name }}. Built with Angular.</span>
          <a href="#home" class="totop" (click)="go('home', $event)">Back to top <app-icon name="arrow-up" [size]="16" /></a>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      :host { display: block; position: relative; z-index: 1; }
      .footer { border-top: 1px solid var(--line); padding: 48px 0 32px; background: var(--bg-alt); }
      .top { display: grid; gap: 28px; align-items: center; }
      .who { display: flex; align-items: center; gap: 14px; }
      .who p { color: var(--faint); font-size: 14px; }
      .mark { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--grad); color: var(--on-accent); font-weight: 800; font-size: 14px; flex: none; }
      .links { display: flex; flex-wrap: wrap; gap: 6px 22px; }
      .links a { font-size: 14px; font-weight: 600; color: var(--muted); transition: color 0.2s var(--ease); }
      .links a:hover { color: var(--accent); }
      .social { display: flex; gap: 10px; }
      .social a { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--line-strong); color: var(--muted); transition: color 0.25s var(--ease), border-color 0.25s var(--ease), transform 0.3s var(--ease); }
      .social a:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-3px); }
      .bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 36px; padding-top: 24px; border-top: 1px solid var(--line); font-size: 13.5px; color: var(--faint); }
      .totop { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; color: var(--muted); }
      .totop:hover { color: var(--accent); }
      @media (min-width: 900px) { .top { grid-template-columns: 1fr auto auto; gap: 40px; } }
    `
  ]
})
export class FooterComponent {
  private readonly scroll = inject(ScrollService);
  readonly profile = PROFILE;
  readonly links = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;
  readonly year = new Date().getFullYear();

  go(id: string, e: Event): void {
    e.preventDefault();
    this.scroll.scrollTo(id);
  }
}
