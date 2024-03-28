import { CommonModule } from '@angular/common';
import { Component, ContentChild, Input, TemplateRef } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

export class FormElementWrapperModule { }

@Component({
  selector: 'inf-form-element-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    TooltipModule
  ],
  templateUrl: './form-element-wrapper.component.html',
  styleUrl: './form-element-wrapper.component.scss'
})
export class FormElementWrapperComponent {
  @Input() labelText?: string;
  @Input() labelFor?: string;
  @Input() ariaDescribedby?: string;
  @Input() required = true;
  @Input() tooltipText?: string;
  @Input() descriptionRightText?: string;
  @Input() descriptionLeftText?: string;
  @Input() successText?: string;
  @Input() errorText?: string;
  @Input() errorHidden?: boolean;

  @ContentChild('descriptionRightContent') descriptionRightContent?: TemplateRef<any>;
  @ContentChild('descriptionLeftContent') descriptionLeftContent?: TemplateRef<any>;
  @ContentChild('successContent') successContent?: TemplateRef<any>;
  @ContentChild('errorContent') errorContent?: TemplateRef<any>;

}
