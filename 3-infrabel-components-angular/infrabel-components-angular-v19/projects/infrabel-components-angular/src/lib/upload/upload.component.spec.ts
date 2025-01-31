import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadComponent } from './upload.component';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HttpEventType, HttpRequest } from '@angular/common/http';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { of } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import {
  FileProgressEvent,
  FileRemoveEvent,
  FileSelectEvent,
  FileUploadErrorEvent,
  FileUploadEvent,
  FileUploadHandlerEvent,
  FileUploadModule,
} from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';
import { UploadFile } from './upload.interface';
import { getTranslocoModule } from '../test-utils';

class HttpClientStub {
  request(req: HttpRequest<any>) {
    if (req.url === 'URL_SUCCESS') {
      return of({ type: HttpEventType.Sent });
    }
    if (req.url === 'URL_PROGRESS') {
      return of({ type: HttpEventType.UploadProgress, loaded: 50, total: 100 });
    }
    if (req.url === 'URL_RESPONSE_SUCCESS') {
      return of({ type: HttpEventType.Response, status: 200 });
    }
    if (req.url === 'URL_RESPONSE_ERROR') {
      return of({
        type: HttpEventType.Response,
        url: 'http://example.com',
        status: 500,
      });
    }
    return of(null);
  }
}

describe('UploadComponent', () => {
  let component: UploadComponent;
  let fixture: ComponentFixture<UploadComponent>;
  let formBuilder: FormBuilder;
  let httpMock: HttpTestingController;

  const messages = [
    'code: {0} - url: {1} - type: {2}',
    '{0} - line: {1} - column: {2}',
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        HttpClientTestingModule,
        InputTextModule,
        FileUploadModule,
        ReactiveFormsModule,
        ProgressBarModule,
        AvatarModule,
        NoopAnimationsModule,
        FileUploadDragDropDirective,
        getTranslocoModule(),
      ],
      providers: [{ provide: HttpClient, useClass: HttpClientStub }],
    }).compileComponents();

    fixture = TestBed.createComponent(UploadComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
    jest.clearAllMocks(); // Clear all mocks to ensure no interference between tests
    fixture.destroy(); // Ensure the fixture is properly destroyed
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit onSelect event', () => {
    const eventMock = {
      originalEvent: new Event('originalEvent'),
      files: [
        {
          lastModified: 1533276674178,
          name: 'primeng.txt',
          size: 179,
          type: 'text/plain',
        },
      ],
      currentFiles: [
        {
          lastModified: 1533276674178,
          name: 'primeng.txt',
          size: 179,
          type: 'text/plain',
        },
      ],
    } as FileSelectEvent;

    component.onSelect.subscribe((event: FileSelectEvent) => {
      expect(event).toEqual(eventMock);
    });

    component.onFileUploadSelect(eventMock);
    fixture.detectChanges();
  });

  it('should emit onClear event', () => {
    const emitSpy = jest.spyOn(component.onClear, 'emit');
    component.clear();
    expect(emitSpy).toHaveBeenCalled();
  });

  it('should update uploaded file name and emit onRename event if name control is valid', () => {
    const validControl = {
      invalid: false,
      value: 'NewFileName',
      markAsTouched: jest.fn(),
    };
    component.getNameControl = jest.fn().mockReturnValue(validControl);
    const uploadedFiles = [
      {
        name: 'OldFileName',
        inputReadonly: false,
        fileUploaded: null,
      } as UploadFile,
    ];

    const emitSpy = jest.spyOn(component.onRename, 'emit');
    component.uploadedFiles = uploadedFiles;

    component.checkUploadedFile(new Event('renameEvent'), 0);

    expect(component.getNameControl).toHaveBeenCalledWith(0);
    expect(component.uploadedFiles[0].name).toBe('NewFileName');

    expect(emitSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        newFileName: 'NewFileName',
        file: null,
      }),
    );

    expect(component.uploadedFiles[0].inputReadonly).toBe(true);
  });

  it('emit onBeforeUpload event', () => {
    const blob = new Blob(
      [
        JSON.stringify([
          {
            lastModified: 1533276674178,
            name: 'primeng.txt',
            size: 179,
            type: 'text/plain',
          },
        ]),
      ],
      { type: 'application/json' },
    );

    component.fileUpload.files.push(new File([blob], 'primeng.txt'));

    const emitSpy = jest.spyOn(component.onBeforeUpload, 'emit');

    component.uploadFile('primeng.txt');
    fixture.detectChanges();

    expect(emitSpy).toHaveBeenCalled();
  });

  it('should emit onProgress event', () => {
    component.url = 'URL_PROGRESS';

    const mockEventUploadHandler = {
      files: [new File(null, 'primeng.txt')],
    } as FileUploadHandlerEvent;

    const mockEventProgress = {
      originalEvent: null,
      progress: 50,
    } as FileProgressEvent;

    const emitSpy = jest.spyOn(component.onProgress, 'emit');

    component.uploadHandler(mockEventUploadHandler);

    component.onProgress.subscribe((event: FileProgressEvent) => {
      expect(event.progress).toEqual(mockEventProgress.progress);
    });

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
    });
  });

  it('should emit onUpload event and update data and add form control', () => {
    component.url = 'URL_RESPONSE_SUCCESS';

    const mockEvent = {
      files: [new File(null, 'primeng.txt')],
    } as FileUploadHandlerEvent;

    const emitSpy = jest.spyOn(component.onUpload, 'emit');

    component.uploadHandler(mockEvent);

    component.onUpload.subscribe((event: FileUploadEvent) => {
      expect(event.files.length).toEqual(1);
      expect(event.files[0].name).toEqual('primeng.txt');
    });

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
      expect(component.inProgressFiles.length).toEqual(0);
      expect(component.uploadedFiles.length).toEqual(1);
      expect(component.uploadedFiles[0].name).toEqual('primeng.txt');
      expect(component.getNameControl(0).value).toEqual('primeng.txt');
    });
  });

  it('should emit onClear event all files uploaded', () => {
    component.url = 'URL_RESPONSE_SUCCESS';

    const mockEvent = {
      files: [new File(null, 'primeng1.txt'), new File(null, 'primeng2.txt')],
    } as FileUploadHandlerEvent;

    const emitSpy = jest.spyOn(component.onClear, 'emit');

    component.uploadHandler(mockEvent);

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
    });
  });

  it('should emit onError event and add error message', () => {
    component.url = 'URL_RESPONSE_ERROR';

    const mockEvent = {
      files: [new File(null, 'primeng.txt')],
    } as FileUploadHandlerEvent;

    const emitSpy = jest.spyOn(component.onError, 'emit');

    component.uploadHandler(mockEvent);

    component.onError.subscribe((event: FileUploadErrorEvent) => {
      expect(event.files.length).toEqual(1);
      expect(event.files[0].name).toEqual('primeng.txt');
    });

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
      expect(component.inProgressFiles.length).toEqual(0);
      expect(component.messages.length).toEqual(1);
    });
  });

  it('should emit onClear event if all files in error', () => {
    component.url = 'URL_RESPONSE_ERROR';

    const mockEvent = {
      files: [new File(null, 'primeng1.txt'), new File(null, 'primeng2.txt')],
    } as FileUploadHandlerEvent;

    const emitSpy = jest.spyOn(component.onClear, 'emit');

    component.uploadHandler(mockEvent);

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
    });
  });

  it('should emit onSend event', () => {
    component.url = 'URL_SUCCESS';

    const mockEvent = {
      files: [new File(null, 'primeng.txt')],
    } as FileUploadHandlerEvent;

    const emitSpy = jest.spyOn(component.onSend, 'emit');

    component.uploadHandler(mockEvent);

    fixture.whenStable().then(() => {
      expect(emitSpy).toHaveBeenCalled();
    });
  });

  it('should mark name control as touched if rename to invalid file name', () => {
    const invalidControl = { invalid: true, markAsTouched: jest.fn() };
    component.getNameControl = jest.fn().mockReturnValue(invalidControl);
    component.checkUploadedFile(new Event('renameEvent'), 0);
    expect(invalidControl.markAsTouched).toHaveBeenCalled();
  });

  it('should return urlDocument FormControl', () => {
    const urlDocumentFormControl = new FormControl('http://example.com');
    jest
      .spyOn(component.uploadForm, 'get')
      .mockReturnValue(urlDocumentFormControl);
    const result = component.urlDocumentFormControl;
    expect(component.uploadForm.get).toHaveBeenCalledWith('urlDocument');
    expect(result).toBe(urlDocumentFormControl);
  });

  it('should return true if invalid document url', () => {
    const urlDocumentFormControl = new FormControl('http://example.com');
    urlDocumentFormControl.setErrors({ 'invalid': true });
    urlDocumentFormControl.markAsTouched();
    jest
      .spyOn(component.uploadForm, 'get')
      .mockReturnValue(urlDocumentFormControl);
    const result = component.hasUrlDocumentInError;
    expect(result).toBeTruthy();
  });

  it('should remove inProgress element at specific index from array', () => {
    const inProgessFiles = [
      {
        name: 'filename1',
        size: 0,
        progress: 100,
        previousTime: 0,
        estimatedTimeRemaining: 'estimatedTimeRemaining1',
        start: false,
      },
      {
        name: 'filename2',
        size: 0,
        progress: 100,
        previousTime: 0,
        estimatedTimeRemaining: 'estimatedTimeRemaining2',
        start: false,
      },
    ];

    component.inProgressFiles = JSON.parse(JSON.stringify(inProgessFiles));
    component.deleteFile(0);
    expect(component.inProgressFiles.length).toEqual(1);
    expect(component.inProgressFiles[0]).toEqual(inProgessFiles[1]);
  });

  it('should remove message element at specific index from array', () => {
    const msgs = [
      { severity: 'error', detail: 'detail1', summary: 'summary1' },
      { severity: 'error', detail: 'detail2', summary: 'summary2' },
      { severity: 'error', detail: 'detail3', summary: 'summary3' },
    ];

    component.fileUpload.msgs = JSON.parse(JSON.stringify(msgs));
    component.removeMessage(1);

    expect(component.messages.length).toEqual(2);
    expect(component.messages[0]).toEqual(msgs[0]);
    expect(component.messages[1]).toEqual(msgs[2]);
  });

  it('should return file name of element at specific index from array', () => {
    const msgs = [
      { severity: 'error', detail: 'detail1', summary: 'filename1: summary1' },
      { severity: 'error', detail: 'detail2', summary: 'summary2' },
      { severity: 'error', detail: 'detail3', summary: 'filename2: summary3' },
    ];

    component.fileUpload.msgs = msgs;
    const filename1 = component.getFailedFileName(0);
    const filename2 = component.getFailedFileName(1);

    expect(filename1).toEqual('filename1');
    expect(filename2).toEqual('');
  });

  it('should return formatted http error message detail', () => {
    const status = 404;
    const url = 'url';
    const type = 'type';

    const expected = messages[0]
      .replace('{0}', status.toString())
      .replace('{1}', url)
      .replace('{2}', type);

    const result = component.getInvalidFileHttpResponseDetail(
      status,
      url,
      type,
    );

    expect(result).toEqual(expected);
  });

  it('should return formatted error event message detail', () => {
    const source = 'upload.component.spec.ts';
    const line = 3;
    const column = 1;

    const expected = messages[1]
      .replace('{0}', source)
      .replace('{1}', line.toString())
      .replace('{2}', column.toString());

    const result = component.getInvalidFileErrorEventDetail(
      source,
      line,
      column,
    );

    expect(result).toEqual(expected);
  });

  it('should return formatted error message (summary without filename + detail)', () => {
    const msgs = [
      { severity: 'error', detail: 'detail1', summary: 'filename1: summary1' },
      { severity: 'error', detail: 'detail2', summary: 'summary2' },
    ];

    component.fileUpload.msgs = msgs;
    const message1 = component.getErrorMessage(0);
    const message2 = component.getErrorMessage(1);

    expect(message1).toEqual('summary1 detail1');
    expect(message2).toEqual('summary2 detail2');
  });

  it('should return name form control at specific index form array', () => {
    const expectedControl1 = formBuilder.control('filename1');
    const expectedControl2 = formBuilder.control('filename2');

    component.ngOnInit();
    component.namesFormArray.push(formBuilder.control('filename1'));
    component.namesFormArray.push(formBuilder.control('filename2'));

    const control1 = component.getNameControl(0);
    const control2 = component.getNameControl(1);

    expect(control1.value).toEqual(expectedControl1.value);
    expect(control2.value).toEqual(expectedControl2.value);
  });

  it('should return true on invalid pattern and false on required (filename)', () => {
    const control = formBuilder.control('filename1.pdf2', [
      Validators.required,
      Validators.pattern('[a-zA-Z0-9\\s_-]*\\.pdf'),
    ]);

    component.ngOnInit();
    component.namesFormArray.push(control);
    control.markAsTouched();

    expect(component.hasNameInErrors(0)).toBeTruthy();
    expect(component.hasNameRequired(0)).toBeFalsy();
    expect(component.hasInvalidName(0)).toBeTruthy();
    expect(component.getNameError(0)).toEqual(
      'infrabel.upload.invalidFileNamePattern',
    );
  });

  it('should return true if filename is empty', () => {
    const control = formBuilder.control('', [
      Validators.required,
      Validators.pattern('[a-zA-Z0-9\\s_-]*\\.pdf'),
    ]);

    component.ngOnInit();
    component.namesFormArray.push(control);
    control.markAsTouched();

    expect(component.hasNameRequired(0)).toBeTruthy();
    expect(component.getNameError(0)).toEqual(
      'infrabel.upload.invalidFileNameRequired',
    );
  });

  it('should emit onRemove (and update form array and uploadedFiles) on delete file uploaded', () => {
    const uploadedFiles = [
      {
        name: 'filename1.pdf',
        inputReadonly: false,
        fileUploaded: null,
      } as UploadFile,
      {
        name: 'filename2.pdf',
        inputReadonly: false,
        fileUploaded: null,
      } as UploadFile,
    ];

    component.ngOnInit();

    component.namesFormArray.push(formBuilder.control('filename1.pdf'));
    component.namesFormArray.push(formBuilder.control('filename2.pdf'));

    component.uploadedFiles = JSON.parse(JSON.stringify(uploadedFiles));

    const mockEvent = {
      originalEvent: new Event('remove'),
      file: uploadedFiles[0].fileUploaded,
    };

    component.onRemove.subscribe((event: FileRemoveEvent) => {
      expect(event.file).toBe(mockEvent.file);
    });

    component.deleteUploadedFile(new Event('remove'), 0);

    expect(component.uploadedFiles.length).toEqual(1);
    expect(component.uploadedFiles[0]).toEqual(uploadedFiles[1]);
    expect(component.namesFormArray.length).toEqual(1);
    expect(component.namesFormArray.at(0).value).toEqual(uploadedFiles[1].name);
  });

  it('should mark control touch if url document is invalid', () => {
    component.ngOnInit();
    component.urlDocumentFormControl.setValue('test');
    component.uploadDocument();
    expect(component.urlDocumentFormControl.touched).toBeTruthy();
  });

  it('should call uploadFile method for each files (to upload) in uploadHandler if auto enabled', () => {
    component.accept = '.txt';
    component.auto = true;
    const files = [
      new File(null, 'file1.txt'),
      new File(null, 'file2.txt'),
      new File(null, 'file3.txt'),
    ];

    const uploadFileSpy = jest.spyOn(component, 'uploadFile');

    component.uploadHandler({ files });

    expect(uploadFileSpy).toHaveBeenCalledTimes(3);
  });

  it('should have the browse button and p-fileUpload disabled if component disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    const elementRef = fqs('.default-container .p-button[disabled]');
    expect(elementRef).not.toBeNull();
    expect(component.fileUpload.disabled).toBeTruthy();
  });

  it('should call choose method of p-fileUpload', () => {
    const fileUploadSpy = jest.spyOn(component.fileUpload, 'choose');
    fixture.detectChanges();
    component.choose();
    expect(fileUploadSpy).toHaveBeenCalled();
  });

  it('should call onFocus method of p-fileUpload', () => {
    const fileUploadSpy = jest.spyOn(component.fileUpload, 'onFocus');
    fixture.detectChanges();
    component.onFocus();
    expect(fileUploadSpy).toHaveBeenCalled();
  });

  it('should call onBlur method of p-fileUpload', () => {
    const fileUploadSpy = jest.spyOn(component.fileUpload, 'onBlur');
    fixture.detectChanges();
    component.onBlur();
    expect(fileUploadSpy).toHaveBeenCalled();
  });

  it('should put inputReadonly to true', () => {
    const uploadedFiles = [
      {
        name: 'filename1.pdf',
        inputReadonly: true,
        fileUploaded: null,
      } as UploadFile,
      {
        name: 'filename2.pdf',
        inputReadonly: true,
        fileUploaded: null,
      } as UploadFile,
    ];

    component.uploadedFiles = uploadedFiles;
    component.editUploadedFile(0);

    expect(component.uploadedFiles[0].inputReadonly).toBeFalsy();
    expect(component.uploadedFiles[1].inputReadonly).toBeTruthy();
  });
});

