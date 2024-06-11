import { InputNumber, InputNumberModule } from 'primeng/inputnumber';
import { CounterDirective } from './counter.directive';
import { FormsModule } from '@angular/forms';
import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

@Component({
  template: `
    <p-inputNumber
      #input
      infCounter
      [(ngModel)]="value"
      [min]="0"
      [max]="5"
      inputId="id"
      styleClass="p-inputnumber--small"
    />
  `,
  standalone: true,
  imports: [CounterDirective, InputNumberModule, FormsModule],
})
class TestCounterComponent {
  @ViewChild('input')
  input: InputNumber;
  value = 3;
}

describe('CounterDirective', () => {
  let fixture: ComponentFixture<TestCounterComponent>;
  let component: TestCounterComponent;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CounterDirective, TestCounterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create a test component', () => {
    expect(component).toBeTruthy();
    expect(component.input.showButtons).toBeTruthy();
    expect(component.input.buttonLayout).toBe('horizontal');
    expect(component.input.incrementButtonIcon).toBe('fa fa-plus');
    expect(component.input.decrementButtonIcon).toBe('fa fa-minus');
  });
  it('should disable incrementing button', async () => {
    component.value = 5;
    fixture.detectChanges();
    await fixture.whenStable();
    expect(
      fqs('.p-inputnumber-button-up').getAttribute('disabled'),
    ).toBeTruthy();
  });

  it('should disable decrementing button', async () => {
    component.value = 0;
    fixture.detectChanges();
    await fixture.whenStable();
    expect(
      fqs('.p-inputnumber-button-down').getAttribute('disabled'),
    ).toBeTruthy();
  });
});
