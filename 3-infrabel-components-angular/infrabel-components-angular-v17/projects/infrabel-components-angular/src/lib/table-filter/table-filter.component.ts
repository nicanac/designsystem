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
  ViewContainerRef,
  AfterViewInit,
  ComponentRef,
  effect,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterMetadata, FilterService } from 'primeng/api';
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
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ScrollDetectDirective } from '../scroll-detect/scroll-detect.directive';
import { SwipeDirective } from '../swipe/swipe.directive';
import { IconButtonComponent, InfUtils } from '../../public-api';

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
    IconButtonComponent,
    TranslateModule
  ],

  templateUrl: './table-filter.component.html',
  styleUrls: ['./table-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableFilterComponent implements AfterViewInit {

  @HostBinding('class.inline-filter') inlineFilterClass = false;
  @ViewChild('filterButtons', {static: true}) 
  buttonTemplate: any;

  table = input.required<Table>();
  nrOfActiveFilters = signal<number>(0);
  filterDirectives = contentChildren<FilterDirective>(FilterDirective);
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
  private filterButtonRef: ComponentRef<IconButtonComponent> | undefined = undefined;
  private mobileFilterButtonRef: ComponentRef<IconButtonComponent> | undefined = 
    undefined;


  destroy$ = InfUtils.destroy();

  constructor(
    private readonly _vcr: ViewContainerRef,
    private readonly translateService: TranslateService,
  ) {
  
  }

  ngAfterViewInit(): void {
    this.createToolbar();
  }

  private createToolbar(){
    const ref = this._vcr.createEmbeddedView(this.buttonTemplate,{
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
  
  public clearFilters(isInSidebar: boolean = false): void {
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

  public generateLabel(selection: any[]): string {
    if (!selection || selection.length === 0) {
      return '';
    }
    const val = selection;
    const prefix = val ? val[0] : '';
    return prefix + (selection.length > 1 ? ' ,...' : '');
  }
  
}

