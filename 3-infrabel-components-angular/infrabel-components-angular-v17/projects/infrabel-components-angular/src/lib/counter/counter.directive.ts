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

@Directive({
  selector: '[infCounter]',
  standalone: true,
})
export class CounterDirective implements AfterViewInit {
  private destroy$ = InfUtils.destroy();
  private minusBtn: HTMLButtonElement;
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

  @Input({ transform: booleanAttribute }) set small(val: boolean) {
    if (val) this.inputNumber.styleClass = 'p-inputnumber--small';
  }

  ngAfterViewInit(): void {
    this.minusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-down',
    );
    this.plusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-up',
    );
  }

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

  private handleBtns(currentValue: number) {
    currentValue <= this.inputNumber.min
      ? this.renderer.setAttribute(this.minusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.minusBtn, 'disabled');
    currentValue >= this.inputNumber.max
      ? this.renderer.setAttribute(this.plusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.plusBtn, 'disabled');
  }
}
