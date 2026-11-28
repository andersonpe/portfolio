import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { brandedQr, QR_COLORS } from '../core/qr-brand';
import { QR_LOGO } from '../core/qr-logo.data';
import { QrMatrix } from '../core/qr';

/** QR Code com a marca (módulos arredondados, cores do site e "a." no centro). Uso: <site-branded-qr [matrix]="qrMatrix(url)" /> */
@Component({
  selector: 'site-branded-qr',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: 'branded-qr.scss',
  template: `
    <svg [attr.viewBox]="'0 0 ' + m().total + ' ' + m().total" role="img" [attr.aria-label]="label()">
      <rect [attr.width]="m().total" [attr.height]="m().total" rx="2" [attr.fill]="c.bg" />
      <g [attr.transform]="'translate(' + m().quiet + ' ' + m().quiet + ')'">
        <path [attr.d]="m().modules" [attr.fill]="c.fg" [attr.stroke]="c.fg" stroke-width=".5" stroke-linejoin="round" />
        @for (f of m().finders; track $index) {
          <rect [attr.x]="f.x + 0.5" [attr.y]="f.y + 0.5" width="6" height="6" rx="0.25" fill="none" [attr.stroke]="c.fg" stroke-width="1" />
          <rect [attr.x]="f.x + 2" [attr.y]="f.y + 2" width="3" height="3" rx="0.2" [attr.fill]="c.fg" />
        }
        <rect [attr.x]="m().plate.x" [attr.y]="m().plate.y" [attr.width]="m().plate.size" [attr.height]="m().plate.size" rx="1" [attr.fill]="c.bg" />
        <svg [attr.x]="m().logo.x" [attr.y]="m().logo.y" [attr.width]="m().logo.width" [attr.height]="m().logo.height" [attr.viewBox]="logoBox">
          <g [attr.transform]="logoMove">
            <path [attr.d]="logo.letter" [attr.fill]="c.ink" />
            <path [attr.d]="logo.dot" [attr.fill]="c.fg" />
          </g>
        </svg>
      </g>
    </svg>
  `,
})
export class BrandedQr {
  readonly matrix = input.required<QrMatrix>();
  readonly label = input('QR Code');
  protected readonly m = computed(() => brandedQr(this.matrix()));
  protected readonly c = QR_COLORS;
  protected readonly logo = QR_LOGO;
  protected readonly logoBox = QR_LOGO.bbox.join(' ');
  protected readonly logoMove = `translate(${QR_LOGO.translate[0]} ${QR_LOGO.translate[1]})`;
}
