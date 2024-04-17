import { Component, ViewChild } from '@angular/core';
import { FileUploadDragDropDirective } from './file-upload-drag-drop.directive';
import { FileUpload, FileUploadModule } from 'primeng/fileupload';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
@Component({
  template: `
    <p-fileUpload
      #fileupload
      [maxFileSize]=1000000
      accept="image/*,application/pdf"
      filesSupportedText= "PDF, SVG, ..."
      url="https://www.primefaces.org/cdn/api/upload.php"
      infFileUploadDragDrop>
      <ng-template pTemplate="content">
        <div class="default-container">Default</div>
        <div class="dragged-container">Dragged</div>
      </ng-template>
    </p-fileUpload>`,
  standalone: true,
  imports: [FileUploadModule, FileUploadDragDropDirective]
})
class TestFUComponent {
  @ViewChild('fileupload') fileupload: FileUpload;
}

describe('FileUploadDragDropDirective', () => {
  let fixture: ComponentFixture<TestFUComponent>;
  let component: TestFUComponent;
  let targetElement: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ NoopAnimationsModule, TestFUComponent ]
    }).compileComponents();

    fixture = TestBed.createComponent(TestFUComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    targetElement = component.fileupload.content.nativeElement as HTMLElement;
  });

  it('should create an instance', () => {
    expect(component).toBeTruthy();
  });

  const fqs = <T>(selector: string): T | null => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

  it('should show default and hide dragged containers by default', () => {
    expect(targetElement).toBeTruthy();
    const defaultElement = fqs<HTMLElement>('.default-container');
    const draggedElement = fqs<HTMLElement>('.dragged-container');
    expect(defaultElement.classList).not.toContain('nodisplay');
    expect(draggedElement.classList).toContain('nodisplay');
  });

  it('should show dragged and hide default containers if trigger dragover event', () => {
    const dragoverEvent = new Event('dragover', { bubbles: true, cancelable: true, });
    targetElement.dispatchEvent(dragoverEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).toContain('nodisplay');
    expect(draggedElement.classList).not.toContain('nodisplay');
  });

  it('should show default and hide dragged containers if trigger drop event', () => {
    const dropEvent = new Event('drop', { bubbles: true, cancelable: true });
    targetElement.dispatchEvent(dropEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).not.toContain('nodisplay');
    expect(draggedElement.classList).toContain('nodisplay');
  });

  it('should show default and hide dragged containers if trigger blur event', () => {
    const blurEvent = new Event('blur', { bubbles: true, cancelable: true });
    targetElement.dispatchEvent(blurEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).not.toContain('nodisplay');
    expect(draggedElement.classList).toContain('nodisplay');
  });
});
