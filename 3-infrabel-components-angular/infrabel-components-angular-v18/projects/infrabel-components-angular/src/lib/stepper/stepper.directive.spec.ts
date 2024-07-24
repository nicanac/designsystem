import { TestBed, ComponentFixture } from '@angular/core/testing';
import { StepperDirective } from './stepper.directive';
import { StepsModule } from 'primeng/steps';
import { Component, DebugElement, viewChild } from '@angular/core';
import { By } from '@angular/platform-browser';
import { Stepper, StepperModule } from 'primeng/stepper';
import { ActivatedRoute } from '@angular/router';

@Component({
  template: `
    <p-stepper
      #stepper
      infStepper
      [(activeStep)]="activeIndex"
    >
      @for (step of steps; track step) {
        <p-stepperPanel>
          <ng-template pTemplate="content">
            <button></button>
          </ng-template>
        </p-stepperPanel>
      }
    </p-stepper>
  `,
  standalone: true,
  imports: [StepperModule, StepperDirective],
  providers: [Stepper],
})
class TestStepperComponent {
  activeIndex = 0;
  steps = ['Step 1', 'Step 2', 'Step 3'];
  stepper = viewChild<Stepper>('stepper');
}
const fakeActivatedRoute = {
  snapshot: { data: {} },
} as ActivatedRoute;
describe('StepperDirective', () => {
  let fixture: ComponentFixture<TestStepperComponent>;
  let component: TestStepperComponent;
  let stepper: Stepper;
  let directive: StepperDirective;
  let debugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [{ provide: ActivatedRoute, useValue: fakeActivatedRoute }],
      imports: [StepsModule, TestStepperComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestStepperComponent);
    component = fixture.componentInstance;
    debugElement = fixture.debugElement.query(By.directive(StepperDirective));
    stepper = component.stepper();
    directive = debugElement.injector.get(StepperDirective);

    fixture.detectChanges();
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should focus the first focusable element in the step content on step change', (done) => {
    stepper.updateActiveStep(null, 1);
    fixture.detectChanges();
    const focusableElement = debugElement.nativeElement.querySelector('button');
    const focus = jest.spyOn(focusableElement, 'focus');
    setTimeout(() => {
      expect(focus).toHaveBeenCalled();
      done();
    });
  });
});
