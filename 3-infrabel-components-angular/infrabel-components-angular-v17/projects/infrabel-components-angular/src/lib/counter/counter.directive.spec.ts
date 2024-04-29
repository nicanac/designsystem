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
      inputId="horizontal"
      styleClass="p-inputnumber--small"
    />
  `,
  standalone: true,
  imports: [CounterDirective, InputNumberModule, FormsModule],
})
class TestComponent {
  @ViewChild('input')
  input: InputNumber;
  acValue: string;
}

describe('CounterDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CounterDirective, TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should create a test component', () => {
    expect(component).toBeTruthy();
  });
});
