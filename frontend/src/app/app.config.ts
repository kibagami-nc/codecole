import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { APP_CONFIG } from './core/config';
import { authInterceptor } from './shared/auth.interceptor';
import { AuthService } from './shared/auth.service';
import { BackendPort } from './shared/backend/backend.port';
import { HttpBackend } from './shared/backend/http-backend';
import { MockBackend } from './shared/backend/mock-backend';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
    ),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: BackendPort, useClass: APP_CONFIG.backend === 'mock' ? MockBackend : HttpBackend },
    provideAppInitializer(() => inject(AuthService).bootstrap()),
  ],
};
