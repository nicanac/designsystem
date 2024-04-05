import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GapTooltipSliderDirective } from './gap-tooltip-slider.directive';
import { SliderModule } from 'primeng/slider';
import { Component } from '@angular/core';

@Component({
  template: `
    <p-slider
      class="w-full"
      [value]="value"
      [min]="0"
      [max]="500"
      [range]="true"
      infGapTooltipSlider
    ></p-slider>
  `,
  standalone: true,
  imports: [SliderModule, GapTooltipSliderDirective],
})
class TestSliderComponent {
  value = [0, 100];
}
describe('GapTooltipSliderDirective', () => {
  let fixture: ComponentFixture<TestSliderComponent>;
  let sliderComponent: TestSliderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestSliderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestSliderComponent);
    sliderComponent = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create an instance of slider component', () => {
    expect(sliderComponent).toBeTruthy();
  });
});
