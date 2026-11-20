import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, AfterViewInit, inject, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { MobileMenuComponent } from './mobile-menu.component';
import { NAV_LINKS, PROFILE } from '../data/portfolio.data';
import { ScrollService } from '../core/scroll.service';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [IconComponent, MobileMenuComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="progress" aria-hidden="true"></div>

    <header class="nav" [class.scrolled]="scroll.scrolled()" [class.open]="open()">
      <nav class="pill" aria-label="Primary">
        <a class="brand" href="#home" (click)="go('home', $event)" aria-label="Rakesh Dhobila — home">
          <span class="mark">RD</span>
          <span class="brand-name">{{ profile.firstName }} <b>{{ profile.lastName }}</b></span>
        </a>

        <ul class="links">
          @for (link of links; track link.id) {
            <li>
              <a [href]="'#' + link.id" [class.active]="active() === link.id"
                [attr.aria-current]="active() === link.id ? 'true' : null" (click)="go(link.id, $event)">{{ link.label }}</a>
            </li>
          }
        </ul>

        <div class="actions">
          <button type="button" class="icon-btn theme" (click)="theme.toggle({ x: $event.clientX, y: $event.clientY })"
            [attr.aria-label]="theme.theme() === 'light' ? 'Switch to dark theme' : 'Switch to light theme'"
            [attr.title]="theme.theme() === 'light' ? 'Dark mode' : 'Light mode'">
            <span class="swap" [class.dark]="theme.theme() === 'dark'">
              <app-icon name="moon" [size]="18" class="i-moon" />
              <app-icon name="sun" [size]="18" class="i-sun" />
            </span>
          </button>

          <a class="btn btn-ghost btn-sm hide-md" [href]="profile.resume" target="_blank" rel="noopener">Resume</a>
          <a class="btn btn-primary btn-sm hide-sm" href="#contact" (click)="go('contact', $event)">Contact</a>

          <button type="button" class="icon-btn burger" (click)="toggle()" [attr.aria-expanded]="open()"
            aria-controls="mobile-sheet" [attr.aria-label]="open() ? 'Close menu' : 'Open menu'">
            <app-icon [name]="open() ? 'close' : 'menu'" [size]="20" />
          </button>
        </div>
      </nav>
    </header>

    <app-mobile-menu [open]="open()" [active]="active()" (closed)="close()" (navigate)="goId($event)" />
  `,
  styles: [
    `
      :host { display: contents; }

      .progress {
        position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 120;
        background: var(--grad); transform-origin: 0 50%;
        transform: scaleX(var(--scroll-progress, 0));
      }

      .nav {
        position: fixed; z-index: 110; top: 12px; left: 0; right: 0;
        padding-inline: var(--gutter); pointer-events: none;
        transition: top 0.4s var(--ease);
      }
      .nav.scrolled { top: 8px; }

      .pill {
        pointer-events: auto;
        width: min(1200px, 100%); margin-inline: auto;
        height: var(--nav-h);
        display: flex; align-items: center; justify-content: space-between; gap: 16px;
        padding: 0 10px 0 12px;
        border-radius: 999px;
        background: var(--glass);
        border: 1px solid var(--line);
        box-shadow: var(--sh-sm);
        backdrop-filter: blur(18px) saturate(1.5);
        -webkit-backdrop-filter: blur(18px) saturate(1.5);
        transition: box-shadow 0.4s var(--ease), background 0.4s var(--ease), border-color 0.4s var(--ease);
      }
      .scrolled .pill { box-shadow: var(--sh-md); background: var(--glass-strong); }

      .brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; }
      .brand-name b { font-weight: 800; }
      .mark {
        display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
        background: var(--grad); color: var(--on-accent);
        font-size: 13px; font-weight: 800; letter-spacing: -0.02em;
        box-shadow: var(--sh-accent); transition: transform 0.5s var(--ease);
      }
      .brand:hover .mark { transform: rotate(-12deg) scale(1.06); }

      .links { display: none; align-items: center; gap: 2px; }
      .links a {
        position: relative; display: block; padding: 9px 14px; border-radius: 999px;
        font-size: 14px; font-weight: 600; color: var(--muted);
        transition: color 0.25s var(--ease), background 0.25s var(--ease);
      }
      .links a:hover { color: var(--text); background: var(--accent-soft); }
      .links a.active { color: var(--accent); background: var(--accent-soft); }

      .actions { display: flex; align-items: center; gap: 8px; }

      .icon-btn {
        display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%;
        border: 1px solid var(--line); background: var(--surface); color: var(--text); cursor: pointer;
        transition: transform 0.3s var(--ease), border-color 0.25s var(--ease), color 0.25s var(--ease), background 0.25s var(--ease);
      }
      .icon-btn:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-1px); }
      .icon-btn:active { transform: scale(0.94); }

      .swap { position: relative; display: grid; width: 18px; height: 18px; }
      .swap app-icon { grid-area: 1 / 1; transition: transform 0.55s var(--ease), opacity 0.35s var(--ease); }
      .i-sun { opacity: 0; transform: rotate(-90deg) scale(0.4); }
      .swap.dark .i-moon { opacity: 0; transform: rotate(90deg) scale(0.4); }
      .swap.dark .i-sun { opacity: 1; transform: none; }

      .hide-sm, .hide-md { display: none; }
      .brand-name { display: none; }

      @media (min-width: 440px) { .brand-name { display: inline; } }
      @media (min-width: 600px) { .hide-sm, .hide-md { display: inline-flex; } }
      @media (min-width: 1180px) {
        .links { display: flex; }
        .burger { display: none; }
      }
      @media (max-width: 1179px) { .actions { gap: 6px; } }
    `
  ]
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly scroll = inject(ScrollService);
  readonly theme = inject(ThemeService);

  readonly profile = PROFILE;
  readonly links = NAV_LINKS;

  readonly open = signal(false);
  readonly active = signal('home');

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    const ids = ['home', ...NAV_LINKS.map((l) => l.id), 'contact'];
    queueMicrotask(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(e.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' }
      );
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) this.observer?.observe(el);
      });
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    document.body.style.overflow = '';
  }

  toggle(): void {
    this.setOpen(!this.open());
  }

  close(): void {
    this.setOpen(false);
  }

  go(id: string, event: Event): void {
    event.preventDefault();
    this.setOpen(false);
    // let the sheet release the scroll lock before measuring
    requestAnimationFrame(() => this.scroll.scrollTo(id));
  }

  /** Navigate from the mobile menu (it already prevented default). */
  goId(id: string): void {
    this.setOpen(false);
    requestAnimationFrame(() => this.scroll.scrollTo(id));
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.open() && window.innerWidth >= 1180) this.close();
  }

  private setOpen(value: boolean): void {
    this.open.set(value);
    document.body.style.overflow = value ? 'hidden' : '';
  }
}
