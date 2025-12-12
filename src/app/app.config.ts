import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from './shared/components/pagination/interceptors/logging.interceptor';
import { authInterceptor } from './auth/interceptors/auth.interceptors';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()), // #/home
    provideHttpClient(
      withFetch(),
      withInterceptors([
        // loggingInterceptor,
         authInterceptor])
    ),
  ],
};
