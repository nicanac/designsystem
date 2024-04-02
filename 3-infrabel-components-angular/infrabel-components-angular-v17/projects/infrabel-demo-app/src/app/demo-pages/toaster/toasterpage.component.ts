import { Component, ViewChild } from '@angular/core';
import { ToasterComponent } from '../../../../../infrabel-components-angular/src/lib/toaster/toaster.component';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';
import { ToastType } from '../../../../../infrabel-components-angular/src/lib/toaster/toast.types';

@Component({
  selector: 'toasterpage',
  standalone: true,
  imports: [ToasterComponent, ButtonModule, DemoPageTitleComponent],
  templateUrl: './toasterpage.component.html',
  styleUrl: './toasterpage.component.css'
})
export class ToasterPageComponent {

  @ViewChild(ToasterComponent) 
  toaster: ToasterComponent;
  
  public toastTypes = ToastType;

  public showToast( type: ToastType) {
      this.toaster.showToast(type,'Toast title','Toast text details', 'http://www.infrabel.be');
  }
  
}
