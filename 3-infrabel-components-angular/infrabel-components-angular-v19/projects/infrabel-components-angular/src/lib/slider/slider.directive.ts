import {
  AfterViewInit,
  Directive,
  EventEmitter,
  HostBinding,
  Inject,
  Input,
  Output,
  Renderer2,
  input,
} from '@angular/core';
import { Slider } from 'primeng/slider';
import { InfUtils } from '../inf-utils';
import { filter, fromEvent, take } from 'rxjs';
import { DOCUMENT } from '@angular/common';

/**
 * Represents a directive for a slider component.
 * This directive is used to enhance the behavior and appearance of the `<p-slider />`.
 */
@Directive({
  selector: '[infSlider]',
  standalone: true,
})
export class SliderDirective implements AfterViewInit {
  /**
   * The unit to be displayed alongside the slider value.
   */
  @Input() unit = '';
  /**
   * The step value for the slider.
   */
  @Input() step: number;
  /**
   * The minimum value for the slider.
   */
  @Input() min: number;
  /**
   * The maximum value for the slider.
   */
  @Input() max: number;
  /**
   * Indicates whether the slider is a range slider or not.
   * If set to `true`, the slider will allow selecting a range of values.
   * If set to `false` (default), the slider will allow selecting a single value.
   */
  @Input() range: boolean;
  /**
   * The unique identifier for the HTML input element associated with the slider.
   */
  @Input() inputId: string;
  /**
   * The label for the HTML input element associated with the slider.
   */
  @Input() label: string;

  /**
   * Indicates whether the slider should have the 'w-full' class.
   */
  @HostBinding('class.w-full') sliderClass = true;
  /**
   * Event emitter for inverse numbers.
   */
  @Output() onInverseNumbers: EventEmitter<any> = new EventEmitter();
  /**
   * Event emitter that is triggered when the number is too small.
   * @event onNumberTooSmall
   * @type {EventEmitter<any>}
   */
  @Output() onNumberTooSmall: EventEmitter<any> = new EventEmitter();
  /**
   * Event emitter for when the number is too high.
   *
   * @event onNumberTooHigh
   * @type {EventEmitter<any>}
   */
  @Output() onNumberTooHigh: EventEmitter<any> = new EventEmitter();
  /**
   * Event emitter for handling wrong characters in the slider.
   */
  @Output() onWrongCharacters: EventEmitter<any> = new EventEmitter();

  /**
   * Determines whether to display step labels on the slider
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <p-slider
   *  [infSlider]="value0"
   *  displayStepLabels
   * />
   * ```
   */
  displayStepLabels = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether the input element associated with the slider should be hidden.
   * @remarks
   * The `hideInput` property is used in the slider directive to control the visibility of the input element.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <p-slider
   *  [infSlider]="value0"
   *  hideInput
   * />
   * ```
   */
  hideInput = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Determines whether the tooltip(s) should be shown or not.
   *
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <p-slider
   *  [infSlider]="value0"
   *  showTooltip
   * />
   * ```
   */
  showTooltip = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });

  private _value: number | number[];
  private _disabled = false;
  private tooltips: HTMLDivElement[] = [];
  private input: HTMLInputElement;
  private destroy$ = InfUtils.destroy();
  private isInitialized = false;
  private regexp =
    this.unit === '€'
      ? new RegExp(`^${this.unit}? ?-?\\d+$`)
      : new RegExp(`^-?\\d+${this.unit}?$`);
  private cursorElements: HTMLSpanElement[];
  private prevInputValue = '';
  private prevValue: number | number[];
  private prevSteppedValue: number | number[];

  constructor(
    private slider: Slider,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  /**
   * Gets the current value of the slider.
   * @returns The current value of the slider.
   */
  get value() {
    return this._value;
  }

  /**
   * Gets the disabled state of the slider.
   * @returns {boolean} The disabled state of the slider.
   */
  get disabled() {
    return this._disabled;
  }

  /**
   * Sets the value of the slider.
   */
  @Input('infSlider') set value(val: number | number[]) {
    this._value = this.range ? this.getGappedValue(this.slider.values) : val;
    if (this.isInitialized) {
      this.updateInputValue();
    }
    this.updateTooltipsValues();
  }
  /**
   * Sets the slider as disabled.
   */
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
      ? `^-?\\d+ ?- ?-?\\d+${this.unit}?$`
      : `^-?\\d+${this.unit}?$`;

    if (this.unit.includes('€')) this.unit = this.unit.replace(' ', '');
    if (this.unit === '€') {
      regexp = regexp
        .replace(`${this.unit}?`, '')
        .replace('^', `^${this.unit}? ?`);
    }

    this.regexp = new RegExp(regexp);
    if (!this.hideInput()) {
      this.createInput();
    }
    this.setSteps();
    this.updateInputValue();
    this.createTooltips();
  }

  /**
   * Creates tooltips for the slider handles.
   *
   * @private
   * @returns {void}
   */
  private createTooltips(): void {
    const valueArray = this.range ? [this.slider.min, this.slider.max] : [0];

    const cursorElements = Array.from(
      this.slider.el.nativeElement.querySelectorAll('.p-slider-handle'),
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
      this.attachEvents(cursorElement);

      if (this.showTooltip()) {
        this.createTooltipForCursor(cursorElement);
      }
    }
  }

  /**
   * Sets the steps for the slider.
   * If a step value is provided, it calculates the number of steps based on the maximum value and the step value.
   * It creates the necessary HTML elements for the steps and appends them to the slider element.
   */
  private setSteps(): void {
    let val = 2;

    if (typeof this.step === 'number') {
      val = this.step ? this.max / this.step + 1 : 2;
    }

    const steps = this.renderer.createElement('div');
    this.renderer.addClass(steps, 'p-slider-steps');

    for (let i = 0; i < val; i++) {
      const step = this.renderer.createElement('span');
      this.renderer.addClass(step, 'step');

      if (i === 0 || i === val - 1 || this.displayStepLabels()) {
        const stepText = this.renderer.createElement('span');
        stepText.innerText = (i * (this.slider.max / (val - 1))).toString();
        this.renderer.appendChild(step, stepText);
      }

      this.renderer.appendChild(steps, step);
    }
    this.renderer.appendChild(this.slider.el.nativeElement, steps);
  }

  /**
   * Attaches events to the cursor element.
   *
   * @param cursorElement - The HTML element representing the cursor.
   */
  private attachEvents(cursorElement: HTMLElement) {
    // fix primeNG impossible blur
    fromEvent(cursorElement, 'keydown')
      .pipe(this.destroy$())
      .subscribe((e: KeyboardEvent) => {
        if (e.key === 'Tab' || e.key === 'Escape') cursorElement.blur();
      });
    this.attachSingleEvent(cursorElement, 'mousedown', 'mouseup');
    this.attachSingleEvent(cursorElement, 'touchstart', 'touchend');
  }

  /**
   * Attaches a single event to the cursor element.
   *
   * @param cursorElement - The HTML element representing the cursor.
   * @param startEvent - The event to listen for when the dragging starts.
   * @param endEvent - The event to listen for when the dragging ends.
   */
  private attachSingleEvent(
    cursorElement: HTMLElement,
    startEvent: string,
    endEvent: string,
  ) {
    fromEvent(cursorElement, startEvent)
      .pipe(take(1), this.destroy$())
      .subscribe(() => {
        this.renderer.addClass(cursorElement, '--dragging');
        fromEvent(this.document.defaultView, endEvent)
          .pipe(take(1), this.destroy$())
          .subscribe(() => {
            this.renderer.removeClass(cursorElement, '--dragging');
            this.attachEvents(cursorElement);
          });
      });
  }

  /**
   * Creates a tooltip for the cursor.
   *
   * @param span - The element to which the tooltip will be appended.
   */
  private createTooltipForCursor(span: Element): void {
    const tooltipsDiv = this.renderer.createElement('div');
    this.renderer.addClass(tooltipsDiv, 'tooltip-slider');
    this.renderer.addClass(tooltipsDiv, 'hidden');
    this.renderer.setAttribute(tooltipsDiv, 'role', 'tooltips');
    this.renderer.appendChild(span, tooltipsDiv);
    this.tooltips.push(tooltipsDiv);
  }

  /**
   * Updates the values of the tooltips based on the current slider state.
   * If the slider is in range mode and the first cursor is positioned after the second cursor,
   * the order of the cursor elements and tooltips will be reversed.
   */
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

  /**
   * Updates the input value based on the current value and unit.
   * @param keepMinus - Whether to keep the minus sign for negative values. Default is false.
   */
  private updateInputValue(keepMinus = false) {
    if (!this.input) return;
    let value;
    if (typeof this._value === 'undefined') {
      value = `0${this.unit}`;
    }
    if (typeof this._value === 'number') {
      value = `${this.getSingleValueAsString(this._value, keepMinus)}${
        this.unit
      }`;
    } else {
      value =
        this._value
          .map((x) => this.getSingleValueAsString(x, keepMinus))
          .join(' - ') + this.unit;
    }
    if (this.unit === '€') {
      value = `${this.unit} ${value.replace(this.unit, '')}`;
    }
    this.input.value = value;
  }

  /**
   * Converts a single value to a string representation.
   *
   * @param value - The value to convert.
   * @param keepMinus - Whether to keep the minus sign for negative zero values. Default is false.
   * @returns The string representation of the value.
   */
  private getSingleValueAsString(value: number, keepMinus = false) {
    let stringValue = '';
    if (keepMinus && Object.is(value, -0)) {
      stringValue = `-${value.toString()}`;
    } else {
      stringValue = `${value.toString()}`;
    }
    return stringValue;
  }

  /**
   * Creates the input element for the slider directive.
   * @private
   */
  private createInput() {
    const div = <HTMLLabelElement>this.renderer.createElement('div');
    this.renderer.addClass(div, 'flex-align-center');
    this.renderer.addClass(div, 'gap-l');
    const label = <HTMLLabelElement>this.renderer.createElement('label');
    label.innerText = this.label;
    label.style.flexGrow = '1';
    this.renderer.setAttribute(label, 'for', this.inputId);

    this.input = this.renderer.createElement('input');
    this.input.style.width = '15rem';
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

  /**
   * Sets the input number attributes for the slider directive.
   */
  private setInputNumber() {
    this.renderer.setAttribute(this.input, 'inputmode', 'decimal');
    this.renderer.addClass(this.input, 'p-inputnumber-input');
  }

  /**
   * Attaches events to the input of the slider directive.
   * This method listens for keyboard events such as keydown, keyup, and blur,
   * and performs the necessary actions based on the event type.
   */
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

    // Events can be different for single non stepped sliders
    fromEvent(this.input, 'keyup')
      .pipe(this.destroy$())
      .subscribe(() =>
        !this.step && !this.range
          ? this.handleInputValueChange()
          : this.handleWrongCharacters(),
      );
    fromEvent(this.input, 'blur')
      .pipe(this.destroy$())
      .subscribe(() =>
        !this.step && !this.range
          ? this.updateValues()
          : this.handleInputValueChange(),
      );
  }

  /**
   * Retrieves the value from the input element.
   * If the slider is a range slider, it returns an array of values.
   * If the slider is a single value slider, it returns a single value.
   * @returns The value(s) from the input element.
   */
  private getValueFromInput() {
    return this.range
      ? this.input.value.split(' - ').map((val) => this.getRawNumberValue(val))
      : this.getRawNumberValue(this.input.value);
  }

  /**
   * Handles wrong characters in the input value.
   * This method checks if the input value contains any wrong characters based on a regular expression.
   * If the input value contains wrong characters, it reverts the value to the previous input value and emits the `onWrongCharacters` event.
   * @returns {boolean} Returns `true` if the input value contains wrong characters, otherwise `false`.
   */
  private handleWrongCharacters() {
    this.handleZeroValues();
    if (!this.regexp.test(this.input.value)) {
      this.input.value = this.prevInputValue;
      this.onWrongCharacters.emit();
      return true;
    }
    return false;
  }
  /**
   * Handles zero values in the slider.
   */
  private handleZeroValues() {
    const rawValue = this.getValueFromInput();
    let formatToZero = false;

    if (Object.is(rawValue, 0)) {
      this._value = rawValue;
      formatToZero = true;
    }
    if (typeof rawValue !== 'number' && rawValue.some((x) => Object.is(x, 0))) {
      if (rawValue.length < 2) rawValue.push(this.max);
      if (rawValue[1] <= rawValue[0]) rawValue[1] = this.max;
      this._value = rawValue;
      formatToZero = true;
    }
    if (formatToZero) {
      this.updateValues(!this.range);
    }
  }

  /**
   * Updates the values of the slider.
   *
   * @param keepMinus - A boolean indicating whether to keep the minus sign in the input value.
   */
  private updateValues(keepMinus = false) {
    this.updateInputValue(keepMinus);
    this.prevInputValue = this.input.value;
    this.prevValue = this._value;
    this.slider.writeValue(this._value);
    this.updateTooltipsValues();
  }

  /**
   * Handles the change of the input value.
   * If there are wrong characters, it returns early.
   * Updates the value and updates the values if it's not a range slider.
   */
  private handleInputValueChange() {
    if (this.handleWrongCharacters()) return;
    this._value = this.getNewValue();
    this.updateValues(!this.range);
  }

  /**
   * Retrieves the new value for the slider.
   * @returns The new value for the slider.
   */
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

  /**
   * Handles out-of-range values for the slider.
   * If the value is below the minimum, it sets the value to the minimum and emits an event.
   * If the value is above the maximum, it sets the value to the maximum and emits an event.
   * If the slider is a range slider, it adjusts the value to fit within the gap.
   * @param value - The value or values to be checked and adjusted.
   * @returns The adjusted value or values.
   */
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
    if (this.range) {
      value = this.getGappedValue(<number[]>value);
    }
    return value;
  }

  /**
   * Calculates the gap value for the slider.
   * The gap value is determined by the step size or the width of the slider handle element.
   * @returns The calculated gap value.
   */
  private getGap() {
    const handleElement = this.slider.el.nativeElement.querySelector(
      '.p-slider-handle',
    ) as HTMLDivElement;
    return this.step || handleElement.offsetWidth * 1.5;
  }

  /**
   * Removes the unit from the given value and returns the parsed number value.
   * If the value is empty or "-", it returns 0.
   * @param val The value from which to remove the unit.
   * @returns The parsed number value.
   */
  private getRawNumberValue(val: string) {
    val = val.replace(new RegExp(`[ +]?${this.unit}[ +]?`), '');
    if (!val || val === '-') val = '0';
    return parseFloat(val);
  }

  /**
   * Returns the stepped value based on the given value and step size.
   * @param value - The value to be stepped.
   * @returns The stepped value.
   */
  private getSteppedValue(value: number) {
    const modulo = value % this.step;
    const ratio = modulo / this.step;
    value = value - modulo;
    if (ratio >= 0.5) {
      value = value + this.step;
    }
    return value;
  }

  /**
   * Calculates the gapped value based on the given input value.
   * If the gap between the two values is less than the defined gap,
   * it adjusts the values accordingly and returns the new value.
   * If the gap is greater than or equal to the defined gap, it returns the original value.
   *
   * @param val - The input value as an array of numbers.
   * @returns The gapped value as an array of numbers.
   */
  private getGappedValue(val: number[]) {
    const gap = this.getGap();
    if (val[1] - val[0] < gap) {
      let minVal = val[0];
      let maxVal = val[1];

      if (this.slider.handleIndex === 0) {
        maxVal = val[1];
        minVal = Math.max(maxVal - gap, this.slider.min);
      }

      if (this.slider.handleIndex === 1) {
        minVal = val[0];
        maxVal = Math.min(minVal + gap, this.slider.max);
      }

      const newVal = [minVal, maxVal];

      this.slider.writeValue(newVal);
      return newVal;
    }
    return val;
  }

  /**
   * Returns the X position of the cursor element at the specified index.
   *
   * @param i - The index of the cursor element.
   * @returns The X position of the cursor element.
   */
  private getCursorX(i: number) {
    return parseFloat(this.cursorElements?.[i].style.left.replace('%', ''));
  }
}

