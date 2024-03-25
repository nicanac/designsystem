import { Component, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BadgeModule } from 'primeng/badge';
import { ChipModule } from 'primeng/chip';
import { FileUpload, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';

@Component({
  selector: 'upload',
  standalone: true,
  imports: [
    BadgeModule,
    ChipModule,
    FileUploadModule,
    ProgressBarModule,
    TranslateModule,
    DemoPageTitleComponent
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  @ViewChild('fileupload') fileUpload1: FileUpload;

  files: any[] = [];

  progress = 0;
  filesInProgress = 0;

  constructor(private translate: TranslateService) {}

  onUpload(event: any) {
    this.filesInProgress += event.files.length;
    console.log('onUpload', event);
  }

  onProgress(event: any) {
    this.progress = Math.round((event.progress * 100) / event.total);
    if (event.progress === event.total) {
      this.filesInProgress--;
    }
    console.log('onProgress', event);
  }

  onSelect(event: any) {
    this.files = event.files;
    console.log('onSelect', this.files);
  }

  onRemoveFile(file: any) {
    console.log('remove', file);
  }
}
