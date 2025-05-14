import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import {
  AutocompleteDirective,
  OverlayDirective,
  SearchBarComponent,
} from '../../../../../../../infrabel-components-angular/src/public-api';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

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
    OverlayDirective,
    TranslocoDirective,
    DemoPageSourceComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchTemplateComponent {
  @Input() appendTo:
    | HTMLElement
    | ElementRef
    | TemplateRef<any>
    | string
    | null
    | undefined
    | any;
  @Input() searchComponent: SearchBarComponent;
  @ViewChild('overlay') overlay: OverlayPanel;
}
