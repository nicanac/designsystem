import { CommonModule } from '@angular/common';
import { Component, ContentChildren, Directive, Input, NgModule, QueryList, TemplateRef } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

// Description right content
@Directive({
  selector: '[descriptionRightContent]'
})
export class DescriptionRightContentDirective {
  constructor(public templateRef: TemplateRef<unknown>) {}
}

// Description content
@Directive({
  selector: '[descriptionContent]'
})
export class DescriptionContentDirective {
  constructor(public templateRef: TemplateRef<unknown>) {}
}

// Success content
@Directive({
  selector: '[successContent]'
})
export class SuccessContentDirective {
  constructor(public templateRef: TemplateRef<unknown>) {}
}

// Error content
@Directive({
  selector: '[errorContent]'
})
export class ErrorContentDirective {
  constructor(public templateRef: TemplateRef<unknown>) {}
}

@NgModule({
  imports:      [  ],
  providers:    [  ],
  declarations: [ DescriptionRightContentDirective, DescriptionContentDirective, SuccessContentDirective, ErrorContentDirective ],
  exports:      [ DescriptionRightContentDirective, DescriptionContentDirective, SuccessContentDirective, ErrorContentDirective ],
  bootstrap:    [  ]
})
export class FormElementWrapperModule { }

@Component({
  selector: 'inf-form-element-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    FormElementWrapperModule,
    ButtonModule,
    TooltipModule
  ],
  templateUrl: './form-element-wrapper.component.html',
  styleUrl: './form-element-wrapper.component.scss'
})
export class FormElementWrapperComponent {
  @Input() labelText: string;
  @Input() labelFor: string;
  @Input() ariaDescribedby: string;
  @Input() required = true;
  @Input() tooltipText: string;

  @ContentChildren(DescriptionRightContentDirective) descriptionRightContent: QueryList<DescriptionRightContentDirective>;
  @ContentChildren(DescriptionContentDirective) descriptionContent: QueryList<DescriptionContentDirective>;
  @ContentChildren(SuccessContentDirective) successContent: QueryList<SuccessContentDirective>;
  @ContentChildren(ErrorContentDirective) errorContent!: QueryList<ErrorContentDirective>;

}
