import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe that transforms an array of two numbers into a string representing a range of values,
 * separated by a dash and optionally followed by a unit of measurement.
 */
@Pipe({
  name: 'rangeSuffix',
  standalone: true,
})
export class RangeSuffixPipe implements PipeTransform {
  transform(valuesRange: number[], unit?: string): string {
    if (!valuesRange || !valuesRange.length) return '';
    if (!unit) return valuesRange.join('-');
    return valuesRange.map((val) => `${val}${unit}`).join('-');
  }
}

