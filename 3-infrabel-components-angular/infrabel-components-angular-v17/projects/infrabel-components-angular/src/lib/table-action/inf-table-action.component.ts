import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  EmbeddedViewRef,
  Signal,
  ViewChild,
  ViewContainerRef,
  afterNextRender,
  computed,
  input,
  signal,
  viewChild
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { Table } from 'primeng/table';
import { Observable, Subscription } from 'rxjs';
import { InfUtils } from '../inf-utils';
import { LinkComponent } from '../link/link.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { OverlayDirective } from '../overlay/overlay.directive';
import { ToastComponent } from '../toast/toast.component';
import { ToastSeverity } from '../toast/toast.severity';

export interface InfTableActionItem {
  action: (selectedItems: any[]) => Observable<(() => void) | undefined>;
  name: string;
  icon?: string;
  disabled?: boolean;
}


@Component({
  selector: 'inf-table-action',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    TranslateModule,
    OverlayPanelModule,
    OverlayDirective,
    LinkComponent,
    ToastComponent,
  ],
  providers: [OverlayMenuState, MenuState],
  templateUrl: './inf-table-action.component.html',
  styleUrls: ['./inf-table-action.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfTableActionComponent implements AfterViewInit {

  @ViewChild('actionButtons') actionButtonTemplate:any;
  
  toaster = input<ToastComponent>(undefined,{ alias: 'toast'}); 
  overlayPanel = viewChild<OverlayPanel>(OverlayPanel);
  
  table = input.required<Table>();
  actions = input<InfTableActionItem[]>([]);
  selectedItems = signal<any[]>([]);

  buttonViewRef:EmbeddedViewRef<any>| undefined = undefined;
  
  singleAction: Signal<InfTableActionItem | undefined> = computed(() =>
    this.actions().length > 0 ? this.actions()[0] : undefined,
  );
  destroy$ = InfUtils.destroy();
  
  private sub: Subscription;

  constructor(private readonly _vcr: ViewContainerRef) {
    afterNextRender(() => {
      const table = this.table();
      if (!table) return;
      if (this.sub) this.sub.unsubscribe();
      this.sub = table.selectionChange
        .pipe(this.destroy$())
        .subscribe((sel) => {
          this.selectedItems.set(sel);
        });
    });
  }

  ngAfterViewInit(){
    
    this.buttonViewRef = this._vcr.createEmbeddedView(this.actionButtonTemplate, {
      actions: this.actions(),
      selectedItems: this.selectedItems()
    });
     
  }
  executeCallback(
    $event: any,
    callback: (selectedItems: any[]) => Observable<(() => void) | undefined>,
  ): void {
    this.overlayPanel()?.toggle($event);

    callback(this.selectedItems())
      .pipe(this.destroy$())
      .subscribe({
        next: (undoAction: (() => void) | undefined) => {
          this.toaster()?.showToast(
            ToastSeverity.INFO,
            'Action completed',
            null,
            undoAction ? 'fa fa-undo' : null,
            undoAction ? 'Undo Action' : null,
            undoAction ?? null,
            false,
          );
        },
        error: (error) => {
          console.error('Action execution failed', error);
          this.toaster()?.showToast(
            ToastSeverity.ERROR,
            'Action failed',
            'An error occurred while executing the action.',
          );
        },
      });
  }
}

