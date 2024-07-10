import { CommonModule } from "@angular/common";
import { Component, Input, input, model, output, signal } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { ButtonModule } from "primeng/button";
import { DividerModule } from "primeng/divider";

@Component({
    selector: 'inf-filter-toolbar',
    standalone: true,
    imports: [ButtonModule,TranslateModule, DividerModule, CommonModule],
    templateUrl: './table-filter-toolbar.component.html'
  })
  export class TableFilterToolbar {
    @Input()
    sidebarDisplay: boolean| undefined = undefined;

    @Input()
    nrOfActiveFilters: number = 0;

    @Input()
    filtersSubmitted: boolean = false;

    
    clearFilters = output<boolean>();
    openSidebar = output<void>();
    submitFilters = output<void>();

    @Input()
    nrOfNonemptyFilterFields: number = 0;

    mobileInlineFiltersVisible = model(false);

    public toggleMobileInlineFilters(): void {
        this.mobileInlineFiltersVisible.set(!this.mobileInlineFiltersVisible());
      }
    
  }