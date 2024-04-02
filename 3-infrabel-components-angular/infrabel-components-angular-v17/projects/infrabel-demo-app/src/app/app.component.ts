import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { primeNGModules } from '../primeng-modules';

import { FormsModule } from '@angular/forms';
import * as lib from '../../../infrabel-components-angular/src/public-api';
import { DemoMenuComponent } from './demo-menu/demo-menu.component';
import { TranslateModule } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    lib.LanguageSwitchComponent,
    lib.ThemeSwitchComponent,
    lib.AppnameLogoComponent,
    lib.CatalogComponent,
    lib.SearchBarComponent,
    lib.ShoppingBasketDropdownComponent,
    lib.SwipeComponent,
    DemoMenuComponent,
    ...primeNGModules,
    TranslateModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Infrabel Library demo app';
  isBasketVisible = false;
  catalogItems: MenuItem[] = [
    {
      label: 'ICT',
      url: 'https://servicecatalog.infrabel.be/web/',
    },
  ];

  search(e: any) {
    console.log(e);
  }
}

