import { Directive, TemplateRef, input, output, signal } from '@angular/core';
import { FilterMatchMode } from 'primeng/api';

@Directive({
  selector: '[infFilterField]',
  standalone: true,
})
export class FilterDirective {
  infFilterField = input<string>();

  valueChanged = output<any>();

  globalValueChanged = output<any>();

  matchMode = input<string>(FilterMatchMode.CONTAINS);

  filterLabel = input.required<string>();

  public value = signal(undefined);

  constructor(public templateRef: TemplateRef<any>) { }

  public filterValueChanged: any = (value: any) => {
    this.value.set(value);
    this.valueChanged.emit(value);
  };

  public globalFilterValueChanged: any = (value: any) => {
    this.value.set(value);
    this.globalValueChanged.emit(value);
  };

  public setValue(value: any) {
    this.value.set(value);
    this.valueChanged.emit(value);
  }
  public reset() {
    this.value.set(undefined);
    this.valueChanged.emit(undefined);
  }
}

