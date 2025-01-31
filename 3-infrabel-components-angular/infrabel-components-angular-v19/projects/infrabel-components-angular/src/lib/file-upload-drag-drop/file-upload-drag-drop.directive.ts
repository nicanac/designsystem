import { AfterViewInit, Directive, ElementRef, Injector, OnInit, Renderer2, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { FileUpload } from 'primeng/fileupload';

/**
 * Custom directive for the upload component.
 * This directive adds drag & drop functionality for the primeng file upload component.
 * Hides default element and shows dragged element if there is a drag over event.
 * Shows default element and hides dragged element otherwise.
 */
@Directive({
  selector: '[infFileUploadDragDrop]',
  standalone: true
})
export class FileUploadDragDropDirective implements OnInit, AfterViewInit {
  private noDisplayClass = 'hidden';

  private defaultElement: HTMLElement | undefined;
  private draggedElement: HTMLElement | undefined;

  private injector = inject(Injector);

  private dragOver = signal(false);
  private dragOver$: Observable<boolean>;

   /**
   * Creates a new instance of the FileUploadDrag&DropDirective class.
   * @param fileUpload - The file upload component.
   * @param elementRef - The elementRef.
   * @param renderer - The renderer2.
   */
  constructor(
    private fileUpload: FileUpload,
    private elementRef: ElementRef,
    private renderer: Renderer2) {}

  /**
   * Called after Angular has initialized all data-bound properties of the directive to create an observable on drag over signal (boolean) and subscribes to it.
   */
  ngOnInit() {
    if (!this.fileUpload.disabled) {
      this.dragOver$ = toObservable(this.dragOver, { injector: this.injector });
      this.dragOver$.subscribe(value => this.showDraggedElement(value));
    }
  }

  /**
   * Called after Angular has fully initialized the directive's view.
   * Adds event listeners on drag over, drag leave and drop events of file upload componant.
   * Initializes drag over signal to false.
   * Drag over is true if there is a drag over event, false otherwise.
   */
  ngAfterViewInit(): void {

    if (!this.fileUpload.disabled) {

      const targetElement = this.fileUpload.content.nativeElement;

      this.defaultElement = this.elementRef.nativeElement.querySelector(
        '.default-container'
      ) as HTMLElement;

      this.draggedElement = this.elementRef.nativeElement.querySelector(
        '.dragged-container'
      ) as HTMLElement;

      if (targetElement && this.defaultElement && this.draggedElement) {
        this.dragOver.set(false);
        targetElement.addEventListener('dragover', this.handleDragOver.bind(this));
        targetElement.addEventListener('dragleave', this.handleDragLeave.bind(this));
        targetElement.addEventListener('drop', this.handleDrop.bind(this));
      }
    }
  }

  /**
   * Check if the drag event is inside the content element of the upload file component.
   * @param event - Drag event.
   * @returns True if drag event is inside, false otherwise.
   */

  isMouseInDropZone(event: DragEvent): boolean {
    const targetElement = this.fileUpload.content.nativeElement;
    const rect = targetElement.getBoundingClientRect();

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    return (
      mouseX >= rect.left &&
      mouseX <= rect.right &&
      mouseY >= rect.top &&
      mouseY <= rect.bottom
    );
  }

  private showDraggedElement(dragOver: boolean | undefined) {
    if (this.defaultElement && this.draggedElement) {
      if (dragOver) {
        this.renderer.addClass(this.defaultElement, this.noDisplayClass);
        this.renderer.removeClass(this.draggedElement, this.noDisplayClass);
      } else {
        this.renderer.removeClass(this.defaultElement, this.noDisplayClass);
        this.renderer.addClass(this.draggedElement, this.noDisplayClass);
      }
    }
  }

  private handleDragOver(event: DragEvent) {
    if (this.isMouseInDropZone(event) && this.defaultElement && this.draggedElement) {
      this.dragOver.set(true);
    }
  }

  private handleDragLeave(event: DragEvent) {
    if (!this.isMouseInDropZone(event) && this.defaultElement && this.draggedElement) {
      this.dragOver.set(false);
    }
  }

  private handleDrop(event: DragEvent) {
    if (this.isMouseInDropZone(event) && this.defaultElement && this.draggedElement) {
      this.dragOver.set(false);
    }
  }
}
