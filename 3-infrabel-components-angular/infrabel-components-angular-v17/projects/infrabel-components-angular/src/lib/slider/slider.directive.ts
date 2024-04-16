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
import { filter, fromEvent } from 'rxjs';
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
  @Input() unit = '';
  @Input() step: number;
  @Input() min: number;
  @Input() max: number;
  @Input({ required: true }) inputId: string;
  @Input({ required: true }) label: string;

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
  private _disabled = false;
  private isInitialized = false;
  private steppedValue: number | number[];
  private regexp = new RegExp(`^\\d+ ${this.unit}`);
  private cursorElements: HTMLSpanElement[];

  constructor(
    private slider: Slider,
    private renderer: Renderer2,
  ) {}
  get value() {
    return this._value;
  }
  @Input('infSlider') set value(val: number | number[]) {
    if (this.isInitialized) {
      this._value = this.slider.range ? this.setGap(val) : val;
      this.updateInputValue();
    } else {
      this._value = val;
    }
    this.updateTooltipsValues();
  }

  @Input() set displaySteps(val: number | boolean) {
    if (typeof val === 'undefined') return;
    if (typeof val === 'boolean') {
      val = this.step ? this.max / this.step + 1 : 2;
    }

    const steps = this.renderer.createElement('div');
    this.renderer.addClass(steps, 'p-slider-steps');
    for (let i = 0; i < val; i++) {
      const step = this.renderer.createElement('span');
      const stepText = this.renderer.createElement('span');
      stepText.innerText = i * (this.slider.max / (val - 1));

      this.renderer.addClass(stepText, 'step-text');
      this.renderer.addClass(step, 'step');
      this.renderer.appendChild(step, stepText);
      this.renderer.appendChild(steps, step);
    }
    this.renderer.appendChild(this.slider.el.nativeElement, steps);
  }

  @Input() set disabled(val: boolean) {
    this._disabled = val;
    if (!this.input) return;
    if (this._disabled)
      this.renderer.setAttribute(this.input, 'disabled', 'true');
    else this.renderer.removeAttribute(this.input, 'disabled');
  }

  ngAfterViewInit(): void {
    this.isInitialized = true;
    if (typeof this._value === 'undefined') {
      this.value = this.slider.range ? [this.slider.min, this.slider.max] : 0;
    }
    this.regexp = new RegExp(
      this.slider.range ? `^\\d+ - \\d+ ${this.unit}` : `^\\d+ ${this.unit}`,
    );
    this.createInput();
    this.updateInputValue();
    this.createTooltips();
  }

  private createTooltips(): void {
    const valueArray = this.slider.range
      ? <Array<number>>[this.slider.min, this.slider.max]
      : [0];
    this.cursorElements = Array.from(
      this.slider.el.nativeElement.querySelectorAll(
        '.p-slider-handle',
      ) as HTMLSpanElement[],
    );

    for (
      let i = 0;
      i < valueArray.length && i < this.cursorElements.length;
      i++
    ) {
      this.createTooltipForCursor(this.cursorElements[i]);
    }
  }

  private createTooltipForCursor(span: Element): void {
    const tooltipsDiv = this.renderer.createElement('div');
    this.renderer.addClass(tooltipsDiv, 'tooltip-slider');
    this.renderer.addClass(tooltipsDiv, 'hidden');
    this.renderer.setAttribute(tooltipsDiv, 'role', 'tooltips');
    this.renderer.appendChild(span, tooltipsDiv);
    this.tooltips.push(tooltipsDiv);
  }

  private updateTooltipsValues(): void {
    if (this.slider.range && this.getCursorX(0) > this.getCursorX(1)) {
      this.cursorElements.reverse();
      this.tooltips.reverse();
    }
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

  private updateInputValue() {
    if (!this.input) return;

    this.input.value =
      typeof this._value === 'undefined'
        ? `0 ${this.unit}`
        : typeof this._value === 'number'
          ? `${this._value.toString()} ${this.unit}`
          : `${this._value.join(' - ')} ${this.unit}`;
  }

  private createInput() {
    const div = <HTMLLabelElement>this.renderer.createElement('div');
    this.renderer.addClass(div, 'flex');
    const label = <HTMLLabelElement>this.renderer.createElement('label');
    label.innerText = this.label;
    this.renderer.setAttribute(label, 'for', this.inputId);

    this.input = this.renderer.createElement('input');
    if (this._disabled)
      this.renderer.setAttribute(this.input, 'disabled', 'true');
    this.renderer.setAttribute(this.input, 'type', 'text');
    this.renderer.setAttribute(this.input, 'id', this.inputId);
    this.renderer.addClass(this.input, 'p-inputtext');
    this.attachInputEvents();
    this.renderer.appendChild(div, label);
    this.renderer.appendChild(div, this.input);
    this.renderer.insertBefore(
      this.slider.el.nativeElement,
      div,
      this.slider.el.nativeElement.querySelector('.p-slider'),
    );

    if (!this.slider.range) {
      this.setInputNumber();
    }
  }

  private attachInputEvents() {
    fromEvent(this.input, 'keydown')
      .pipe(
        filter((e: KeyboardEvent) =>
          this.regexp.test((<HTMLInputElement>e.target).value),
        ),
        this.destroy$(),
      )
      .subscribe(
        (e: KeyboardEvent) =>
          (this.prevInputValue = (<HTMLInputElement>e.target).value),
      );
    fromEvent(this.input, 'keyup')
      .pipe(this.destroy$())
      .subscribe((e: KeyboardEvent) => {
        if (!this.step && !this.slider.range) this.inputKeyup(e);
      });

    if (this.slider.step)
      fromEvent(this.input, 'blur')
        .pipe(this.destroy$())
        .subscribe(() => {
          let newValue;
          if (this.slider.range) {
            newValue = this.getArrayValues(this.input.value).map((val, i) => {
              val = i === 0 ? Math.max(val, this.min) : Math.min(val, this.max);
              return this.getsteppedValueIfNeeded(val, val);
            });
          } else {
            // avoid NaN
            newValue = this.getNewSingleValue();
            newValue = this.getsteppedValueIfNeeded(
              this.steppedValue as number,
              newValue,
            );
          }
          this.value = newValue;
          this.slider.writeValue(newValue);

          this.updateTooltipsValues();
        });
  }

  private setInputNumber() {
    this.renderer.setAttribute(this.input, 'inputmode', 'decimal');
    this.renderer.addClass(this.input, 'p-inputnumber-input');
  }

  private inputKeyup(e: KeyboardEvent) {
    if (!this.regexp.test((<HTMLInputElement>e.target).value)) {
      this.input.value = this.prevInputValue;
      this.onWrongCharacters.emit();
      return;
    }

    const newValues = this.slider.range
      ? this.getNewArrayValues()
      : this.getNewSingleValue();

    if (typeof newValues !== 'undefined') {
      this.value = newValues;
      this.slider.writeValue(newValues);

      this.updateTooltipsValues();
    }
  }

  private getNewArrayValues() {
    const oldValues = this.getArrayValues(this.prevInputValue);
    const newValues = this.getArrayValues(this.input.value);
    let outOfRange = false;
    this.steppedValue = newValues.map((val, i) =>
      this.getsteppedValueIfNeeded(oldValues[i], val),
    );

    if (newValues[0] > newValues[1]) {
      this.input.value = this.prevInputValue;
      this.onInverseNumbers.emit();
      return undefined;
    }
    newValues.forEach((val) => {
      if (this.isOutOfRange(val)) outOfRange = true;
    });
    if (outOfRange) return undefined;
    return newValues;
  }

  private getNewSingleValue() {
    const oldValue =
      this.slider.step && typeof this.steppedValue === 'number'
        ? this.steppedValue
        : this.getRawNumberValue(this.prevInputValue);
    const newValue = this.getRawNumberValue(this.input.value);

    this.steppedValue = this.getsteppedValueIfNeeded(oldValue, newValue);
    if (this.isOutOfRange(newValue)) return undefined;
    return newValue;
  }

  private getRawNumberValue(val: string) {
    return parseInt(val.replace(this.unit, ''));
  }

  private isOutOfRange(val: number) {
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

  private getArrayValues(value: string) {
    return value.split('-').map((val) => this.getRawNumberValue(val));
  }

  private getsteppedValueIfNeeded(oldValue: number, newValue: number) {
    let val = newValue;
    if (this.slider.step) {
      const step = this.slider.step as number;
      const modulo = newValue % this.slider.step;
      const ratio = modulo / step;

      if (ratio >= 0.5) {
        val = oldValue + Math.ceil(newValue / step - oldValue / step) * step;
        if (oldValue === newValue) {
          val = newValue - (newValue % step) + step;
        }
      } else {
        val = oldValue + Math.floor(newValue / step - oldValue / step) * step;

        if (oldValue === newValue) {
          val = newValue - (newValue % step);
        }
      }
    }

    return val;
  }

  private setGap(val: number | number[]) {
    val = <Array<number>>val;

    const gap = this.calculateGap();

    if (val[1] - val[0] <= gap) {
      val[this.slider.handleIndex] =
        this.slider.handleIndex === 1
          ? Math.min(val[0] + gap, this.slider.max)
          : Math.max(val[1] - gap, this.slider.min);
      this.slider.writeValue(val);
    }

    return val;
  }

  private getCursorX(i: number) {
    return parseFloat(this.cursorElements?.[i].style.left.replace('%', ''));
  }

  private calculateGap(): number {
    const gap = this.step
      ? this.step
      : this.slider.el.nativeElement
          .querySelector('.p-slider-handle')
          .getBoundingClientRect().width;
    return gap;
  }
}

