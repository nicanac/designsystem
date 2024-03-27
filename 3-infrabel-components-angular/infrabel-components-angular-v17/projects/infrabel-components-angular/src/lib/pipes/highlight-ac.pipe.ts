import { PipeTransform, Pipe } from '@angular/core';

@Pipe({ name: 'highlightACPipe', standalone: true })
export class HighlightACPipe implements PipeTransform {
  transform(text: string, search: string): string {
    if (!text) return '';
    if (!search) return text;
    const pattern = search
      .replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, '\\$&')
      .split(' ')
      .filter((t) => t.length > 0)
      .join('|');
    const regex = new RegExp(pattern, 'gi');

    return text.replace(regex, (match) => `<strong>${match}</strong>`);
  }
}
