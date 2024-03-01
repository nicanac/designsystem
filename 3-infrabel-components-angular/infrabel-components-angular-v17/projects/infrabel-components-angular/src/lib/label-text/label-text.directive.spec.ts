import { Component, DebugElement, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputSwitch, InputSwitchModule } from 'primeng/inputswitch';
import { LabelTextDirective } from './label-text.directive';
import { By } from '@angular/platform-browser';

@Component({
  template: `
    <div>
      <p-inputSwitch
        #container
        inputId="input4"
        [infLabelText]="'This is a right label'"
        infHasLabelRight
      ></p-inputSwitch>
    </div>
  `,
  standalone: true,
  imports: [InputSwitchModule, LabelTextDirective],
})
class TestComponent {
  @ViewChild('container', { static: true }) container: InputSwitch;
}

describe('LabelTextDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let inputSwitch: DebugElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [LabelTextDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    inputSwitch = fixture.debugElement.query(By.css('p-inputSwitch'));

    fixture.detectChanges();
  });

  it('TO FIX', () => {
    // should have a label + a wrapper
    console.log('ok');

    expect(
      component.container.input.nativeElement.parentElement.parentElement
        .parentElement,
    ).toBeTruthy();
  });
});
