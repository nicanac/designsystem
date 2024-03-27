import { CommonModule, JsonPipe } from '@angular/common';
import { HttpClient, HttpClientModule, HttpErrorResponse, HttpEventType, HttpResponse } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileSelectEvent, FileUpload, FileUploadHandlerEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { FileUploadDragDropDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'upload',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FileUploadModule,
    ProgressBarModule,
    TranslateModule,
    DemoPageTitleComponent,
    FileUploadDragDropDirective,
    JsonPipe
  ],
  providers: [
    JsonPipe,
    HttpClient,
    TranslateService
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  @ViewChild('fileupload') fileUpload: FileUpload;

  total = 0;
  progress = 0;
  failedFiles: { name: string; error: string }[] = [];
  uploadedFiles: { name: string; size: number }[] = [];

  constructor(
    private translate: TranslateService,
    private httpClient: HttpClient,
    private json: JsonPipe) {}

  get uploading(): boolean {
    return this.progress > 0 && this.progress < 100;
  }

  choose() {
    this.fileUpload.choose();
  }

  onFocus() {
    this.fileUpload.onFocus();
  }

  onBlur() {
    this.fileUpload.onBlur();
  }

  onSelect(event: FileSelectEvent) {
    for (const file of event.files) {
      console.log('select:', file?.name, (this.fileUpload.msgs) ? true : false);
    }
  }

  uploadHandler(event: FileUploadHandlerEvent) {
    const files = event.files;
    this.total = event.files.length;
    let count = 0;

    console.log('uploadHandler');

    this.failedFiles = [];
    this.uploadedFiles = [];

    files.forEach(file => {
      const formData: FormData = new FormData();
      formData.append('file', file);

      this.httpClient.post('https://www.primefaces.org/cdn/api/upload.php', formData, {
        reportProgress: true,
        observe: 'events'
      })
      .subscribe({
        next: (r) => {
          if (r.type === HttpEventType.UploadProgress) {
            this.progress = Math.round(100 * r.loaded / r.total);
          } else if (r.type === HttpEventType.Response) {
            this.uploadedFiles.push({ name: file.name, size: file.size });
            count++;
            if (count === this.total) {
              this.progress = 100;
            }
          }
        },
        error: (e: HttpErrorResponse) =>
          this.failedFiles.push({ name: file.name, error: e.message })/* ,
        complete: () =>
          console.log('upload complete: ', file.name) */
      });
    });
  }

  remove(index: number) {
    this.uploadedFiles.splice(index, 1);
  }

  deleteFailedFile(index: number) {
    this.failedFiles.splice(index, 1);
  }

  deleteUploadedFile(index: number) {
    this.uploadedFiles.splice(index, 1);
  }

  saveUploadedFile(index: number) {
    console.log(this.uploadedFiles[index]?.name);
  }

  formatSize(bytes: number) {
    return this.fileUpload ? this.fileUpload.formatSize(bytes) : '';
  }
}
