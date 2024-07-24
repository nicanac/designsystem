import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostBinding,
  ViewChild,
  ViewContainerRef,
  computed,
  input,
  signal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterMetadata } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { MultiSelectModule } from 'primeng/multiselect';
import { SidebarModule } from 'primeng/sidebar';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { InfUtils } from '../../public-api';
import { InputWrapperComponent } from '../input-wrapper/input-wrapper.component';
import { ScrollDetectDirective } from '../scroll-detect/scroll-detect.directive';
import { SwipeDirective } from '../swipe/swipe.directive';

import { FilterDirective } from './filter.directive';
import { TranslocoPipe } from '@jsverse/transloco';

export interface FilterConfig {
  filterField: string;
  isMultiSelect?: boolean;
  isSearchable?: boolean;
}
/**
 * Component for creating embedded filter fields in a table. This should not be used directly. Instead use the @link TableHeaderComponent 
 * and specify the desired filters with their corresponding templates inside the inf-table-header. The template should always use 
 * the infFilterField directive {@link FilterDirective} to specify the name of the property that we are filtering on. 
 *  <ng-template
              infFilterField="prod"
              [filterLabel]="'City'"
              let-value
              let-filterChanged="filterValueChanged"
              [matchMode]="'matchesAny'"
            >
    </ng-template>
 */
@Component({
  selector: 'inf-table-filter',
  standalone: true,
  imports: [
    TableModule,
    FormsModule,
    ButtonModule,
    ScrollDetectDirective,
    SwipeDirective,
    SidebarModule,
    TagModule,
    MultiSelectModule,
    AvatarModule,
    ChipModule,
    JsonPipe,
    TooltipModule,
    FieldsetModule,
    DividerModule,
    InputWrapperComponent,
    AsyncPipe,
    CommonModule,
    TranslocoPipe,
  ],

  templateUrl: './table-filter.component.html',
  styleUrls: ['./table-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableFilterComponent implements AfterViewInit {

  @HostBinding('class.inline-filter') inlineFilterClass = false;
  @ViewChild('filterButtons')
  buttonTemplate: any;

  /**
   * Mandatory input that is a reference to the table that we are filtering on.
   */
  table = input.required<Table>();
  nrOfActiveFilters = signal<number>(0);
  filterDirectives = input<readonly FilterDirective[]>([]);
  maxInlineFilters = 5;
  sidebarVisible = signal(false);
  filtersSubmitted = false;
  mobileInlineFiltersVisible = signal(false);
  sidebarDisplay = computed(() =>
    this.filterDirectives() !== undefined &&
    this.filterDirectives().length > this.maxInlineFilters);

  nrOfNonemptyFilterFields = computed(() =>
    this.filterDirectives().filter((field) => field.value() !== undefined).length
  );

  private filters: { [s: string]: FilterMetadata } = {};

  destroy$ = InfUtils.destroy();

  constructor(
    private readonly _vcr: ViewContainerRef,
    private readonly changeDetector: ChangeDetectorRef
  ) { }

  ngAfterViewInit(): void {
    this.createToolbar();
    this.changeDetector.detectChanges();
    this.updateInlineFilterClass();
    /* The code snippet `this.filterDirectives().forEach((filterDirective: FilterDirective) => {
      filterDirective.globalValueChanged.subscribe(() => {
        this.submitGlobalFilter();
      });
    });` is iterating over each `FilterDirective` in the `filterDirectives` array and subscribing to the
    `globalValueChanged` event of each `FilterDirective`. When the `globalValueChanged` event is
    triggered for a specific `FilterDirective`, it calls the `submitGlobalFilter()` method of the
    `TableFilterComponent` class. This setup allows for reacting to changes in the filter values of
    individual directives and triggering a global filter update on the table when any of the global filter
    values change. */
    this.filterDirectives().forEach((filterDirective: FilterDirective) => {
      filterDirective.globalValueChanged.subscribe(() => {
        this.submitGlobalFilter();
      });
    });
  }

  private createToolbar() {
    const ref = this._vcr.createEmbeddedView(this.buttonTemplate, {
      sidebar: this.sidebarDisplay(),
      activeFilters: this.nrOfActiveFilters()
    });
  }


  private updateInlineFilterClass(): void {
    this.inlineFilterClass = !this.sidebarDisplay();
  }


  public toggleMobileInlineFilters(): void {
    this.mobileInlineFiltersVisible.set(!this.mobileInlineFiltersVisible());
  }

  public toggleSheet(): void {
    this.sidebarVisible.set(!this.sidebarVisible());
  }

  /**
   * Resets the filter fields to their initial value
   * @param isInSidebar when in sidebar mode, this method also closes the sidebar 
   */
  public clearFilters(isInSidebar: boolean = false): void {
    this.filterDirectives().forEach((filter) => filter.reset());
    this.filtersSubmitted = false;
    if (!isInSidebar) {
      this.toggleSheet();
    }
  }

  public submitFilters(isInSidebar: boolean = false): void {
    this.filters = {};
    this.table().globalFilterFields = [];
    this.filterDirectives().forEach((element) => {
      const val = element.value();
      if (val !== undefined) {
        if (element.infFilterField()) {
          this.filters = {
            ...this.filters,
            [element.infFilterField()]: {
              value: [val],
              matchMode: element.matchMode(),
            },
          };
        } else {
          element.value.set('');
        }
      }
    });

    this.nrOfActiveFilters.set(Object.keys(this.filters).length);
    this.table().filters = {
      ...this.filters,
    };
    this.table()._filter();
    this.filtersSubmitted = true;
    if (isInSidebar) {
      this.toggleSheet();
    }
    this.table().toggleRowsWithCheckbox(null, false);
  }

  /**
   * The function `submitGlobalFilter` iterates through filter directives, sets global filter fields, and
   * filters the table globally based on the filter values and match mode.
   */
  public submitGlobalFilter() {
    this.filterDirectives().forEach((element) => {
      const val = element.value();
      if (val !== undefined && !element.infFilterField()) {
        this.table().globalFilterFields = Object.keys(this.table().value[0]);
        this.table().filterGlobal(val, element.matchMode());
      }
    });
  }

  /**
   * Opens the sidebar view of hte table filters. It also resets the filter fields displayed in the sidebar to 
   * the current value of the table filters 
   */
  public openSidebar(): void {
    this.table().toggleRowsWithCheckbox(null, false);
    this.filterDirectives().forEach((element) => {
      if (Object.keys(this.filters).includes(element.infFilterField())) {
        const currentFilterValue = this.filters[element.infFilterField()].value;
        element.setValue(
          currentFilterValue.length > 1
            ? currentFilterValue
            : currentFilterValue[0],
        );
      } else {
        element.reset();
      }
    });
    this.toggleSheet();
  }

  /**
   * Creates the correct label based on the selected filter values 
   */
  public generateLabel(selection: any[]): string {
    if (!selection || selection.length === 0) {
      return '';
    }
    const val = selection;
    const prefix = val ? val[0] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }

}

