import { CommonModule } from "@angular/common";
import { AfterContentInit, ChangeDetectionStrategy, Component, ViewContainerRef, computed, contentChildren, input } from "@angular/core";
import { Table } from "primeng/table";
import { FilterDirective, InfTableActionItem, TableFilterComponent, ToastComponent } from "../../public-api";
import { InfTableActionComponent } from "../table-action/inf-table-action.component";
import { TranslocoPipe } from "@jsverse/transloco";

@Component({
  selector: 'inf-table-header',
  standalone: true,
  imports: [
    CommonModule,
    InfTableActionComponent,
    TableFilterComponent,
    TranslocoPipe
  ],

  templateUrl: './table-header.component.html',
  styleUrls: ['./table-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableHeaderComponent implements AfterContentInit {

  public toastComponent: ToastComponent | undefined;

  filterDirectives = contentChildren<FilterDirective>(FilterDirective);
  outputDirectives = computed(() => this.filterDirectives());
  actions = input<InfTableActionItem[]>([]);
  title = input<string>(undefined);
  table = input.required<Table>();

  constructor(private readonly _vcr: ViewContainerRef) { }

  ngAfterContentInit(): void {
    this.toastComponent = this._vcr.createComponent(ToastComponent).instance;
  }




}