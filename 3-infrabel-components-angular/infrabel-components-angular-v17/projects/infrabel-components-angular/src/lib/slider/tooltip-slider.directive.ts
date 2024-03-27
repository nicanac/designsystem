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
    if (this.value !== undefined) this.addTooltips();
  }

  ngAfterViewInit(): void {
    if (this.value !== undefined) this.addTooltips();
  }

  private addTooltips(): void {
    const valueArray = Array.isArray(this.value) ? this.value : [this.value];
    const spans = this.elementRef.nativeElement.querySelectorAll(
      '.p-slider-handle',
    ) as HTMLSpanElement[];

    const spansArray = Array.from(spans);
    spansArray.sort(
      (a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left,
    );

    for (let i = 0; i < valueArray.length && i < spansArray.length; i++) {
      this.addTooltip(spansArray[i], valueArray[i]);
    }
  }

  private addTooltip(span: Element, value: number): void {
    let tooltip = span?.querySelector('.tooltip-slider');

    if (!tooltip) {
      tooltip = this.renderer.createElement('div');
      this.renderer.addClass(tooltip, 'tooltip-slider');
      this.renderer.appendChild(span, tooltip);
    }

    const textTooltip = `${value}${this.unit ? ' ' + this.unit : ''}`;
    const textNode = this.renderer.createText(textTooltip.toString());
    this.renderer.setAttribute(tooltip, 'role', 'tooltip');
    this.renderer.setAttribute(tooltip, 'aria-label', textTooltip);

    while (tooltip?.firstChild) {
      this.renderer.removeChild(tooltip, tooltip.firstChild);
    }

    this.renderer.appendChild(tooltip, textNode);
  }
}
