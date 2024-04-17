import { NgIf } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'inf-breadcrumb',
  standalone: true,
  imports: [
    NgIf
  ],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent implements AfterViewInit {

  @Input({ required: true})
  model!: string[];

  @ViewChild('breadcrumb') 
  breadcrumb: ElementRef;
  
  @ViewChild('breadcrumbWrapperLong') 
  breadcrumbWrapperLong: ElementRef;

  breadcrumbWrapperLongWidth = 0;
  fits = true;

  info = '';

  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(width: number) {
    this.resize();
 }

  ngAfterViewInit(): void {
    this.breadcrumbWrapperLongWidth = this.breadcrumbWrapperLong.nativeElement.offsetWidth;
  }

  private resize() {
    this.fits = this.breadcrumb.nativeElement.offsetWidth >= this.breadcrumbWrapperLongWidth;
    console.log('Resize: Container=' + this.breadcrumb.nativeElement.offsetWidth + ' Long=' + this.breadcrumbWrapperLongWidth + ' Fits=' + this.fits);
  }

}
