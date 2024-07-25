import { HttpClient, provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  Injectable,
  isDevMode,
} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import {
  provideTransloco,
  Translation,
  TranslocoLoader,
} from '@jsverse/transloco';
import { forkJoin, map, Observable } from 'rxjs';
import { routes } from './app.routes';

declare const VERSION: string;
@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);

  getTranslation(lang: string) {
    const path = './assets/i18n';

    const suffix =
      typeof VERSION !== 'undefined' ? `.json?v=${VERSION}` : '.json';
    const translations = [
      `./assets/i18n-ds3/${lang}${suffix}`,
      `${path}/app/${lang}${suffix}`,
    ];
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
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    provideTransloco({
      config: {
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

