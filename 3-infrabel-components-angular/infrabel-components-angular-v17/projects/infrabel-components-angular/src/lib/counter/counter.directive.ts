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

    this.ngModel.valueChanges.pipe(this.destroy$()).subscribe((value) => {
      setTimeout(() => {
        this.handleBtns(value);
      });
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

  private handleBtns(currentValue: number) {
    currentValue <= this.inputNumber.min
      ? this.renderer.setAttribute(this.minusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.minusBtn, 'disabled');
    currentValue >= this.inputNumber.max
      ? this.renderer.setAttribute(this.plusBtn, 'disabled', 'true')
      : this.renderer.removeAttribute(this.plusBtn, 'disabled');
  }
}
