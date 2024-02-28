import { Component, ElementRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { InputSwitch, InputSwitchModule } from 'primeng/inputswitch';
import { LabelTextDirective } from './label-text.directive';

@Component({
  template: `
    <p-inputSwitch
      #container
      infLabelText="text"
      infHasLabelLeft
    ></p-inputSwitch>
  `,
  standalone: true,
  imports: [InputSwitchModule],
})
class TestComponent {
  @ViewChild('container', { static: true }) container: InputSwitch;
}

describe('LabelTextDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [LabelTextDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    await fixture.whenRenderingDone();
    fixture.detectChanges();
  });

  it('should have label', () => {
    debugger;
    expect(
      component.container.input.nativeElement.parentElement.parentElement
        .parentElement,
    ).toBeTruthy();
  });
});
