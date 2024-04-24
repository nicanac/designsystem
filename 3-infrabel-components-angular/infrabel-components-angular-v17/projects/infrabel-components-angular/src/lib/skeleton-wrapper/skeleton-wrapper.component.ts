import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  Renderer2
} from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'inf-skeleton-wrapper',
  standalone: true,
  imports: [SkeletonModule],
  templateUrl: './skeleton-wrapper.component.html',
  styleUrl: './skeleton-wrapper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonWrapperComponent implements AfterViewInit {
  @Input({ required: true })
  loaded: boolean;

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit() {
    const contentElement = this.elementRef.nativeElement.querySelector('#content');
   
      const contentWidth = contentElement.offsetWidth;
      const contentHeight = contentElement.offsetHeight;
      console.log('Width:', contentWidth, 'Height:', contentHeight);
    
  }
}
