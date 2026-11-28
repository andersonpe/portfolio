import { Injectable, InjectionToken, Service, inject } from '@angular/core';

/** URL da API de contato (Cloudflare Worker / Firebase Function). Vazio = abre o app de e-mail. */
export const CONTACT_ENDPOINT = new InjectionToken<string>('CONTACT_ENDPOINT');
export type ContactResult = 'sent' | 'mailto' | 'error';
export interface ContactData { name: string; email: string; message: string; website: string; }

@Service()
export class ContactService {
  private readonly endpoint = inject(CONTACT_ENDPOINT, { optional: true }) ?? '';
  readonly address = 'andersonpe@outlook.com';

  async send(data: ContactData, subject: string): Promise<ContactResult> {
    if (!this.endpoint) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href = `mailto:${this.address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return 'mailto';
    }
    try {
      const r = await fetch(this.endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      });
      return r.ok ? 'sent' : 'error';
    } catch { return 'error'; }
  }
}
