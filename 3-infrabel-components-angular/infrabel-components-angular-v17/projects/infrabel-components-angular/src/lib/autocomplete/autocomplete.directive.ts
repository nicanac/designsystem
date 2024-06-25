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

@Directive({
  selector: '[infAutocomplete]',
  standalone: true,
})
export class AutocompleteDirective implements AfterContentInit {
  @Input('infAutocomplete') dataToFilter: string[];
  @Input() suggestions: any;
  private externalComponent: ComponentRef<ExternalComponent>;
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

  search(event: AutoCompleteCompleteEvent) {
    const query = event.query.toLowerCase();
    this.externalComponent.instance.acValue = query;
    this.host.suggestions = this.dataToFilter.filter((option) =>
      option.toLocaleLowerCase().includes(query),
    );
  }
  ngAfterContentInit() {
    this.host.itemTemplate = this.externalComponent.instance.itemTemplate;
  }
}
