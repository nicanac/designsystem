import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { AutocompleteDirective } from '../autocomplete/autocomplete.directive';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { PositionDirective } from '../position/position.directive';
import { SearchBarExpandComponent } from '../search-bar-expand/search-bar-expand.component';
@Component({
  selector: 'inf-search-bar-overlay',
  standalone: true,
  imports: [
    AutocompleteDirective,
    AutoCompleteModule,
    ButtonModule,
    CommonModule,
    FormsModule,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  templateUrl: './search-bar-overlay.component.html',
  styleUrl: './search-bar-overlay.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarOverlayComponent extends SearchBarExpandComponent {
  @ViewChild('overlay') overlay: OverlayPanel;

  override toggleSearch(e: any) {
    if (!this.dataToFilter)
      throw new Error(
        'Please add dataToFilter attribute, or choose a different type.',
      );

    this.overlay.toggle(e);
    setTimeout(() => {
      if (this.overlay.overlayVisible) this.ac.inputEL?.nativeElement.focus();
    });
  }

  protected override handleSelect(e: any) {
    this.onSelect.emit(e);
    this.overlay.hide();
  }
}
