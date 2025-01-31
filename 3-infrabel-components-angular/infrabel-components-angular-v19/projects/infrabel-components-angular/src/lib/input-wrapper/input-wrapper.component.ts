import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostBinding,
  Renderer2,
  TemplateRef,
  computed,
  contentChild,
  contentChildren,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { TranslocoDirective } from '@jsverse/transloco';
import { FormControlName, NgModel } from '@angular/forms';
import { fromEvent, Subscription } from 'rxjs';
import { Dropdown } from 'primeng/dropdown';
import { RadioButton } from 'primeng/radiobutton';
import { Checkbox } from 'primeng/checkbox';
import { FirstCapPipe } from '../pipes/first-cap.pipe';
import { CalendarComponent } from '../calendar/calendar.component';
import { InfUtils } from '../inf-utils';

/**
 * Represents the InputWrapperComponent class.
 * This component is responsible for wrapping input elements and providing additional functionality such as validation, tooltips, and error/success messages.
 */
@Component({
  selector: 'inf-input-wrapper',
  standalone: true,
  imports: [
    NgClass,
    NgTemplateOutlet,
    ButtonDirective,
    TooltipModule,
    FirstCapPipe,
    TranslocoDirective,
  ],
  templateUrl: './input-wrapper.component.html',
  styleUrl: './input-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputWrapperComponent {
  /**
   * The CSS class name applied to the input wrapper component.
   */
  @HostBinding('class')
  className = 'input-wrapper';
  destroy$ = InfUtils.destroy();
  cal = contentChild<CalendarComponent>('cal');
  radio = contentChildren<RadioButton>('radio');
  checkbox = contentChildren<Checkbox>('checkbox');
  dd = contentChild<Dropdown>('dd');

  /**
   * Should be used when you want to define a custom "valid" param which is different from the one of the wrapped input, for example when there is no form. Other Examples in radiobutton page, checkbox 3 state page, checkbox page  or no form demo component
   * @type {boolean}
   */
  isCustomValid = input<boolean>(undefined);
  /**
   * Should be used when you want to define a custom "valid" param which is different from the one of the wrapped input, for example when there is no form. Other Examples in radiobutton page, checkbox 3 state page, checkbox page  or no form demo component
   * @type {boolean}
   */
  isCustomDirty = input<boolean>(undefined);
  /**
   * The if of the input element, needed in order to link it with the label.
   */
  labelFor = input<string>();
  /**
   * The text for the input label
   */
  labelText = input<string>(undefined);
  /**
   * The text to be displayed as a tooltip for the input.
   */
  tooltipText = input<string>(undefined);
  /**
   * The position of the tooltip.
   * @remarks
   * This property determines the position of the tooltip relative to the input element.
   * The available options are 'top', 'right', 'bottom', and 'left'.
   * The default value is 'right'.
   */
  tooltipPosition = input<string>('right');
  /**
   * A simple description text that will be wrapped into a <p> tag.
   *
   */
  descriptionText = input<string>(undefined);

  /**
   * The content child representing the description template.
   */
  descriptionContent = contentChild<TemplateRef<any>>('descriptionContent');
  /**
   * A simple success text that will be wrapped into a <p> tag and set after a green icon.
   *
   */
  successText = input<string>(undefined);
  /**
   * A template for a more complex success content that will be displayed directly after a green icon.
   *
   */
  successContent = contentChild<TemplateRef<any>>('successContent');
  /**
   * A simple error text that will be wrapped into a <p> tag and set after a red icon.
   *
   */
  errorText = input<string>(undefined);
  /**
   * A template for a more complex error content that will be displayed directly after a red icon.
   *
   */
  errorContent = contentChild<TemplateRef<any>>('errorContent');
  /**
   * The descriptionRight is a boolean that determines if the description is on the right (default = false). Just set "descriptionRight" as an attribute when needed, no need to add ="true"
   */
  descriptionRight = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * The optional is a boolean that determines if the field is optional (default = false). Just set "optional" as an attribute when needed, no need to add ="true"
   */
  optional = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * Represents the reactive form control associated with the input wrapper component.
   */
  inputReactive = contentChild<FormControlName>(FormControlName);
  /**
   * Represents the template driven form control associated with the input wrapper component.
   */
  inputModel = contentChild<NgModel>(NgModel);
  /**
   * The ARIA describedby attribute for the input wrapper component.
   * It is a computed property that returns the value of `${this.labelFor()}-described-by`.
   */
  ariaDescribedby = computed(() => `${this.labelFor()}-described-by`);
  /**
   * Determines whether the describedBy section should be shown or not.
   * The describedBy section is shown if any of the following conditions are met:
   * - There is a description content
   * - There is a description text
   * - There is an error text
   * - There is an error content
   * - There is a success text
   * - There is a success content
   */
  showDescribedBy = computed(
    () =>
      !!this.descriptionContent() ||
      !!this.descriptionText() ||
      !!this.errorText() ||
      !!this.errorContent() ||
      !!this.successText() ||
      !!this.successContent(),
  );
  /**
   * default 'valid', when there is no 'isCustomValid' input. Determined by the wrapped input contentChild
   */
  isInputValid = signal(undefined);
  /**
   * default 'dirty', when there is no 'isCustomValid' input. Determined by the wrapped input contentChild
   */
  isInputDirty = signal(undefined);

  /**
   * The element ref.
   */
  protected el = inject(ElementRef);

  /**
   * The renderer used for manipulating the DOM.
   */
  protected renderer = inject(Renderer2);
  /**
   * Reference to the Document object.
   */
  protected doc = inject<Document>(DOCUMENT);
  /**
   * The reference to the input element.
   */
  protected inputEls: HTMLElement[];
  /**
   * Represents a subscription to an observable.
   */
  protected subscription: Subscription;
  /**
   * Indicates whether the ARIA attributes have been set.
   */
  protected isAriaSet = false;
  /** Add effects for component initialization: subscribe to input value changes, switch input classes, set aria-describedby */
  constructor() {
    effect(() => {
      const cal = this.cal();
      if (!cal) return;
      cal.formControl.statusChanges.pipe(this.destroy$()).subscribe(() => {
        this.isInputValid.set(cal.formControl.valid);
      });
      cal.onClose.pipe(this.destroy$()).subscribe(() => {
        this.isInputDirty.set(true);
      });
    });

    effect(() => {
      const dd = this.dd();
      if (!dd) return;
      this.dd()
        .onHide.pipe(this.destroy$())
        .subscribe(() => {
          this.isInputDirty.set(true);
        });
    });
    effect(() => {
      const inputField = this.inputReactive() || this.inputModel();
      if (!inputField) return undefined;
      if (this.subscription) this.subscription.unsubscribe();
      this.subscription = inputField.valueChanges
        .pipe(this.destroy$())
        .subscribe(() => {
          if (typeof this.isCustomValid() === 'undefined')
            this.isInputValid.set(inputField.valid);
          if (typeof this.isCustomDirty() === 'undefined')
            this.isInputDirty.set(inputField.dirty);
        });
    });

    effect(() => {
      const isDirty = this.isCustomDirty();
      if (typeof isDirty === 'undefined') return;
      this.switchInputClasses(isDirty, 'ng-dirty', 'ng-pristine');
    });
    effect(() => {
      const isValid = this.isCustomValid();
      if (typeof isValid === 'undefined') return;
      this.switchInputClasses(isValid, 'ng-valid', 'ng-invalid');
    });
    effect(() => {
      this.setAriaDescribedby();
    });
  }
  /**
   * Determines whether the 'input-wrapper--error' class should be applied to the host element.
   * The 'input-wrapper--error' class is applied when either the custom control or the input control is dirty and invalid.
   *
   * @returns {boolean} True if the 'input-wrapper--error' class should be applied, false otherwise.
   */
  @HostBinding('class.input-wrapper--error') get classErrorName() {
    return (
      (this.isCustomDirty() || this.isInputDirty()) &&
      (!this.isCustomValid() || !this.isInputValid())
    );
  }

  /**
   * Sets the aria-describedby attribute for the input element.
   * This method is responsible for setting the aria-describedby attribute
   * on the input element based on the provided conditions.
   * If the showDescribedBy method returns false or if the aria-describedby
   * attribute is already set, this method will return early.
   * Otherwise, it will set the aria-describedby attribute on the input element
   * and subscribe to the blur event to update the isInputDirty flag.
   */
  protected setAriaDescribedby() {
    if (!this.showDescribedBy() || this.isAriaSet) return;
    setTimeout(() => {
      const inputEl = this.doc.getElementById(this.labelFor());
      this.inputEls = inputEl ? [inputEl] : null;
      const ariaDescribedby = this.ariaDescribedby();
      if (!this.inputEls && (this.radio() || this.checkbox())) {
        const elementsList = this.radio() ?? this.checkbox();
        this.inputEls = elementsList.map((r) => r.inputViewChild.nativeElement);
      }

      if (!this.inputEls || !ariaDescribedby) return;

      this.inputEls.forEach((element) => {
        this.renderer.setAttribute(
          element,
          'aria-describedby',
          ariaDescribedby,
        );
        if (!this.cal()) {
          fromEvent(element, 'blur')
            .pipe(this.destroy$())
            .subscribe(() => {
              this.isInputDirty.set(true);
            });
        }
      });
    }, 150);
    this.isAriaSet = true;
  }

  /**
   * Switches the input classes based on the provided predicate.
   * Adds the `toAdd` class and removes the `toRemove` class if the predicate is true,
   * otherwise adds the `toRemove` class and removes the `toAdd` class.
   *
   * @param predicate - The condition to determine which classes to add or remove.
   * @param toAdd - The class to add if the predicate is true.
   * @param toRemove - The class to remove if the predicate is true.
   */
  private switchInputClasses(
    predicate: boolean,
    toAdd: string,
    toRemove: string,
  ) {
    if (!this.inputEls || !this.inputEls.length) return;
    this.inputEls.forEach((element) => {
      this.renderer.addClass(element, predicate ? toAdd : toRemove);
      this.renderer.removeClass(element, predicate ? toRemove : toAdd);
    });
  }
}

