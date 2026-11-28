import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService, AdsTranslatePipe } from '../../../services/i18n/i18n.service';
import { ContactForm } from '../../../shared/contact-form';

@Component({
    selector: 'apds-contact',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        RouterLink,
        ContactForm,
        AdsTranslatePipe
    ],
    templateUrl: 'contact.html',
})
export class Contact {
  protected readonly i18n = inject(I18nService);

  constructor() {
  }
 
}
