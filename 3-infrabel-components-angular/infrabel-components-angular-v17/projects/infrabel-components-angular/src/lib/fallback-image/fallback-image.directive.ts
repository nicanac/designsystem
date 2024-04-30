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

  private checkDefault = true;

  private window: Window;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private el: ElementRef,
    private themeSwitchService: ThemeSwitchService
  ) {
    this.window = document.defaultView;
    this.themeSwitchService.themeChanged$.subscribe(() => this.onError());


  }

  @HostListener('error')
  onError() {
    if (this.checkDefault) {
      this.src = this.default;
      this.checkDefault = false;
      this.el.nativeElement.style.height = '100%';
      this.el.nativeElement.style.width = '100%';
    } else if (!this.checkDefault && this.getTheme() === 'dark') {
      switch (this.size) {
        case 'S' || 's': {
          this.src = 'assets/images/Dark_Image-S.png';
          this.checkDefault = true;
          break;
        }
        case 'M' || 'm': {
          this.src = 'assets/images/Light_Image-M.png';
          this.checkDefault = true;
          break;
        }

        case 'L' || 'l': {
          this.src = 'assets/images/Dark_Image-L.png';
          this.checkDefault = true;
          break;
        }

        default: {
          this.src = 'assets/images/Dark_Image-L.png';
          this.checkDefault = true;
          break;
        }
      }
    } else {
      switch (this.size) {
        case 'S' || 's': {
          this.src = 'assets/images/Light_Image-S.png';
          this.checkDefault = true;
          break;
        }
        case 'M' || 'm': {
          this.src = 'assets/images/Light_Image-M.png';
          this.checkDefault = true;
          break;
        }

        case 'L' || 'l': {
          this.src = 'assets/images/Light_Image-L.png';
          this.checkDefault = true;
          break;
        }

        default: {
          this.src = 'assets/images/Light_Image-L.png';
          this.checkDefault = true;
          break;
        }
      }
    }
  }

  private getTheme(): string {
    return this.window.localStorage.getItem(StorageKey.THEME);
  }
}

