import { Pipe, PipeTransform } from '@angular/core';
import { translate } from '@jsverse/transloco';

@Pipe({
  name: 'pluralTranslate',
  standalone: true,
})
export class PluralTranslatePipe implements PipeTransform {
  transform(query: string, args?: any): string {
    const minNumber = args?.minNumber ?? undefined;
    return translate(
      `${query}.${
        minNumber === 0 ? 'none' : minNumber === 1 ? 'singular' : 'plural'
      }`,
      args,
    );
  }
}
