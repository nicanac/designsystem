import { AfterViewInit, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { NgIf } from '@angular/common';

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

  fits = true;

  info = '';

  @HostListener('window:resize', ['$event.target.innerWidth'])
  onResize(width: number) {
    this.resize();
 }

  ngAfterViewInit() {
    this.resize();
  }

  private resize() {
    console.log('Resize: Container=' + this.breadcrumb.nativeElement.offsetWidth + ' Long=' + this.breadcrumbWrapperLong.nativeElement.offsetWidth);
  }

}
