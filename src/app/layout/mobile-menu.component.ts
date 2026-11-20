import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../data/portfolio.data';

/** Full-screen mobile navigation sheet with staggered entrance. Hidden on wide screens. */
@Component({
  selector: 'app-mobile-menu',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sheet" id="mobile-sheet" [class.open]="open" [attr.inert]="open ? null : ''" (click)="closed.emit()">
      <div class="sheet-inner" (click)="$event.stopPropagation()">
        <ul class="sheet-links">
          @for (link of links; track link.id; let i = $index) {
            <li [style.--i]="i">
              <a [href]="'#' + link.id" [class.active]="active === link.id" (click)="nav($event, link.id)">
                <span class="n">0{{ i + 1 }}</span>{{ link.label }}
              </a>
            </li>
          }
        </ul>
        <div class="sheet-cta" [style.--i]="links.length">
          <a class="btn btn-primary" href="#contact" (click)="nav($event, 'contact')">Contact me <app-icon name="arrow-right" [size]="18" class="go" /></a>
          <a class="btn btn-ghost" [href]="profile.resume" target="_blank" rel="noopener">Resume <app-icon name="arrow-up-right" [size]="18" class="up" /></a>
        </div>
        <div class="sheet-social" [style.--i]="links.length + 1">
          @for (s of socials; track s.label) {
            <a [href]="s.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="s.label"><app-icon [name]="s.icon" [size]="20" /></a>
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .sheet {
        position: fixed; inset: 0; z-index: 105; overflow-y: auto; overscroll-behavior: contain;
        padding: calc(var(--nav-h) + 36px) var(--gutter) 32px;
        background: var(--glass-strong);
        backdrop-filter: blur(24px) saturate(1.4); -webkit-backdrop-filter: blur(24px) saturate(1.4);
        opacity: 0; visibility: hidden;
        transition: opacity 0.35s var(--ease), visibility 0s linear 0.35s;
      }
      .sheet.open { opacity: 1; visibility: visible; transition-delay: 0s; }
      .sheet-inner { width: min(560px, 100%); margin-inline: auto; display: flex; flex-direction: column; gap: 28px; min-height: 100%; }

      .sheet-links { display: flex; flex-direction: column; }
      .sheet-links li, .sheet-cta, .sheet-social {
        opacity: 0; transform: translateY(18px);
        transition: opacity 0.5s var(--ease), transform 0.5s var(--ease);
      }
      .sheet.open li, .sheet.open .sheet-cta, .sheet.open .sheet-social {
        opacity: 1; transform: none; transition-delay: calc(80ms + var(--i, 0) * 55ms);
      }
      .sheet-links a {
        display: flex; align-items: baseline; gap: 16px; padding: 14px 0;
        border-bottom: 1px solid var(--line);
        font-size: clamp(1.6rem, 6.5vw, 2.1rem); font-weight: 700; letter-spacing: -0.03em;
      }
      .sheet-links a .n { font-family: var(--font-mono); font-size: 12px; font-weight: 500; color: var(--faint); letter-spacing: 0; }
      .sheet-links a.active { color: var(--accent); }
      .sheet-cta { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .sheet-cta .btn { padding-inline: 16px; }
      .sheet-social { display: flex; gap: 12px; margin-top: auto; }
      .sheet-social a {
        display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%;
        border: 1px solid var(--line-strong); background: var(--surface); color: var(--text);
        transition: color 0.25s var(--ease), border-color 0.25s var(--ease), transform 0.3s var(--ease);
      }
      .sheet-social a:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-3px); }
      @media (min-width: 1180px) { :host { display: none; } }
    `
  ]
})
export class MobileMenuComponent {
  @Input() open = false;
  @Input() active = '';
  @Output() closed = new EventEmitter<void>();
  @Output() navigate = new EventEmitter<string>();

  readonly profile = PROFILE;
  readonly links = NAV_LINKS;
  readonly socials = SOCIAL_LINKS;

  nav(event: Event, id: string): void {
    event.preventDefault();
    this.navigate.emit(id);
  }
}
