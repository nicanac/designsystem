import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  EventEmitter,
  Input,
  Output,
  Signal,
  ViewContainerRef,
  afterNextRender,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Table } from 'primeng/table';
import { InfUtils } from '../inf-utils';
import { Button, ButtonModule } from 'primeng/button';
import { TranslateModule } from '@ngx-translate/core';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { OverlayDirective } from '../overlay/overlay.directive';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { LinkComponent } from '../link/link.component';
import { Observable, Subscription } from 'rxjs';
import { ToastComponent } from '../toast/toast.component';
import { ToastSeverity } from '../toast/toast.severity';
import { IconButtonComponent } from '../icon-button/icon-button.component';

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
    IconButtonComponent,
    ToastComponent,
  ],
  providers: [OverlayMenuState, MenuState],
  templateUrl: './inf-table-action.component.html',
  styleUrls: ['./inf-table-action.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfTableActionComponent {

  table = input.required<Table>();
  actions = input<InfTableActionItem[]>([]);
  selectedItems = signal<any[]>([]);
  toaster = viewChild<ToastComponent>(ToastComponent);
  overlayPanel = viewChild<OverlayPanel>(OverlayPanel);
  buttonInstance = signal<IconButtonComponent | undefined>(undefined);
  iconbuttonRef: ComponentRef<IconButtonComponent>| undefined = undefined; 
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
          this.updateActionButtons(sel);
        });
    });
  }

  updateActionButtons(selectedItems: any[]){
    if (selectedItems.length > 0 ){
      if ( this.iconbuttonRef === undefined ) {
      this.iconbuttonRef = this._vcr.createComponent(IconButtonComponent);
    
      this.buttonInstance.set(this.iconbuttonRef.instance);
      if ( this.actions().length === 1){
        this.buttonInstance().icon = this.singleAction().icon;
        this.buttonInstance().label = this.singleAction().name;
        this.buttonInstance().customStyle="table-action-button";
        this.buttonInstance().buttonClicked.pipe(
          this.destroy$()
        ).subscribe( (clickEvent) => {
           this.executeCallback(clickEvent, this.singleAction().action) 
        });
      }else {
        this.buttonInstance().icon = 'fas fa-caret-down';
        this.buttonInstance().label = 'infrabel.tableAction';
        this.buttonInstance().buttonClicked.pipe(
            this.destroy$()
          ).subscribe( (clickEvent) => {
            this.overlayPanel().toggle(clickEvent);
            });
      }
    }
    } else { 
      if ( this.iconbuttonRef !== undefined ) {
        this._vcr.remove(this._vcr.indexOf(this.iconbuttonRef.hostView));
        this.iconbuttonRef = undefined;
        this.buttonInstance.set(undefined);
      }
    }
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
          this.toaster().showToast(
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
          this.toaster().showToast(
            ToastSeverity.ERROR,
            'Action failed',
            'An error occurred while executing the action.',
          );
        },
      });
  }
}

