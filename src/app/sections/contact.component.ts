import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [IconComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="contact" aria-labelledby="contact-title">
      <div class="container layout">
        <div class="pitch" appReveal>
          <span class="kicker"><span class="num">07</span>Contact</span>
          <h2 id="contact-title" class="title big">Let's build something <span class="serif grad-text">great</span> together.</h2>
          <p class="lead">Open to on-site, hybrid &amp; remote roles. Reach out about Angular, Node.js and MEAN stack opportunities — I'll get back to you quickly.</p>

          <div class="cta">
            <a class="btn btn-primary" [href]="'mailto:' + profile.email">Email me <app-icon name="arrow-right" [size]="18" class="go" /></a>
            <a class="btn btn-ghost" [href]="profile.whatsapp" target="_blank" rel="noopener noreferrer"><app-icon name="whatsapp" [size]="18" /> WhatsApp</a>
          </div>

          <div class="social">
            @for (s of socials; track s.label) {
              <a [href]="s.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="s.label" [attr.title]="s.label"><app-icon [name]="s.icon" [size]="19" /></a>
            }
          </div>
        </div>

        <ul class="cards">
          <li appReveal [revealDelay]="80">
            <div class="card c" [appTilt]="0">
              <span class="icon-tile"><app-icon name="mail" [size]="20" /></span>
              <a class="txt" [href]="'mailto:' + profile.email"><small>Email</small><strong>{{ profile.email }}</strong></a>
              <button type="button" class="copy" (click)="copy()" [attr.aria-label]="copied() ? 'Email copied' : 'Copy email address'">
                <app-icon [name]="copied() ? 'check' : 'copy'" [size]="17" />
              </button>
            </div>
          </li>
          <li appReveal [revealDelay]="150">
            <a class="card c" [href]="'tel:' + profile.phone" [appTilt]="0">
              <span class="icon-tile"><app-icon name="phone" [size]="20" /></span>
              <span class="txt"><small>Phone · WhatsApp</small><strong>{{ profile.phone }}</strong></span>
            </a>
          </li>
          <li appReveal [revealDelay]="220">
            <div class="card c" [appTilt]="0">
              <span class="icon-tile"><app-icon name="pin" [size]="20" /></span>
              <span class="txt"><small>Location</small><strong>{{ profile.location }}</strong></span>
            </div>
          </li>
          <li appReveal [revealDelay]="290">
            <a class="card c" [href]="profile.website" target="_blank" rel="noopener" [appTilt]="0">
              <span class="icon-tile"><app-icon name="link" [size]="20" /></span>
              <span class="txt"><small>Portfolio link</small><strong>{{ profile.website }}</strong></span>
              <app-icon name="arrow-up-right" [size]="18" class="ext" />
            </a>
          </li>
        </ul>
      </div>
    </section>

    <div class="toast" role="status" aria-live="polite" [class.show]="copied()">
      <app-icon name="check" [size]="16" /> Email address copied
    </div>
  `,
  styles: [
    `
      :host { display: block; }
      .layout { display: grid; gap: clamp(32px, 5vw, 56px); align-items: center; }
      .big { font-size: clamp(2.3rem, 1.2rem + 4.2vw, 4.4rem); line-height: 1.04; }
      .lead { margin-top: 20px; max-width: 48ch; color: var(--muted); font-size: clamp(1rem, 0.95rem + 0.3vw, 1.12rem); line-height: 1.75; }
      .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
      .social { display: flex; gap: 10px; margin-top: 26px; }
      .social a { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 1px solid var(--line-strong); background: var(--surface); color: var(--muted); transition: transform 0.3s var(--ease), color 0.25s var(--ease), border-color 0.25s var(--ease); }
      .social a:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-4px); }

      .cards { display: grid; gap: 14px; }
      .c { display: flex; align-items: center; gap: 16px; padding: 18px 20px; }
      a.c:hover { transform: translateY(-3px); }
      .txt { display: grid; flex: 1; min-width: 0; line-height: 1.35; }
      .txt small { font-family: var(--font-mono); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--faint); }
      .txt strong { font-size: clamp(0.95rem, 0.9rem + 0.25vw, 1.05rem); font-weight: 700; letter-spacing: -0.01em; overflow-wrap: anywhere; }
      .ext { color: var(--faint); transition: transform 0.3s var(--ease), color 0.25s; }
      a.c:hover .ext { color: var(--accent); transform: translate(3px, -3px); }
      .copy { display: grid; place-items: center; width: 40px; height: 40px; flex: none; border-radius: 50%; border: 1px solid var(--line-strong); background: var(--surface-2); color: var(--muted); cursor: pointer; position: relative; z-index: 1; transition: color 0.25s var(--ease), border-color 0.25s var(--ease), transform 0.25s var(--ease); }
      .copy:hover { color: var(--accent); border-color: var(--accent); }
      .copy:active { transform: scale(0.9); }

      .toast {
        position: fixed; left: 50%; bottom: max(24px, env(safe-area-inset-bottom)); z-index: 200;
        display: inline-flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 999px;
        background: var(--text); color: var(--bg); font-size: 14px; font-weight: 600; box-shadow: var(--sh-lg);
        opacity: 0; transform: translate(-50%, 16px); pointer-events: none;
        transition: opacity 0.35s var(--ease), transform 0.35s var(--ease);
      }
      .toast.show { opacity: 1; transform: translate(-50%, 0); }

      @media (min-width: 960px) { .layout { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); } }
    `
  ]
})
export class ContactComponent implements OnDestroy {
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly copied = signal(false);
  private timer?: number;

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = this.profile.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    this.copied.set(true);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.copied.set(false), 2200);
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.timer);
  }
}
