import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
  HttpBackend,
  HttpClient,
  provideHttpClient,
} from '@angular/common/http';
import { routes } from './app.routes';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { MultiTranslateHttpLoader } from 'ngx-translate-multi-http-loader';
import { environment } from 'src/environments/environment';

declare const VERSION: string;
export const httpLoaderFactory = (http: HttpBackend) => {
  let translations = [];
  if (!environment.production) {
    translations = [
      { prefix: './assets/i18n/infrabel/', suffix: '.json' },
      { prefix: './assets/i18n/primeng/', suffix: '.json' },
    ];
  } else
    translations = [
      { prefix: './assets/i18n-concat/', suffix: `.json?v=${VERSION}` },
    ];

  return new MultiTranslateHttpLoader(http, translations);
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: httpLoaderFactory,
          deps: [HttpClient],
        },
      }),
    ),
  ],
};

