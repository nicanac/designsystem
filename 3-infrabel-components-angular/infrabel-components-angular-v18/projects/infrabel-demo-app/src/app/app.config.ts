import { HttpClient, provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { environment } from 'src/environments/environment';
import { routes } from './app.routes';
import { inject, Injectable } from '@angular/core';
import {
  provideTransloco,
  Translation,
  TranslocoLoader,
} from '@jsverse/transloco';
import { forkJoin, map, Observable } from 'rxjs';
import { provideHighlightOptions } from 'ngx-highlightjs';

declare const VERSION: string;
@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);

  getTranslation(lang: string) {
    let translations: string[] = [];
    const path = './assets/i18n';
    if (!environment.production) {
      translations = [
        `${path}/infrabel/${lang}.json`,
        `${path}/primeng/${lang}.json`,
        `${path}/app/${lang}.json`,
      ];
    } else {
      const suffix =
        typeof VERSION !== 'undefined' ? `.json?v=${VERSION}` : '.json';
      translations = [
        `./assets/i18n-ds3/${lang}${suffix}`,
        `${path}/app/${lang}${suffix}`,
      ];
    }
    const httpArray: Observable<Translation>[] = [];
    translations.forEach((t) => {
      httpArray.push(this.http.get<Translation>(t));
    });
    let combined = {};

    return forkJoin(httpArray).pipe(
      map((translation) => {
        translation.forEach((t) => {
          combined = {
            ...combined,
            ...t,
          };
        });
        return combined;
      }),
    );
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideHighlightOptions({
      fullLibraryLoader: () => import('highlight.js'),
      lineNumbersLoader: () => import('ngx-highlightjs/line-numbers'),
    }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideTransloco({
      config: {
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        missingHandler: {
          allowEmpty: true,
          logMissingKey: false,
        },
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};

