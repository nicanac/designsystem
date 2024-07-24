import { DOCUMENT, NgClass, isPlatformBrowser } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  Output,
  PLATFORM_ID,
  Renderer2,
  TemplateRef,
  ViewChild,
  booleanAttribute,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete, AutoCompleteModule } from 'primeng/autocomplete';
import { Button } from 'primeng/button';
import { DomHandler } from 'primeng/dom';
import { VoidListener } from 'primeng/ts-helpers';
import { AutocompleteDirective } from '../autocomplete/autocomplete.directive';
import { LinkComponent } from '../link/link.component';
import { OverlayDirective } from '../overlay/overlay.directive';
import { TranslocoDirective } from '@jsverse/transloco';
/**
 * Represents a search bar component.
 * @remarks
 * 3 types of display: a simple link to a page, an autoComplete input, or a custom template that you can define in `<ng-template #customTemplate></ng-template>`.
 *
 * @example
 * <inf-search-bar
 *    type="link"
 *    url="https://infrabel.be"
 *   class="max-tablet:hidden flex gap-s"
 * />
 * <inf-search-bar
 *   [dataToFilter]="searchDataToFilter"
 *  (onSelect)="selectSearch($event)"
 *  class="max-tablet:hidden flex gap-s"
 * >
 * <inf-search-bar
 *  type="custom"
 *  url="https://infrabel.be"
 *  [dataToFilter]="searchDataToFilter"
 *  (onSelect)="selectSearch($event)"
 *  (onClickToggleBtn)="customTemplate.overlay.toggle($event)"
 *  class="max-tablet:hidden flex gap-s"
 * >
 *  <ng-template #customTemplate></ng-template>
 * </inf-search-bar>
 */
@Component({
  selector: 'inf-search-bar',
  standalone: true,
  imports: [
    AutocompleteDirective,
    AutoCompleteModule,
    Button,
    FormsModule,
    LinkComponent,
    NgClass,
    OverlayDirective,
    TranslocoDirective,
  ],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent implements AfterContentInit {
  /**
   * The router link for the search bar.
   */
  @Input() routerLink: string;

  /**
   * The URL for the search bar.
   */
  @Input() url: string;

  /**
   * The type of the search bar.
   */
  @Input() type: string;

  /**
   * The data to filter for the search bar when type is default (autocomplete).
   */
  @Input() dataToFilter: string[];

  /**
   * Indicates whether the search bar is on the mobile navigation.
   */
  @Input({ transform: booleanAttribute }) isOnMobileNav = false;

  /**
   * The custom template for the search bar.
   */
  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  /**
   * Event emitted when an item is selected.
   */
  @Output() onSelect: EventEmitter<any> = new EventEmitter<any>();

  /**
   * Event emitted when the toggle button is clicked.
   */
  @Output() onClickToggleBtn: EventEmitter<MouseEvent> = new EventEmitter();

  /**
   * The autocomplete component.
   */
  @ViewChild('ac') ac: AutoComplete;

  /**
   * The button component.
   */
  @ViewChild('btn') btn: Button;

  /**
   * Indicates whether the search bar is visible.
   */
  isSearchVisible = false;

  /**
   * The value of the search bar.
   */
  value = '';

  /**
   * The document click listener.
   */
  private documentClickListener: VoidListener;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: any,
    private el: ElementRef,
    private renderer: Renderer2,
    private cd: ChangeDetectorRef,
  ) {}

  ngAfterContentInit(): void {
    if (this.type === 'link' && !this.url) {
      console.error('Please add an url to the search component');
    }
    if (this.type === 'custom' && !this.customTemplate) {
      console.error('Please add a custom template to the search component');
    }
  }

  /**
   * Toggles the search bar.
   * @param e - The event object.
   */
  toggle(e: any) {
    if (this.type === 'custom' && !!this.customTemplate) {
      this.onClickToggleBtn.emit(e);
      return;
    }
    if (!this.dataToFilter)
      throw new Error(
        'Please add dataToFilter attribute, or choose a different type.',
      );

    this.isSearchVisible = !this.isSearchVisible;
    if (!this.isSearchVisible) {
      this.unbindDocumentClickListener();
      return;
    }
    this.bindDocumentClickListener();
    setTimeout(() => {
      this.ac.inputEL?.nativeElement.focus();
      this.ac.inputEL?.nativeElement.classList.add('is-focused');
    });
  }

  /**
   * Selects an item.
   * @param e - The event object.
   */
  selectItem(e: any) {
    this.handleSelect({ originalEvent: e.originalEvent, value: e.value });
  }

  /**
   * Handles key up event.
   * @param e - The event object.
   */
  keyUp(e: any) {
    if (e.key !== 'Enter') return;
    this.handleSelect({ originalEvent: e, value: this.ac.value });
  }

  /**
   * Handles the selection of an item.
   * @param e - The event object.
   */
  protected handleSelect(e: any) {
    this.onSelect.emit(e);
    this.toggle(e);
  }

  /**
   * Binds the document click listener.
   */
  private bindDocumentClickListener() {
    if (isPlatformBrowser(this.platformId)) {
      if (!this.documentClickListener) {
        const documentEvent = DomHandler.isIOS() ? 'touchstart' : 'click';
        const documentTarget: any = this.el
          ? this.el.nativeElement.ownerDocument
          : this.document;

        this.documentClickListener = this.renderer.listen(
          documentTarget,
          documentEvent,
          (event) => {
            if (
              !this.el.nativeElement?.contains(event.target) &&
              !event.target.classList?.contains('p-autocomplete-clear-icon')
            ) {
              this.isSearchVisible = false;
            }

            this.cd.markForCheck();
          },
        );
      }
    }
  }

  /**
   * Unbinds the document click listener.
   */
  private unbindDocumentClickListener() {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }
}
