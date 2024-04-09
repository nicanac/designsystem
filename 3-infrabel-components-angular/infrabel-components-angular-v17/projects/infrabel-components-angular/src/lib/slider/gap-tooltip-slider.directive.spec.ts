import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GapTooltipSliderDirective } from './gap-tooltip-slider.directive';
import { SliderModule } from 'primeng/slider';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
  template: `
    <p-slider
      class="w-full"
      [value]="value"
      [min]="0"
      [max]="max"
      [min]="min"
      [range]="true"
      infGapTooltipSlider
    ></p-slider>
  `,
  standalone: true,
  imports: [SliderModule, GapTooltipSliderDirective],
})
class TestSliderComponent {
  value = [10, 100];
  max = 100;
  min = 10;
}

describe('GapTooltipSliderDirective', () => {
  let fixture: ComponentFixture<TestSliderComponent>;
  let sliderComponent: TestSliderComponent;
  let directive: GapTooltipSliderDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestSliderComponent],
    }).compileComponents();

    // eslint-disable-next-line unused-imports/no-unused-vars
    const getBoundingClientRectSpy = jest
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockImplementation(
        () =>
          ({
            width: 10,
            height: 50,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          } as DOMRect),
      );

    fixture = TestBed.createComponent(TestSliderComponent);
    sliderComponent = fixture.componentInstance;
    directive = fixture.debugElement
      .query(By.directive(GapTooltipSliderDirective))
      .injector.get(GapTooltipSliderDirective);

    fixture.detectChanges();
  });

  it('should create an instance of slider component', () => {
    expect(sliderComponent).toBeTruthy();
  });

  it('should emit valuesChange event with correct values without gap', () => {
    const event = { values: [10, 30] };
    jest.spyOn(directive.valuesChange, 'emit');
    directive.onSliderChange(event);

    const expectedValuewithoutGap = [10, 30];
    expect(directive.valuesChange.emit).toHaveBeenCalledWith(
      expectedValuewithoutGap,
    );
  });

  it('should emit valuesChange event with correct values with gap', () => {
    const event = { values: [10, 20] };
    jest.spyOn(directive.valuesChange, 'emit');
    directive.onSliderChange(event);

    const expectedValueswithGap = [10, 25];
    expect(directive.valuesChange.emit).toHaveBeenCalledWith(
      expectedValueswithGap,
    );
  });

  it('should update value property correctly with a gap', () => {
    const event = { values: [10, 20] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [10, 25];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should update value property correctly without a gap', () => {
    const event = { values: [10, 40] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [10, 40];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where values difference is equal to gap', () => {
    const event = { values: [10, 25] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [10, 25];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where values difference is greater than gap', () => {
    const event = { values: [10, 30] };
    directive.onSliderChange(event);

    const expectedValueswithoutGap = [10, 30];
    expect(directive.value).toEqual(expectedValueswithoutGap);
  });

  it('should handle case where values are equal to the min', () => {
    const event = { values: [sliderComponent.min, sliderComponent.min] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [sliderComponent.min, 25];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where values are equal to each other', () => {
    const event = { values: [25, 25] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [25, 40];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where the 2 values are equal to the max', () => {
    const event = { values: [sliderComponent.max, sliderComponent.max] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [85, sliderComponent.max];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where right value are equal to the max and difference less than the gap', () => {
    const event = { values: [90, sliderComponent.max] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [85, sliderComponent.max];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where left value are equal to the min and difference less than the gap', () => {
    const event = { values: [sliderComponent.min, 11] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [sliderComponent.min, 25];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where left value is less than the min value and difference less than the gap', () => {
    const event = { values: [0, 11] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [sliderComponent.min, 15];
    expect(directive.value).toEqual(expectedValueswithGap);
  });

  it('should handle case where right value is greater than the max value and difference less than the gap', () => {
    const event = { values: [99, 101] };
    directive.onSliderChange(event);

    const expectedValueswithGap = [
      sliderComponent.max - 15,
      sliderComponent.max,
    ];
    expect(directive.value).toEqual(expectedValueswithGap);
  });
});
