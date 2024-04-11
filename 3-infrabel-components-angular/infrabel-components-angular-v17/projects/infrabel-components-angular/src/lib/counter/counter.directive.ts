import {
  AfterViewInit,
  Directive,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  booleanAttribute,
} from '@angular/core';
import { InputNumber } from 'primeng/inputnumber';
import { tap } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { NgModel } from '@angular/forms';

@Directive({
  selector: '[infCounter]',
  standalone: true,
})
export class CounterDirective implements AfterViewInit {
  // for 2 way binding, avoid error
  @Output() ngModelChange: EventEmitter<any> =
    new EventEmitter();
  private destroy$ = InfUtils.destroy();
  private minusBtn: HTMLButtonElement;
  private plusBtn: HTMLButtonElement;
  private initialized = false

  constructor(
    private inputNumber: InputNumber,
    private renderer: Renderer2,
  ) {
    this.inputNumber.showButtons = true;
    this.inputNumber.buttonLayout = 'horizontal';
    this.inputNumber.incrementButtonIcon = 'fa fa-plus';
    this.inputNumber.decrementButtonIcon = 'fa fa-minus';
  }

  @Input({ transform: booleanAttribute }) set small(val: boolean) {
    if (val) this.inputNumber.styleClass = 'p-inputnumber--small';
  }

  @Input('ngModel') set value(val: any) {
    // on initialization this.inputNumber doesn't send any onInput => we have to find a workaround. After that we can use the cleaner method on AfterViewinit. Settimeout is used because buttons are created only a bit later :/
    if(!this.initialized)
    setTimeout(() => {
      this.handleBtns(val);
      
    });
  }
  
  ngAfterViewInit(): void {
    this.initialized = true;
    this.minusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-down',
    );
    this.plusBtn = this.inputNumber.el.nativeElement.querySelector(
      '.p-inputnumber-button-up',
    );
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
