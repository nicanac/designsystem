import {
  AfterContentInit,
  Component,
  ComponentRef,
  Directive,
  Input,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { AutoComplete, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { InfUtils } from '../inf-utils';
import { HighlightACPipe } from './highlight-ac.pipe';
/**
 * @ignore
 */
@Component({
  selector: 'any',
  standalone: true,
  template: `<ng-template
    ptemplate="item"
    let-item
    #itemTemplate
    ><span [innerHTML]="item | highlightAC: acValue"></span
  ></ng-template>`,
  imports: [HighlightACPipe],
})
class ExternalComponent {
  @ViewChild('itemTemplate')
  itemTemplate: TemplateRef<any>;
  acValue: string;
}

/**
 * AutocompleteDirective is a directive that provides autocomplete functionality to an input element.
 * It filters a list of suggestions based on user input and displays them in a dropdown.
 */
@Directive({
  selector: '[infAutocomplete]',
  standalone: true,
})
export class AutocompleteDirective implements AfterContentInit {
  /**
   * The data to filter for autocomplete suggestions.
   */
  @Input('infAutocomplete') dataToFilter: string[];

  /**
   * Suggestions to display in the autocomplete dropdown.
   */
  @Input() suggestions: any;

  /**
   * Reference to an  external component containing a template to be injected in the dropdown.
   */
  private externalComponent: ComponentRef<ExternalComponent>;

  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  constructor(
    private viewRef: ViewContainerRef,
    private host: AutoComplete,
  ) {
    this.externalComponent = this.viewRef.createComponent(ExternalComponent);
    this.host.showClear = true;
    this.host.completeMethod
      .pipe(this.destroy$())
      .subscribe((e) => this.search(e));
  }

  /**
   * Filters the data based on the user input and updates the autocomplete suggestions.
   * @param event - The AutoCompleteCompleteEvent containing the user input.
   */
  search(event: AutoCompleteCompleteEvent) {
    const query = event.query.toLowerCase();
    this.externalComponent.instance.acValue = query;
    this.host.suggestions = this.dataToFilter.filter((option) =>
      option.toLocaleLowerCase().includes(query),
    );
  }
  /**
   * Injects the external itemTemplate into the dropdown.
   */
  ngAfterContentInit() {
    this.host.itemTemplate = this.externalComponent.instance.itemTemplate;
  }
}
