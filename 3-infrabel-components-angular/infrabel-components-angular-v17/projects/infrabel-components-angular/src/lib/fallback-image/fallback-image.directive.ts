import { Directive, HostListener,Input, HostBinding, Inject,Renderer2,ElementRef,ViewChild} from '@angular/core';
import { DOCUMENT } from '@angular/common';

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

  @HostBinding('default')
  @Input()
  size: string;

  

  

  private checkdefault = true;

  private localStorageThemeKey = 'inf-theme';

  private window: Window;
  constructor(
    @Inject(DOCUMENT) private document: Document, private el: ElementRef
  ) {
    this.window = document.defaultView;
  }

  @HostListener('error')
  onError() {
      if (this.checkdefault){
      this.src = this.default;
      this.checkdefault = false;
      this.el.nativeElement.style.height ='100%';
      this.el.nativeElement.style.width ='100%'; 
    }
  else if (!this.checkdefault && this.gettheme() === 'dark') {

    switch(this.size) {
      
      case 'S' || 's': { 
        this.src = 'assets/images/Dark_Image-S.png';
        this.checkdefault = true;
         break; 
      } 
      case 'M' || 'm': { 
        this.src = 'assets/images/Light_Image-M.png';
        this.checkdefault = true;
         break; 
      } 

      case 'L'|| 'l': {
        
        this.src = 'assets/images/Dark_Image-L.png';
        this.checkdefault = true;
        break;
      }

      default: { 
        this.src = 'assets/images/Dark_Image-L.png';
        this.checkdefault = true;
         break; 
      } 
    } 
  }

  else {

    switch(this.size) {
      
      case 'S' || 's': { 
        this.src = 'assets/images/Light_Image-S.png';
        this.checkdefault = true;
         break; 
      } 
      case 'M' || 'm': { 
        this.src = 'assets/images/Light_Image-M.png';
        this.checkdefault = true;
         break; 
      } 

      case 'L' || 'l':  {
        
        this.src = 'assets/images/Light_Image-L.png';
        this.checkdefault = true;
        break;
      }

      default: { 
        this.src = 'assets/images/Light_Image-L.png';
        this.checkdefault = true;
         break; 
      } 
    }


    
  }
  }

  private gettheme(): string{

     const localStorageThemePref = <string>(
      this.window.localStorage.getItem(this.localStorageThemeKey)
    );

    return localStorageThemePref;
  
    }

}
