import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe that transforms an array of two numbers into a string representing a range of values,
 * separated by a dash and optionally followed by a unit of measurement.
 */
@Pipe({
  name: 'valuesRange',
  standalone: true,
})
export class ValuesRangePipe implements PipeTransform {
  transform(valuesRange: number[], unit?: string): string {
    if (valuesRange.length === 2) {
      return `${valuesRange[0]} - ${valuesRange[1]}${unit ? ' ' + unit : ''}`;
    }
    return '';
  }
}
