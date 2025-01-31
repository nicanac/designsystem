import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SliderDirective } from './slider.directive';
import { Slider, SliderModule } from 'primeng/slider';
import { CUSTOM_ELEMENTS_SCHEMA, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  template: `
    <p-slider
      #slider
      [(ngModel)]="value"
      [infSlider]="value"
      label="Price"
      inputId="id"
      [unit]="unit"
      [min]="min"
      [max]="max"
      [step]="100"
      displayStepsLabel
      showTooltip
    />
  `,
  standalone: true,
  imports: [FormsModule, SliderModule, SliderDirective],
})
class TestSingleSliderComponent {
  @ViewChild('slider') slider: Slider;
  value = 0;
  unit = '€';
  min = 0;
  max = 500;
}
@Component({
  template: `
    <p-slider
      #slider
      [(ngModel)]="value"
      [infSlider]="value"
      label="Price"
      inputId="id"
      [unit]="unit"
      [min]="min"
      [max]="max"
      [step]="100"
      [range]="true"
      displayStepsLabel
      showTooltip
    />
  `,
  standalone: true,
  imports: [FormsModule, SliderModule, SliderDirective],
})
class TestRangeSliderComponent {
  @ViewChild('slider') slider: Slider;
  unit = '%';
  min = 0;
  max = 500;
  value: number[] = [this.min, this.max];
}

describe('SliderDirective', () => {
  describe('SingleSlider', () => {
    let fixture: ComponentFixture<TestSingleSliderComponent>;
    let component: TestSingleSliderComponent;
    let input: HTMLInputElement;
    let handle: HTMLElement;
    let tooltip: HTMLElement;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestSingleSliderComponent, SliderModule, SliderDirective],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      }).compileComponents();

      fixture = TestBed.createComponent(TestSingleSliderComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      input = fixture.elementRef.nativeElement.querySelector('input');

      handle = fixture.nativeElement.querySelector('.p-slider-handle');
      tooltip = fixture.nativeElement.querySelector('.tooltip-slider');
    });

    it('should create an instance of slider when a value is single one', () => {
      expect(component).toBeTruthy();
    });

    it('should create an input in the slider component', () => {
      expect(input).toBeTruthy();
      expect(input.id).toBe('id');
      expect(input.value).toBe(`${component.unit} ${component.value}`);
    });

    it('should create a label in the slider component', () => {
      const label = fixture.elementRef.nativeElement.querySelector('label');

      expect(label).toBeTruthy();
      expect(label.getAttribute('for')).toBe('id');
      expect(label.innerText).toBe('Price');
    });

    it('should add 1 tooltip when the slider handles a single value', () => {
      component.value = 200;
      fixture.detectChanges();

      const expectedText = `${component.unit} ${component.value}`;

      expect(tooltip).toBeTruthy();
      expect(tooltip.innerText).toBe(expectedText);
    });

    it('should update handle and tooltips values when stepped value is typed in input', async () => {
      const expectedText = `${component.unit} 200`;

      input.value = `${component.unit} 200`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`${component.unit} 200`);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('40%');
    });

    it('should update everything with stepped value when unstepped value is typed in input', () => {
      const expectedText = `${component.unit} 200`;

      input.value = `${component.unit} 220`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('40%');
    });

    it('should go to zero if we delete value in input', () => {
      const expectedText = `${component.unit} 0`;

      input.value = `${component.unit} `;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('keyup'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('0%');
    });

    it('should come back to previous value if a letter is typed in input', () => {
      const expectedText = `${component.unit} 200`;

      input.value = `${component.unit} 200`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      input.value = `${component.unit} 2e0`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('40%');
    });

    it('should go to max value if a value > to max is typed in input', () => {
      const expectedText = `${component.unit} ${component.max}`;

      input.value = `${component.unit} 520`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('100%');
    });

    it('should go to min value if a value < to min is typed in input', () => {
      const expectedText = `${component.unit} ${component.min}`;

      input.value = `${component.unit} -1`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltip.innerText).toBe(expectedText);
      expect(handle.style.left).toBe('0%');
    });
  });

  describe('RangeSlider', () => {
    let fixture: ComponentFixture<TestRangeSliderComponent>;
    let component: TestRangeSliderComponent;
    let input: HTMLInputElement;
    let handles: HTMLElement[];
    let tooltips: HTMLElement[];

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestRangeSliderComponent, SliderModule, SliderDirective],
      }).compileComponents();

      fixture = TestBed.createComponent(TestRangeSliderComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      input = fixture.elementRef.nativeElement.querySelector('input');

      handles = fixture.nativeElement.querySelectorAll('.p-slider-handle');
      tooltips = fixture.nativeElement.querySelectorAll('.tooltip-slider');
    });

    it('should create an instance of slider when the value is a range of values', () => {
      expect(component).toBeTruthy();
    });

    it('should update tooltips when values change', () => {
      const newValue = [300, 400];
      component.slider.values = newValue;
      component.value = newValue;
      fixture.detectChanges();

      expect(tooltips[0].innerText).toBe(
        `${newValue[0]}${fixture.componentInstance.unit}`,
      );
    });

    it('should update handle and tooltips values when stepped values are typed in input', () => {
      const expectedText = `200${component.unit}`;

      input.value = `200 - 400${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`200 - 400${component.unit}`);
      expect(tooltips[0].innerText).toBe(expectedText);
      expect(handles[0].style.left).toBe('40%');
    });

    it('should update everything with stepped values when unstepped values are typed in input', () => {
      const expectedText = `200${component.unit}`;

      input.value = `220 - 400${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`200 - 400${component.unit}`);
      expect(tooltips[0].innerText).toBe(expectedText);
      expect(handles[0].style.left).toBe('40%');
    });

    it('should come back to previous value if a letter is typed in input', () => {
      const expectedText = `200${component.unit}`;

      input.value = `200 - 400${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      input.value = `2e0 - 400${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`200 - 400${component.unit}`);
      expect(tooltips[0].innerText).toBe(expectedText);
      expect(handles[0].style.left).toBe('40%');
    });

    it('should go to zero if we delete value[0] in input', () => {
      const expectedText = `0 - ${component.max}${component.unit}`;

      input.value = ` - ${component.max}${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new KeyboardEvent('keyup'));
      fixture.detectChanges();
      expect(input.value).toBe(expectedText);
      expect(tooltips[0].innerText).toBe('0%');
      expect(handles[0].style.left).toBe('0%');
    });

    it('should go to max value if value[1] > to max is typed in input', () => {
      const expectedText = `${component.max}${component.unit}`;

      input.value = `0 - 520${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`0 - 500${component.unit}`);
      expect(tooltips[1].innerText).toBe(expectedText);
      expect(handles[1].style.left).toBe('100%');
    });

    it('should go to min value if value[0] < to min is typed in input', () => {
      const expectedText = `${component.min}${component.unit}`;
      input.value = `-1 - 100${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`0 - 100${component.unit}`);
      expect(tooltips[0].innerText).toBe(expectedText);
      expect(handles[0].style.left).toBe('0%');
    });

    it('should always have a gap of 1 step between values', () => {
      const expectedText1 = `100${component.unit}`;
      const expectedText2 = `200${component.unit}`;

      input.value = `120 - 180${component.unit}`;
      input.dispatchEvent(new KeyboardEvent('keydown'));
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();
      expect(input.value).toBe(`100 - 200${component.unit}`);
      expect(tooltips[0].innerText).toBe(expectedText1);
      expect(handles[0].style.left).toBe('20%');
      expect(tooltips[1].innerText).toBe(expectedText2);
      expect(handles[1].style.left).toBe('40%');
    });
  });
});

