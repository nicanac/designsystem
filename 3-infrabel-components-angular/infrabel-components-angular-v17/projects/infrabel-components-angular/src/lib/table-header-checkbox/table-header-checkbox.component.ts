import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import { Table, TableService } from 'primeng/table';
import { InfUtils } from '../inf-utils';
import { TranslateModule } from '@ngx-translate/core';
import { DomHandler } from 'primeng/dom';

@Component({
  selector: 'inf-table-header-checkbox',
  standalone: true,
  imports: [NgClass, TranslateModule],
  templateUrl: './table-header-checkbox.component.html',
  styleUrl: './table-header-checkbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'p-element',
  },
})
export class TableHeaderCheckboxComponent {
  disabled = input(false, {
    transform: (value: boolean | string) =>
      typeof value === 'string' ? value === '' : value,
  });
  inputId = input<string>(undefined);
  name = input<string>(undefined);
  partiallyChecked = signal(this.updatePartiallyChecked());
  totallyChecked = computed(() => {
    const partiallyChecked = this.partiallyChecked();
    return (
      partiallyChecked &&
      this.selectableVal.every((v: any) =>
        this.dt.selection.some((s: any) => this.dt.equals(v, s)),
      )
    );
  });
  selectableVal: any;
  focused: boolean | undefined;

  private destroy$ = InfUtils.destroy();

  constructor(
    public dt: Table,
    public tableService: TableService,
  ) {
    this.dt.tableService.valueSource$.pipe(this.destroy$()).subscribe(() => {
      this.partiallyChecked.set(this.updatePartiallyChecked());
    });

    this.dt.tableService.selectionSource$
      .pipe(this.destroy$())
      .subscribe(() => {
        this.partiallyChecked.set(this.updatePartiallyChecked());
      });
  }

  onClick(event: Event) {
    if (!this.disabled()) {
      if (this.dt.value && this.dt.value.length > 0) {
        this.dt.toggleRowsWithCheckbox(event, !this.partiallyChecked());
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
}
