import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService, ApdsTranslatePipe } from '../../services/i18n/i18n.service';
import { ApdsContactForm } from '../../shared/contact-form';

@Component({
    selector: 'apds-page-contact',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsContactForm,
        ApdsTranslatePipe
    ],
    templateUrl: 'contact.html',
})
export class ApdsPortfolioContactPage {
  protected readonly i18n = inject(I18nService);

  constructor() {
  }
 
}
