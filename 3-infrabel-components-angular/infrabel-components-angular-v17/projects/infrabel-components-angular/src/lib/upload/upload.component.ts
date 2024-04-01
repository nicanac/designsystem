import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileSelectEvent, FileUpload, FileUploadHandlerEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { Message } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';


interface InProgressFile {
  name: string;
  size: number;
  progress: number;
  previousTime: number;
  estimatedTimeRemaining: string;
}

interface UploadFile {
  name: string;
  size: number;
  inputReadonly: boolean;
}

@Component({
  selector: 'inf-upload',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    InputTextModule,
    FileUploadModule,
    FormsModule,
    ProgressBarModule,
    TranslateModule,
    FileUploadDragDropDirective
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  @ViewChild('fileupload') fileUpload: FileUpload;

  @Input() name: string | undefined;
  @Input() url: string | undefined = 'https://www.primefaces.org/cdn/api/upload.php';
  @Input() method: 'post' | 'put' | undefined = 'post';
  @Input() accept: string | undefined = 'image/*,application/pdf';
  @Input() disabled: boolean | undefined = false;
  @Input() maxFileSize: number | undefined = 1000000;
  @Input() fileLimit: number | undefined;

  @Output() onSelect: EventEmitter<FileSelectEvent> = new EventEmitter<FileSelectEvent>();

  total = 0;
  estimatedTimeRemaining = '';
  uploadedFiles: UploadFile[] = [];
  inProgressFiles: InProgressFile[] = [];

  constructor(
    private translate: TranslateService,
    private httpClient: HttpClient) {}

  get inProgress(): boolean {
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

  onFileUploadSelect(event: FileSelectEvent) {
    this.onSelect.emit(event);
  }

  uploadHandler(event: FileUploadHandlerEvent) {
    this.uploadedFiles = [];

    this.inProgressFiles = event.files.map(file => ({
      name: file.name,
      size: file.size,
      progress: 0,
      previousTime: Date.now(),
      estimatedTimeRemaining: ''
    }));

    this.total = event.files.length + this.messages.length;

    event.files.forEach(file => {
      const formData: FormData = new FormData();
      formData.append('file', file);

      const request =
        (this.method && this.method.toLowerCase() === 'put') ?
        this.httpClient.put(this.url, formData, {
          reportProgress: true,
          observe: 'events'
        }) :
        this.httpClient.post(this.url, formData, {
          reportProgress: true,
          observe: 'events'
        });

      request.subscribe({
        next: (r) => {
          const inProgressFile = this.inProgressFiles.filter(p => p.name === file.name)?.[0];
          // const inProgressFile = this.inProgressFiles?.[0];
          if (inProgressFile) {
            if (r.type === HttpEventType.UploadProgress) {
              this.determineProgress(inProgressFile, r.loaded, r.total);
            } else if (r.type === HttpEventType.Response) {
              inProgressFile.progress = 100;
              inProgressFile.estimatedTimeRemaining = '0s';
            }
          }
        },
        error: (e: HttpErrorResponse) => {
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: `code: ${e.status} - url: ${e.url} - type: ${e.type}`
          });
        },
        complete: () => {
          this.uploadedFiles.push({
            name: file.name,
            size: file.size,
            inputReadonly: true
          });
          this.inProgressFiles = this.inProgressFiles.filter(f => f.name !== file.name);
          // this.inProgressFiles.splice(0, 1);
        }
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
    console.log('delete', this.uploadedFiles[index].name, this.uploadedFiles[index].inputReadonly);
    this.uploadedFiles.splice(index, 1);
  }

  editUploadedFile(index: number) {
    this.uploadedFiles[index].inputReadonly = false;
    console.log('edit', this.uploadedFiles[index].name, this.uploadedFiles[index].inputReadonly);
  }

  checkUploadedFile(index: number) {
    this.uploadedFiles[index].inputReadonly = true;
    console.log('check', this.uploadedFiles[index]?.name, this.uploadedFiles[index].inputReadonly);
  }

  formatSize(bytes: number) {
    return this.fileUpload ? this.fileUpload.formatSize(bytes) : '';
  }

  private determineProgress(file: InProgressFile, bytesUploaded: number, totalBytes: number) {
    file.progress = Math.round(100 * bytesUploaded / totalBytes);
    const currentTime = Date.now();
    const elapsedTimeInSeconds = (currentTime - file.previousTime) / 1000;
    file.previousTime = currentTime;
    const uploadSpeed = bytesUploaded / elapsedTimeInSeconds;
    const totalBytesRemaining = totalBytes - bytesUploaded;
    file.estimatedTimeRemaining = `${Math.round(totalBytesRemaining / uploadSpeed)}s`;
  }
}

