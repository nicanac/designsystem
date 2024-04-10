import { StyleClassModule } from 'primeng/styleclass';
import {
  AfterViewInit,
  Directive,
  Input,
  Renderer2,
  booleanAttribute,
} from '@angular/core';
import { InputNumber } from 'primeng/inputnumber';
import { InfUtils } from '../inf-utils';
import { tap } from 'rxjs';

@Directive({
  selector: '[infCounter]',
  standalone: true,
})
export class CounterDirective implements AfterViewInit {
  private destroy$ = InfUtils.destroy();
  private minusBtn: HTMLButtonElement;
  private plusBtn: HTMLButtonElement;

  @Input({ transform: booleanAttribute }) set small(val: boolean) {
    if (val) this.inputNumber.styleClass = 'p-inputnumber--small';
  }

  constructor(
    private inputNumber: InputNumber,
    private renderer: Renderer2,
  ) {
    this.inputNumber.showButtons = true;
    this.inputNumber.buttonLayout = 'horizontal';
    // this.el.spinnerMode = 'horizontal';

    this.inputNumber.incrementButtonIcon = 'fa fa-plus';
    this.inputNumber.decrementButtonIcon = 'fa fa-minus';
  }
  ngAfterViewInit(): void {
    debugger;
    this.minusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-down',
    );
    this.plusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-up',
    );
    this.handleBtns(this.inputNumber.value);
    this.inputNumber.onInput
      .pipe(
        this.destroy$(),
        tap((e) => {
          this.handleBtns(+e.value);
        }),
      )
      .subscribe();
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
