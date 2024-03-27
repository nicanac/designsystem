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
import { HighlightACPipe } from '../pipes/highlight-ac.pipe';
@Component({
  selector: 'any',
  standalone: true,
  template: `<ng-template
    ptemplate="item"
    let-item
    #itemTemplate
    ><span [innerHTML]="item | highlightACPipe : acValue"></span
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
  @Input() infData: string[];
  @Input() suggestions: any;
  private _host: AutoComplete;
  private externalComponent: ComponentRef<ExternalComponent>;
  private destroy$ = InfUtils.destroy();
  constructor(private viewRef: ViewContainerRef) {}

  get host() {
    return this._host;
  }

  @Input('infAutocomplete') set host(val: AutoComplete) {
    if (!val) return;
    this._host = val;
    this._host.showClear = true;

    this.externalComponent = this.viewRef.createComponent(ExternalComponent);
    this._host.completeMethod
      .pipe(this.destroy$())
      .subscribe((e) => this.search(e));
  }

  search(event: AutoCompleteCompleteEvent) {
    const query = event.query.toLowerCase();
    this.externalComponent.instance.acValue = query;
    this.host.suggestions = this.infData.filter((option) =>
      option.toLocaleLowerCase().includes(query),
    );
  }

  ngAfterContentInit() {
    this._host.itemTemplate = this.externalComponent.instance.itemTemplate;
  }
}
