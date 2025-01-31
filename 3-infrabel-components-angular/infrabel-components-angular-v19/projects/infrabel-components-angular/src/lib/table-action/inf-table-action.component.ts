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
  viewChild,
} from '@angular/core';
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
import { TranslocoPipe } from '@jsverse/transloco';

/**
 * Defines the structure of an action item that can be displayed as part of the bulk action menu in a table.
 * Used in conjunction with the {@link TableHeaderComponent} when specifying the [actions] input.
 * Ex:
 *   <inf-table-header class="table-header" [table]="dt3" [title]="'Table 4 title'" [actions]="bulkActions">
 */
export interface InfTableActionItem {
  /**
   * An arbitrary function operating on a list of items (selected rows)
   * @param selectedItems The items on which the action should be performed
   * @returns An observable which emits when the action has been executed successfully or if an erro occured during execution
   */
  action: (selectedItems: any[]) => Observable<(() => void) | undefined>;
  /**
   * The display name of the action
   */
  name: string;
  /**
   * The icon that should be displayed beside the action name
   */
  icon?: string;
  /**
   * Used to disable a given action
   */
  disabled?: boolean;
}

/**
 * Responsible for creating the controls of the table bulk actions as well as for handling the execution/notification logic of the actions.
 * This component should not be used directly, the {@link TableHeaderComponent} uses it to create bulk action menus and buttons
 * based on the list of {@link InfTableActionItem} provided as input by the user
 */
@Component({
  selector: 'inf-table-action',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    OverlayPanelModule,
    OverlayDirective,
    LinkComponent,
    ToastComponent,
    TranslocoPipe,
  ],
  providers: [OverlayMenuState, MenuState],
  templateUrl: './inf-table-action.component.html',
  styleUrls: ['./inf-table-action.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfTableActionComponent implements AfterViewInit {
  /**
   * Reference to the template of the action buttons.
   */
  @ViewChild('actionButtons') actionButtonTemplate: any;

  /**
   * The toast container reference in which the notification messages will be displayed
   */
  toaster = input<ToastComponent>(undefined, { alias: 'toast' });

  /**
   * The overlay panel used for displaying additional content or actions.
   */
  overlayPanel = viewChild<OverlayPanel>(OverlayPanel);

  /**
   * Mandatory input, specifying the table on which the actions will operate
   */
  table = input.required<Table>();
  /**
   * Executable action items specified by the user
   */
  actions = input<InfTableActionItem[]>([]);
  /**
   * The rows that are currently selected in the table
   */
  selectedItems = signal<any[]>([]);

  /**
   * A reference to the embedded view containing hte action buttons
   */
  buttonViewRef: EmbeddedViewRef<any> | undefined = undefined;

  /**
   * The first available action item computed form the array of available actions
   */
  singleAction: Signal<InfTableActionItem | undefined> = computed(() =>
    this.actions().length > 0 ? this.actions()[0] : undefined,
  );
  /**
   * Allows automatic unsubscriptions when the component is destroyed.
   */
  private destroy$ = InfUtils.destroy();

  /**
   * Represents a subscription to an observable.
   */
  private sub: Subscription;

  /**
   * sets a subscription on table selectionchange and updates the selectedItems signal
   */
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

  /**
   * Creates a new embedded view containing the action buttons and assigns it to the buttonViewRef
   */
  ngAfterViewInit() {
    this.buttonViewRef = this._vcr.createEmbeddedView(
      this.actionButtonTemplate,
      {
        actions: this.actions(),
        selectedItems: this.selectedItems(),
      },
    );
  }
  /**
   * When the user clicks on an action menu entry in the table, this method executes the callback associated with the given action.
   * It also subscribes to the returned observable and provides a toast notification when the action execution completed or failed
   * @param $event  The even that triggered the action execution
   * @param callback The action callback that needs to be executed
   */
  executeCallback(
    $event: any,
    callback: (selectedItems: any[]) => Observable<(() => void) | undefined>,
  ): void {
    this.overlayPanel()?.toggle($event);

    callback(this.selectedItems())
      .pipe(this.destroy$())
      .subscribe({
        next: (undoAction: (() => void) | undefined) => {
          this.toaster()?.add(
            ToastSeverity.INFO,
            'Action completed',
            null,
            undoAction ? 'fa fa-undo' : null,
            undoAction ? 'Undo Action' : null,
            undoAction ? 'Undo Action Link' : null,
            undoAction ?? null,
            false,
          );
        },
        error: (error) => {
          console.error('Action execution failed', error);
          this.toaster()?.add(
            ToastSeverity.ERROR,
            'Action failed',
            'An error occurred while executing the action.',
          );
        },
      });
  }
}

