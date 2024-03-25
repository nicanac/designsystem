import { Component, OnInit, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { BreadCrumbsDirective } from '../bread-crumbs/bread-crumbs.directive';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';

@Component({
  selector: 'inf-bread-crumb-c2',
  standalone: true,
  imports: [
    BreadcrumbModule,
    BreadCrumbsDirective,
    OverlayPanelModule,
  ],
  templateUrl: './bread-crumb-c2.component.html',
  styleUrl: './bread-crumb-c2.component.scss',
  providers: [OverlayPanelModule]
})
export class BreadCrumbC2Component implements OnInit{

  @ViewChild('overlayPanel') overlayPanel: OverlayPanel;

  itemsReponsive: MenuItem[] | undefined;
  i =0;

  ngOnInit() {
    this.itemsReponsive = [{ label: 'Home Long Text ', index:1 }, { label: 'Software' }, { label: 'Project Management'}, { label: 'Microsoft Project' }];
  }

  toggleOverlayPanel(id: string) {
    const button = document.getElementById(id);
      this.overlayPanel.show({
        baseZIndex: 1000,
        target : button
      });
  }


  onOverlayPanelToggled($event: string) {
        this.toggleOverlayPanel($event);
  }
}
