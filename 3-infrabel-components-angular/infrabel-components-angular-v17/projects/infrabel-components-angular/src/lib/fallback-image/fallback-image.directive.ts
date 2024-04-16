import { Directive, HostListener,Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[infFallbackImage]',
  standalone: true
})
export class FallbackImageDirective {

  @HostBinding('src')
  @Input()
  src: string;

  @HostBinding('default')
  @Input()
  default: string;

  checkdefault = true;

  @HostListener('error')
  onError() {
      if (this.checkdefault){
      this.src = this.default;
      this.checkdefault = false;
    }
  else {
      this.src = 'assets/images/infrabel-worker.jpg';
      this.checkdefault = true;
    }
  }

}
