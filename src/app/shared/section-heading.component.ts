import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RevealDirective } from '../core/reveal.directive';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="head" appReveal [class.center]="center">
      <span class="kicker"><span class="num">{{ index }}</span>{{ kicker }}</span>
      <h2 class="title"><ng-content /></h2>
      @if (lead) {
        <p class="lead">{{ lead }}</p>
      }
    </header>
  `,
  styles: [
    `
      :host { display: block; }
      .head { max-width: 46rem; margin-bottom: clamp(32px, 5vw, 56px); }
      .head.center { margin-inline: auto; text-align: center; }
      .head.center .kicker { justify-content: center; }
      .lead { margin: 16px 0 0; color: var(--muted); font-size: clamp(1rem, 0.95rem + 0.3vw, 1.125rem); line-height: 1.7; }
    `
  ]
})
export class SectionHeadingComponent {
  @Input() index = '';
  @Input({ required: true }) kicker = '';
  @Input() lead = '';
  @Input() center = false;
}
