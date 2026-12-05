import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ApdsTranslatePipe } from '../services/i18n/i18n.service';
import { MAP_FILL, MAP_H, MAP_LABELS, MAP_NEIGHBORS, MAP_PINS, MAP_STATES, MAP_W } from './map.data';

/** Mapa estilizado do leste do Nordeste (PE e PB preenchidos; Olinda e João Pessoa marcadas). Estilos: styles.css (.mapa). */
@Component({
  selector: 'apds-site-region-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe],
  template: `
    <div class="mapa">
      <svg [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="xMidYMid slice" role="img">
        <title>{{ 'Mapa estilizado do leste do Nordeste' | apdsT }}</title>
        <defs><clipPath id="mc"><rect [attr.width]="w" [attr.height]="h" rx="16" /></clipPath></defs>
        <rect class="mf" [attr.width]="w" [attr.height]="h" rx="16" />
        <g clip-path="url(#mc)">
          <path class="fl" [attr.d]="fill" />
          <path opacity=".4" [attr.d]="neighbors" />
          <path [attr.d]="states" />
        </g>
        @for (l of labels; track l.sigla) {
          <text class="sg" [class.sn]="l.neighbor" [attr.x]="l.x" [attr.y]="l.y" text-anchor="middle">{{ l.sigla }}</text>
        }
        @for (p of pins; track p.name) {
          <circle class="ring" [attr.cx]="p.x" [attr.cy]="p.y" r="11" />
          <circle class="pin" [attr.cx]="p.x" [attr.cy]="p.y" r="5" />
          <text [attr.x]="p.x + 22" [attr.y]="p.y + 9">{{ p.name }}</text>
        }
      </svg>
    </div>
  `,
})
export class ApdsRegionMap {
  protected readonly w = MAP_W;
  protected readonly h = MAP_H;
  protected readonly fill = MAP_FILL;
  protected readonly neighbors = MAP_NEIGHBORS;
  protected readonly states = MAP_STATES;
  protected readonly labels = MAP_LABELS;
  protected readonly pins = MAP_PINS;
}
