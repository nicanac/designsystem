import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonModule } from '@angular/common';
import { Component, Renderer2, ViewChild } from '@angular/core';
import { FormElementWrapperComponent } from './form-element-wrapper.component';

@Component({
  template: ` <inf-form-element-wrapper
    #wrapper
    labelText="Label Text"
    labelFor="label-input"
  >
    <input
      id="label-input"
      type="text"
      pInputText
      placeholder="Placeholder"
    />
  </inf-form-element-wrapper>`,
  standalone: true,
  imports: [FormElementWrapperComponent],
})
class TestComponent {
  @ViewChild('wrapper') wrapper: FormElementWrapperComponent;
}
describe('FormElementWrapperComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let input: HTMLInputElement;
  const inputId = 'label-input';
  const labelText = 'Label Text';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, FormElementWrapperComponent, TestComponent],
      providers: [Renderer2],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector(
      `#${inputId}`,
    ) as HTMLInputElement;
  });

  it('when instantiated, should be created with default values', async () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.required).toBe(true);
    expect(component.wrapper.labelFor).toBe(inputId);
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', async () => {
    expect(component.wrapper.ariaDescribedby).toBe(`${inputId}-described-by`);
    expect(input).toBeTruthy();
    expect(input.getAttribute('aria-describedby')).toBe(
      'label-input-described-by',
    );
  });

  it('when label text specified, should create a label element with label text and for attribute', async () => {
    const label = fixture.nativeElement.querySelector(
      'label',
    ) as HTMLLabelElement;

    expect(component.wrapper.labelText).toBe(labelText);
    expect(label).toBeTruthy();
    expect(label.innerText).toBe(`${labelText} `);
    expect(label.getAttribute('for')).toBe(inputId);
  });

  it('when label text specified and not required, should add (optional) text to the label', async () => {
    component.wrapper.required = false;
    fixture.detectChanges();
    await fixture.whenStable();
    await fixture.whenRenderingDone();

    const label = fixture.nativeElement.querySelector(
      'label',
    ) as HTMLLabelElement;

    expect(component.wrapper.required).toBe(false);
    expect(label.innerText).toBe(`${labelText} (Optional)`);
  });

  it('should...', async () => {});
});
