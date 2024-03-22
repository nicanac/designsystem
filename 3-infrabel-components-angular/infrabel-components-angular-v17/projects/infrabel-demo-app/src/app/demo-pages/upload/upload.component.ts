import { Component } from '@angular/core';
import { FileUploadModule } from 'primeng/fileupload';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { PositionDirective } from '../../../../../infrabel-components-angular/src/public-api';


@Component({
  selector: 'upload',
  standalone: true,
  imports: [
    FileUploadModule,
    DemoPageTitleComponent,
    PositionDirective
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  files: [ 'test1.jpg', 'test2.jpg', 'test3.jpg'];

  onUpload(event: any): void {
    console.log(event);
  }
}
