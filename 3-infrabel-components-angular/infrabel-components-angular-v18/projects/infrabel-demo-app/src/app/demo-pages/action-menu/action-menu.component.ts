import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InfTemplateDirective } from '../../../../../infrabel-components-angular/src/lib/inf-template/inf-template.directive';
import {
  ActionMenuComponent,
  InfMenuItem,
  LabelTextDirective,
  OverlayDirective,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-action-menu',
  standalone: true,
  imports: [
    ActionMenuComponent,
    FormsModule,
    InfTemplateDirective,
    InputSwitchModule,
    Button,
    LabelTextDirective,
    OverlayDirective,
    DemoPageSourceComponent
  ],
  templateUrl: './action-menu.component.html',
  styleUrl: './action-menu.component.scss',
})
export class DemoActionMenuComponent {
  inputSwitchChecked: false;
  inputSwitchChecked2: false;
    items: InfMenuItem[] = [];
  smallItems: InfMenuItem[] = [];

  constructor() {
    this.items = [];
    this.items = [
      {
        icon: 'far fa-arrow-down-to-bracket',
        label: 'Download PDF <small>pdf (10Mb)</small>',
        routerLink: '/ddd',
      },
      { separator: true },
      {
        icon: 'far fa-grid-2',
        label: 'Action with submenu',
        items: [
          {
            icon: 'far fa-objects-align-left',
            label: 'Sub action 1',
            routerLink: '/action-menu',
          },
          { separator: true },
          {
            icon: 'far fa-objects-align-right',
            label: 'Sub action 2',
            command: () => {
              console.log('command');
            },
          },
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
        command: () => {
          console.log('command');
        },
      },
      {
        icon: 'far fa-paste',
        label: 'Duplicate',
        command: () => {
          console.log('command');
        },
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
        command: () => {
          console.log('command');
        },
      },
      { separator: true },
      { label: 'Disabled', disabled: true },
    ];

    this.smallItems = [
      { icon: 'far fa-edit', label: 'Edit', command: () => console.log('Edit') },
      { icon: 'fas fa-grip-vertical', label: 'Re-order', command: () => console.log('Reorder') },
      { icon: 'fa fa-trash', label: 'Delete', disabled: true, command: () => console.log('Delete') }
    ];
  }
}

