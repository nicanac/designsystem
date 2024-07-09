import { DOCUMENT, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  Renderer2,
  TemplateRef,
  computed,
  contentChild,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { FirstCapPipe } from '../pipes/first-cap.pipe';
import { TranslocoDirective } from '@jsverse/transloco';
import { InfUtils } from '../inf-utils';
import { FormControlName, NgModel } from '@angular/forms';
import { fromEvent, Subscription, take } from 'rxjs';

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
  @HostBinding('class')
  className = 'input-wrapper';
  destroy$ = InfUtils.destroy();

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
  inputReactive = contentChild<FormControlName>(FormControlName);
  inputModel = contentChild<NgModel>(NgModel);
  ariaDescribedby = computed(() => `${this.labelFor()}-described-by`);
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

  private renderer = inject(Renderer2);
  private doc = inject<Document>(DOCUMENT);
  private inputEl: HTMLElement;
  private subscription: Subscription;
  private isAriaSet = false;

  constructor() {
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
  @HostBinding('class.input-wrapper--error') get classErrorName() {
    return (
      (this.isCustomDirty() || this.isInputDirty()) &&
      (!this.isCustomValid() || !this.isInputValid())
    );
  }

  private switchInputClasses(
    predicate: boolean,
    toAdd: string,
    toRemove: string,
  ) {
    if (!this.inputEl) return;
    this.renderer.addClass(this.inputEl, predicate ? toAdd : toRemove);
    this.renderer.removeClass(this.inputEl, predicate ? toRemove : toAdd);
  }

  private setAriaDescribedby() {
    if (!this.showDescribedBy() || this.isAriaSet) return;
    setTimeout(() => {
      this.inputEl = this.doc.getElementById(this.labelFor());
      const ariaDescribedby = this.ariaDescribedby();
      if (!this.inputEl || !ariaDescribedby) return;

      this.renderer.setAttribute(
        this.inputEl,
        'aria-describedby',
        ariaDescribedby,
      );
      fromEvent(this.inputEl, 'blur')
        .pipe(take(1), this.destroy$())
        .subscribe(() => {
          this.isInputDirty.set(true);
        });
    }, 150);
    this.isAriaSet = true;
  }
}

