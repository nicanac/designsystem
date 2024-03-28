import {
  Directive,
  HostListener,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';

@Directive({
  selector: '[appNonOverlappingSlider]',
  standalone: true,
})
/**
 * Directive for a non-overlapping slider.
 */
export class NonOverlappingSliderDirective {
  @Input() value: number[];
  @Output() valuesChange = new EventEmitter<number[]>();

  @HostListener('onChange', ['$event'])
  /**
   * Handles the change event of the slider.
   * @param event - The event object containing the slider values.
   */
  onSliderChange(event: any) {
    let [leftHandleValue, rightHandleValue] = event.values;

    if (rightHandleValue !== leftHandleValue) {
      if (rightHandleValue < leftHandleValue) {
        rightHandleValue = leftHandleValue;
      }

      if (leftHandleValue > rightHandleValue) {
        leftHandleValue = rightHandleValue;
      }
    } else {
      this.value = [rightHandleValue, leftHandleValue];
    }

    this.value = [leftHandleValue, rightHandleValue];
    this.valuesChange.emit(this.value);
  }
}
