import { HttpBackend, provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { MultiTranslateHttpLoader } from 'ngx-translate-multi-http-loader';
import { environment } from 'src/environments/environment';
import { routes } from './app.routes';

declare const VERSION: string;
export const httpLoaderFactory = (http: HttpBackend) => {
  let translations = [];
  if (!environment.production) {
    translations = [
      { prefix: './assets/i18n/infrabel/', suffix: '.json' },
      { prefix: './assets/i18n/primeng/', suffix: '.json' },
      { prefix: './assets/i18n/app/', suffix: '.json' },
    ];
  } else
    translations = [
      {
        prefix: './assets/i18n-ds3/',
        suffix: typeof VERSION !== 'undefined' ? `.json?v=${VERSION}` : '.json',
      },
      {
        prefix: './assets/i18n/app/',
        suffix: typeof VERSION !== 'undefined' ? `.json?v=${VERSION}` : '.json',
      },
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
          deps: [HttpBackend],
        },
      }),
    ),
  ],
};

