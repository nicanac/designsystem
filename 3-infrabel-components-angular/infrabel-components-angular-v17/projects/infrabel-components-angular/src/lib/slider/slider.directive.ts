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
  @Input() range: boolean;
  @Input({ required: true }) inputId: string;
  @Input({ required: true }) label: string;

  @HostBinding('class.w-full') sliderClass = true;
  @Output() onInverseNumbers: EventEmitter<any> = new EventEmitter();
  @Output() onNumberTooSmall: EventEmitter<any> = new EventEmitter();
  @Output() onNumberTooHigh: EventEmitter<any> = new EventEmitter();
  @Output() onWrongCharacters: EventEmitter<any> = new EventEmitter();

  private _value: number | number[];
  private _disabled = false;
  private tooltips: HTMLDivElement[] = [];
  private input: HTMLInputElement;
  private destroy$ = InfUtils.destroy();
  private isInitialized = false;
  private regexp =
    this.unit === '€'
      ? new RegExp(`^${this.unit} -?\\d+$`)
      : new RegExp(`^-?\\d+${this.unit}$`);
  private cursorElements: HTMLSpanElement[];
  private prevInputValue = '';
  private prevValue: number | number[];
  private prevSteppedValue: number | number[];

  constructor(
    private slider: Slider,
    private renderer: Renderer2,
  ) {}

  get value() {
    return this._value;
  }

  get disabled() {
    return this._disabled;
  }

  @Input('infSlider') set value(val: number | number[]) {
    if (this.isInitialized) {
      this._value = this.range ? this.getGappedValue(<Array<number>>val) : val;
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
      stepText.innerText = (i * (this.slider.max / (val - 1))).toString();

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
      this.value = this.range ? [this.slider.min, this.slider.max] : 0;
    }
    let regexp = this.range
      ? `^-?\\d+ ?- ?-?\\d+${this.unit}$`
      : `^-?\\d+${this.unit}$`;

    if (this.unit.includes('€')) this.unit = this.unit.replace(' ', '');
    if (this.unit === '€') {
      regexp = regexp.replace(this.unit, '').replace('^', `^${this.unit} `);
    }

    this.regexp = new RegExp(regexp);
    this.createInput();
    this.updateInputValue();
    this.createTooltips();
  }

  private createTooltips(): void {
    const valueArray = this.range
      ? [this.slider.min, this.slider.max]
      : [0];

    const cursorElements = Array.from(
      this.slider.el.nativeElement.querySelectorAll('.p-slider-handle')
    ) as HTMLSpanElement[];

    if (cursorElements.length !== valueArray.length) {
      console.warn(
        `Number of cursor elements (${cursorElements.length}) does not match the number of values (${valueArray.length}) in slider`,
      );
      return;
    }

    this.cursorElements = cursorElements;

    for (let i = 0; i < valueArray.length; i++) {
      const cursorElement = this.cursorElements[i];
      if (!cursorElement) {
        console.warn(`Cursor element for value ${valueArray[i]} not found`);
        continue;
      }
      this.createTooltipForCursor(cursorElement);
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
    if (this.range && this.getCursorX(0) > this.getCursorX(1)) {
      this.cursorElements.reverse();
      this.tooltips.reverse();
    }

    const value = typeof this._value === 'number' ? [this._value] : this._value;

    for (let i = 0; i < this.tooltips.length; i++) {
      const tooltip = this.tooltips[i];
      if (tooltip.classList.contains('hidden')) {
        this.renderer.removeClass(tooltip, 'hidden');
      }
      let textTooltip = `${value[i]}${this.unit ? this.unit : ''}`;
      if (this.unit === '€') textTooltip = `${this.unit} ${value[i]}`;
      this.renderer.setAttribute(tooltip, 'aria-label', textTooltip);
      tooltip.innerText = textTooltip;
    }
  }

  private updateInputValue() {
    if (!this.input) return;

    let value =
      typeof this._value === 'undefined'
        ? `0${this.unit}`
        : typeof this._value === 'number'
          ? `${this._value.toString()}${this.unit}`
          : `${this._value.join(' - ')}${this.unit}`;
    if (this.unit === '€') {
      value = `${this.unit} ${value.replace(this.unit, '')}`;
    }

    this.input.value = value;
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

    if (!this.range) {
      this.setInputNumber();
    }
  }

  private setInputNumber() {
    this.renderer.setAttribute(this.input, 'inputmode', 'decimal');
    this.renderer.addClass(this.input, 'p-inputnumber-input');
  }

  private attachInputEvents() {
    fromEvent(this.input, 'keydown')
      .pipe(
        filter((e: KeyboardEvent) =>
          this.regexp.test((<HTMLInputElement>e.target).value),
        ),
        this.destroy$(),
      )
      .subscribe((e: KeyboardEvent) => {
        this.prevInputValue = (<HTMLInputElement>e.target).value;
        this.prevValue = this.getValueFromInput();

        if (this.step)
          this.prevSteppedValue =
            typeof this.prevValue === 'number'
              ? this.getSteppedValue(this.prevValue)
              : this.prevValue.map((v) => this.getSteppedValue(v));
      });
    fromEvent(this.input, 'keyup')
      .pipe(this.destroy$())
      .subscribe((e: Event) =>
        !this.step && !this.range
          ? this.handleInputValueChange(e)
          : this.handleWrongCharacters(e),
      );
    if (this.step || this.range) {
      fromEvent(this.input, 'blur')
        .pipe(this.destroy$())
        .subscribe((e: Event) => this.handleInputValueChange(e));
    }
  }

  private getValueFromInput() {
    return this.range
      ? this.input.value.split(' - ').map((val) => this.getRawNumberValue(val))
      : this.getRawNumberValue(this.input.value);
  }

  private handleWrongCharacters(e: Event) {
    this.handleZeroValues();
    if (!this.regexp.test(this.input.value)) {
      this.input.value = this.prevInputValue;
      this.onWrongCharacters.emit();
      return true;
    }
    return false;
  }
  private handleZeroValues() {
    const rawValue = this.getValueFromInput();
    let formatToZero = false;

    if (rawValue === 0) {
      this.value = rawValue;
      formatToZero = true;
    }
    if (typeof rawValue !== 'number' && rawValue.some((x) => x === 0)) {
      if (rawValue.length < 2) rawValue.push(this.max);
      if (rawValue[1] <= rawValue[0]) rawValue[1] = this.max;
      this.value = rawValue;
      formatToZero = true;
    }
    if (formatToZero) {
      this.updateInputValue();
      this.prevInputValue = this.input.value;
      this.prevValue = this.value;
      this.slider.writeValue(this.value);
      this.updateTooltipsValues();
    }
  }

  private handleInputValueChange(e: Event) {
    if (this.handleWrongCharacters(e)) return;
    this.value = this.getNewValue();
    this.slider.writeValue(this.value);
    this.updateTooltipsValues();
  }

  private getNewValue() {
    let value = this.getValueFromInput();
    value = this.handleOutOfRange(value);

    if (typeof value === 'number') {
      if (this.step) value = this.getSteppedValue(value);
    } else {
      value = <Array<number>>value;
      if (value[0] > value[1]) {
        this.input.value = this.prevInputValue;
        this.onInverseNumbers.emit();
        return this.step ? this.prevSteppedValue : this.prevValue;
      }
      if (this.step) {
        value = value.map((v) => this.getSteppedValue(v));
        // Keep gap if both values are min or max
        if (value[0] === this.max) value[0] = this.max - this.step;
        if (value[1] === this.min) value[1] = this.step;
      }
    }

    return value;
  }

  private handleOutOfRange(value: number | number[]) {
    const lowValue = typeof value === 'number' ? value : value[0];
    const highValue = typeof value === 'number' ? value : value[1];
    if (lowValue < this.min) {
      value = typeof value === 'number' ? this.min : [this.min, value[1]];
      this.onNumberTooSmall.emit();
    }
    if (highValue > this.max) {
      value = typeof value === 'number' ? this.max : [value[0], this.max];
      this.onNumberTooHigh.emit();
    }
    return value;
  }

  private getRawNumberValue(val: string) {
    val = val.replace(new RegExp(`[ +]?${this.unit}[ +]?`), '');
    if (!val) val = '0';
    return parseInt(val);
  }

  private getSteppedValue(value: number) {
    const modulo = value % this.step;
    const ratio = modulo / this.step;
    value = value - modulo;
    if (ratio >= 0.5) {
      value = value + this.step;
    }
    return value;
  }

private getGappedValue(val: number[]) {
    const handleElement = this.slider.el.nativeElement
      .querySelector('.p-slider-handle') as HTMLDivElement;
    const gap = this.step || handleElement.offsetWidth * 1.5;

    if (val[1] - val[0] <= gap) {
      const minVal = this.slider.handleIndex === 1 ? val[0] + gap : val[0];
      const maxVal = this.slider.handleIndex === 0 ? val[1] - gap : val[1];
      const newVal = [
        Math.max(minVal, this.slider.min),
        Math.min(maxVal, this.slider.max),
      ];

      this.slider.writeValue(newVal);
      return newVal;
    }

    return val;
  }
    const handleElement = this.slider.el.nativeElement.querySelector(
      '.p-slider-handle',
    ) as HTMLDivElement;
    const gap = this.step || handleElement.offsetWidth * 1.5;
    if (val[1] - val[0] <= gap) {
      const minVal = this.slider.handleIndex === 1 ? val[0] + gap : val[0];
      const maxVal = this.slider.handleIndex === 0 ? val[1] - gap : val[1];
      const newVal = [
        Math.max(minVal, this.slider.min),
        Math.min(maxVal, this.slider.max),
      ];
      this.slider.writeValue(newVal);
      return newVal;
    }
    return val;
  }

  private getCursorX(i: number) {
    return parseFloat(this.cursorElements?.[i].style.left.replace('%', ''));
  }
}

