import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  Inject,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';
import { Breadcrumb } from 'primeng/breadcrumb';
import { DOCUMENT } from '@angular/common';

@Directive({
  selector: '[infBreadCrumbs]',
  standalone: true,
})
export class BreadCrumbsDirective implements OnInit, AfterViewInit{

  constructor(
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

  @Input() set infDivText(val: string) {
    // this.renderer.

    // this.mobile = window.screen.width < 760;

    /* const mediaQueryList = window.matchMedia('(max-width: 600px)');
    console.log('mediaQueryList ', mediaQueryList);

    mediaQueryList.addEventListener('change', (event) => {
      if (event.matches) {
        console.log('Matches ');
      } else {
        // Logique pour les écrans de plus de 600px de large
        console.log('Not Matches ');
      }
    });*/


    /* const windowSize = window.innerWidth;
    console.log('windowSize ', windowSize);

    const docSize = this.doc.innerWidth;
    console.log('docSize ', docSize);

    this.div = <HTMLDivElement>this.doc.createElement('div');
    this.div.innerText = 'OK';
    this.el.appendChild(this.div, this.el);


    const nav = this.el.querySelectorAll('nav');

    const ol = nav.querySelector('ol ');
    console.log('ol ', ol);

    const lis = this.el.querySelector('li');
    console.log('lis ', lis);*/
  }

  ngOnInit(): void {



    this.resize();

  }

  private resize() {

    const values = this.b?.model;
    console.log('values ', values);

    console.log('resize ');
    this.renderer.setStyle(this.elementRef.nativeElement.parentElement, 'text-wrap', 'nowrap');



    const olElement = this.elementRef.nativeElement.querySelector('ol');
    if (olElement) {



      if (olElement.scrollWidth > this.elementRef.nativeElement.parentElement.clientWidth) {
        console.log('Text is overflowing');
        // You can perform any additional actions here if the text is overflowing.

        const liElements = this.elementRef.nativeElement.querySelectorAll('li');
        console.log('liElements : ', liElements);

        liElements.forEach((li: any, index: number) => {
          // Your code here
          console.log(`Index: ${index}, li element:`, li);


          this.renderer.setStyle(li,'white-space','nowrap'); // text-wrap: nowrap;


          // li.style.textWrap = 'nowrap';;

          if(index < liElements.length-2) {
            if (li.classList.contains('p-menuitem-separator') && index > 2) {
              li.innerText = '';
            }


            if(index === 2) {
              li.innerText = '...';
            }

            if(index > 2) {
              li.innerText = '';
            }
          }

          // You can perform actions on each li element here
        });

      } else {
        console.log('Text is not overflowing', this.b.model);

        /* const liElements = this.elementRef.nativeElement.querySelectorAll('li');
        liElements.forEach((li: any, index: number) => {

          if (li.classList.contains('p-menuitem-separator')) {
            li.innerText = '/';
          } else {
            console.log('index: ', index, this.b.model[index%2]?.label);
            li.innerText = this.b.model[index%2]?.label;
          }
        });*/
      }
    }
  }


  ngAfterViewInit(): void {
   this.resize();
  }
}
