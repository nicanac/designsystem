import { Component, ViewChild } from '@angular/core';
import { FileUploadDragDropDirective } from './file-upload-drag-drop.directive';
import { FileUpload, FileUploadModule } from 'primeng/fileupload';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
@Component({
  template: ` <p-fileUpload
    #fileupload
    [maxFileSize]="1000000"
    accept="image/*,application/pdf"
    filesSupportedText="PDF, SVG, ..."
    url="https://www.primefaces.org/cdn/api/upload.php"
    infFileUploadDragDrop
  >
    <ng-template pTemplate="content">
      <div class="default-container">Default</div>
      <div class="dragged-container">Dragged</div>
    </ng-template>
  </p-fileUpload>`,
  standalone: true,
  imports: [FileUploadModule, FileUploadDragDropDirective],
})
class TestFUComponent {
  @ViewChild('fileupload') fileupload: FileUpload;
}

describe('FileUploadDragDropDirective', () => {
  let fixture: ComponentFixture<TestFUComponent>;
  let component: TestFUComponent;
  let targetElement: HTMLElement;
  let directiveInstance: FileUploadDragDropDirective;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, HttpClientTestingModule, TestFUComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestFUComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    targetElement = component.fileupload.content.nativeElement as HTMLElement;
    const directiveEl = fixture.debugElement.query(
      By.directive(FileUploadDragDropDirective),
    );
    directiveInstance = directiveEl.injector.get(FileUploadDragDropDirective);
  });

  it('should create an instance', () => {
    expect(component).toBeTruthy();
  });

  const fqs = <T>(selector: string): T | null => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

  it('should return true if mouse is in drop zone', () => {
    const contentElementRef = {
      nativeElement: {
        getBoundingClientRect: jest.fn().mockReturnValue({
          left: 100,
          top: 100,
          right: 300,
          bottom: 300,
        }),
      },
    };
    component.fileupload.content = contentElementRef;
    const mockEvent = { clientX: 150, clientY: 150 } as DragEvent;
    const result = directiveInstance.isMouseInDropZone(mockEvent);
    expect(result).toBe(true);
  });

  it('should return false if mouse is outside drop zone', () => {
    const contentElementRef = {
      nativeElement: {
        getBoundingClientRect: jest.fn().mockReturnValue({
          left: 100,
          top: 100,
          right: 300,
          bottom: 300,
        }),
      },
    };
    component.fileupload.content = contentElementRef;
    const mockEvent = { clientX: 50, clientY: 50 } as DragEvent;
    const result = directiveInstance.isMouseInDropZone(mockEvent);
    expect(result).toBe(false);
  });

  it('should show default and hide dragged containers by default', () => {
    expect(targetElement).toBeTruthy();
    const defaultElement = fqs<HTMLElement>('.default-container');
    const draggedElement = fqs<HTMLElement>('.dragged-container');
    expect(defaultElement.classList).not.toContain('hidden');
    expect(draggedElement.classList).toContain('hidden');
  });

  it('should show dragged and hide default containers if trigger dragover event in drop zone', () => {
    jest.spyOn(directiveInstance, 'isMouseInDropZone').mockReturnValue(true);
    const dragoverEvent = new Event('dragover', {
      bubbles: true,
      cancelable: true,
    });
    targetElement.dispatchEvent(dragoverEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).toContain('hidden');
    expect(draggedElement.classList).not.toContain('hidden');
  });

  it('should show dragged and hide default containers if trigger dragover event out drop zone', () => {
    jest.spyOn(directiveInstance, 'isMouseInDropZone').mockReturnValue(false);
    const dragoverEvent = new Event('dragover', {
      bubbles: true,
      cancelable: true,
    });
    targetElement.dispatchEvent(dragoverEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).not.toContain('hidden');
    expect(draggedElement.classList).toContain('hidden');
  });

  it('should show default and hide dragged containers if trigger drop event', () => {
    jest.spyOn(directiveInstance, 'isMouseInDropZone').mockReturnValue(true);
    const dropEvent = new Event('drop', { bubbles: true, cancelable: true });
    targetElement.dispatchEvent(dropEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).not.toContain('hidden');
    expect(draggedElement.classList).toContain('hidden');
  });

  it('should show default and hide dragged containers if trigger dragleave event', () => {
    jest.spyOn(directiveInstance, 'isMouseInDropZone').mockReturnValue(false);
    const dragleaveEvent = new Event('dragleave', {
      bubbles: true,
      cancelable: true,
    });
    targetElement.dispatchEvent(dragleaveEvent);
    fixture.detectChanges();
    const defaultElement = fqs('.default-container') as HTMLElement;
    const draggedElement = fqs('.dragged-container') as HTMLElement;
    expect(defaultElement.classList).not.toContain('hidden');
    expect(draggedElement.classList).toContain('hidden');
  });
});

