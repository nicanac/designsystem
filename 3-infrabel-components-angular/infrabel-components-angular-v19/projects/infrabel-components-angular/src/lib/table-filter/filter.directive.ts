import { Directive, TemplateRef, input, model, output } from '@angular/core';
import { FilterMatchMode } from 'primeng/api';

/**
 * Directive used for specifying and collecting filter fields in a table.
 */
@Directive({
  selector: '[infFilterField]',
  standalone: true,
})
export class FilterDirective {
  /**
   * The name of the data field that based on which the filter will operate.
   * This has to match exactly the name of the corresponding table data property
   */
  infFilterField = input<string>();

  /**
   * Event emitter for the global value change.
   * @type {EventEmitter<any>}
   */
  globalValueChanged = output<any>();

  /**
   * Determines how the value introduced in the filter will be matched against the data in the table column
   * You can use the predefined filter matchmodes from the primeng filterservice {@link https://primeng.org/filterservice| filterService}.
   * You can also define custom matchers as seen on the demo page or under {@link https://primeng.org/filterservice | custom constraints}
   */
  matchMode = input<string>(FilterMatchMode.CONTAINS);

  /**
   * The descriptive text that is displayed above each filter in the sidebar mode
   */
  filterLabel = input.required<string>();

  /**
   * Allows the tracking and setting of the filter value through the directive reference
   */
  value = model(undefined);

  constructor(public templateRef: TemplateRef<any>) {}

  /**
   * Callback function that is triggered when the filter value changes.
   * @param value - The new value of the filter.
   */
  public filterValueChanged: any = (value: any) => {
    this.value.set(value);
  };

  /**
   * Sets the value of the global filter and emits the `globalValueChanged` event.
   *
   * @param value - The new value of the global filter.
   */
  public globalFilterValueChanged: any = (value: any) => {
    this.value.set(value);
    this.globalValueChanged.emit(value);
  };

  /**
   * Directly modify the filter value if needed
   */
  public setValue(value: any) {
    this.value.set(value);
  }

  /**
   * Reset the filter to its initial value
   */
  public reset() {
    this.value.set(undefined);
  }
}

