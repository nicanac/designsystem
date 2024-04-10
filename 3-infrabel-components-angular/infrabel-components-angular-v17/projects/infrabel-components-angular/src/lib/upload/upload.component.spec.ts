import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadComponent } from './upload.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { TranslateModule } from '@ngx-translate/core';
import { TranslateTestingModule } from 'ngx-translate-testing';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';
import { UploadFile } from './upload.interface';

describe('UploadComponent', () => {
  let component: UploadComponent;
  let fixture: ComponentFixture<UploadComponent>;
  // let formBuilder: FormBuilder;

  const messages = [
    'code: {0} - url: {1} - type: {2}',
    '{0} - line: {1} - column: {2}'
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        HttpClientModule,
        InputTextModule,
        FileUploadModule,
        ReactiveFormsModule,
        ProgressBarModule,
        AvatarModule,
        FileUploadDragDropDirective,
        TranslateModule.forRoot(),
        TranslateTestingModule.withTranslations({
          'en': {
            'infrabel.upload.invalidFileHttpResponse': messages[0],
            'infrabel.upload.invalidFileErrorEvent': messages[1]
          }
        })
      ],
      providers: [
        HttpClient,
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UploadComponent);
    component = fixture.componentInstance;
    // formBuilder = TestBed.inject(FormBuilder);
    fixture.detectChanges();
  });

  // const fqs = (selector: string) => fixture.nativeElement.querySelector(selector);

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
          type: 'text/plain'
        }
      ],
      currentFiles: [
        {
          lastModified: 1533276674178,
          name: 'primeng.txt',
          size: 179,
          type: 'text/plain'
        }
      ]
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

  it('should update uploaded file name and emit event if name control is valid', () => {
    const validControl = { invalid: false, value: 'NewFileName', markAsTouched: jest.fn() };
    component.getNameControl = jest.fn().mockReturnValue(validControl);
    const uploadedFiles = [{ name: 'OldFileName', inputReadonly: false, fileUploaded: null } as UploadFile];

    const emitSpy = jest.spyOn(component.onRename, 'emit');
    component.uploadedFiles = uploadedFiles;

    component.checkUploadedFile(new Event('renameEvent'), 0);

    expect(component.getNameControl).toHaveBeenCalledWith(0);
    expect(component.uploadedFiles[0].name).toBe('NewFileName');

    expect(emitSpy).toHaveBeenCalledWith(expect.objectContaining({
      newFileName: 'NewFileName',
      file: null
    }));

    expect(component.uploadedFiles[0].inputReadonly).toBe(true);
  });

  it('should mark name control as touched if rename to invalid file name', () => {
    const invalidControl = { invalid: true, markAsTouched: jest.fn() };
    component.getNameControl = jest.fn().mockReturnValue(invalidControl);
    component.checkUploadedFile(new Event('renameEvent'), 0);
    expect(invalidControl.markAsTouched).toHaveBeenCalled();
  });

  it('should return urlDocument FormControl', () => {
    const urlDocumentFormControl = new FormControl('http://example.com');
    jest.spyOn(component.uploadForm, 'get').mockReturnValue(urlDocumentFormControl);
    const result = component.urlDocumentFormControl;
    expect(component.uploadForm.get).toHaveBeenCalledWith('urlDocument');
    expect(result).toBe(urlDocumentFormControl);
  });

  it('should return true if invalid document url', () => {
    const urlDocumentFormControl = new FormControl('http://example.com');
    urlDocumentFormControl.setErrors({ 'invalid': true });
    urlDocumentFormControl.markAsTouched();
    jest.spyOn(component.uploadForm, 'get').mockReturnValue(urlDocumentFormControl);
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
        start: false
      },
      {
        name: 'filename2',
        size: 0,
        progress: 100,
        previousTime: 0,
        estimatedTimeRemaining: 'estimatedTimeRemaining2',
        start: false
      }];

    component.inProgressFiles = JSON.parse(JSON.stringify(inProgessFiles));
    component.deleteFile(0);
    expect(component.inProgressFiles.length).toEqual(1);
    expect(component.inProgressFiles[0]).toEqual(inProgessFiles[1]);
  });

  it('should remove message element at specific index from array', () => {
    const msgs = [
      { severity: 'error', detail: 'detail1', summary: 'summary1' },
      { severity: 'error', detail: 'detail2', summary: 'summary2' },
      { severity: 'error', detail: 'detail3', summary: 'summary3' }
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
      { severity: 'error', detail: 'detail3', summary: 'filename2: summary3' }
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

    const result = component.getInvalidFileHttpResponseDetail(status, url, type);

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

    const result = component.getInvalidFileErrorEventDetail(source, line, column);

    expect(result).toEqual(expected);
  });


});
