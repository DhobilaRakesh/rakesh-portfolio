import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { PROFILE } from '../data/portfolio.data';
import { ScrollService } from '../core/scroll.service';

@Component({
  selector: 'app-floating-actions',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="fab top" [class.show]="scroll.pastHero()" (click)="toTop()" aria-label="Back to top"
      [attr.tabindex]="scroll.pastHero() ? 0 : -1">
      <app-icon name="arrow-up" [size]="18" />
    </button>
    <a class="fab wa" [href]="profile.whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <app-icon name="whatsapp" [size]="26" />
    </a>
  `,
  styles: [
    `
      :host { display: contents; }
      .fab {
        position: fixed; z-index: 90; right: max(16px, env(safe-area-inset-right)); display: grid; place-items: center;
        border-radius: 50%; cursor: pointer; border: 0;
        transition: transform 0.35s var(--ease), opacity 0.35s var(--ease), box-shadow 0.35s var(--ease), border-color 0.25s;
      }
      .wa {
        bottom: max(16px, env(safe-area-inset-bottom)); width: 54px; height: 54px; color: #fff;
        background: #16a34a; box-shadow: 0 14px 30px -10px rgba(22, 163, 74, 0.6);
      }
      .wa:hover { transform: translateY(-3px) scale(1.06); }
      .top {
        bottom: calc(max(16px, env(safe-area-inset-bottom)) + 66px); width: 46px; height: 46px;
        background: var(--glass-strong); color: var(--text); border: 1px solid var(--line-strong); box-shadow: var(--sh-md);
        backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        opacity: 0; visibility: hidden; transform: translateY(12px) scale(0.9);
      }
      .top.show { opacity: 1; visibility: visible; transform: none; }
      .top:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-3px); }
      @media (max-width: 520px) { .wa { width: 50px; height: 50px; } }
    `
  ]
})
export class FloatingActionsComponent {
  readonly scroll = inject(ScrollService);
  readonly profile = PROFILE;
  toTop(): void {
    this.scroll.scrollTo('home');
  }
}
