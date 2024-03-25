import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'valuesSlider',
  standalone: true,
})
export class ValuesSliderPipe implements PipeTransform {
  transform(sliderRange: number[], symbol: string): string {
    if (!sliderRange?.length) {
      return '';
    }
    const valueRange = `${sliderRange[0]} - ${sliderRange[1]} ${symbol}`;
    return valueRange.toString();
  }
}
