import { Component, ViewChild } from '@angular/core';
import { Button } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  ToastComponent,
  ToastSeverity,
} from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'toasterpage',
  standalone: true,
  imports: [ToastComponent, Button, DemoPageTitleComponent, DemoPageSourceComponent],
  templateUrl: './toasterpage.component.html',
  styleUrl: './toasterpage.component.css',
})
export class ToasterPageComponent {
  @ViewChild(ToastComponent)
  toaster: ToastComponent;

  toastSeverity = ToastSeverity;

  showToastDefaultIconWithoutTimer(severity: ToastSeverity) {
    this.toaster.add(
      severity,
      'Toast title',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.',
      'far fa-icons',
      null,
      null,
      null,
      true,
    );
  }

  showToastDefaultIcon(severity: ToastSeverity) {
    this.toaster.add(
      severity,
      'Toast title',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.',
      'far fa-icons',
    );
  }

  showToastWithoutIcon(severity: ToastSeverity) {
    this.toaster.add(
      severity,
      'Toast title',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.',
      undefined,
    );
  }

  showToastWithAction(severity: ToastSeverity, icon?: string) {
    this.toaster.add(
      severity,
      'Toast with action',
      'The action creates a new toast of the same severity',
      icon,
      null,
      'Replicate Toast!',
      () => {
        this.toaster.add(
          severity,
          'Action created toast',
          null,
          'Lorem ipsum dolor sit amet',
        );
      },
    );
  }

  clearAll() {
    this.toaster.deleteAll();
  }
}

