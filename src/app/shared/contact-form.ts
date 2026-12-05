import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ContactService } from '../services/contact/contact.service';
import { ApdsTranslatePipe, I18nService } from '../services/i18n/i18n.service';

@Component({
  selector: 'apds-site-contact-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe],
  template: `
    <form (submit)="submit($event)">
      <label for="cn">{{ 'Nome' | apdsT }}</label>
      <input id="cn" autocomplete="name" required [value]="name()" (input)="name.set($any($event.target).value)" />
      <label for="ce">{{ 'Seu e-mail' | apdsT }}</label>
      <input id="ce" type="email" autocomplete="email" required [value]="email()" (input)="email.set($any($event.target).value)" />
      <label for="cm">{{ 'Mensagem' | apdsT }}</label>
      <textarea id="cm" rows="5" required [value]="message()" (input)="message.set($any($event.target).value)"></textarea>
      <!-- campo-isca: pessoas não veem, robôs preenchem -->
      <input class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" [value]="trap()" (input)="trap.set($any($event.target).value)" />
      <button type="submit" class="btn p" [disabled]="busy()">{{ 'Enviar mensagem' | apdsT }}</button>
      <p id="cs" role="status" aria-live="polite">{{ status() | apdsT }}</p>
    </form>
  `,
})
export class ApdsContactForm {
  private readonly contact = inject(ContactService);
  private readonly i18n = inject(I18nService);
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly trap = signal('');
  protected readonly busy = signal(false);
  protected readonly status = signal('');

  protected async submit(e: Event): Promise<void> {
    e.preventDefault();
    this.busy.set(true);
    this.status.set('');
    const subject = `${this.i18n.t('Contato pelo site')} – ${this.name()}`;
    const r = await this.contact.send(
      { name: this.name().trim(), email: this.email().trim(), message: this.message().trim(), website: this.trap() }, subject);
    this.busy.set(false);
    if (r === 'sent') {
      this.status.set('Mensagem enviada. Obrigado!');
      this.name.set(''); this.email.set(''); this.message.set('');
    } else if (r === 'mailto') this.status.set('Abrindo seu app de e-mail…');
    else this.status.set('Não foi possível enviar. Escreva para andersonpe@outlook.com.');
  }
}
