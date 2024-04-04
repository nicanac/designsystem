import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';

@Directive({
  selector: '[infGapSlider]',
  standalone: true,
})
export class GapSliderDirective {
  @Input() value: number[];
  @Output() valuesChange = new EventEmitter<number[]>();
  constructor(private elementRef: ElementRef) {}

  @HostListener('onChange', ['$event'])
  /**
   * Handles the change event of the slider.
   * @param event - The event object containing the slider values.
   */
  onSliderChange(event: any) {
    let [leftHandleValue, rightHandleValue] = event.values;

    const sliderHandle =
      this.elementRef.nativeElement.querySelector('.p-slider-handle');
    const widthCursor = sliderHandle.getBoundingClientRect().width;
    const gap = Math.round(parseFloat(widthCursor + widthCursor / 2));

    if (
      rightHandleValue !== leftHandleValue &&
      rightHandleValue - leftHandleValue <= gap
    ) {
      rightHandleValue = leftHandleValue + gap;

      if (leftHandleValue > rightHandleValue) {
        leftHandleValue = rightHandleValue + gap;
      }
    } else {
      this.value = [rightHandleValue, leftHandleValue];
    }

    this.value = [leftHandleValue, rightHandleValue];
    this.valuesChange.emit(this.value);
  }
}
