import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Renderer2,
  contentChildren,
  effect,
  HostBinding,
  input,
  OnInit,
  signal,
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
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { InputWrapperComponent } from '../input-wrapper/input-wrapper.component';
import { FilterDirective } from './filter.directive';
import { TranslateModule } from '@ngx-translate/core';
import { ScrollDetectDirective } from '../scroll-detect/scroll-detect.directive';
import { SwipeDirective } from '../swipe/swipe.directive';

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
    DemoPageTitleComponent,
    InputWrapperComponent,
    AsyncPipe,
    CommonModule,
    TranslateModule,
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

  public maxInlineFilters = 3;

  public nrOfActiveFilters = signal<number>(0);

  public sidebarDisplay : boolean = false;

  private filters: { [s: string]: FilterMetadata | FilterMetadata[] };
  
  public filtersSubmitted : boolean = false;

  public mobileInlineFiltersVisible : boolean = false;

  constructor(
    protected filterService: FilterService,
    protected r2: Renderer2,
  ) {}

  private updateInlineFilterClass(): void {
    this.inlineFilterClass = !this.sidebarDisplay;
  }
  ngOnInit(): void {
    this.sidebarDisplay = this.filterDirectives() && this.filterDirectives().length > this.maxInlineFilters;
    this.updateInlineFilterClass();

    this.filterDirectives().forEach((element) => {
      element.valueChanged.subscribe((val) => {
        if (val !== undefined) {
          this.filters = {
            ...this.filters,
            [element.infFilterField()]: {
              value: [val],
              matchMode: element.matchMode(),
            },
          };
        } else {
          const { [element.infFilterField()]: _, ...newFilters } =
            this.filters;
          this.filters = newFilters;
        }
        this.nrOfActiveFilters.set(Object.keys(this.filters).length);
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
    this.submitFilters(isInSidebar);
  }

  public submitFilters(isInSidebar?: boolean): void {
    this.table().filters = {
      ...this.filters,
    };
    
    if (Object.keys(this.filters).length !== 0) {
      this.filtersSubmitted = true;
    } 

    this.table()._filter();
    if (isInSidebar) this.toggleSheet();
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

