import {
  AfterViewInit,
  Directive,
  EventEmitter,
  HostBinding,
  Input,
  Output,
  Renderer2,
} from '@angular/core';
import { Slider } from 'primeng/slider';
import { fromEvent } from 'rxjs';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infSlider]',
  standalone: true,
})
/**
 * Directive for managing tooltips associated with a slider.
 * This directive listens for changes in the slider value and updates the tooltips accordingly.
 */
export class SliderDirective implements AfterViewInit {
  @Input() unit: string;
  @Input() inputId: string;
  @HostBinding('class.w-full') sliderClass = true;
  @Output() onInverseNumbers: EventEmitter<any> = new EventEmitter();
  @Output() onNumberTooSmall: EventEmitter<any> = new EventEmitter();
  @Output() onNumberTooHigh: EventEmitter<any> = new EventEmitter();
  @Output() onWrongCharacters: EventEmitter<any> = new EventEmitter();
  private tooltips: HTMLDivElement[] = [];
  private input: HTMLInputElement;
  private prevInputValue = '';
  private destroy$ = InfUtils.destroy();
  private _value: number | number[];
  private isInitialized = false;
  private steppedValues: number | number[];

  constructor(
    private slider: Slider,
    private renderer: Renderer2,
  ) {}
  get value() {
    return this._value;
  }
  @Input('infSlider') set value(val: number | number[]) {
    this._value = val;
    if (this.isInitialized) {
      this.setGap();
      this.changeInputValue();
    }
    this.changeTooltipValues();
  }

  ngAfterViewInit(): void {
    this.isInitialized = true;
    if (typeof this._value === 'undefined') {
      this.value = this.slider.range ? [this.slider.min, this.slider.max] : 0;
    }
    this.createInput();
    this.changeInputValue();
    this.addTooltips();
  }

  private addTooltips(): void {
    const valueArray = this.slider.range
      ? <Array<number>>[this.slider.min, this.slider.max]
      : [0];

    const cursorElement = this.slider.el.nativeElement.querySelectorAll(
      '.p-slider-handle',
    ) as HTMLSpanElement[];

    const cursorElementArray = Array.from(cursorElement);

    for (
      let i = 0;
      i < valueArray.length && i < cursorElementArray.length;
      i++
    ) {
      this.createTooltipSlider(cursorElementArray[i]);
    }
  }

  private createTooltipSlider(span: Element): void {
    const tooltipsDiv = this.renderer.createElement('div');
    this.renderer.addClass(tooltipsDiv, 'tooltip-slider');
    this.renderer.addClass(tooltipsDiv, 'hidden');
    this.renderer.setAttribute(tooltipsDiv, 'role', 'tooltips');
    this.renderer.appendChild(span, tooltipsDiv);
    this.tooltips.push(tooltipsDiv);
  }

  private changeTooltipValues(): void {
    if (typeof this._value === 'number') {
      this._value = [this._value];
    }

    for (let i = 0; i < this.tooltips.length; i++) {
      const tooltip = this.tooltips[i];
      if (tooltip.classList.contains('hidden')) {
        this.renderer.removeClass(tooltip, 'hidden');
      }
      const textTooltip = `${this._value[i]}${
        this.unit ? ' ' + this.unit : ''
      }`;
      this.renderer.setAttribute(tooltip, 'aria-label', textTooltip);
      tooltip.innerText = textTooltip;
    }
  }

  private changeInputValue() {
    if (!this.input) return;

    this.input.value =
      typeof this._value === 'undefined'
        ? `0 ${this.unit}`
        : typeof this._value === 'number'
          ? `${this._value.toString()} ${this.unit}`
          : `${this._value.join(' - ')} ${this.unit}`;
  }

  private createInput() {
    this.input = this.renderer.createElement('input');
    this.renderer.setAttribute(this.input, 'type', 'text');
    this.renderer.setAttribute(this.input, 'id', this.inputId);
    this.renderer.addClass(this.input, 'p-inputtext');
    this.attachInputEvents();
    this.renderer.insertBefore(
      this.slider.el.nativeElement,
      this.input,
      this.slider.el.nativeElement.querySelector('.p-slider'),
    );

    if (!this.slider.range) {
      this.setInputNumber();
    }
  }

  private attachInputEvents() {
    fromEvent(this.input, 'keydown')
      .pipe(this.destroy$())
      .subscribe((e: KeyboardEvent) => {
        this.prevInputValue = (<HTMLInputElement>e.target).value;
      });
    fromEvent(this.input, 'keyup')
      .pipe(this.destroy$())
      .subscribe((e: KeyboardEvent) => {
        this.handleInputValueChange(e);
      });

    if (this.slider.step)
      fromEvent(this.input, 'blur')
        .pipe(this.destroy$())
        .subscribe((e: KeyboardEvent) => {
          // TO DO: fix
          let newValue;
          if (this.slider.range) {
            newValue = this.getRangeValuesFromString(this.input.value).map(
              (val, i) =>
                this.handleStepChange(
                  (this.steppedValues as Array<number>)[i],
                  val,
                ),
            );
          } else {
            newValue = this.handleStepChange(
              this.steppedValues as number,
              this.getSingleValue(),
            );
          }
          this.value = newValue;
          this.slider.writeValue(newValue);

          this.changeTooltipValues();
        });
  }

  private setInputNumber() {
    this.renderer.setAttribute(this.input, 'inputmode', 'decimal');
    this.renderer.addClass(this.input, 'p-inputnumber-input');
  }

  private handleInputValueChange(e: KeyboardEvent) {
    const r = this.slider.range
      ? `^\\d+ - \\d+ ${this.unit}`
      : `^\\d+ ${this.unit}`;
    const rangeRegex = new RegExp(r);
    if (!rangeRegex.test((<HTMLInputElement>e.target).value)) {
      this.input.value = this.prevInputValue;
      this.onWrongCharacters.emit();
      return;
    }

    const newValues = this.slider.range
      ? this.getRangeValuesArray()
      : this.getSingleValue();

    if (typeof newValues !== 'undefined') {
      this.value = newValues;
      this.slider.writeValue(newValues);

      this.changeTooltipValues();
    }
  }

  private getRangeValuesArray() {
    const oldValues = this.getRangeValuesFromString(this.prevInputValue);
    const newValues = this.getRangeValuesFromString(this.input.value);
    let outOfRange = false;

    this.steppedValues = newValues.map((val, i) =>
      this.handleStepChange(oldValues[i], val),
    );
    if (newValues[0] > newValues[1]) {
      this.input.value = this.prevInputValue;
      this.onInverseNumbers.emit();
      return undefined;
    }
    newValues.forEach((val) => {
      if (this.handleOutOfRange(val)) outOfRange = true;
    });
    if (outOfRange) return undefined;
    return newValues;
  }
  private handleOutOfRange(val: number) {
    if (val < this.slider.min) {
      this.input.value = this.prevInputValue;
      this.onNumberTooSmall.emit();
      return true;
    }

    if (val > this.slider.max) {
      this.input.value = this.prevInputValue;
      this.onNumberTooHigh.emit();
      return true;
    }
    return false;
  }
  private getRangeValuesFromString(value: string) {
    return value.split('-').map((val) => parseInt(val.replace(this.unit, '')));
  }

  private getSingleValue() {
    const oldValue =
      this.slider.step && typeof this.steppedValues === 'number'
        ? this.steppedValues
        : parseInt(this.prevInputValue.replace(this.unit, ''));
    const newValue = parseInt(this.input.value.replace(this.unit, ''));
    this.steppedValues = this.handleStepChange(oldValue, newValue);
    if (this.handleOutOfRange(newValue)) return undefined;
    return newValue;
  }

  private handleStepChange(oldValue: number, newValue: number) {
    let val = newValue;
    if (this.slider.step) {
      const step = this.slider.step as number;
      const modulo = newValue % this.slider.step;
      const ratio = modulo / step;

      if (ratio >= 0.5) {
        val = oldValue + Math.ceil(newValue / step - oldValue / step) * step;
      } else {
        val = oldValue + Math.floor(newValue / step - oldValue / step) * step;
      }
    }
    return val;
  }

  private setGap() {
    if (this.slider.range) {
      const gap = this.calculateGap();
      let [leftHandleValue, rightHandleValue] = <Array<number>>this.value;
      let val = this._value;
      if (rightHandleValue - leftHandleValue <= gap) {
        rightHandleValue = Math.min(leftHandleValue + gap, this.slider.max);
        leftHandleValue = Math.max(rightHandleValue - gap, this.slider.min);
        val = [leftHandleValue, rightHandleValue];
        this.slider.writeValue(val);
      }
    }
  }

  private calculateGap(): number {
    const widthCursor = this.slider.el.nativeElement
      .querySelector('.p-slider-handle')
      .getBoundingClientRect().width;
    return Math.round(parseFloat(widthCursor + widthCursor / 2));
  }
}

