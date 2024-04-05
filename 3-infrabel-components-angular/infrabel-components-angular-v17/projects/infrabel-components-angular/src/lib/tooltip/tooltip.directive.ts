import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  Inject,
  Input,
  NgZone,
  OnChanges,
  PLATFORM_ID,
  Renderer2,
  SimpleChanges,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { Tooltip } from 'primeng/tooltip';

@Directive({
  selector: '[infTooltip]',
  standalone: true,
  exportAs: 'infTooltip',
})
export class TooltipDirective
  extends Tooltip
  implements AfterViewInit, OnChanges
{
  isInit = true;
  constructor(
    @Inject(PLATFORM_ID) platformId: any,
    override el: ElementRef,
    override zone: NgZone,
    override config: PrimeNGConfig,
    renderer: Renderer2,
    private viewContainer2: ViewContainerRef,
  ) {
    super(platformId, el, zone, config, renderer, viewContainer2);
  }

  @Input('infTooltip') set contentAccessible(
    content: string | TemplateRef<HTMLElement> | undefined,
  ) {
    this.content = content;
  }

  override ngOnChanges(simpleChange: SimpleChanges) {
    super.ngOnChanges(simpleChange);

    if (simpleChange['contentAccessible']) {
      this.setOption({
        tooltipLabel: simpleChange['contentAccessible'].currentValue,
      });

      if (this.active) {
        if (simpleChange['contentAccessible'].currentValue) {
          if (this.container && this.container.offsetParent) {
            this.updateText();
            this.align();
          } else {
            this.show();
          }
        } else {
          this.hide();
        }
      }
    }
  }

  override updateText() {
    const content = this.getOption('tooltipLabel');
    if (content instanceof TemplateRef) {
      const embeddedViewRef = this.viewContainer2.createEmbeddedView(content);
      embeddedViewRef.detectChanges();
      embeddedViewRef.rootNodes.forEach((node) =>
        this.tooltipText.appendChild(node),
      );
    } else if (this.getOption('escape')) {
      this.tooltipText.innerHTML = '';
      this.tooltipText.appendChild(document.createTextNode(content));
    } else {
      this.tooltipText.innerHTML = content;
    }
  }

  override hide() {
    super.hide();
    // @ts-ignore
    if (this.text && this.text !== '') {
      this.setOption({
        // @ts-ignore
        tooltipLabel: this.text,
      });
      this.updateText();
    }
  }

  override ngAfterViewInit(): void {
    // @ts-ignore
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => {
        const target = this.getTarget(this.el.nativeElement);
        switch (this.getOption('tooltipEvent')) {
          case 'hover':
            this.mouseEnterListener = this.onMouseEnter.bind(this);
            this.mouseLeaveListener = this.onMouseLeave.bind(this);
            this.clickListener = this.onInputClick.bind(this);
            this.el.nativeElement.addEventListener(
              'mouseenter',
              this.mouseEnterListener,
            );
            this.el.nativeElement.addEventListener('click', this.clickListener);
            this.el.nativeElement.addEventListener(
              'mouseleave',
              this.mouseLeaveListener,
            );
            break;
          case 'focus':
            this.focusListener = this.onFocus.bind(this);
            this.blurListener = this.onBlur.bind(this);

            target.addEventListener('focus', this.focusListener);
            target.addEventListener('blur', this.blurListener);
            break;
          case 'hover|focus':
            this.mouseEnterListener = this.onMouseEnter.bind(this);
            this.mouseLeaveListener = this.onMouseLeave.bind(this);
            this.el.nativeElement.addEventListener(
              'mouseenter',
              this.mouseEnterListener,
            );
            this.el.nativeElement.addEventListener(
              'mouseleave',
              this.mouseLeaveListener,
            );
            this.focusListener = this.onFocus.bind(this);
            this.blurListener = this.onBlur.bind(this);

            target.addEventListener('focus', this.focusListener);
            target.addEventListener('blur', this.blurListener);
        }
      });
    }
  }

  private initHoverForTooltipEvent(): void {
    this.mouseEnterListener = this.onMouseEnter.bind(this);
    this.mouseLeaveListener = this.onMouseLeave.bind(this);

    this.el.nativeElement.addEventListener(
      'mouseenter',
      this.mouseEnterListener,
    );
    this.el.nativeElement.addEventListener(
      'mouseleave',
      this.mouseLeaveListener,
    );
  }

  private initFocusForTooltipEvent(): void {
    this.focusListener = this.onFocus.bind(this);
    this.blurListener = this.onBlur.bind(this);

    const target = this.getTarget(this.el.nativeElement);
    target.addEventListener('focus', this.focusListener);
    target.addEventListener('blur', this.blurListener);
  }
}
