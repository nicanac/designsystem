import { CommonModule } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ViewContainerRef,
  computed,
  contentChildren,
  input,
} from '@angular/core';
import { Table } from 'primeng/table';
import {
  FilterDirective,
  InfTableActionItem,
  TableFilterComponent,
  ToastComponent,
} from '../../public-api';
import { InfTableActionComponent } from '../table-action/inf-table-action.component';
import { TranslocoPipe } from '@jsverse/transloco';

/**
 * Creates the header section of a table, containing all specified table filters and bulk action menu entries.
 * The table header uses the {@link TableFilterComponent} for creating the filters  and {@link InfTableActionComponent} for creating the bulk action buttons/menu
 */
@Component({
  selector: 'inf-table-header',
  standalone: true,
  imports: [
    CommonModule,
    InfTableActionComponent,
    TableFilterComponent,
    TranslocoPipe,
  ],

  templateUrl: './table-header.component.html',
  styleUrls: ['./table-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableHeaderComponent implements AfterContentInit {
  /**
   * A toast container created dynamically, in order to facilitate the display of notifications following bulk actions executed on the table
   */
  public toastComponent: ToastComponent | undefined;

  /**
   * Collects all specified table filters, based on the templates th at use {@link FilterDirective} in the content of the header
   */
  filterDirectives = contentChildren<FilterDirective>(FilterDirective);

  /**
   * The computed property that returns the filtered directives.
   */
  outputDirectives = computed(() => this.filterDirectives());

  /**
   * Allows the specification of bluk action items that can be executed on the selected rows of hte table.
   * For the detailed description of the action items see {@link InfTableActionItem}
   */
  actions = input<InfTableActionItem[]>([]);
  /**
   * The table title
   */
  title = input<string>(undefined);
  /**
   * A required reference to the table to which the header belongs
   */
  table = input.required<Table>();

  constructor(private readonly _vcr: ViewContainerRef) {}

  /**
   * Creates a ToastComponent instance
   */
  ngAfterContentInit(): void {
    this.toastComponent = this._vcr.createComponent(ToastComponent).instance;
  }
}

