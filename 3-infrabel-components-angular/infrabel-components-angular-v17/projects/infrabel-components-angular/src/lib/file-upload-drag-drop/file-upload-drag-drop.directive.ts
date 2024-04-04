import { AfterViewInit, Directive, ElementRef, Injector, OnInit, Renderer2, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { FileUpload } from 'primeng/fileupload';

@Directive({
  selector: '[infFileUploadDragDrop]',
  standalone: true
})
export class FileUploadDragDropDirective implements OnInit, AfterViewInit {
  private noDisplayClass = 'nodisplay';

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

        targetElement.addEventListener('dragover', () => {
          this.dragOver.set(true);
        });

        targetElement.addEventListener('drop', () => {
          this.dragOver.set(false);
        });

        targetElement.addEventListener('blur', () => {
          this.dragOver.set(false);
        });
      }
    }
  }

  private showDraggedElement(dragOver: boolean | undefined) {
    if (dragOver) {
      this.renderer.addClass(this.defaultElement, this.noDisplayClass);
      this.renderer.removeClass(this.draggedElement, this.noDisplayClass);
    } else {
      this.renderer.removeClass(this.defaultElement, this.noDisplayClass);
      this.renderer.addClass(this.draggedElement, this.noDisplayClass);
    }
  }
}
