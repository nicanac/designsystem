import { AfterViewInit, Directive, ElementRef, Injector, OnInit, Renderer2, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { FileUpload } from 'primeng/fileupload';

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

  constructor(
    private fileUpload: FileUpload,
    private elementRef: ElementRef,
    private renderer: Renderer2) {}

  ngOnInit() {
    if (!this.fileUpload.disabled) {
      this.dragOver$ = toObservable(this.dragOver, { injector: this.injector });
      this.dragOver$.subscribe(value => this.showDraggedElement(value));
    }
  }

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
