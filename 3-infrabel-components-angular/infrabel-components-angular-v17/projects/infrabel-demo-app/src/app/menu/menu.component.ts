import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MenuItem, PrimeTemplate, SharedModule } from 'primeng/api';
import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'demo-app-menu',
  standalone: true,
  imports: [CommonModule, MenuModule, SharedModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Components',
        items: [
          {
            label: 'Buttons',
            routerLink: 'button',
          },
        ],
      },
      {
        label: 'Form Elements',
        items: [
          {
            label: 'Input Switch',
            routerLink: 'input-switch',
          },
          {
            label: 'Input Text',
            routerLink: 'input-text',
          },
          {
            label: 'Text Area',
            routerLink: 'text-area',
          },
          {
            label: 'Radio Button',
            routerLink: 'radio-button',
          },
          {
            label: 'Checkbox',
            routerLink: 'checkbox',
          },
          {
            label: 'Labeled Input Switch',
            routerLink: 'labeled-input-switch',
          },
          {
            label: 'Labeled Input',
            routerLink: 'labeled-input',
          },
        ],
      },
    ];
  }
}

