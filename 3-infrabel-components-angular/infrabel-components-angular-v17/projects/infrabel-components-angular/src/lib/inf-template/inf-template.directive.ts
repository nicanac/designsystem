import { Directive, Input, TemplateRef } from '@angular/core';

@Directive({
  selector: '[infTemplate]',
  standalone: true,
})
export class InfTemplateDirective {
  @Input() type: string | undefined;

  @Input() infTemplate?: string;

  constructor(public template: TemplateRef<any>) {}

  getType(): string {
    return this.infTemplate;
  }
}
