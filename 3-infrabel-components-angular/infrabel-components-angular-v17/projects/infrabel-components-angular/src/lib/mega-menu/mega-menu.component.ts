import { JsonPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  OnDestroy,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { LinkComponent } from '../link/link.component';
import { MenuState } from '../menu-resources/menu-state';
import { OverlayMenuState } from '../menu-resources/overlay-menu-state';
import { BaseMenuOverlayComponent } from '../menu-resources/base-menu-overlay.component';
import { NavComponent } from '../nav/nav.component';

@Component({
  selector: 'inf-mega-menu',
  standalone: true,
  imports: [
    ButtonModule,
    JsonPipe,
    LinkComponent,
    NavComponent,
    NgClass,
    NgTemplateOutlet,
    TranslateModule,
  ],
  providers: [MenuState, OverlayMenuState],
  templateUrl: './mega-menu.component.html',
  styleUrl: './mega-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MegaMenuComponent
  extends BaseMenuOverlayComponent
  implements OnDestroy
{
  @HostBinding('class.header-menu') headerMenuClass = true;
}
