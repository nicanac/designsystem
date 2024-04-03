// FormElementWrapper => InputWrapper

import { CommonModule, DOCUMENT } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  Inject,
  Input,
  Renderer2,
  TemplateRef,
} from '@angular/core';
import { Form, FormControl } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { TooltipDirective } from '../tooltip/tooltip.directive';

export class FormElementWrapperModule {}

@Component({
  selector: 'inf-form-element-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    TooltipModule,
    TooltipDirective,
    TranslateModule,
  ],
  templateUrl: './form-element-wrapper.component.html',
  styleUrl: './form-element-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush, // greatly improve the performance
})
export class FormElementWrapperComponent implements AfterContentInit {
  @Input() labelText?: string;
  @Input() required = true;
  @Input() tooltipText?: string;
  @Input() descriptionRight?: boolean;
  @Input() descriptionText?: string;
  @Input() successText?: string;
  @Input() errorText?: string;
  @Input() ngForm?: Form;
  @Input() formControl?: FormControl;

  @ContentChild('descriptionContent')
  descriptionContent?: TemplateRef<any>;
  @ContentChild('successContent') successContent?: TemplateRef<any>;
  @ContentChild('errorContent') errorContent?: TemplateRef<any>;

  ariaDescribedby?: string;
  private _labelFor: string;
  private _isValid: boolean;

  constructor(
    @Inject(DOCUMENT) private doc: Document,
    private renderer: Renderer2,
  ) {}

  get labelFor() {
    return this._labelFor;
  }
  get isValid() {
    return this._isValid;
  }

  @Input({ required: true }) set labelFor(val: string) {
    this._labelFor = val;
    this.ariaDescribedby = `${this._labelFor}-described-by`;
  }
  @Input() set isValid(val: boolean) {
    this._isValid = val;
    if (this.ngForm || this.formControl || !this._labelFor) return;
    const inputElement = this.doc.getElementById(this._labelFor);
    if (!inputElement) return;
    this.renderer.addClass(inputElement, val ? 'ng-valid' : 'ng-invalid');
    this.renderer.removeClass(inputElement, val ? 'ng-invalid' : 'ng-valid');
  }

  showDescribedBy(): boolean {
    const describedByContent = [
      this.descriptionContent,
      this.descriptionText,
      this.errorText,
      this.errorContent,
      this.successText,
      this.successContent,
    ];
    return describedByContent.some((content) => !!content);
  }

  ngAfterContentInit(): void {
    const inputElement = this.doc.querySelector(`#${this._labelFor}`);
    if (!inputElement) return;

    this.renderer.setAttribute(
      inputElement,
      'aria-describedby',
      this.ariaDescribedby,
    );
  }
}
