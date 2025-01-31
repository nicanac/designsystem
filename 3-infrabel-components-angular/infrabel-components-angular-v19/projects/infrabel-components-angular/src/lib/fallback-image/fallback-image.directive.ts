import {
  Directive,
  HostListener,
  Input,
  HostBinding,
  ElementRef,
} from '@angular/core';
import { ThemeSwitchService } from '../theme-switch/theme-switch.service';
import { InfUtils } from '../inf-utils';
import { FirstCapPipe } from '../pipes/first-cap.pipe';

/**
 * Directive for displaying a fallback image when the source image fails to load.
 */
@Directive({
  selector: '[infFallbackImage]',
  standalone: true,
})
export class FallbackImageDirective {
  /**
   * The source URL of the image.
   */
  @HostBinding('src')
  @Input()
  public src: string;

  /**
   * The default fallback image URL (required).
   */
  @Input({ required: true })
  default: string;

  /**
   * The size of the image. Defaults to 'L'.
   */
  @Input()
  size = 'L';

  private hasError = false;
  private destroy$ = InfUtils.destroy();

  constructor(
    private el: ElementRef,
    private themeSwitchService: ThemeSwitchService,
  ) {
    /**
     * Subscribe to theme changes and update the image when the theme changes.
     */
    this.themeSwitchService.theme$
      .pipe(this.destroy$())
      .subscribe(() => this.changeImg());
  }

  /**
   * Event listener for the 'error' event of the image element.
   * Sets the default image as the source if the current source image fails to load.
   */
  @HostListener('error')
  onError() {
    if (this.src === this.default) this.default = undefined;
    this.hasError = true;
    this.changeImg();
  }

  /**
   * Changes the image source based on the error status and other properties.
   */
  private changeImg() {
    if (this.hasError) {
      const t = new FirstCapPipe().transform(this.themeSwitchService.theme);
      this.src =
        this.default ||
        `assets/images/${t}_Image-${this.size.toUpperCase()}.png`;
    }
  }
}

