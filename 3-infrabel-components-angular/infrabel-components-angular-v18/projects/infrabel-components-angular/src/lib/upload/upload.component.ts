import { CommonModule } from '@angular/common';
import {
  HttpClient,
  HttpClientModule,
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
  HttpHeaders,
} from '@angular/common/http';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  FileBeforeUploadEvent,
  FileProgressEvent,
  FileRemoveEvent,
  FileSelectEvent,
  FileSendEvent,
  FileUpload,
  FileUploadErrorEvent,
  FileUploadEvent,
  FileUploadHandlerEvent,
  FileUploadModule,
} from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { Message } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';
import {
  FileRenameEvent,
  InProgressFile,
  UploadFile,
} from './upload.interface';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { SkeletonModule } from 'primeng/skeleton';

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
    TranslocoDirective,
    FileUploadDragDropDirective,
    SkeletonModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss',
})
export class UploadComponent implements OnInit {
  /**
   * Reference to the primeng file upload component.
   */
  @ViewChild('fileupload') fileUpload: FileUpload;

  /**
   * Name of the request parameter to identify the files at backend.
   */
  @Input() name: string | undefined;

  /**
   * Remote url to upload the files.
   */
  @Input() url: string | undefined =
    'https://www.primefaces.org/cdn/api/upload.php';

  /**
   * HTTP method to send the files to the url such as "post" and "put".
   */
  @Input() method: 'post' | 'put' | undefined = 'post';

  /**
   * Comma-separated list of pattern to restrict the allowed file types. Can be any combination of either the MIME types (such as "image/*") or the file extensions (such as ".jpg").
   */
  @Input() accept: string | undefined = 'image/*,application/pdf';

  /**
   * Comma-separated list of file types for the upload.
   * It will be displayed in the error message if there is an attempt to upload a file with bad type.
   */
  @Input() filesSupportedText: string | undefined = 'PDF, SVG, ...';

  /**
   * Disables the upload functionality.
   */
  @Input() disabled: boolean | undefined = false;

  /**
   * Cross-site Access-Control requests should be made using credentials such as cookies, authorization headers or TLS client certificates.
   */
  @Input() withCredentials: boolean | undefined;

  /**
   * Maximum file size allowed in bytes.
   */
  @Input() maxFileSize: number | undefined = 1048576;

  /**
   * HttpHeaders class represents the header configuration options for an HTTP request.
   */
  @Input() headers: HttpHeaders | undefined;

  /**
   * Maximum number of files that can be uploaded.
   */
  @Input() fileLimit: number | undefined = undefined;

  /**
   * Callback to invoke when files are selected.
   * @param {FileSelectEvent} event - Select event.
   */
  @Output() onSelect: EventEmitter<FileSelectEvent> =
    new EventEmitter<FileSelectEvent>();

  /**
   * Callback to invoke before file upload is initialized.
   * @param {FileBeforeUploadEvent} event - Custom upload event.
   */
  @Output() onBeforeUpload: EventEmitter<FileBeforeUploadEvent> =
    new EventEmitter<FileBeforeUploadEvent>();

  /**
   * An event indicating that the request was sent to the server. Useful when a request may be retried multiple times, to distinguish between retries on the final event stream.
   * @param {FileSendEvent} event - Custom send event.
   */
  @Output() onSend: EventEmitter<FileSendEvent> =
    new EventEmitter<FileSendEvent>();

  /**
   * Callback to invoke when files are being uploaded.
   * @param {FileProgressEvent} event - Progress event.
   */
  @Output() onProgress: EventEmitter<FileProgressEvent> =
    new EventEmitter<FileProgressEvent>();

  /**
   * Callback to invoke when file upload is complete.
   * @param {FileUploadEvent} event - Custom upload event.
   */
  @Output() onUpload: EventEmitter<FileUploadEvent> =
    new EventEmitter<FileUploadEvent>();

  /**
   * Callback to invoke if file upload fails.
   * @param {FileUploadErrorEvent} event - Custom error event.
   */
  @Output() onError: EventEmitter<FileUploadErrorEvent> =
    new EventEmitter<FileUploadErrorEvent>();

  /**
   * Callback to invoke when a file is removed without uploading using clear button of a file.
   * @param {FileRemoveEvent} event - Remove event.
   */
  @Output() onRemove: EventEmitter<FileRemoveEvent> =
    new EventEmitter<FileRemoveEvent>();

  /**
   * Callback to invoke when a file is renamed with edit button on input file name uploaded.
   * @param {FileRenameEvent} event - Remove event.
   */
  @Output() onRename: EventEmitter<FileRenameEvent> =
    new EventEmitter<FileRenameEvent>();

  /**
   * Callback to invoke when files in queue are removed without uploading using clear all button.
   * @param {Event} event - Browser event.
   */
  @Output() onClear: EventEmitter<Event> = new EventEmitter<Event>();

  /**
   * As auto is true, upload begins automatically after selection is completed.
   */
  auto = true;

  /**
   * Counter incremented with each file upload.
   */
  count = 0;

  /**
   * Files uploaded + files in error.
   */
  total = 0;

  /**
   * Files uploaded array.
   */
  uploadedFiles: UploadFile[] = [];

  /**
   * Files currently being uploaded array.
   */
  inProgressFiles: InProgressFile[] = [];

  /**
   * Reactive form group of the upload component.
   */
  uploadForm: FormGroup;

  /**
   * Enable/disable rename file option (false).
   */
  renameFileOption = false;

  /**
   * Upload document error message if it's an upload file from a URL document.
   */
  uploadDocumentErrorMessage = '';

  private defaultPatternRegex = '[a-zA-Z0-9\\s_-]*';
  private urlDocumentPatternRegex =
    '(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?';  

  /**
   * Creates a new instance of the UploadComponent class.
   * @param httpClient - the Http client.
   * @param formBuilder - the form builder.
   */
  constructor(
    private httpClient: HttpClient,
    private formBuilder: FormBuilder,
  ) {}

  /**
   * Error messages array.
   */
  get messages(): Message[] {
    return this.fileUpload?.msgs ?? [];
  }

  /**
   * Names form array when the file(s) name(s) uploaded is/are renamed.
   */
  get namesFormArray() {
    return this.uploadForm.get('namesArray') as FormArray;
  }

  /**
   * URL document form control when the file is uploaded from URL document.
   */
  get urlDocumentFormControl() {
    return this.uploadForm.get('urlDocument') as FormControl;
  }

  /**
   * Has file upload from URL document in error.
   * True if error, false otherwise.
   */
  get hasUrlDocumentInError() {
    return (
      this.urlDocumentFormControl.errors && this.urlDocumentFormControl.touched
    );
  }

  /**
   * Called after Angular has initialized all data-bound properties of the directive to create upload reactive form.
   */
  ngOnInit() {
    this.uploadForm = this.formBuilder.group({
      namesArray: this.formBuilder.array([]),
      urlDocument: ['', Validators.pattern(this.urlDocumentPatternRegex)],
    });
  }

  /**
   * choose is triggered when click on choose button.
   */
  choose() {
    this.fileUpload.choose();
  }

  /**
   * onFocus is triggered when the upload component gains focus.
   */
  onFocus() {
    this.fileUpload.onFocus();
  }

  /**
   * onBlur is triggered when the upload component loses focus.
   */
  onBlur() {
    this.fileUpload.onBlur();
  }

  /**
   * Callback to invoke when files are selected.
   * @param event - File Select Event.
   */
  onFileUploadSelect(event: FileSelectEvent) {
    this.onSelect.emit(event);

    if (this.fileUpload.customUpload) {
      this.fileUpload.upload();
    }
  }

  /**
   * Callback to invoke in custom upload mode to upload the files manually.
   * @param event - File Upload Handler Event.
   */
  uploadHandler(event: FileUploadHandlerEvent) {
    this.inProgressFiles = event.files.map((file) => ({
      name: file.name,
      size: file.size,
      progress: 0,
      previousTime: Date.now(),
      estimatedTimeRemaining: '',
      start: this.auto,
    }));

    this.count = 0;
    this.total = event.files.length + this.messages.length;
    this.uploadDocumentErrorMessage = '';

    if (this.auto) {
      event.files.forEach((file) => {
        this.uploadFile(file.name);
      });
    }
  }

  /**
   * Supported MIME types for image thumbnail preview.
   */
  private readonly SUPPORTED_IMAGE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml'
  ] as const;
  /**
   * Determines if a file is an image based on its MIME type.
   * @param file - The file to check.
   * @returns True if the file is a supported image type, false otherwise.
   */
  isImage(file: File | undefined): boolean {
    if (!file) {
      return false;
    }
    return this.SUPPORTED_IMAGE_TYPES.includes(file.type as any);
  }

  /**
   * Upload a file based on its name.
   * @param name - File name.
   */
  uploadFile(name: string) {
    const formData: FormData = new FormData();

    this.onBeforeUpload.emit({ formData: formData });

    const file = this.fileUpload.files.filter((f) => f.name === name)?.[0];

    if (!file) {
      return;
    }

    formData.append(this.name, file, file.name);

    const inProgressFile = this.inProgressFiles.filter(
      (p) => p.name === file.name,
    )?.[0];

    if (!inProgressFile) {
      return;
    }

    inProgressFile.file = file;

    inProgressFile.fileUploaded = file;

    this.count++;
    inProgressFile.start = true;

    const request = this.httpClient.request(
      <string>this.method,
      this.url as string,
      {
        body: formData,
        headers: this.headers,
        reportProgress: true,
        observe: 'events',
        withCredentials: this.withCredentials,
      },
    );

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
            this.onProgress.emit({
              originalEvent: event,
              progress: inProgressFile.progress,
            });
            break;
          }
          case HttpEventType.Response: {
            inProgressFile.progress = 100;
            inProgressFile.estimatedTimeRemaining = '0s';
            if (event.status >= 200 && event.status < 300) {
              this.generateThumbnail(file).then((thumbnailUrl) => {
                inProgressFile.thumbnailUrl = thumbnailUrl;
                this.uploadedFiles.push({
                  name: file.name,
                  fileUploaded: file,
                  inputReadonly: true,
                  thumbnailUrl: thumbnailUrl,
                });
                this.addFormControl(file.name);
                this.onUpload.emit({ originalEvent: event, files: [file] });
              });
            } else {
              this.fileUpload.msgs.push({
                severity: 'error',
                summary: `${file.name}: ${event.statusText}`,
                detail: this.getInvalidFileHttpResponseDetail(
                  event.status,
                  event.url,
                  event.type.toString(),
                ),
              });
              this.uploadedFiles.push({
              name: file.name,
              fileUploaded: file,
              inputReadonly: true,
              thumbnailUrl: './assets/images/Light_Image-S.png',
            });
              this.onError.emit({ files: [file] });
            }
            this.inProgressFiles = this.inProgressFiles.filter(
              (f) => f.name !== file.name,
            );
            break;
          }
        }
      },
      error: (error) => {
        if (error instanceof HttpErrorResponse) {
          const e = error as HttpErrorResponse;
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: this.getInvalidFileHttpResponseDetail(
              e.status,
              e.url,
              e.type.toString(),
            ),
          });
          this.onError.emit({ files: [file] });
        } else if (error instanceof ErrorEvent) {
          const e = error as ErrorEvent;
          this.fileUpload.msgs.push({
            severity: 'error',
            summary: `${file.name}: ${e.message}`,
            detail: this.getInvalidFileErrorEventDetail(
              e.filename,
              e.lineno,
              e.colno,
            ),
          });
          this.uploadedFiles.push({
              name: file.name,
              fileUploaded: file,
              inputReadonly: true,
              thumbnailUrl: './assets/images/Light_Image-S.png',
            });
          this.onError.emit({ files: [file], error: e });
        }
        this.inProgressFiles = this.inProgressFiles.filter(
          (f) => f.name !== file.name,
        );
      },
    });

    if (this.count === this.fileUpload.files.length) {
      this.fileUpload.clear();
    }
  }

  /**
   * Generates a base64-encoded data URL for image file preview.
   * @param file - The image file to generate a thumbnail for.
   * @returns A promise that resolves to a data URL string.
   * @throws {Error} If the file cannot be read or is not a valid image.
   */
  generateThumbnail(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e: ProgressEvent<FileReader>) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          resolve(result);
        } else {
          reject(new Error('Failed to read file as data URL'));
        }
      };

      reader.onerror = (error) => {
        reject(new Error(`Failed to read file: ${file.name}`));
      };

      reader.readAsDataURL(file);
    });
  }

  /**
   * Handles the error event triggered when an image fails to load.
   * Replaces the failed image source with a default fallback image.
   * @param event - The error event triggered during image loading.
   */
  handleImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    target.src = './assets/images/Light_Image-S.png';
  }

  /**
   * Delete a file in progress based on its index in progress files array.
   * @param index - The file index to delete
   */
  deleteFile(index: number) {
    this.inProgressFiles.splice(index, 1);
  }

  /**
   * Clears the files list of upload component.
   */
  clear() {
    this.onClear.emit();
  }

  /**
   * Remove a error message based on its index in messages array.
   * @param index - error message index.
   */
  removeMessage(index: number) {
    this.fileUpload.msgs.splice(index, 1);
  }

  /**
   * Get failed file name based on its index in error messages array.
   * @param index - The error message index.
   */
  getFailedFileName(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    return s.length > 1 ? s[0] : '';
  }

  /**
   * Get the invalid Http error detail.
   * @param status - The Http status.
   * @param url - The url in error.
   * @param type - The error type.
   */
  getInvalidFileHttpResponseDetail(status: number, url: string, type: string) {
    return translate('infrabel.upload.invalidFileHttpResponse', {
      status,
      url,
      type,
    });
  }

  /**
   * Get the invalid error detail.
   * @param source - The code source.
   * @param line - The line number in error.
   * @param column - The column number in error.
   */
  getInvalidFileErrorEventDetail(source: string, line: number, column: number) {
    return translate('infrabel.upload.invalidFileErrorEvent', {
      source,
      line,
      column,
    });
  }

  /**
   * Get error message based on its index in messages array.
   * @param index - The error message index.
   */
  getErrorMessage(index: number) {
    const s = this.fileUpload.msgs[index].summary?.split(':') ?? [];
    const m =
      s.length > 1
        ? `${s[1] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}`
        : `${s?.[0] ?? ''} ${this.fileUpload?.msgs?.[index]?.detail ?? ''}`;
    return m.trim();
  }

  /**
   * Get the name reactive form control based on its index.
   * @param index - The form control index in names form array.
   */
  getNameControl(index: number) {
    return this.namesFormArray.at(index) as FormControl;
  }

  /**
   * Has the name reactive form control in error based on its index.
   * True if error, false otherwise.
   * @param index - The form control index in names form array.
   */
  hasNameInErrors(index: number) {
    return (
      this.getNameControl(index).errors && this.getNameControl(index).touched
    );
  }

  /**
   * Has the name reactive form control in error on required.
   * True if error, false otherwise.
   * @param index - The form control index in names form array.
   */
  hasNameRequired(index: number) {
    return this.getNameControl(index).hasError('required');
  }

  /**
   * Has the name reactive form control in error on pattern.
   * True if error, false otherwise.
   * @param index - The form control index in names form array.
   */
  hasInvalidName(index: number) {
    return this.getNameControl(index).hasError('pattern');
  }

  /**
   * Get error message based on its form control index.
   * @param index - The form control index in names form array.
   */
  getNameError(index: number) {
    return this.hasNameRequired(index)
      ? 'infrabel.upload.invalidFileNameRequired'
      : 'infrabel.upload.invalidFileNamePattern';
  }

  /**
   * Delete the file uploaded based on its index in files upload array.
   * @param event - The event.
   * @param index - The file uploaded index to delete.
   */
  deleteUploadedFile(event: Event, index: number) {
    this.onRemove.emit({
      originalEvent: event,
      file: this.uploadedFiles[index].fileUploaded,
    });
    this.uploadedFiles.splice(index, 1);
    this.namesFormArray.removeAt(index);
  }

  /**
   * Edit the file uploaded based on its index in files upload array for rename the name file.
   * @param index - The file upload index to edit.
   */
  editUploadedFile(index: number) {
    this.uploadedFiles[index].inputReadonly = false;
  }

  /**
   * Check the file uploaded based on its index in files upload array for check the new name file.
   * @param event - The event.
   * @param index - The file upload index to check.
   */
  checkUploadedFile(event: Event, index: number) {
    const control = this.getNameControl(index);
    if (control.invalid) {
      control.markAsTouched();
    } else {
      this.uploadedFiles[index].name = control.value;
      this.onRename.emit({
        newFileName: this.uploadedFiles[index].name,
        originalEvent: event,
        file: this.uploadedFiles[index].fileUploaded,
      });
      this.uploadedFiles[index].inputReadonly = true;
    }
  }

  /**
   * Upload the document from URL Document.
   */
  uploadDocument() {
    const control = this.urlDocumentFormControl;
    if (!!control.value && control.valid) {
      this.downloadUrlDocument(control.value);
    } else {
      control.markAsTouched();
    }
  }

  /**
   * Format size.
   * @param bytes - Number of bytes to format.
   /*/
  formatSize(bytes: number) {
    return this.fileUpload ? this.fileUpload.formatSize(bytes) : '';
  }

  private determineProgress(
    file: InProgressFile,
    bytesUploaded: number,
    totalBytes: number,
  ) {
    file.progress = Math.round((100 * bytesUploaded) / totalBytes);
    const currentTime = Date.now();
    const elapsedTimeInSeconds = (currentTime - file.previousTime) / 1000;
    file.previousTime = currentTime;
    const uploadSpeed = bytesUploaded / elapsedTimeInSeconds;
    const totalBytesRemaining = totalBytes - bytesUploaded;
    file.estimatedTimeRemaining = `${Math.round(
      totalBytesRemaining / uploadSpeed,
    )}s`;
  }

  private addFormControl(name: string) {
    let patternRegex = '';
    const extension = name.split('.')?.[1];
    if (!!extension) {
      patternRegex = `${this.defaultPatternRegex}\\.${extension}`;
    } else {
      patternRegex = this.defaultPatternRegex;
    }
    const control = this.formBuilder.control(name, [
      Validators.required,
      Validators.pattern(patternRegex),
    ]);
    this.namesFormArray.push(control);
  }

  private downloadUrlDocument(url: string) {
    const request = this.httpClient.get(url, { responseType: 'blob' });
    request.subscribe({
      next: (response: Blob) => {
        const filename = url.substring(url.lastIndexOf('/') + 1);
        const file = new File([response], filename, { type: response.type });
        this.onFileSelectEvent(file);
      },
      error: () => {
        this.uploadDocumentErrorMessage = translate(
          'infrabel.upload.invalidUploadUrlDocument',
          { url },
        );
      },
    });
  }

  private onFileSelectEvent(file: File) {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    const fileInput = this.fileUpload?.advancedFileInput?.nativeElement;
    if (fileInput) {
      fileInput.files = dataTransfer.files;
      fileInput.dispatchEvent(new Event('change'));
      this.urlDocumentFormControl.setValue('');
    }
  }
}