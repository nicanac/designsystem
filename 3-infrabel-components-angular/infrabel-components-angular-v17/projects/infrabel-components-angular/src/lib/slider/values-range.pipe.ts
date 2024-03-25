import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'valuesRange',
  standalone: true,
})
export class ValuesRangePipe implements PipeTransform {
  transform(sliderRange: number[], unit?: string): string {
    if (sliderRange.length == 2) {
      return `${sliderRange[0]} - ${sliderRange[1]}${unit ? ' ' + unit : ''}`;
    }
    return '';
  }
}
