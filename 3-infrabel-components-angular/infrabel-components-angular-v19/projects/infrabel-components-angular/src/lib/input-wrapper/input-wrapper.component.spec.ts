import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { InputWrapperComponent } from './input-wrapper.component';
import { getTranslocoModule } from '../test-utils';

@Component({
  template: ` <inf-input-wrapper
    #wrapper
    labelText="Label Text"
    labelFor="label-input"
    [optional]="optional"
  >
    <input
      #input
      id="label-input"
      type="text"
      pInputText
      placeholder="Placeholder"
    />
  </inf-input-wrapper>`,
  standalone: true,
  imports: [InputWrapperComponent],
})
class TestInputWrapperComponent {
  @ViewChild('wrapper') wrapper: InputWrapperComponent;
  optional = false;
}

describe('InputWrapperComponent', () => {
  let component: TestInputWrapperComponent;
  let fixture: ComponentFixture<TestInputWrapperComponent>;
  let inputElement: HTMLInputElement;
  const inputId = 'label-input';
  const labelText = 'Label Text';

  const fqs = <T>(selector: string): T | null => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

  const find_div = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby}`);
  const find_pIndiv = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby} p`);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NgClass,
        NgTemplateOutlet,
        InputWrapperComponent,
        TestInputWrapperComponent,
        getTranslocoModule(),
      ],
      providers: [Renderer2],
    })
      .overrideComponent(InputWrapperComponent, {
        set: { changeDetection: ChangeDetectionStrategy.Default },
      })
      .compileComponents();

    fixture = TestBed.createComponent(TestInputWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    inputElement = fqs<HTMLInputElement>(`#${inputId}`);
  });

  it('when instantiated, should be created with default values and ngContent projected', () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.optional()).toBe(false);
    expect(component.wrapper.labelFor).toBe(inputId);
    expect(inputElement).toBeTruthy(); // ngContent
    expect(component.wrapper.isDirty).toBeUndefined();
    expect(component.wrapper.isValid).toBeUndefined();
    expect(component.wrapper.descriptionRight).toBeUndefined();
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', (done) => {
    setTimeout(() => {
      expect(component.wrapper.ariaDescribedby).toBe(`${inputId}-described-by`);
      expect(inputElement.getAttribute('aria-describedby')).toBe(
        'label-input-described-by',
      );
      done();
    });
  });

  it('when label text specified, should create a label element with label text and for attribute', () => {
    const label = fqs<HTMLLabelElement>('label');

    expect(component.wrapper.labelText).toBe(labelText);
    expect(label).toBeTruthy();
    expect(label.innerText).toBe(`${labelText} `);
    expect(label.getAttribute('for')).toBe(inputId);
  });

  it('when label text specified and not required, should add (optional) text to the label', () => {
    component.optional = true;
    fixture.detectChanges();

    const label = fqs<HTMLLabelElement>('label');
    expect(label.innerText).toBe(`${labelText} (Optional)`);
  });

  it('should show a button with tooltip text when tooltipText is provided', () => {
    component.wrapper.tooltipText = 'this is a tooltip text';
    fixture.detectChanges();

    const tooltipButton = fqs<HTMLButtonElement>('button');
    expect(tooltipButton).toBeTruthy();
    expect(tooltipButton.getAttribute('ng-reflect-content')).toBe(
      component.wrapper.tooltipText,
    );
  });

  it('should add a div with id value equal to ariaDescribedby value when description, error or success message/content is provided', () => {
    component.wrapper.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const divElement = find_div();

    expect(divElement).toBeTruthy();
  });

  it('should add a <p> tag in a <small> tag with desctiptionText as text when descriptionText is provided', () => {
    component.wrapper.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const pElement = find_pIndiv();

    expect(pElement).toBeTruthy();
    expect(pElement.innerText).toBe('description of the input here.');
  });

  it('should add a --right class in the small tag when descriptionText and descriptionRight are provided', () => {
    component.wrapper.descriptionText = 'description of the input here.';
    component.wrapper.descriptionRight = true;
    fixture.detectChanges();

    const smallElement = find_div();

    expect(smallElement).toBeTruthy();
    expect(smallElement.classList).toContain('--right');
  });

  it('should not show the errorText when the control is pristine outside of a form', () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = false;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should not show the errorText when the control is dirty and valid outside of a form', () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should show the errorText when the control is dirty and invalid outside of a form', () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeTruthy();
    expect(smallErrorElement.innerText).toBe(component.wrapper.errorText);
  });

  it('should not show the successText when the control is pristine outside of a form', () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = false;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should not show the successText when the control is dirty and invalid outside of a form', () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should show the successText when the control is dirty and valid outside of a form', () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeTruthy();
    expect(smallSuccessElement.innerText).toBe(component.wrapper.successText);
  });

  it('should add class ng-valid and remove class ng-invalid when the input is valid outside of a form', () => {
    component.wrapper.isValid = true;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-valid');
    expect(inputElement.classList).not.toContain('ng-invalid');
  });

  it('should add class ng-invalid and remove class ng-valid when the input is invalid outside of a form', () => {
    component.wrapper.isValid = false;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-invalid');
    expect(inputElement.classList).not.toContain('ng-valid');
  });

  it('should add class ng-pristine and remove class ng-dirty when the input is pristine outside of a form', () => {
    component.wrapper.isDirty = false;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-pristine');
    expect(inputElement.classList).not.toContain('ng-dirty');
  });
});

