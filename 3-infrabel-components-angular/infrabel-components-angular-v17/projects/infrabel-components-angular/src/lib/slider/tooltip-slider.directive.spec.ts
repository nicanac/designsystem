import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TooltipSliderDirective } from './tooltip-slider.directive';
import { SliderModule } from 'primeng/slider';
import {
  Component,
  DebugElement,
} from '@angular/core';
import { By } from '@angular/platform-browser';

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
  value = [0, 100];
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
      testSingleValueSliderComponent.value = [200];
      testSingleValueSliderComponent.unit = '%';
      fixture.detectChanges();

      const sliderHandles = fixture.debugElement.queryAll(
        By.css('.p-slider-handle'),
      );
      expect(sliderHandles.length).toBe(
        testSingleValueSliderComponent.value.length,
      );

      sliderHandles.forEach((handle: DebugElement, index: number) => {
        const tooltip = handle.nativeElement.querySelector('.tooltip-slider');
        expect(tooltip).toBeTruthy();

        const expectedText = `${testSingleValueSliderComponent.value[index]}${
          testSingleValueSliderComponent.unit
            ? ' ' + testSingleValueSliderComponent.unit
            : ''
        }`;
        expect(tooltip.textContent.trim()).toBe(expectedText);
      });
    });
    it('should update tooltip when value change', () => {
      fixture = TestBed.createComponent(TestSingleValueSliderComponent);
      fixture.detectChanges();

      const sliderHandle = fixture.debugElement.query(
        By.css('.p-slider-handle'),
      );
      const tooltip =
        sliderHandle.nativeElement.querySelector('.tooltip-slider');

      const newValue = [200];
      fixture.componentInstance.value = newValue;
      fixture.detectChanges();

      expect(tooltip.textContent.trim()).toBe(
        `${newValue[0]}${
          fixture.componentInstance.unit
            ? ' ' + testSingleValueSliderComponent.unit
            : ''
        }`,
      );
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
      testRangeValuesSliderComponent.value = [0, 100];
      testRangeValuesSliderComponent.unit = '%';
      fixture.detectChanges();

      const sliderHandles = fixture.debugElement.queryAll(
        By.css('.p-slider-handle'),
      );
      expect(sliderHandles.length).toBe(
        testRangeValuesSliderComponent.value.length,
      );

      sliderHandles.forEach((handle: DebugElement, index: number) => {
        const tooltip = handle.nativeElement.querySelector('.tooltip-slider');
        expect(tooltip).toBeTruthy();
        const expectedText = `${testRangeValuesSliderComponent.value[index]}${
          testRangeValuesSliderComponent.unit
            ? ' ' + testRangeValuesSliderComponent.unit
            : ''
        }`;

        expect(tooltip.textContent.trim()).toBe(expectedText);
      });
    });

    it('should update the 2 tooltips when values change', () => {
      fixture = TestBed.createComponent(TestRangeValuesSliderComponent);
      fixture.detectChanges();

      const sliderHandle = fixture.debugElement.query(
        By.css('.p-slider-handle'),
      );
      const tooltip =
        sliderHandle.nativeElement.querySelector('.tooltip-slider');

      const newValue = [300, 400];
      fixture.componentInstance.value = newValue;
      fixture.detectChanges();

      expect(tooltip.textContent.trim()).toBe(
        `${newValue[0]}${
          fixture.componentInstance.unit
            ? ' ' + testRangeValuesSliderComponent.unit
            : ''
        }`,
      );
    });
  });
});

