import { Directive, TemplateRef, input, model, output } from '@angular/core';
import { FilterMatchMode } from 'primeng/api';

@Directive({
  selector: '[infFilterField]',
  standalone: true,
})
export class FilterDirective {
  infFilterField = input<string>();

  globalValueChanged = output<any>();

  matchMode = input<string>(FilterMatchMode.CONTAINS);

  filterLabel = input.required<string>();

  value = model(undefined);

  constructor(public templateRef: TemplateRef<any>) { }

  public filterValueChanged: any = (value: any) => {
    this.value.set(value);
  };

  public globalFilterValueChanged: any = (value: any) => {
    this.value.set(value);
    this.globalValueChanged.emit(value);
  };

  public setValue(value: any) {
    this.value.set(value);
  }
  public reset() {
    this.value.set(undefined);
  }
}

