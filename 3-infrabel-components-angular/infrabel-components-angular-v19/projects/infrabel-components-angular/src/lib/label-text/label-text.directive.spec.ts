import { Component, Renderer2 } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputSwitchModule } from 'primeng/inputswitch';
import { LabelTextDirective } from './label-text.directive';
import { getTranslocoModule } from '../test-utils';

@Component({
  template: `
    <div>
      <p-inputSwitch
        inputId="inputId"
        [infLabelText]="'This is a right label'"
        infHasLabelRight
      ></p-inputSwitch>
    </div>
  `,
  standalone: true,
  imports: [InputSwitchModule, LabelTextDirective],
})
class TestLabelTextComponent {}

describe('LabelTextDirective', () => {
  let fixture: ComponentFixture<TestLabelTextComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        LabelTextDirective,
        TestLabelTextComponent,
        getTranslocoModule(),
      ],
      providers: [Renderer2],
    }).compileComponents();

    fixture = TestBed.createComponent(TestLabelTextComponent);
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should have a label + a wrapper, and a class "reverse"', () => {
    expect(fqs('.p-inputswitch-wrapper.--reverse')).toBeTruthy();
    expect(fqs('label').innerText).toBe('This is a right label');
    expect(fqs('label[for="inputId"]')).toBeTruthy();
  });
});
