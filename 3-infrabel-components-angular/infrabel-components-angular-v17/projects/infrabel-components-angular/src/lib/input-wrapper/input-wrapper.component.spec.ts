import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Renderer2,
  ViewChild,
  input,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { InputWrapperComponent } from './input-wrapper.component';

@Component({
  template: ` <inf-input-wrapper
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
  </inf-input-wrapper>`,
  standalone: true,
  imports: [InputWrapperComponent],
})
class TestComponent {
  @ViewChild('wrapper') wrapper: InputWrapperComponent;
}

describe('InputWrapperComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputElement: HTMLInputElement;
  const inputId = 'label-input';
  const labelText = 'Label Text';

  const fqs = <T>(selector: string) => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        InputWrapperComponent,
        TestComponent,
        TranslateModule.forRoot(),
      ],
      providers: [Renderer2],
    })
      .overrideComponent(InputWrapperComponent, {
        set: { changeDetection: ChangeDetectionStrategy.Default },
      })
      .compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    inputElement = fqs<HTMLInputElement>(`#${inputId}`);
  });

  it('when instantiated, should be created with default values', async () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.optional()).toBe(false);
    expect(component.wrapper.labelFor).toBe(inputId);
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', async () => {
    expect(component.wrapper.ariaDescribedby).toBe(`${inputId}-described-by`);
    expect(inputElement).toBeTruthy();
    expect(inputElement.getAttribute('aria-describedby')).toBe(
      'label-input-described-by',
    );
  });

  it('when label text specified, should create a label element with label text and for attribute', async () => {
    const label = fqs<HTMLLabelElement>('label');

    expect(component.wrapper.labelText).toBe(labelText);
    expect(label).toBeTruthy();
    expect(label.innerText).toBe(`${labelText} `);
    expect(label.getAttribute('for')).toBe(inputId);
  });

  it('when label text specified and not required, should add (optional) text to the label', async () => {
    component.wrapper.optional = input(true);
    fixture.detectChanges();

    const label = fqs<HTMLLabelElement>('label');
    expect(label.innerText).toBe(`${labelText} (infrabel.optional)`);
  });

  it('should...', async () => {});
});
