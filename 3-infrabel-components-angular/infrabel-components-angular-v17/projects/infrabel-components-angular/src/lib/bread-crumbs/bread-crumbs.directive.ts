import {
  AfterViewInit,
  Directive,
  ElementRef, EventEmitter,
  HostListener,
  Inject, Input,
  OnInit, Output,
  Renderer2,
} from '@angular/core';
import { Breadcrumb } from 'primeng/breadcrumb';
import { DOCUMENT } from '@angular/common';
import { OverlayPanel } from 'primeng/overlaypanel';

@Directive({
  selector: '[infBreadCrumbs]',
  standalone: true,
  providers: [OverlayPanel],
})
export class BreadCrumbsDirective implements OnInit, AfterViewInit{

  targetElement = 'targetElement';

  @Output() toggled: EventEmitter<string> = new EventEmitter<string>();

  @Input() model: any;

  constructor(
    // private overlayPanel: OverlayPanel,
    private renderer: Renderer2,
    public elementRef: ElementRef<any>,
    @Inject(DOCUMENT) private doc: any,
    private b: Breadcrumb,
  ) {
  }


  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.resize();
  }

  @HostListener('click')
  openOverlayPanel() {
    this.toggled.emit(this.targetElement);
  }

  ngOnInit(): void {

    console.log('models ', this.model);
    this.resize();
  }

  ngAfterViewInit(): void {
    this.resize();
  }

  private resize() {



    /* target: this.elementRef.nativeElement */

    const values = this.b?.model;
    console.log('values ', values);

    console.log('resize ');
    this.renderer.setStyle(this.elementRef.nativeElement.parentElement, 'text-wrap', 'nowrap');

    const olElement = this.elementRef.nativeElement.querySelector('ol');
    if (olElement) {
      if (olElement.scrollWidth > this.elementRef.nativeElement.parentElement.clientWidth) {
        console.log('Text is overflowing');

        const liElements = this.elementRef.nativeElement.querySelectorAll('li');
        liElements.forEach((li: any, index: number) => {
          // Your code here
          // console.log(`Index: ${index}, li element:`, li);
          this.renderer.setStyle(li,'white-space','nowrap'); // text-wrap: nowrap;
          // li.style.textWrap = 'nowrap';;

          if(index < liElements.length-2) {
            if (li.classList.contains('p-menuitem-separator') && index > 2) {
              li.innerText = '';
            }


            if(index === 2) {
              li.innerText = '...';
              this.renderer.setAttribute(li,'id',this.targetElement);
            }

            if(index > 2) {
              li.innerText = '';
            }
          }
        });

      } else {
        console.log('Text is not overflowing', this.b.model);

        let i = 0;

        const liElements = this.elementRef.nativeElement.querySelectorAll('li');
        liElements.forEach((li: any) => {
          if (li.classList.contains('p-menuitem-separator')) {
            li.innerText = '/';
          } else {
            li.innerText = this.model[i]?.label;
            i+=1;
          }
        });
      }
    }
  }
}
