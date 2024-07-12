import { JsonPipe, AsyncPipe, CommonModule } from "@angular/common";
import { AfterContentInit, AfterViewInit, ChangeDetectionStrategy, Component, ContentChild, ViewContainerRef, computed, contentChildren, input } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { AvatarModule } from "primeng/avatar";
import { ButtonModule } from "primeng/button";
import { ChipModule } from "primeng/chip";
import { DividerModule } from "primeng/divider";
import { FieldsetModule } from "primeng/fieldset";
import { MultiSelectModule } from "primeng/multiselect";
import { SidebarModule } from "primeng/sidebar";
import { Table, TableModule } from "primeng/table";
import { TagModule } from "primeng/tag";
import { TooltipModule } from "primeng/tooltip";
import { InputWrapperComponent } from "../input-wrapper/input-wrapper.component";
import { ScrollDetectDirective } from "../scroll-detect/scroll-detect.directive";
import { SwipeDirective } from "../swipe/swipe.directive";
import { FilterDirective, InfTableActionItem, TableFilterComponent, ToastComponent } from "../../public-api";
import { InfTableActionComponent } from "../table-action/inf-table-action.component";

@Component({
    selector: 'inf-table-header',
    standalone: true,
    imports: [
    CommonModule,
    TranslateModule,
    InfTableActionComponent,
    TableFilterComponent,
],
  
    templateUrl: './table-header.component.html',
    styleUrls: ['./table-header.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  export class TableHeaderComponent implements AfterContentInit {

   public toastComponent: ToastComponent|undefined;

    constructor ( private readonly _vcr: ViewContainerRef ){

    }
    ngAfterContentInit(): void {
      this.toastComponent = this._vcr.createComponent(ToastComponent).instance;
      
    }
    
    filterDirectives = contentChildren<FilterDirective>(FilterDirective);
    outputDirectives = computed( () => this.filterDirectives() );
    actions = input<InfTableActionItem[]>([]);
    title = input<string>(undefined);
    table = input.required<Table>();


  }