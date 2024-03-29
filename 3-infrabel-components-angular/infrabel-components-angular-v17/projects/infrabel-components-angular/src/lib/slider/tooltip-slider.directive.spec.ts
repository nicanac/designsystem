import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TooltipSliderDirective } from './tooltip-slider.directive';
import { SliderModule } from 'primeng/slider';
import { Component } from '@angular/core';

@Component({
  template: `
    <p-slider
      class="w-full"
      [value]="value"
      [unit]="unit"
      [min]="0"
      [max]="500"
      infTooltipSlider
    ></p-slider>
  `,
  standalone: true,
  imports: [SliderModule, TooltipSliderDirective],
})
class TestSingleValueSliderComponent {
  value = [100];
  unit = '%';
}
@Component({
  template: `
    <p-slider
      class="w-full"
      [value]="value"
      [unit]="unit"
      [min]="0"
      [max]="500"
      [range]="true"
      infTooltipSlider
    ></p-slider>
  `,
  standalone: true,
  imports: [SliderModule, TooltipSliderDirective],
})
class TestRangeValuesSliderComponent {
  value: number[] = [0, 100];
  unit = '%';
}

describe('TooltipsSliderDirective', () => {
  describe('OneTooltipSliderDirective', () => {
    let fixture: ComponentFixture<TestSingleValueSliderComponent>;
    let testSingleValueSliderComponent: TestSingleValueSliderComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestSingleValueSliderComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(TestSingleValueSliderComponent);
      testSingleValueSliderComponent = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create an instance of slider when a value is single one', () => {
      expect(testSingleValueSliderComponent).toBeTruthy();
    });

    it('should add 1 tooltip when the slider handles a single value', () => {
      const slider = fixture.nativeElement.querySelector('.p-slider');
      const spans = slider.querySelectorAll(
        '.p-slider-handle',
      ) as HTMLSpanElement[];

      expect(spans.length).toBe(1);

      spans.forEach((span: HTMLSpanElement, index: number) => {
        const tooltip = span.querySelector('.tooltip-slider');
        const expectedText = `${testSingleValueSliderComponent.value[index]}${
          testSingleValueSliderComponent.unit
            ? ' ' + testSingleValueSliderComponent.unit
            : ''
        }`;
        expect(tooltip.textContent.trim()).toBe(expectedText);
      });
    });
  });
  describe('TwoTooltipsSliderDirective', () => {
    let fixture: ComponentFixture<TestRangeValuesSliderComponent>;
    let testRangeValuesSliderComponent: TestRangeValuesSliderComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestRangeValuesSliderComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(TestRangeValuesSliderComponent);
      testRangeValuesSliderComponent = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create an instance of slider when the value is a range of values', () => {
      expect(testRangeValuesSliderComponent).toBeTruthy();
    });

    it('should add 2 tooltips when the slider handles a range of value', () => {
      const slider = fixture.nativeElement.querySelector('.p-slider');
      const spans = slider.querySelectorAll(
        '.p-slider-handle',
      ) as HTMLSpanElement[];

      expect(spans.length).toBe(2);

      spans.forEach((span: HTMLSpanElement, index: any) => {
        const tooltip = span.querySelector('.tooltip-slider');
        const expectedText = `${testRangeValuesSliderComponent.value[index]}${
          testRangeValuesSliderComponent.unit
            ? ' ' + testRangeValuesSliderComponent.unit
            : ''
        }`;
        expect(tooltip.textContent.trim()).toBe(expectedText);
      });
    });
  });
});
