import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { NgIf } from '@angular/common';


@Component({
  selector: 'inf-menu',
  standalone: true,
  imports: [
    MenuModule,
    NgIf,
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit{
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Components',
        items: [
          {
            label: '<span class="text-xl font-bold">Buttons</span>',
            escape: false,
            icon: 'pi pi-refresh',
            iconClass: 'text-xl',
            url: "buttons"
          }
        ]
      },
      {
        label: 'Form Elements',
        items: [
          {
            label: 'Input Switch',
            icon: 'pi pi-external-link',
            url: "input-switch"
          },
          {
            label: 'Input Text',
            icon: 'pi pi-upload',

          }
        ]
      }
    ];
  }
}
//routerLink: '/fileupload'
