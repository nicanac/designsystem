import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[infTooltipSlider]',
  standalone: true,
})
/**
 * Directive for managing tooltips associated with a slider.
 * This directive listens for changes in the slider value and updates the tooltips accordingly.
 */
export class TooltipSliderDirective implements OnChanges, AfterViewInit {
  @Input() value: number | number[];
  @Input() unit: string;
  private tooltips: HTMLDivElement[] = [];

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(change: SimpleChanges): void {
    if (change['value'].previousValue === undefined) {
      this.addTooltips();
    }
    this.changeTooltipValues(change['value'].currentValue);
  }

  ngAfterViewInit(): void {
    if (this.value !== undefined) this.addTooltips();
  }

  private addTooltips(): void {
    const valueArray = Array.isArray(this.value) ? this.value : [this.value];
    const cursorElement = this.elementRef.nativeElement.querySelectorAll(
      '.p-slider-handle',
    ) as HTMLSpanElement[];

    const cursorElementArray = Array.from(cursorElement);

    for (
      let i = 0;
      i < valueArray.length && i < cursorElementArray.length;
      i++
    ) {
      this.createTooltipSlider(cursorElementArray[i]);
    }
  }

  private createTooltipSlider(span: Element): void {
    const tooltipsDiv = this.renderer.createElement('div');
    this.renderer.addClass(tooltipsDiv, 'tooltip-slider');
    this.renderer.addClass(tooltipsDiv, 'hidden');
    this.renderer.setAttribute(tooltipsDiv, 'role', 'tooltips');
    this.renderer.appendChild(span, tooltipsDiv);
    this.tooltips.push(tooltipsDiv);
  }

  private changeTooltipValues(value: number | number[]): void {
    if (typeof value === 'number') {
      value = [value];
    }
    for (let i = 0; i < this.tooltips.length; i++) {
      const tooltip = this.tooltips[i];
      if (tooltip.classList.contains('hidden')) {
        this.renderer.removeClass(tooltip, 'hidden');
      }
      const textTooltip = `${value[i]}${this.unit ? ' ' + this.unit : ''}`;
      this.renderer.setAttribute(tooltip, 'aria-label', textTooltip);
      tooltip.innerText = textTooltip;
    }
  }
}
