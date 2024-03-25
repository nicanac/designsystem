import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[infTooltipSlider]',
  standalone: true,
})
export class TooltipSliderDirective implements OnChanges, AfterViewInit {
  @Input() value: number | number[];
  @Input() unit: string;

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.value !== undefined) this.updateTooltips();
  }

  ngAfterViewInit(): void {
    if (this.value !== undefined) this.updateTooltips();
  }

  private updateTooltips(): void {
    const valueArray = Array.isArray(this.value) ? this.value : [this.value];
    const spans =
      this.elementRef.nativeElement.querySelectorAll('.p-slider-handle');

    for (let i = 0; i < valueArray.length && i < spans.length; i++) {
      this.updateTooltip(spans[i], valueArray[i], this.unit);
    }
  }

  private updateTooltip(span: Element, value: number, unit: string): void {
    let tooltip = span.querySelector('.tooltip-slider');
    if (!tooltip) {
      tooltip = this.renderer.createElement('div');
      this.renderer.addClass(tooltip, 'tooltip-slider');
      this.renderer.appendChild(span, tooltip);
    }

    const textTooltip = `${value} ${unit}`;
    const textNode = this.renderer.createText(textTooltip.toString());
    this.renderer.setAttribute(tooltip, 'role', 'tooltip');
    this.renderer.setAttribute(tooltip, 'aria-label', textTooltip);

    while (tooltip.firstChild) {
      this.renderer.removeChild(tooltip, tooltip.firstChild);
    }

    this.renderer.appendChild(tooltip, textNode);
  }
}
