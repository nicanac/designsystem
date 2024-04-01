import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileUpload, FileUploadHandlerEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { Message } from 'primeng/api';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { UploadComponent, FileUploadDragDropDirective } from '../../../../../infrabel-components-angular/src/public-api';

@Component({
  selector: 'demo-file-upload',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FileUploadModule,
    ProgressBarModule,
    TranslateModule,
    DemoPageTitleComponent,
    FileUploadDragDropDirective,
    UploadComponent
  ],
  providers: [
    HttpClient,
    TranslateService
  ],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
  @ViewChild('fileupload') fileUpload: FileUpload;

  total = 0;
  progress = 0;
  uploadedFiles: { name: string; size: number }[] = [];
  inProgressFiles: { name: string; size: number }[] = [];

  constructor(
    private translate: TranslateService,
    private httpClient: HttpClient) {}

  get inProgress(): boolean {
    // return this.progress > 0 && this.progress < 100;
    return this.inProgressFiles?.length > 0;
  }

  get hasErrors(): boolean {
    return this.fileUpload?.msgs && this.fileUpload.msgs.length > 0;
  }

  get messages(): Message[] {
    return this.fileUpload?.msgs ?? [];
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

  uploadHandler(event: FileUploadHandlerEvent) {
    this.uploadedFiles = [];
    this.inProgressFiles = [];
    const files = event.files;
    this.total = event.files.length + this.messages.length;
    let count = 0;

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
            this.inProgressFiles.push({ name: file.name, size: file.size});
            this.progress = Math.round(100 * r.loaded / r.total);
          } else if (r.type === HttpEventType.Response) {
            this.uploadedFiles.push({ name: file.name, size: file.size });
            this.inProgressFiles = this.inProgressFiles.filter(f => f.name !== file.name);
            count++;
            if (count === this.total) {
              this.progress = 100;
            }
          }
        },
        error: (e: HttpErrorResponse) =>
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: `code: ${e.status} - url: ${e.url} - type: ${e.type}`
          })
        /* ,
        complete: () =>
          console.log('upload complete: ', file.name) */
      });
    });
  }

  removeMessage(index: number) {
    this.fileUpload.msgs.splice(index, 1);
  }

  getFailedFileName(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    return (s.length > 1) ? s[0] : '';
  }

  getErrorMessage(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    const m = (s.length > 1) ?
      `${s[1] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}` :
      `${s?.[0] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}`;
    return m.trim();
  }

  remove(index: number) {
    this.uploadedFiles.splice(index, 1);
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
