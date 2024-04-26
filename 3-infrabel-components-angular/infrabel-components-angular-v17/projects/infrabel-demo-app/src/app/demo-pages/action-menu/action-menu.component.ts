import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputSwitchModule } from 'primeng/inputswitch';
import { TieredMenuModule } from 'primeng/tieredmenu';
import {
  DismissAutoCloseDirective,
  LabelTextDirective,
  PositionDirective,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-action-menu',
  standalone: true,
  imports: [
    DismissAutoCloseDirective,
    FormsModule,
    TieredMenuModule,
    InputSwitchModule,
    ButtonModule,
    LabelTextDirective,
    PositionDirective,
  ],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
})
export class DemoActionMenuComponent {
  inputSwitchChecked: false;
  inputSwitchChecked2: false;
  items: MenuItem[];

  constructor() {
    this.items = [
      {
        icon: 'far fa-arrow-down-to-bracket',
        label: 'Download PDF <small>pdf (10Mb)</small>',
        routerLink: '/action-menu',
      },
      { separator: true },
      {
        icon: 'far fa-grid-2',
        label: 'Action with submenu',
        items: [
          { icon: 'far fa-objects-align-left', label: 'Sub action 1' },
          { separator: true },
          { icon: 'far fa-objects-align-right', label: 'Sub action 2' },
          { separator: true },
          {
            icon: 'far fa-objects-align-top',
            label: 'Sub action disabled',
            disabled: true,
          },
        ],
      },
      { separator: true },
      {
        icon: 'far fa-pen',
        label: 'Edit',
      },
      {
        icon: 'far fa-paste',
        label: 'Duplicate',
      },
      { separator: true },
      {
        label: 'Activate an option',
        inputSwitch: true,
      },
      { separator: true },
      {
        icon: 'far fa-sparkles',
        label: 'More actions',
      },
      { separator: true },
      { label: 'Disabled', disabled: true },
    ];
  }
}

