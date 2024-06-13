import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Pipe({
  name: 'pluralTranslate',
  standalone: true,
})
export class PluralTranslatePipe implements PipeTransform {
  private translate = inject(TranslateService);

  transform(query: string, args?: any): string {
    const minNumber = args?.minNumber ?? undefined;
    return this.translate.instant(
      `${query}.${
        minNumber === 0 ? 'none' : minNumber === 1 ? 'singular' : 'plural'
      }`,
      args,
    );
  }
}
