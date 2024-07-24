import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EmbeddedViewRef,
  HostBinding,
  ViewChild,
  ViewContainerRef,
  computed,
  input,
  signal,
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
import { InputWrapperComponent } from '../input-wrapper/input-wrapper.component';
import { ScrollDetectDirective } from '../scroll-detect/scroll-detect.directive';
import { SwipeDirective } from '../swipe/swipe.directive';

import { FilterDirective } from './filter.directive';
import { TranslocoPipe } from '@jsverse/transloco';

/**
 * Represents the configuration for a filter.
 */
export interface FilterConfig {
  /**
   * The field to filter on.
   */
  filterField: string;

  /**
   * Specifies whether the filter allows multiple selections.
   */
  isMultiSelect?: boolean;

  /**
   * Specifies whether the filter supports searching.
   */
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
  /**
   * Determines whether the inline filter class is applied to the component.
   */
  @HostBinding('class.inline-filter') inlineFilterClass = false;
  /**
   * The template reference variable for the filter buttons.
   */
  @ViewChild('filterButtons')
  buttonTemplate: any;

  /**
   * Mandatory input that is a reference to the table that we are filtering on.
   */
  /**
   * The table object used for filtering (required).
   */
  table = input.required<Table>();
  /**
   * The number of active filters.
   */
  nrOfActiveFilters = signal<number>(0);
  /**
   * The list of filter directives for the table filter component.
   */
  filterDirectives = input<readonly FilterDirective[]>([]);
  /**
   * The maximum number of inline filters allowed.
   */
  maxInlineFilters = 5;
  /**
   * Indicates whether the sidebar is visible or not.
   */
  sidebarVisible = signal(false);
  /**
   * Indicates whether the filters have been submitted.
   */
  filtersSubmitted = false;
  /**
   * Controls the visibility of mobile inline filters.
   */
  mobileInlineFiltersVisible = signal(false);
  /**
   * Determines whether the sidebar should be displayed based on the number of filter directives.
   * The sidebar will be displayed if there are more filter directives than the maximum number of inline filters.
   */
  sidebarDisplay = computed(
    () =>
      this.filterDirectives() !== undefined &&
      this.filterDirectives().length > this.maxInlineFilters,
  );

  /**
   * The number of non-empty filter fields.
   */
  nrOfNonemptyFilterFields = computed(
    () =>
      this.filterDirectives().filter((field) => field.value() !== undefined)
        .length,
  );

  /**
   * Represents the filters for the table.
   */
  private filters: { [s: string]: FilterMetadata } = {};
  /**
   * Reference to the embedded view of the component.
   */
  private ref: EmbeddedViewRef<any> | undefined = undefined;

  constructor(
    private readonly _vcr: ViewContainerRef,
    private readonly changeDetector: ChangeDetectorRef,
  ) {}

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

  /**
   * Toggles the visibility of mobile inline filters.
   */
  public toggleMobileInlineFilters(): void {
    this.mobileInlineFiltersVisible.set(!this.mobileInlineFiltersVisible());
  }

  /**
   * Toggles the visibility of the sheet.
   */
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

  /**
   * Submits the filters and applies them to the table.
   * @param isInSidebar - Indicates whether the filters are being submitted from the sidebar.
   */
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

  /**
   * Creates the toolbar for the table filter component.
   * The toolbar displays the sidebar and the number of active filters.
   */
  private createToolbar() {
    this.ref = this._vcr.createEmbeddedView(this.buttonTemplate, {
      sidebar: this.sidebarDisplay(),
      activeFilters: this.nrOfActiveFilters(),
    });
  }

  /**
   * Updates the inline filter class based on the sidebar display.
   * If the sidebar is displayed, the inline filter class will be set to false.
   * If the sidebar is not displayed, the inline filter class will be set to true.
   */
  private updateInlineFilterClass(): void {
    this.inlineFilterClass = !this.sidebarDisplay();
  }
}

