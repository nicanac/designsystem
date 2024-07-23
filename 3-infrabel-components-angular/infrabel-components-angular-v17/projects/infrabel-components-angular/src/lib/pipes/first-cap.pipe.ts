import { Pipe, PipeTransform } from '@angular/core';

/**
 * Capitalizes the first letter of a string.
 * @param value - The input string.
 * @returns The input string with the first letter capitalized.
 */
@Pipe({
  name: 'firstCap',
  standalone: true,
})
export class FirstCapPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    return value.substring(0, 1).toUpperCase() + value.substring(1);
  }
}
