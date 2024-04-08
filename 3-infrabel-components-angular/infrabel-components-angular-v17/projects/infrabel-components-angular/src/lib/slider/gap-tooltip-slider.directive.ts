import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';

@Directive({
  selector: '[infGapTooltipSlider]',
  standalone: true,
})
export class GapTooltipSliderDirective {
  @Input() value: number[];
  @Input() unit: string;
  @Input() min: number;
  @Input() max: number;

  @Output() valuesChange = new EventEmitter<number[]>();

  constructor(private elementRef: ElementRef) {}

  @HostListener('onChange', ['$event'])
  /**
   * Handles the change event of the slider.
   * @param event - The event object containing the slider values.
   */
  onSliderChange(event: any): void {
    let leftHandleValue = event.values[0];
    let rightHandleValue = event.values[1];

    const sliderHandle =
      this.elementRef.nativeElement.querySelector('.p-slider-handle');
    const widthCursor = sliderHandle.getBoundingClientRect().width;
    const gap = Math.round(parseFloat(widthCursor + widthCursor / 2));

    if (rightHandleValue - leftHandleValue <= gap) {
      rightHandleValue = Math.min(leftHandleValue + gap, this.max);
      leftHandleValue = Math.max(rightHandleValue - gap, this.min);
      this.value = [leftHandleValue, rightHandleValue];
      this.valuesChange.emit(this.value);
    } else {
      this.value = [leftHandleValue, rightHandleValue];
      this.valuesChange.emit(this.value);
    }
  }
}
