import { Component } from '@angular/core';
import { ToastType, ToasterComponent } from '../../../../../infrabel-components-angular/src/lib/toaster/toaster.component';
import { ButtonModule } from 'primeng/button';
import { DemoPageTitleComponent } from 'src/app/demo-page-title/demo-page-title.component';

@Component({
  selector: 'toasterpage',
  standalone: true,
  imports: [ToasterComponent, ButtonModule, DemoPageTitleComponent],
  templateUrl: './toasterpage.component.html',
  styleUrl: './toasterpage.component.css'
})
export class ToasterPageComponent {
  constructor(){

  }

  public showToast( infToastRef: ToasterComponent ) {
      infToastRef.showToast(ToastType.Info,'Toast title','Toast text details', 'http://www.infrabel.be');
  }
  
}
