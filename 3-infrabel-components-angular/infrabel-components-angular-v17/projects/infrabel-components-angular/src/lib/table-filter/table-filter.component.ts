import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  HostBinding,
  input,
  OnInit,
  signal,
  computed,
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
import { FilterDirective } from './filter.directive';
import { ScrollDetectDirective } from '../scroll-detect/scroll-detect.directive';
import { SwipeDirective } from '../swipe/swipe.directive';
import { TranslocoDirective } from '@jsverse/transloco';

export interface FilterConfig {
  filterField: string;
  isMultiSelect?: boolean;
  isSearchable?: boolean;
}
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
    TranslocoDirective,
  ],

  templateUrl: './table-filter.component.html',
  styleUrls: ['./table-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableFilterComponent implements OnInit {
  @HostBinding('class.inline-filter') inlineFilterClass = false;

  table = input.required<Table>();
  nrOfActiveFilters = signal<number>(0);
  filterDirectives = contentChildren<FilterDirective>(FilterDirective);
  maxInlineFilters = 5;
  sidebarVisible = false;
  sidebarDisplay = false;
  filtersSubmitted = false;
  mobileInlineFiltersVisible = false;

  public nrOfNonemptyFilterFields = computed(
    () =>
      this.filterDirectives().filter((field) => field.value() !== undefined)
        .length,
  );

  public sidebarDisplay = false;
  public filtersSubmitted = false;

  public mobileInlineFiltersVisible = false;
  private filters: { [s: string]: FilterMetadata } = {};
  ngOnInit(): void {
    this.sidebarDisplay =
      this.filterDirectives() &&
      this.filterDirectives().length > this.maxInlineFilters;
    this.updateInlineFilterClass();

    this.filterDirectives().forEach((element) => {
      element.value.subscribe((val) => {
        if (Array.isArray(val) && !val.length) val = undefined;
        if (val !== undefined) {
          this.filters = {
            ...this.filters,
            [element.infFilterField()]: {
              value: [val],
              matchMode: element.matchMode(),
            },
          };
        } else {
          const { [element.infFilterField()]: _, ...newFilters } = this.filters;
          this.filters = newFilters;
        }
        this.nrOfActiveFilters.set(Object.keys(this.filters).length);
      });
    });
  }
  toggleSheet(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  toggleMobileInlineFilters(): void {
    this.mobileInlineFiltersVisible = !this.mobileInlineFiltersVisible;
  }

  clearFilters(isInSidebar: boolean = false): void {
    this.filterDirectives().forEach((filter) => filter.reset());
    this.filtersSubmitted = false;

    if (!isInSidebar) {
      this.submitFilters();
    }
  }

  public submitFilters(isInSidebar: boolean = false): void {
    this.filters = {};
    this.filterDirectives().forEach((element) => {
      const val = element.value();
      if (val !== undefined) {
        this.filters = {
          ...this.filters,
          [element.infFilterField()]: {
            value: [val],
            matchMode: element.matchMode(),
          },
        };
      }
    if (this.filters && Object.keys(this.filters).length !== 0) {

    this.table().filters = {
      ...this.filters,
    };
    this.table()._filter();
    this.filtersSubmitted = true;
    if (isInSidebar) {
      this.toggleSheet();
    }
    }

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

  generateLabel(selection: any[]): string {
    if (!selection || selection.length === 0) {
      return '';
    }
    const val = selection;
    const prefix = val ? val[0] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }
  private updateInlineFilterClass(): void {
    this.inlineFilterClass = !this.sidebarDisplay;
  }
}

