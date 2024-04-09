import { AutocompleteDirective } from './../../../../../../../infrabel-components-angular/src/lib/autocomplete/autocomplete.directive';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewChild,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import {
  PositionDirective,
  SearchBarComponent,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'search-template',
  standalone: true,
  templateUrl: './search-template.component.html',
  styles: '',
  imports: [
    AutocompleteDirective,
    AutoCompleteModule,
    FormsModule,
    OverlayPanelModule,
    PositionDirective,
    TranslateModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchTemplateComponent {
  @Input() searchComponent: SearchBarComponent;
  @ViewChild('overlay') overlay: OverlayPanel;
}
