import { Component, computed, inject, input } from '@angular/core';
import {
  AppnameLogoComponent,
  BurgerComponent,
  EnvDirective,
  EnvironmentGroup,
  LanguageSwitchComponent,
  ScrollDetectDirective,
  ThemeSwitchComponent,
  UserMenuComponent,
} from '@infrabel/infrabel-components-angular';
import { SidebarModule } from 'primeng/sidebar';
import { ConfigService, Environment } from '../../services';
import { TranslocoDirective } from '@jsverse/transloco';
export const envMapper = {
  [Environment.DEV]: EnvironmentGroup.DEV,
  [Environment.INT]: EnvironmentGroup.DEV,
  [Environment.DEG]: EnvironmentGroup.DEV,
  [Environment.BLD]: EnvironmentGroup.DEV,
  [Environment.TST]: EnvironmentGroup.TST,
  [Environment.ACC]: EnvironmentGroup.QAT,
  [Environment.PRE]: EnvironmentGroup.PRE,
  [Environment.EVA]: EnvironmentGroup.PRE,
  [Environment.EDU]: EnvironmentGroup.PRE,
  [Environment.PRD]: EnvironmentGroup.NONE,
};
@Component({
  selector: 'top-nav',
  standalone: true,
  imports: [
    AppnameLogoComponent,
    EnvDirective,
    SidebarModule,
    ScrollDetectDirective,
    ThemeSwitchComponent,
    LanguageSwitchComponent,
    BurgerComponent,
    UserMenuComponent,
    TranslocoDirective,
  ],
  templateUrl: './top-nav.component.html',
  styleUrl: './top-nav.component.scss',
})
export class TopNavComponent {
  user = input({ fullname: 'John Doe' });
  envName = computed(() => this.config.envName);
  isMobileNavVisible = false;
  envGroup = computed(() => envMapper[this.envName()]);
  private config = inject(ConfigService);
}
