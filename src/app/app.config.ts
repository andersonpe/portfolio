import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { CONTACT_ENDPOINT } from './services/contact/contact.service';
import { routes } from './routes/app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { ThemeService } from './services/theme/theme.service';

// Se o CLI gerou outras linhas em providers, mantenha-as e acrescente estas.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideAppInitializer(() => {
      
      inject(ThemeService).initTheme();
    }),
    provideRouter(
      routes,
      withComponentInputBinding(),                        // :slug e :cat chegam como input()
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'top' }),
    ),
    // URL da sua API de contato (Cloudflare Worker / Firebase). Vazio = abre o app de e-mail.
    { provide: CONTACT_ENDPOINT, useValue: '' },
  ],
  
};
