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
/**
 * Directive for managing a slider with gap.
 * This directive listens for changes in the slider values and adjusts them to maintain the specified gap.
 */
export class GapTooltipSliderDirective {
  @Input() value: number[];
  @Input() unit: string;
  @Input() max: number;
  @Input() min: number;
  @Output() valuesChange = new EventEmitter<number[]>();

  constructor(private elementRef: ElementRef) {}

  @HostListener('onChange', ['$event'])
  onSliderChange(event: any): void {
    let [leftHandleValue, rightHandleValue] = event.values;
    const gap = this.calculateGap();

    if (rightHandleValue - leftHandleValue <= gap) {
      rightHandleValue = Math.min(leftHandleValue + gap, this.max);
      leftHandleValue = Math.max(rightHandleValue - gap, this.min);
      this.value = [leftHandleValue, rightHandleValue];
    } else {
      this.value = [leftHandleValue, rightHandleValue];
    }
    this.valuesChange.emit(this.value);
  }

  private calculateGap(): number {
    const sliderHandle =
      this.elementRef.nativeElement.querySelector('.p-slider-handle');
    const widthCursor = sliderHandle.getBoundingClientRect().width;
    return Math.round(parseFloat(widthCursor + widthCursor / 2));
  }
}
