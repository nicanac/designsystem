import { Component, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ToastComponent } from '../../../../../infrabel-components-angular/src/lib/toaster/toast.component';
import { ToastSeverity } from '../../../../../infrabel-components-angular/src/lib/toaster/toast.severity';

@Component({
  selector: 'toasterpage',
  standalone: true,
  imports: [ToastComponent, ButtonModule, DemoPageTitleComponent],
  templateUrl: './toasterpage.component.html',
  styleUrl: './toasterpage.component.css'
})
export class ToasterPageComponent {

  @ViewChild(ToastComponent) 
  toaster: ToastComponent;
  
  public toastSeverity = ToastSeverity;

  public showToast( severity: ToastSeverity) {
      this.toaster.showToast(severity,'Toast title', 'far fa-icons', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis congue nisi.', 'Undo');
  }
  
}
