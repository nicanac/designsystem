import { CommonModule, JsonPipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileProgressEvent, FileUpload, FileUploadEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { MessageService } from 'primeng/api';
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
    TranslateService,
    MessageService
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  @ViewChild('fileupload') fileUpload: FileUpload;

  files: File[] = [];
  filesUploaded: File[] = [];
  filesInProgress: File[] = [];

  progress = 0;

  constructor(
    private translate: TranslateService,
    private messageService: MessageService,
    private json: JsonPipe) {}

  get uploading(): boolean {
    return this.fileUpload?.uploading ?? false;
  }

  get progressLabel(): string {
    return `${this.filesUploaded.length}/${this.files.length}`;
  }

  hasFiles(): boolean {
    return this.files && this.files.length > 0;
  }

  formatSize(bytes: number): string {
    return this.fileUpload?.formatSize(bytes) ?? '';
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

  onBeforeUpload() {
    this.filesInProgress = [...this.files];
  }

  onUpload(event: FileUploadEvent) {
    event.files.forEach(file => {
      this.filesUploaded.push(file);
      const index = this.filesInProgress.findIndex(f => f.name === file.name);
      if (index !== -1) {
        this.filesInProgress.splice(index, 1);
      }
    });
    this.messageService.add({severity: 'info', summary: 'File Uploaded', detail: ''});
  }

  onProgress(event: FileProgressEvent) {
    // this.progress = event.progress;
    this.progress = (this.filesUploaded.length / this.files.length) * 100;
  }

  onSelect(event: any) {
    this.files = event.files;
  }

  remove(event: Event, index: number) {
    console.log(event, index);
    this.fileUpload.remove(event, index);
  }

  deleteFile(event: Event, index: number) {
    console.log('delete', event, index);
  }

  saveFile(event: Event, index: number) {
    console.log('save', event, index);
  }
}
