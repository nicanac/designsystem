import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal,
} from '@angular/core';
import { Table, TableService } from 'primeng/table';
import { InfUtils } from '../inf-utils';
import { DomHandler } from 'primeng/dom';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents a table tristate checkbox component for bulk actions.
 */
@Component({
  selector: 'inf-table-tristate-checkbox',
  standalone: true,
  imports: [NgClass, TranslocoDirective],
  templateUrl: './table-tristate-checkbox.component.html',
  styleUrl: './table-tristate-checkbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'p-element',
  },
})
export class TableTristateCheckboxComponent {
  /**
   * Indicates whether the table tristate checkbox is disabled.
   * If set to `true`, the checkbox will be disabled and user interaction will be prevented.
   * @defaultValue `false`
   * If true, no param is needed
   * @example
   * ```
   * <inf-table-tristate-checkbox disabled />
   * ```
   */
  disabled = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  /**
   * The ID of the checkbox.
   */
  inputId = input<string>(undefined);
  /**
   * The name of the table tristate checkbox component.
   */
  name = input<string>(undefined);
  /**
   * This property determines whether the checkbox is in a partially checked state.
   */
  partiallyChecked = signal(this.updatePartiallyChecked());
  /**
   * This property determines whether the checkbox is in a totally checked state.
   */
  totallyChecked = signal(this.updateTotallyChecked());
  /**
   * This property is used to determine the partiallyChecked and totallyChecked properties.
   */
  selectableVal: any;
  /**
   * Indicates whether the table tristate checkbox is currently focused.
   */
  focused: boolean | undefined;

  private destroy$ = InfUtils.destroy();

  constructor(
    public dt: Table,
    public tableService: TableService,
  ) {
    this.dt.tableService.valueSource$.pipe(this.destroy$()).subscribe(() => {
      this.updateValues();
    });

    this.dt.tableService.selectionSource$
      .pipe(this.destroy$())
      .subscribe(() => {
        this.updateValues();
      });
  }

  /**
   * Handles the click event for the table tristate checkbox.
   * If the checkbox is not disabled and there are selected rows in the datatable,
   * it toggles the rows with the checkbox value.
   * Finally, it clears the selection.
   *
   * @param e - The click event.
   */
  onClick(e: Event) {
    if (!this.disabled()) {
      if (this.dt.value && this.dt.value.length > 0) {
        this.dt.toggleRowsWithCheckbox(e, !this.partiallyChecked());
      }
    }

    DomHandler.clearSelection();
  }

  /**
   * Handles the focus event for the table tristate checkbox component.
   */
  onFocus() {
    this.focused = true;
  }

  /**
   * Event handler for the blur event.
   * Sets the `focused` property to `false`.
   */
  onBlur() {
    this.focused = false;
  }

  /**
   * Checks if the table tristate checkbox is disabled.
   * The checkbox is disabled if any of the following conditions are met:
   * - The `disabled` property is `true`.
   * - The `table value` property is falsy.
   * - The `length of the table value` property is falsy.
   *
   * @returns {boolean} `true` if the checkbox is disabled, `false` otherwise.
   */
  isDisabled() {
    return this.disabled() || !this.dt.value || !this.dt.value.length;
  }

  /**
   * Updates the values of the partiallyChecked and totallyChecked properties.
   */
  updateValues() {
    this.partiallyChecked.set(this.updatePartiallyChecked());
    this.totallyChecked.set(this.updateTotallyChecked());
  }

  /**
   * Updates the partially checked state of the table tristate checkbox.
   * If the table `_selectAll` property is not null, it returns the value of `_selectAll`.
   * Otherwise, it calculates the selectable values based on the table properties and returns whether the `selectableVal` and table `selection` property are not empty.
   *
   * @returns {boolean} The partially checked state of the table tristate checkbox.
   */
  updatePartiallyChecked() {
    if (this.dt._selectAll !== null) {
      return this.dt._selectAll;
    } else {
      const pData = this.dt.selectionPageOnly
        ? this.dt.dataToRender(this.dt.processedData)
        : this.dt.processedData;
      const val = this.dt.frozenValue
        ? [...this.dt.frozenValue, ...pData]
        : pData;
      this.selectableVal = this.dt.rowSelectable
        ? val.filter((data: any, index: number) =>
            this.dt.rowSelectable({ data, index }),
          )
        : val;

      return (
        InfUtils.isNotEmpty(this.selectableVal) &&
        InfUtils.isNotEmpty(this.dt.selection)
      );
    }
  }

  /**
   * Updates the state of the "totally checked" property.
   * If the "selectAll" property of the DataTable is not null, it returns that value.
   * Otherwise, it returns a boolean value indicating whether the component is partially checked
   * and all selectable values are present in the DataTable's selection.
   *
   * @returns {boolean} The updated value of the "totally checked" property.
   */
  updateTotallyChecked() {
    if (this.dt._selectAll !== null) {
      return this.dt._selectAll;
    } else {
      return (
        this.partiallyChecked() &&
        this.selectableVal.every((v: any) =>
          this.dt.selection.some((s: any) => this.dt.equals(v, s)),
        )
      );
    }
  }
}
