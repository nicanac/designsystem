import { Directive, Input, TemplateRef } from '@angular/core';
/**
 * Directive for handling custom templates in the error page component.
 * It allows developers to define different templates for different error status codes.
 *
 * @example
 * <ng-template infTemplate="404">
 *   <div>
 *     <h1>Page Not Found</h1>
 *     <p>The requested page could not be found.</p>
 *   </div>
 * </ng-template>
 *
 * @usageNotes
 * This directive should be used within the `InfErrorPageComponent` template and Action menu (for itemSwitch).
 * The `infTemplate` attribute specifies the error status code for which the template should be used.
 * If no template is found for a specific status code, the last template defined will be used.
 */
@Directive({
  selector: '[infTemplate]',
  standalone: true,
})
export class InfTemplateDirective {
  /**
   * The error status code for which the template should be used.
   */
  @Input() type: string | undefined;
  /**
   * The template reference for the custom error page content.
   */
  @Input() infTemplate?: string;
  /**
   * Constructor that injects the TemplateRef.
   *
   * @param template - The TemplateRef to be used by the directive.
   */
  constructor(public template: TemplateRef<any>) {}
  /**
   * Returns the name of the template.
   *
   * @returns The name of the template.
   */
  getType(): string {
    return this.infTemplate;
  }
}
