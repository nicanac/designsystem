import { Component, ViewChild } from '@angular/core';
import { ToastComponent } from '../../../../../infrabel-components-angular/src/lib/toaster/toast.component';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ToastType } from '../../../../../infrabel-components-angular/src/lib/toaster/toast.types';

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
  
  public toastTypes = ToastType;

  public showToast( type: ToastType) {
      this.toaster.showToast(type,'Toast title','Toast text details', 'http://www.infrabel.be');
  }
  
}
