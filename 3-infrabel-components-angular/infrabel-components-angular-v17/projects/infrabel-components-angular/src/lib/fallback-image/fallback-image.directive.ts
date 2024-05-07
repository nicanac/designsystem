import {
  Directive,
  HostListener,
  Input,
  HostBinding,
  Inject,
  ElementRef,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ThemeSwitchService } from '../theme-switch/theme-switch.service';
import { StorageKey } from '../storage-key.enum';
import { InfUtils } from '../inf-utils';

@Directive({
  selector: '[infFallbackImage]',
  standalone: true,
})
export class FallbackImageDirective {
  @HostBinding('src')
  @Input()
  public src: string;

  @Input({ required: true })
  default: string;

  @Input()
  size: string;

  private checkedDefault = false;

  private window: Window;
  private destroy$ = InfUtils.destroy();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private el: ElementRef,
    private themeSwitchService: ThemeSwitchService,
  ) {
    this.window = document.defaultView;
    this.themeSwitchService.themeChanged$.pipe(this.destroy$()).subscribe(() => this.changeImg());  }

  @HostListener('error')
  onError() {
    if (!this.checkedDefault) {
      this.src = this.default;
      this.checkedDefault = true;
      this.el.nativeElement.style.height = '100%';
      this.el.nativeElement.style.width = '100%';
    } else if (this.checkedDefault && this.getTheme() === 'dark') {
      switch (this.size) {
        case 'S' || 's': {
          this.src = 'assets/images/Dark_Image-S.png';
          break;
        }
        case 'M' || 'm': {
          this.src = 'assets/images/Light_Image-M.png';
          break;
        }

        case 'L' || 'l': {
          this.src = 'assets/images/Dark_Image-L.png';
          break;
        }

        default: {
          this.src = 'assets/images/Dark_Image-L.png';
          break;
        }
      }
    } else {
      switch (this.size) {
        case 'S' || 's': {
          this.src = 'assets/images/Light_Image-S.png';
          break;
        }
        case 'M' || 'm': {
          this.src = 'assets/images/Light_Image-M.png';
          break;
        }

        case 'L' || 'l': {
          this.src = 'assets/images/Light_Image-L.png';
          break;
        }

        default: {
          this.src = 'assets/images/Light_Image-L.png';
          break;
        }
      }
    }
  }

  private changeImg() {
 
    if(this.getTheme() ==='dark'){
      this.src = this.src.replace('/Light_', '/Dark_');
    }
    else{
      this.src = this.src.replace('/Dark_', '/Light_');
    }
  }

  
  private getTheme(): string {
    return this.window.localStorage.getItem(StorageKey.THEME);
  }
}

