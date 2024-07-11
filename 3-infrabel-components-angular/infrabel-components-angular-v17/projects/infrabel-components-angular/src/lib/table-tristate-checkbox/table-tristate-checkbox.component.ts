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
  disabled = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  inputId = input<string>(undefined);
  name = input<string>(undefined);
  partiallyChecked = signal(this.updatePartiallyChecked());
  totallyChecked = signal(this.updateTotallyChecked());
  selectableVal: any;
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

  onClick(e: Event) {
    if (!this.disabled()) {
      if (this.dt.value && this.dt.value.length > 0) {
        this.dt.toggleRowsWithCheckbox(e, !this.partiallyChecked());
      }
    }

    DomHandler.clearSelection();
  }

  onFocus() {
    this.focused = true;
  }

  onBlur() {
    this.focused = false;
  }

  isDisabled() {
    return this.disabled() || !this.dt.value || !this.dt.value.length;
  }

  updateValues() {
    this.partiallyChecked.set(this.updatePartiallyChecked());
    this.totallyChecked.set(this.updateTotallyChecked());
  }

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
