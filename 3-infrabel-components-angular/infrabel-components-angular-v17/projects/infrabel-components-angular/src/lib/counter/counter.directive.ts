import {
  AfterViewInit,
  Directive,
  Input,
  Renderer2,
  booleanAttribute,
} from '@angular/core';
import { InputNumber } from 'primeng/inputnumber';
import { InfUtils } from '../inf-utils';
import { NgModel } from '@angular/forms';

/**
 * Directive for a counter component.
 * This directive enhances the functionality of the `<p-inputNumber>` element to behave as a counter.
 * It provides buttons to increment and decrement the value of the input.
 */
@Directive({
  selector: '[infCounter]',
  standalone: true,
})
export class CounterDirective implements AfterViewInit {
  private destroy$ = InfUtils.destroy();
  /**
   * The minus button element.
   */
  private minusBtn: HTMLButtonElement;
  /**
   * The plus button element.
   */
  private plusBtn: HTMLButtonElement;

  constructor(
    private inputNumber: InputNumber,
    private renderer: Renderer2,
    private ngModel: NgModel,
  ) {
    this.inputNumber.showButtons = true;
    this.inputNumber.buttonLayout = 'horizontal';
    this.inputNumber.incrementButtonIcon = 'fa fa-plus';
    this.inputNumber.decrementButtonIcon = 'fa fa-minus';
    // remove focused style on click
    this.inputNumber.onDownButtonMouseDown =
      this.onDownButtonMouseDown.bind(this);
    this.inputNumber.onUpButtonMouseDown = this.onUpButtonMouseDown.bind(this);
    this.ngModel.valueChanges.pipe(this.destroy$()).subscribe((value) => {
      this.handleBtns(value);
    });
  }

  /**
   * Sets the size of the counter.
   * @param val - A boolean value indicating whether the counter should be small.
   */
  @Input({ transform: booleanAttribute }) set small(val: boolean) {
    if (val) this.inputNumber.styleClass = 'p-inputnumber--small';
  }
  /** Get the minus and plus buttons */
  ngAfterViewInit(): void {
    this.minusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-down',
    );
    this.plusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-up',
    );
  }

  /**
   * Event handler for the mouse down event on the decrement button.
   * @param event - The mouse event object.
   */
  onDownButtonMouseDown(event: MouseEvent) {
    if (event.button === 2) {
      this.inputNumber.clearTimer();
      return;
    }
    if (!this.inputNumber.disabled) {
      this.inputNumber.input?.nativeElement.blur();
      this.inputNumber.repeat(event, null, -1);
      event.preventDefault();
    }
  }

  /**
   * Event handler for the mouse down event on the increment button.
   * @param event - The mouse event object.
   */
  onUpButtonMouseDown(event: MouseEvent) {
    if (event.button === 2) {
      this.inputNumber.clearTimer();
      return;
    }

    if (!this.inputNumber.disabled) {
      this.inputNumber.input?.nativeElement.blur();
      this.inputNumber.repeat(event, null, 1);
      event.preventDefault();
    }
  }

  /**
   * Handles the button states based on the current value.
   * Disables the minus button if the current value is less than or equal to the minimum value.
   * Disables the plus button if the current value is greater than or equal to the maximum value.
   * @param currentValue The current value of the counter.
   */
  private handleBtns(currentValue: number) {
    currentValue <= this.inputNumber.min
      ? this.renderer.setAttribute(this.minusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.minusBtn, 'disabled');
    currentValue >= this.inputNumber.max
      ? this.renderer.setAttribute(this.plusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.plusBtn, 'disabled');
  }
}
