import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  Input,
  ViewChild,
} from '@angular/core';
import { Skeleton, SkeletonModule } from 'primeng/skeleton';
import { RainbowDirective } from './rainbow.directive';

@Component({
  selector: 'inf-skeleton-wrapper',
  standalone: true,
  imports: [SkeletonModule, RainbowDirective],
  templateUrl: './skeleton-wrapper.component.html',
  styleUrl: './skeleton-wrapper.component.scss',
})
export class SkeletonWrapperComponent implements AfterViewInit {
  @Input({ required: true })
  loaded: boolean;

  @ViewChild('contentDiv') contentDiv: ElementRef;
  @ViewChild('content') content: ElementRef;
  @ViewChild('skeleton') skeleton: Skeleton;
  @ViewChild('skeleton') skeletonElementRef: ElementRef;

  @HostBinding('style.width') width = 'var(--skeleton-width)';
  @HostBinding('style.height') height = 'var(--skeleton-height)';

  testWidth = '100%';
  testHeight = '50px';

  constructor(private cd: ChangeDetectorRef) {}

  ngAfterViewInit() {
    // console.log('Content: ' + this.content.nativeElement.offsetWidth);

    const content = this.contentDiv.nativeElement.children[0] as HTMLElement;
    const type = content.tagName;
    const contentRect: DOMRect = content.getBoundingClientRect();
    console.log(
      'Content type ' + type + ' with rect ' + JSON.stringify(contentRect),
    );

    this.testHeight = contentRect.height + 'px';
    this.testWidth = contentRect.width + 'px';

    setTimeout(() => {
      this.width = contentRect.width + 'px';
      this.height = contentRect.height + 'px';
      this.testHeight = contentRect.height + 'px';

      this.cd.detectChanges();
    }, 5000);

    console.log('Skeleton ' + JSON.stringify(this.skeleton));
    this.skeleton.height = '500px';
    
    console.log('SkeletonElementRef ' + JSON.stringify(this.skeletonElementRef));
    console.log('SkeletonElementRefNativeElem ' + JSON.stringify(this.skeletonElementRef.nativeElement));
    this.skeletonElementRef.nativeElement
      .querySelectorAll('.div')
      .forEach(
        (messageEl: HTMLDivElement) => console.log('Found div')
      );

    this.cd.detectChanges();
    //     const contentWidth = this.renderer.selectRootElement(this.content.nativeElement).offsetWidth;
    // const contentHeight = this.renderer.selectRootElement(this.content.nativeElement).offsetHeight;
    // console.log('Width:', contentWidth, 'Height:', contentHeight);
  }

  /* ngAfterViewInit(): void {
    console.log(
      'ContentDiv: ' +
        this.contentDiv.nativeElement.getBoundingClientRect().offsetWidth,
    );
    console.log(
      'Content from ContentDiv: ' +
        (this.contentDiv.nativeElement.children[0] as HTMLElement).tagName,
    );
    // console.log('Content: ' + this.content.nativeElement.offsetWidth);
    console.log('Skeleton ' + JSON.stringify(this.skeleton));
    // this.skeleton.height = '3rem';
  }*/
}

