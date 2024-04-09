import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpErrorResponse, HttpEvent, HttpEventType, HttpHeaders } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileBeforeUploadEvent, FileProgressEvent, FileRemoveEvent, FileSelectEvent, FileSendEvent, FileUpload, FileUploadErrorEvent, FileUploadEvent, FileUploadHandlerEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { Message } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';
import { FileRenameEvent, InProgressFile, UploadFile } from './upload.interface';

@Component({
  selector: 'inf-upload',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    InputTextModule,
    FileUploadModule,
    ReactiveFormsModule,
    ProgressBarModule,
    AvatarModule,
    TranslateModule,
    FileUploadDragDropDirective
  ],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent implements OnInit {
  @ViewChild('fileupload') fileUpload: FileUpload;

  @Input() name: string | undefined;
  @Input() url: string | undefined = 'https://www.primefaces.org/cdn/api/upload.php';
  @Input() method: 'post' | 'put' | undefined = 'post';
  @Input() accept: string | undefined = 'image/*,application/pdf';
  @Input() filesSupportedText: string | undefined = 'PDF, SVG, ...';
  @Input() disabled: boolean | undefined = false;
  @Input() auto: boolean | undefined;
  @Input() withCredentials: boolean | undefined;
  @Input() maxFileSize: number | undefined = 1000000;
  @Input() headers: HttpHeaders | undefined;
  @Input() fileLimit: number | undefined = undefined;

  @Output() onSelect: EventEmitter<FileSelectEvent> = new EventEmitter<FileSelectEvent>();
  @Output() onBeforeUpload: EventEmitter<FileBeforeUploadEvent> = new EventEmitter<FileBeforeUploadEvent>();
  @Output() onSend: EventEmitter<FileSendEvent> = new EventEmitter<FileSendEvent>();
  @Output() onProgress: EventEmitter<FileProgressEvent> = new EventEmitter<FileProgressEvent>();
  @Output() onUpload: EventEmitter<FileUploadEvent> = new EventEmitter<FileUploadEvent>();
  @Output() onError: EventEmitter<FileUploadErrorEvent> = new EventEmitter<FileUploadErrorEvent>();
  @Output() onRemove: EventEmitter<FileRemoveEvent> = new EventEmitter<FileRemoveEvent>();
  @Output() onRename: EventEmitter<FileRenameEvent> = new EventEmitter<FileRenameEvent>();
  @Output() onClear: EventEmitter<Event> = new EventEmitter<Event>();

  count = 0;
  total = 0;
  uploadedFiles: UploadFile[] = [];
  inProgressFiles: InProgressFile[] = [];
  uploadForm: FormGroup;

  private defaultPatternRegex = '[a-zA-Z0-9\\s_-]*';
  private urlDocumentPatternRegex = '(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?';

  constructor(
    private translateService: TranslateService,
    private httpClient: HttpClient,
    private formBuilder: FormBuilder) {
  }

  get inProgress(): boolean {
    return this.inProgressFiles?.length > 0;
  }

  get hasErrors(): boolean {
    return this.fileUpload?.msgs && this.fileUpload.msgs.length > 0;
  }

  get messages(): Message[] {
    return this.fileUpload?.msgs ?? [];
  }

  get namesFormArray() {
    return this.uploadForm.get('namesArray') as FormArray;
  }

  get urlDocumentFormControl() {
    return this.uploadForm.get('urlDocument') as FormControl;
  }

  get hasUrlDocumentInError() {
    return this.urlDocumentFormControl.errors &&
      this.urlDocumentFormControl.touched &&
      this.urlDocumentFormControl.dirty;
  }

  get urlDocumentError() {
    return this.hasUrlDocumentInError ? 'infrabel.upload.invalidUrlDocumentPattern' : '';
  }

  get invalidFileLimitMessageDetail() {
    return this.translateService.instant('infrabel.upload.invalidFileLimitMessageDetail');
  }

  get invalidFileLimitMessageSummary() {
    return this.translateService.instant('infrabel.upload.invalidFileLimitMessageSummary');
  }

  get invalidFileSizeMessageDetail() {
    return this.translateService.instant('infrabel.upload.invalidFileSizeMessageDetail');
  }

  get invalidFileSizeMessageSummary() {
    return this.translateService.instant('infrabel.upload.invalidFileSizeMessageSummary');
  }

  get invalidFileTypeMessageDetail() {
    return this.translateService.instant('infrabel.upload.invalidFileTypeMessageDetail');
  }

  get invalidFileTypeMessageSummary() {
    return this.translateService.instant('infrabel.upload.invalidFileTypeMessageSummary');
  }

  ngOnInit() {
    this.uploadForm = this.formBuilder.group(
      { namesArray: this.formBuilder.array([]),
      urlDocument: ['', Validators.pattern(this.urlDocumentPatternRegex)] }
    );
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

    if (this.fileUpload.customUpload) {
      this.fileUpload.upload();
    }
  }

  uploadHandler(event: FileUploadHandlerEvent) {
    this.uploadedFiles = [];
    this.inProgressFiles = [];
    this.namesFormArray.clear();

    this.inProgressFiles = event.files.map(file => ({
      name: file.name,
      size: file.size,
      progress: 0,
      previousTime: Date.now(),
      estimatedTimeRemaining: '',
      start: this.auto
    }));

    this.count = 0;
    this.total = event.files.length + this.messages.length;

    if (this.auto) {
      event.files.forEach(file => { this.uploadFile(file.name); });
    }
  }

  uploadFile(name: string) {
    const formData: FormData = new FormData();

    this.onBeforeUpload.emit({ formData: formData });

    const file = this.fileUpload.files.filter(f => f.name === name)?.[0];

    if (!file) {
      return;
    }

    formData.append(this.name, file, file.name);

    const inProgressFile = this.inProgressFiles.filter(p => p.name === file.name)?.[0];

    if (!inProgressFile) {
      return;
    }

    this.count++;
    inProgressFile.start = true;

    const request = this.httpClient.request(<string>this.method, this.url as string, {
      body: formData,
      headers: this.headers,
      reportProgress: true,
      observe: 'events',
      withCredentials: this.withCredentials
    });

    request.subscribe({
      next: (event: HttpEvent<any>) => {
        switch (event.type) {
          case HttpEventType.Sent: {
            this.onSend.emit({ originalEvent: event, formData: formData });
            break;
          }
          case HttpEventType.UploadProgress: {
            if (event.loaded) {
              this.determineProgress(inProgressFile, event.loaded, event.total);
            }
            this.onProgress.emit({ originalEvent: event, progress: inProgressFile.progress });
            break;
          }
          case HttpEventType.Response: {
            inProgressFile.progress = 100;
            inProgressFile.estimatedTimeRemaining = '0s';
            if (event.status >= 200 && event.status < 300) {
              this.uploadedFiles.push({
                name: file.name,
                fileUploaded: file,
                inputReadonly: true
              });
              this.addFormControl(file.name);
              this.onUpload.emit({ originalEvent: event, files: [ file ] });
            } else {
              this.fileUpload.msgs.push({
                severity: 'error',
                summary: `${file.name}: ${event.statusText}`,
                detail: this.getInvalidFileHttpResponseDetail(
                  event.status,
                  event.url,
                  event.type.toString())
              });
              this.onError.emit({ files: [ file ] });
            }
            this.inProgressFiles = this.inProgressFiles.filter(f => f.name !== file.name);
            break;
          }
        }
      },
      error: error => {
        if (error instanceof HttpErrorResponse) {
          const e = error as HttpErrorResponse;
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: this.getInvalidFileHttpResponseDetail(
              e.status,
              e.url,
              e.type.toString())
          });
          this.onError.emit({ files: [ file ] });
        }
        else if (error instanceof ErrorEvent) {
          const e = error as ErrorEvent;
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: this.getInvalidFileErrorEventDetail(e.filename, e.lineno, e.colno)
          });
          this.onError.emit({ files: [ file ], error: e });
        }
        this.inProgressFiles = this.inProgressFiles.filter(f => f.name !== file.name);
      }
    });

    if (this.count === this.fileUpload.files.length) {
      this.fileUpload.clear();
    }
  }

  deleteFile(index: number) {
    this.inProgressFiles.splice(index, 1);
  }

  clear() {
    this.onClear.emit();
  }

  removeMessage(index: number) {
    this.fileUpload.msgs.splice(index, 1);
  }

  getFailedFileName(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    return (s.length > 1) ? s[0] : '';
  }

  getInvalidFileHttpResponseDetail(status: number, url: string, type: string) {
    const message = this.translateService.instant('infrabel.upload.invalidFileHttpResponse');
    return message.replace('{0}', status).replace('{1}', url).replace('{2}', type);
  }

  getInvalidFileErrorEventDetail(source: string, line: number, column: number) {
    const message = this.translateService.instant('infrabel.upload.invalidFileErrorEvent');
    return message.replace('{0}', source).replace('{1}', line).replace('{2}', column);
  }

  getErrorMessage(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    const m = (s.length > 1) ?
      `${s[1] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}` :
      `${s?.[0] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}`;
    return m.trim();
  }

  getNameControl(index: number) {
    return this.namesFormArray.at(index) as FormControl;
  }

  hasNameInErrors(index: number) {
    return this.getNameControl(index).errors && this.getNameControl(index).touched;
  }

  hasNameRequired(index: number) {
    return this.getNameControl(index).hasError('required');
  }

  hasInvalidName(index: number) {
    return this.getNameControl(index).hasError('pattern');
  }

  getNameError(index: number) {
    return this.hasNameRequired(index) ?
      'infrabel.upload.invalidFileNameRequired' :
      'infrabel.upload.invalidFileNamePattern';
  }

  deleteUploadedFile(event: Event, index: number) {
    this.onRemove.emit({ originalEvent: event, file: this.uploadedFiles[index].fileUploaded });
    this.uploadedFiles.splice(index, 1);
    this.namesFormArray.removeAt(index);
  }

  editUploadedFile(index: number) {
    this.uploadedFiles[index].inputReadonly = false;
  }

  checkUploadedFile(event: Event, index: number) {
    const control = this.getNameControl(index);
    if (control.invalid) {
      control.markAsTouched();
    } else {
      this.uploadedFiles[index].name = control.value;
      this.onRename.emit({
        newFileName: this.uploadedFiles[index].name,
        originalEvent: event,
        file: this.uploadedFiles[index].fileUploaded
      });
      this.uploadedFiles[index].inputReadonly = true;
    }
  }

  addNewUrlDocument() {
    const control = this.urlDocumentFormControl;
    if (control.invalid) {
      control.markAsTouched();
    }
  }

  /* downloadUrlDocument(event: Event) {
    const url = this.urlDocumentFormControl.value;
    this.httpClient.get(url, { responseType: 'blob' }).subscribe((response: Blob) => {
      const filename = url.substring(url.lastIndexOf('/') + 1);
      const file = new File([response], filename, { type: response.type });
      console.log(filename, file);
      this.onFileUploadSelect({ originalEvent: event, files: [ file ], currentFiles: [ file ] });
    });
  } */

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

  private addFormControl(name: string) {
    console.log(name);
    let patternRegex = '';
    const extension = name.split('.')?.[1];
    if (!!extension) {
      patternRegex = `${this.defaultPatternRegex}\\.${extension}`;
    } else {
      patternRegex = this.defaultPatternRegex;
    }
    const control = this.formBuilder.control(name, [Validators.required, Validators.pattern(patternRegex)]);
    this.namesFormArray.push(control);
  }
}
