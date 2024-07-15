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

  public table = input.required<Table>();

  public filterDirectives = contentChildren<FilterDirective>(FilterDirective);

  public sidebarVisible = false;

  public maxInlineFilters = 5;

  public nrOfActiveFilters = signal<number>(0);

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
  }
  ngAfterContentInit(): void {
    this.filterDirectives().forEach((filterDirective: FilterDirective) => {
      filterDirective.globalValueChanged.subscribe(() => {
        this.submitGlobalFilter();
      });
    });
  }
  public toggleSheet(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  public toggleMobileInlineFilters(): void {
    this.mobileInlineFiltersVisible = !this.mobileInlineFiltersVisible;
  }

  public clearFilters(isInSidebar: boolean = false): void {
    this.filterDirectives().forEach((filter) => filter.reset());
    this.filtersSubmitted = false;
    this.table().reset();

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
  }

  public submitGlobalFilter() {
    this.filterDirectives().forEach((element) => {
      const val = element.value();
      if (val !== undefined && !element.infFilterField()) {
        this.table().globalFilterFields = Object.keys(this.table().value[0]);
        this.table().filterGlobal(val, element.matchMode());
      }
    });
  }

  public openSidebar(): void {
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

  public generateLabel(selection: any[]): string {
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

