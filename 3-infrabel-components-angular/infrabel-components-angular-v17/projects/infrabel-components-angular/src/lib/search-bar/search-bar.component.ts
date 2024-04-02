import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  NgZone,
  Output,
  PLATFORM_ID,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete, AutoCompleteModule } from 'primeng/autocomplete';
import { AutocompleteDirective } from '../autocomplete/autocomplete.directive';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PrimeNGConfig, OverlayService } from 'primeng/api';
import { DomHandler } from 'primeng/dom';
import { Nullable, VoidListener } from 'primeng/ts-helpers';

@Component({
  selector: 'inf-search-bar',
  standalone: true,
  imports: [
    AutocompleteDirective,
    AutoCompleteModule,
    ButtonModule,
    CommonModule,
    FormsModule,
    TranslateModule,
  ],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
// @ts-ignore
export class SearchBarComponent {
  @Input() dataToFilter: string[];
  @Output() onSelect: EventEmitter<any> = new EventEmitter<any>();
  @Output() onSubmit: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild('ac') ac: AutoComplete;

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

  toggleAutocomplete() {
    this.isSearchVisible = !this.isSearchVisible;
    if (this.isSearchVisible) {
      this.bindDocumentClickListener();
      setTimeout(() => {
        this.ac.inputEL?.nativeElement.focus();
      });
      return;
    }
    this.unbindDocumentClickListener();
  }

  bindDocumentClickListener() {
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

  unbindDocumentClickListener() {
    if (this.documentClickListener) {
      this.documentClickListener();
      this.documentClickListener = null;
    }
  }
  selectItem(e: any) {
    this.handleSelect({ originalEvent: e.originalEvent, value: e.value });
  }

  keyUp(e: KeyboardEvent) {
    if (e.key !== 'Enter') return;
    this.handleSelect({ originalEvent: e, value: this.ac.value });
  }

  private handleSelect(e: any) {
    this.onSelect.emit(e);
    this.toggleAutocomplete();
  }
}
