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
import { TranslateModule } from '@ngx-translate/core';
import { AutoComplete, AutoCompleteModule } from 'primeng/autocomplete';
import { Button, ButtonModule } from 'primeng/button';
import { DomHandler } from 'primeng/dom';
import { VoidListener } from 'primeng/ts-helpers';
import { AutocompleteDirective } from '../autocomplete/autocomplete.directive';
import { LinkComponent } from '../link/link.component';
import { PositionDirective } from '../position/position.directive';
@Component({
  selector: 'inf-search-bar',
  standalone: true,
  imports: [
    AutocompleteDirective,
    AutoCompleteModule,
    ButtonModule,
    FormsModule,
    LinkComponent,
    NgClass,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent implements AfterContentInit {
  @Input() routerLink: string;
  @Input() url: string;
  @Input() type: string;
  @Input() dataToFilter: string[];
  @Input({ transform: booleanAttribute }) isOnMobileNav = false;

  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  @Output() onSelect: EventEmitter<any> = new EventEmitter<any>();
  @Output() onClickToggleBtn: EventEmitter<MouseEvent> = new EventEmitter();

  @ViewChild('ac') ac: AutoComplete;
  @ViewChild('btn') btn: Button;

  isSearchVisible = false;
  value = '';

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

  selectItem(e: any) {
    this.handleSelect({ originalEvent: e.originalEvent, value: e.value });
  }

  keyUp(e: any) {
    if (e.key !== 'Enter') return;
    this.handleSelect({ originalEvent: e, value: this.ac.value });
  }

  protected handleSelect(e: any) {
    this.onSelect.emit(e);
    this.toggle(e);
  }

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
  private unbindDocumentClickListener() {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }
}
