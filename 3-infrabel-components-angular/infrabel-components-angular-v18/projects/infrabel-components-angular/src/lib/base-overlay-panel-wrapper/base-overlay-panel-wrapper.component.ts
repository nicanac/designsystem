import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  ViewChild,
  booleanAttribute,
} from '@angular/core';
import { Button } from 'primeng/button';
import { OverlayPanel } from 'primeng/overlaypanel';
import { InfUtils } from '../inf-utils';

/**
 * Represents a base overlay panel wrapper component.
 */
@Component({
  selector: 'inf-overlay-panel-wrapper-base',
  standalone: true,
  imports: [],
  template: '',
  styles: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BaseOverlayPanelWrapperComponent extends OverlayPanel implements AfterViewInit {
  /**
   * The URL for the overlay panel.
   */
  @Input() url: string;

  /**
   * The type of the overlay panel.
   */
  @Input() type: string;

  /**
   * The icon for the overlay panel.
   */
  @Input() icon: string;

  /**
   * Indicates whether the overlay panel is on the mobile navigation.
   */
  @Input({ transform: booleanAttribute }) isOnMobileNav = false;

  /**
   * The custom template for the overlay panel.
   */
  @ContentChild('customTemplate') customTemplate: TemplateRef<any>;

  /**
   * Event emitter for the click event on the toggle button.
   */
  @Output() onClickToggleBtn: EventEmitter<MouseEvent> = new EventEmitter();

  /**
   * The overlay panel view child.
   */
  @ViewChild('overlay') overlay: OverlayPanel;

  /**
   * The button view child.
   */
  @ViewChild('btn') btn: Button;

  private destroy$ = InfUtils.destroy();

  /**
   * Lifecycle hook that is called after the view has been initialized.
   */
  ngAfterViewInit(): void {
    if (this.type === 'link' && !this.url) {
      console.error('Please add a URL to the search component');
    }
    if (this.type === 'custom' && !this.customTemplate) {
      console.error('Please add a custom template to the search component');
    }
    this.overlay?.onShow.pipe(this.destroy$()).subscribe(() => {
      (
        this.overlay.container.querySelector(
          'button, a, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) as any
      )?.focus();
    });
  }

  /**
   * Overrides the show method of the overlay panel.
   * @param event - The event that triggered the show.
   * @param target - The target element for the show.
   */
  override show(event: any, target?: any) {
    this.target = target || event.currentTarget || event.target;
    this.overlay?.show(event, target);
    this.onShow.emit();
  }

  /**
   * Overrides the hide method of the overlay panel.
   */
  override hide() {
    this.overlay?.hide();
    this.onHide.emit();
  }

  /**
   * Overrides the toggle method of the overlay panel.
   * @param e - The event that triggered the toggle.
   * @param target - The target element for the toggle.
   */
  override toggle(e: any, target?: any) {
    this.target = target || e.currentTarget || e.target;
    this.onClickToggleBtn.emit(e);
    this.overlay?.toggle(e);
    if (this.overlay?.overlayVisible) this.onShow.emit();
    else this.onHide.emit();
  }
}
