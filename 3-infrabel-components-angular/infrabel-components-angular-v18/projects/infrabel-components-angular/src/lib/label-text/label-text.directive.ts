import {
  Directive,
  ElementRef,
  Renderer2,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { InfUtils } from '../inf-utils';

/**
 * Represents a directive that adds label functionality to an element.
 *
 * @remarks
 * This directive is used to display a label for an inputswitch element and provides additional options for positioning and styling the label.
 * It also supports optional fields and associating the label with an input switch element.
 *
 * @example
 * ```html
 * <p-inputSwitch infLabelText="Username" infHasLabelRight inputId="username" />
 * ```
 */
@Directive({
  selector: '[infLabelText]',
  standalone: true,
})
export class LabelTextDirective {
  el: any;
  /**
   * The text to be displayed by the label.
   */
  infLabelText = input('');

  /**
   * Specifies whether the label should be positioned to the right of the input element.
   * If set to `true`, the label will be positioned to the right. If set to `false` or an empty string,
   * the label will not be positioned to the right.
   *
   * @remarks
   * This property is used in the `LabelTextDirective` class.
   *
   * @defaultValue `false`
   *
   */
  infHasLabelRight = input(false, {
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
   * The ID of the input switch element associated with the label.
   */
  inputId = input('');
  /**
   * Represents a signal property that returns an HTMLLabelElement.
   */
  labelTag = signal<HTMLLabelElement>(undefined);

  /**
   * The renderer used for manipulating the DOM.
   */
  private renderer = inject(Renderer2);
  /**
   * The TranslocoService instance used for translation.
   */
  private translocoService = inject(TranslocoService);
  /**
   * Reference to the host element.
   */
  private elementRef = inject(ElementRef<any>);

  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Adds effects: create a wrapper on infHasLabelRight change, add id attribute to input or textarea element, add id attribute to label
   */
  constructor() {
    this.el = this.elementRef.nativeElement;
    this.labelTag.set(<HTMLLabelElement>this.renderer.createElement('label'));
    this.translocoService.langChanges$.pipe(this.destroy$()).subscribe(() => {
      this.labelTag().innerText = this.getTotalLabel();
    });
    effect(() => {
      this.createWrapper(this.infHasLabelRight());
    });

    effect(() => {
      const labelText = this.infLabelText();
      if (!labelText) return;
      this.labelTag().innerText = this.getTotalLabel();
    });

    effect(() => {
      const inputId = this.inputId();
      const label = this.labelTag();

      if (!inputId) return;
      this.renderer.setAttribute(this.labelTag(), 'for', this.inputId());

      if (this.el.tagName === 'INPUT' || this.el.tagName === 'TEXTAREA') {
        this.renderer.setAttribute(this.el, 'id', inputId);
      }
      if (!label) return;
      this.renderer.setAttribute(this.labelTag(), 'for', inputId);
    });
  }

  /**
   * Creates a wrapper element for the label-text directive.
   *
   * @param reverse - Indicates whether the wrapper should have the --reverse class or not.
   */
  private createWrapper(reverse: boolean = false) {
    if (this.el.tagName === 'P-INPUTSWITCH') {
      const wrapper = <HTMLDivElement>this.renderer.createElement('div');
      this.renderer.addClass(wrapper, 'p-inputswitch-wrapper');
      if (reverse) this.renderer.addClass(wrapper, '--reverse');
      this.renderer.appendChild(wrapper, this.labelTag());
      this.el.parentNode.insertBefore(wrapper, this.el);
      wrapper.appendChild(this.el);
    }
  }

  /** Creates the inner text of the <label> tag */

  private getTotalLabel() {
    let labelText = this.translocoService.translate(this.infLabelText());

    if (this.optional())
      labelText += `(${this.translocoService.translate('infrabel.optional')})`;
    return labelText;
  }
}
