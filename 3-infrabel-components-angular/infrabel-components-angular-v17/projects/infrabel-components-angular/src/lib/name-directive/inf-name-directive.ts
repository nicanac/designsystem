import { Directive, TemplateRef, Input } from "@angular/core";

@Directive({
    selector: '[infTemplateName]',
    standalone: true,
  })
  export class TemplateNameDirective {
  
    constructor(public readonly template: TemplateRef<any>) { }
  
    @Input('infTemplateName') name: string | undefined;
  }