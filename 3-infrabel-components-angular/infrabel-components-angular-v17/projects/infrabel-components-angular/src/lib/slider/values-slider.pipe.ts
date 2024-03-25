import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'valuesSlider',
  standalone: true,
})
export class ValuesSliderPipe implements PipeTransform {
  transform(sliderRange: number[], unit?: string): string {
    if (!sliderRange || sliderRange.length !== 2) {
      return '';
    }

    const valueRange = `${sliderRange[0]} - ${sliderRange[1]}${
      unit ? ' ' + unit : ''
    }`;
    return valueRange;
  }
}
