import { PipeTransform, Pipe } from '@angular/core';

@Pipe({ name: 'highlightAC', standalone: true })
export class HighlightACPipe implements PipeTransform {
  private readonly specialCharsRegex = /[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g;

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
