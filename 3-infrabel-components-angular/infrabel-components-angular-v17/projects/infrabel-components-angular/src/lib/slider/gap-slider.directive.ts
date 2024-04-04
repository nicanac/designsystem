import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[infGapSlider]',
  standalone: true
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

//   onSliderChange(event: any) {
//     let [leftHandleValue, rightHandleValue] = event.values;

//     // Add a gap between the two values
//     const gap = 10; // You can adjust this value as needed

//     if (rightHandleValue !== leftHandleValue) {
//       if (rightHandleValue < leftHandleValue) {
//         rightHandleValue = leftHandleValue + gap;
//       }

//       if (leftHandleValue > rightHandleValue) {
//         leftHandleValue = rightHandleValue - gap;
//       }
//     } else {
//       // If the values are equal, set them with a gap
//       this.value = [rightHandleValue - gap, leftHandleValue + gap];
//     }

//     this.value = [leftHandleValue, rightHandleValue];
//     this.valuesChange.emit(this.value);
//   }
// }



  onSliderChange(event: any) {

    //     const sliderHandle = this.elementRef.nativeElement.querySelector('.p-slider-handle');
    // if (sliderHandle) {
    //   const style = window.getComputedStyle(sliderHandle);
    //  console.log('TEST', style.width);
 
    // }
    

    console.log('event', event);
    
    let [leftHandleValue, rightHandleValue] = event.values;
    console.log('EVENT VALUE',event.values);
    const sliderHandle = this.elementRef.nativeElement.querySelector('.p-slider-handle');
    const widthCursor =  sliderHandle.getBoundingClientRect().width;
    const gap =  Math.round(parseFloat(widthCursor + (widthCursor/2)));

    if (rightHandleValue !== leftHandleValue) {
      if (rightHandleValue < leftHandleValue) {
        rightHandleValue = leftHandleValue + gap;
        
        
      }

      else if (rightHandleValue > leftHandleValue ) {
        leftHandleValue = rightHandleValue - gap;
        
      }
    } else {

      this.value = [rightHandleValue - gap, leftHandleValue + gap];
      console.log('ELSE', this.value );
      
    }

    this.value = [leftHandleValue, rightHandleValue];
    this.valuesChange.emit(this.value);
  }
}


