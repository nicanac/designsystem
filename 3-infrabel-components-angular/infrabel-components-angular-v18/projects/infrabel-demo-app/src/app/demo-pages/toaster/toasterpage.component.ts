import { Component, ViewChild } from '@angular/core';
import { Button } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import {
  ToastComponent,
  ToastSeverity,
} from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'toasterpage',
  standalone: true,
  imports: [ToastComponent, Button, DemoPageTitleComponent],
  templateUrl: './toasterpage.component.html',
  styleUrl: './toasterpage.component.css',
})
export class ToasterPageComponent {
  @ViewChild(ToastComponent)
  toaster: ToastComponent;

  public toastSeverity = ToastSeverity;

  public showToastDefaultIconWithoutTimer(severity: ToastSeverity) {
    this.toaster.showToast(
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

  public showToastDefaultIcon(severity: ToastSeverity) {
    this.toaster.showToast(
      severity,
      'Toast title',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.',
      'far fa-icons',
    );
  }

  public showToastWithoutIcon(severity: ToastSeverity) {
    this.toaster.showToast(
      severity,
      'Toast title',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.',
      undefined,
    );
  }

  public showToastWithAction(severity: ToastSeverity, icon?: string) {
    this.toaster.showToast(
      severity,
      'Toast with action',
      'The action creates a new toast of the same severity',
      icon,
      null,
      'Replicate Toast!',
      () => {
        this.toaster.showToast(
          severity,
          'Action created toast',
          null,
          'Lorem ipsum dolor sit amet',
        );
      },
    );
  }
}

