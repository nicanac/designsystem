import { Pipe, PipeTransform } from '@angular/core';
import { translate } from '@jsverse/transloco';

/**
 * Transforms a query string based on the minNumber argument and returns the translated result, singular or plural.
 */
@Pipe({
  name: 'pluralTranslate',
  standalone: true,
})
export class PluralTranslatePipe implements PipeTransform {
  /**
   * Transforms the query string based on the minNumber argument.
   * @param query The query string to be transformed.
   * @param args Optional arguments to be used in the transformation.
   * @returns The translated result of the transformation.
   */
  transform(query: string, args?: any): string {
    const number = args?.number ?? undefined;
    return translate(
      `${query}.${!number ? 'none' : number === 1 ? 'singular' : 'plural'}`,
      args,
    );
  }
}
