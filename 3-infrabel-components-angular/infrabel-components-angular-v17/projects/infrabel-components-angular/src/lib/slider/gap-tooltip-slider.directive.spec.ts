import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GapTooltipSliderDirective } from './gap-tooltip-slider.directive';
import { SliderModule } from 'primeng/slider';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
  template: `
    <p-slider
      class="w-full"
      [value]="value"
      [min]="0"
      [max]="500"
      [range]="true"
      (valuesChange)="rangeValue = $event"
      infGapTooltipSlider
    ></p-slider>
  `,
  imports: [SliderModule, GapTooltipSliderDirective],
})
class TestSliderComponent {
  value = [0, 100];
}
describe('GapTooltipSliderDirective', () => {
  let fixture: ComponentFixture<TestSliderComponent>;
  let component: TestSliderComponent;
  let directive: GapTooltipSliderDirective;
  let sliderDebugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestSliderComponent, GapTooltipSliderDirective],
    }).compileComponents();

    fixture = TestBed.createComponent(TestSliderComponent);
    component = fixture.componentInstance;
    sliderDebugElement = fixture.debugElement.query(By.css('p-slider'));
    directive = sliderDebugElement.injector.get(GapTooltipSliderDirective);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
