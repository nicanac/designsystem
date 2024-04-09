import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UploadComponent } from './upload.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { ProgressBarModule } from 'primeng/progressbar';
import { AvatarModule } from 'primeng/avatar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FileUploadDragDropDirective } from '../file-upload-drag-drop/file-upload-drag-drop.directive';

describe('UploadComponent', () => {
  let component: UploadComponent;
  let fixture: ComponentFixture<UploadComponent>;
  let formBuilder: FormBuilder;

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
        TranslateModule.forRoot()
      ],
      providers: [
        TranslateService,
        HttpClient
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UploadComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    fixture.detectChanges();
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
});
