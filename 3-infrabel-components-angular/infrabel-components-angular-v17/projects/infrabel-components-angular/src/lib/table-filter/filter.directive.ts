import { Directive, TemplateRef, input, model } from '@angular/core';
import { FilterMatchMode } from 'primeng/api';

@Directive({
  selector: '[infFilterField]',
  standalone: true,
})
export class FilterDirective {
  infFilterField = input<string>();

  matchMode = input<string>(FilterMatchMode.CONTAINS);

  filterLabel = input.required<string>();

  value = model(undefined);

  constructor(public templateRef: TemplateRef<any>) {}

  public filterValueChanged: any = (value: any) => {
    this.value.set(value);
  };

  public setValue( value: any) {
    this.value.set(value);
    this.valueChanged.emit(value);
  }
  public reset() {
    this.value.set(undefined);
  }
}

