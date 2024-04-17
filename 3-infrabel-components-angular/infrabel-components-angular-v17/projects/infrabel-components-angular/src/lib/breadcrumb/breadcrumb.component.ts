import { NgIf } from '@angular/common';
import { Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'inf-breadcrumb',
  standalone: true,
  imports: [
    NgIf
  ],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent {

  @Input({ required: true})
  model!: string[];

  @ViewChild('breadcrumb') 
  breadcrumb: ElementRef;
  
  @ViewChild('breadcrumbWrapperLong') 
  breadcrumbWrapperLong: ElementRef;

  fits = true;

  info = '';

  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(width: number) {
    this.resize();
 }

  private resize() {
    const containerWidth = this.breadcrumb.nativeElement.offsetWidth;
    const breadcrumbWrapperLongWidth = this.breadcrumbWrapperLong.nativeElement.offsetWidth;
    this.fits = containerWidth >= breadcrumbWrapperLongWidth;
    console.log('Resize: Container=' + containerWidth + ' Long=' + breadcrumbWrapperLongWidth + ' Fits=' + this.fits);
  }

}
