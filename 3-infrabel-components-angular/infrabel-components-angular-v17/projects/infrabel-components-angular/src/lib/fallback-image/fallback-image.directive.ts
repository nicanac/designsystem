import { Directive, HostListener,Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[infFallbackImage]',
  standalone: true
})
export class FallbackImageDirective {

  @HostBinding('src')
  @Input()
  src: string;

  @HostListener('error')
  onError() {
    this.src = '../../../assets/images/infrabel-worker.jpg';
  }
}
