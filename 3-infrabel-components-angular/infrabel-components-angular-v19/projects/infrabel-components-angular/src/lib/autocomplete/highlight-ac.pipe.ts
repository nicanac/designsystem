import { PipeTransform, Pipe } from '@angular/core';

/**
 * Custom pipe to highlight search text in a given string.
 */
@Pipe({ name: 'highlightAC', standalone: true })
export class HighlightACPipe implements PipeTransform {
  private readonly specialCharsRegex = /[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g;

  /**
   * Transforms the input text by highlighting the search text.
   * @param text The input text to be transformed.
   * @param search The search text to be highlighted.
   * @returns The transformed text with the search text highlighted.
   * @throws Error if the input types are not valid.
   */
  transform(text: string, search: string): string {
    if (typeof text !== 'string' || typeof search !== 'string') {
      throw new Error(
        'Invalid input types. Both text and search parameters should be of type string.',
      );
    }
    if (!text) return '';
    if (!search) return text;
    const pattern = search
      .replace(this.specialCharsRegex, '\\$&')
      .split(' ')
      .filter((t) => t.length > 0)
      .join('|');
    const regex = new RegExp(pattern, 'gi');

    return text.replace(regex, (match) => `<strong>${match}</strong>`);
  }
}
