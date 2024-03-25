import { AfterViewInit, Directive, ElementRef, Renderer2 } from '@angular/core';
import { FileUpload } from 'primeng/fileupload';
import { BehaviorSubject } from 'rxjs';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infFileUploadDragDetect]',
  standalone: true
})
export class FileUploadDragDetectDirective implements AfterViewInit {
  private noDisplayClass = 'nodisplay';

  private droppedElement: HTMLElement | undefined;
  private draggedElement: HTMLElement | undefined;

  private destroy$ = InfUtils.destroy();
  private dragover$ = new BehaviorSubject<boolean>(false);

  constructor(
    private fileUpload: FileUpload,
    private elementRef: ElementRef,
    private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.droppedElement = this.elementRef.nativeElement.querySelector(
      '.drop-container',
    ) as HTMLElement;

    this.draggedElement = this.elementRef.nativeElement.querySelector(
      '.drag-container',
    ) as HTMLElement;

    const targetElement = this.fileUpload.content.nativeElement;

    if (targetElement) {

      this.showDraggedElement(false);

      targetElement.addEventListener('dragover', () => {
        this.showDraggedElement(true);
      });

      targetElement.addEventListener('drop', () => {
        this.showDraggedElement(false);
      });
    }
  }

  showDraggedElement(dragHighlight: boolean | undefined) {
    if (dragHighlight) {
      this.renderer.removeClass(this.draggedElement, this.noDisplayClass);
      this.renderer.addClass(this.droppedElement, this.noDisplayClass);
    } else {
      this.renderer.addClass(this.draggedElement, this.noDisplayClass);
      this.renderer.removeClass(this.droppedElement, this.noDisplayClass);
    }
  }
}
