import {
  Directive,
  ElementRef,
  Renderer2,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

/**
 * Represents a directive that adds label functionality to an element.
 *
 * @remarks
 * This directive is used to display a label for an input element (usually an inputswitch, a radio button or a checkbox) and provides additional options for positioning and styling the label.
 * It also supports optional fields and associating the label with an input switch element.
 *
 * @example
 * ```html
 * <p-inputSwitch infLabelText="Username" infHasLabelRight="true" inputId="username" />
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
   * Represents a computed property that returns an HTMLLabelElement.
   */
  label = computed<HTMLLabelElement>(() => {
    const labelText = this.infLabelText();

    const label = <HTMLLabelElement>this.renderer.createElement('label');
    label.innerText = labelText;

    if (this.optional())
      label.innerText += `(${this.translocoService.translate(
        'infrabel.optional',
      )})`;
    if (this.inputId())
      this.renderer.setAttribute(label, 'for', this.inputId());
    return label;
  });

  private renderer = inject(Renderer2);
  private translocoService = inject(TranslocoService);
  private elementRef = inject(ElementRef<any>);

  constructor() {
    this.el = this.elementRef.nativeElement;

    effect(() => {
      this.createWrapper(this.infHasLabelRight());
    });
    effect(() => {
      const inputId = this.inputId();
      const label = this.label();

      if (!inputId) return;

      if (this.el.tagName === 'INPUT' || this.el.tagName === 'TEXTAREA') {
        this.renderer.setAttribute(this.el, 'id', inputId);
      }
      if (!label) return;
      this.renderer.setAttribute(this.label(), 'for', inputId);
    });
  }

  private createWrapper(reverse: boolean = false) {
    if (this.el.tagName === 'P-INPUTSWITCH') {
      const wrapper = <HTMLDivElement>this.renderer.createElement('div');
      this.renderer.addClass(wrapper, 'p-inputswitch-wrapper');
      if (reverse) this.renderer.addClass(wrapper, '--reverse');
      this.renderer.appendChild(wrapper, this.label());
      this.el.parentNode.insertBefore(wrapper, this.el);
      wrapper.appendChild(this.el);
    }
  }
}
