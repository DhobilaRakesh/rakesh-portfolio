import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHeadingComponent } from '../shared/section-heading.component';
import { RevealDirective } from '../core/reveal.directive';
import { TiltDirective } from '../core/tilt.directive';
import { PROJECTS } from '../data/portfolio.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section--alt" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <app-section-heading index="04" kicker="Featured projects" lead="Production healthcare platforms built for India's Ayushman Bharat Digital Mission.">
          <span id="projects-title">Selected <span class="serif grad-text">work</span></span>
        </app-section-heading>

        <div class="list">
          @for (p of projects; track p.title; let i = $index) {
            <article class="card project" [class.rev]="i % 2 === 1" appReveal [appTilt]="0">
              <div class="media-wrap" [appTilt]="4">
                <div class="media" [class.contain]="p.image.fit === 'contain'">
                  <div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>{{ p.subtitle }}</span></div>
                  <div class="shot">
                    <picture>
                      <source type="image/webp" [attr.srcset]="p.image.webp" />
                      <img [src]="p.image.fallback" [width]="p.image.width" [height]="p.image.height"
                        [alt]="p.title + ' screenshot'" loading="lazy" decoding="async" />
                    </picture>
                  </div>
                </div>
              </div>

              <div class="body">
                <div class="meta">
                  <span class="index">0{{ i + 1 }}</span>
                  <span class="status" [class.current]="p.status === 'Current'"><i></i>{{ p.status }}</span>
                </div>
                <h3>{{ p.title }}</h3>
                <p class="sub">{{ p.subtitle }}</p>
                <p class="desc">{{ p.description }}</p>
                <div class="chips">
                  @for (t of p.tech; track t) { <span class="chip">{{ t }}</span> }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host { display: block; }
      .list { display: grid; gap: clamp(22px, 3.5vw, 36px); }
      .project { display: grid; gap: 0; }
      .project:hover { transform: translateY(-4px); box-shadow: var(--sh-lg); }

      .media-wrap { --rx: 0deg; --ry: 0deg; padding: clamp(14px, 2.4vw, 28px); background: linear-gradient(135deg, var(--accent-soft), transparent 70%), var(--surface-2); perspective: 1100px; display: grid; place-items: center; min-width: 0; }
      .media { width: 100%; border-radius: 14px; overflow: hidden; background: var(--surface); border: 1px solid var(--line-strong); box-shadow: var(--sh-md); transform: rotateX(var(--rx)) rotateY(var(--ry)); transition: transform 0.5s var(--ease); }
      .chrome { display: flex; align-items: center; gap: 6px; padding: 10px 12px; background: var(--surface-2); border-bottom: 1px solid var(--line); }
      .chrome i { width: 9px; height: 9px; border-radius: 50%; background: var(--line-strong); }
      .chrome i:nth-child(1) { background: #f87171; } .chrome i:nth-child(2) { background: #fbbf24; } .chrome i:nth-child(3) { background: #34d399; }
      .chrome span { margin-left: 10px; flex: 1; min-width: 0; padding: 3px 12px; border-radius: 999px; background: var(--bg); border: 1px solid var(--line); font-family: var(--font-mono); font-size: 11px; color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .shot { aspect-ratio: 807 / 657; background: #fff; overflow: hidden; }
      .contain .shot { background: #fff; }
      .shot img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform 1s var(--ease); }
      .contain .shot img { object-fit: contain; }
      .project:hover .shot img { transform: scale(1.04); }

      .body { padding: clamp(22px, 3.4vw, 40px); display: flex; flex-direction: column; justify-content: center; min-width: 0; }
      .meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
      .index { font-family: var(--font-serif); font-style: italic; font-size: 2.4rem; line-height: 1; color: var(--line-strong); }
      .status { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
      .status i { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
      .status.current { background: rgba(var(--ok-rgb), 0.12); color: var(--ok); }
      .status.current i { animation: blink 2s ease-in-out infinite; }
      @keyframes blink { 50% { opacity: 0.35; } }

      h3 { font-size: clamp(1.45rem, 1.1rem + 1.2vw, 2.1rem); font-weight: 800; letter-spacing: -0.035em; line-height: 1.12; }
      .sub { margin-top: 8px; font-family: var(--font-mono); font-size: 12.5px; color: var(--faint); }
      .desc { margin: 18px 0 22px; color: var(--muted); font-size: clamp(0.95rem, 0.9rem + 0.2vw, 1.03rem); line-height: 1.75; }

      @media (min-width: 900px) {
        .project { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); }
        .project.rev .media-wrap { order: 2; }
        .project.rev .body { order: 1; }
        .media-wrap { padding: 32px; }
      }
    `
  ]
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
}
