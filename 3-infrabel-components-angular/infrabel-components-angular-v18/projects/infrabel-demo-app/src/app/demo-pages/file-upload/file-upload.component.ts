import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { UploadComponent } from '../../../../../infrabel-components-angular/src/public-api';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';

@Component({
  selector: 'demo-file-upload',
  standalone: true,
  imports: [
    CommonModule,
    DemoPageTitleComponent,
    UploadComponent,
    DemoPageSourceComponent
  ],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
}
