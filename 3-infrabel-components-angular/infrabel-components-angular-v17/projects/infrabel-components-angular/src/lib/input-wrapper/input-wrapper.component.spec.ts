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

  const fqs = <T>(selector: string): T | null => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

  const find_div = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby}`);
  const find_smallIndiv = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby} small`);
  const find_pInsmallIndiv = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby} small p`);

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

  it('when instantiated, should be created with default values and ngContent projected', async () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.optional()).toBe(false);
    expect(component.wrapper.labelFor).toBe(inputId);
    expect(inputElement).toBeTruthy(); // ngContent
    expect(component.wrapper.isDirty).toBeUndefined();
    expect(component.wrapper.isValid).toBeUndefined();
    expect(component.wrapper.descriptionRight).toBeUndefined();
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', async () => {
    expect(component.wrapper.ariaDescribedby).toBe(`${inputId}-described-by`);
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

  it('should show a button with tooltip text when tooltipText is provided', async () => {
    component.wrapper.tooltipText = 'this is a tooltip text';
    fixture.detectChanges();

    const tooltipButton = fqs<HTMLButtonElement>('button');
    expect(tooltipButton).toBeTruthy();
    expect(tooltipButton.getAttribute('ng-reflect-content-accessible')).toBe(
      component.wrapper.tooltipText,
    );
  });

  it('should add a div with id value equal to ariaDescribedby value when description, error or success message/content is provided', async () => {
    component.wrapper.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const divElement = find_div();

    expect(divElement).toBeTruthy();
  });

  it('should add a <p> tag in a <small> tag with desctiptionText as text when descriptionText is provided', async () => {
    component.wrapper.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const pElement = find_pInsmallIndiv();

    expect(pElement).toBeTruthy();
    expect(pElement.innerText).toBe('description of the input here.');
  });

  it('should add a --right class in the small tag when descriptionText and descriptionRight are provided', async () => {
    component.wrapper.descriptionText = 'description of the input here.';
    component.wrapper.descriptionRight = true;
    fixture.detectChanges();

    const smallElement = find_smallIndiv();

    expect(smallElement).toBeTruthy();
    expect(smallElement.classList).toContain('--right');
  });

  it('should not show the errorText when the control is pristine outside of a form', async () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = false;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pInsmallIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should not show the errorText when the control is dirty and valid outside of a form', async () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallErrorElement = find_pInsmallIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should show the errorText when the control is dirty and invalid outside of a form', async () => {
    component.wrapper.errorText = 'The field contains errors.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pInsmallIndiv();

    expect(smallErrorElement).toBeTruthy();
    expect(smallErrorElement.innerText).toBe(component.wrapper.errorText);
  });

  it('should not show the sucessText when the control is pristine outside of a form', async () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = false;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pInsmallIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should not show the sucessText when the control is dirty and invalid outside of a form', async () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = false;
    fixture.detectChanges();

    const smallSuccessElement = find_pInsmallIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should show the sucessText when the control is dirty and valid outside of a form', async () => {
    component.wrapper.successText = 'The field is valid.';
    component.wrapper.isDirty = true;
    component.wrapper.isValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pInsmallIndiv();

    expect(smallSuccessElement).toBeTruthy();
    expect(smallSuccessElement.innerText).toBe(component.wrapper.successText);
  });

  it('should add class ng-valid and remove class ng-invalid when the input is valid outside of a form', async () => {
    component.wrapper.isValid = true;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-valid');
    expect(inputElement.classList).not.toContain('ng-invalid');
  });

  it('should add class ng-invalid and remove class ng-valid when the input is invalid outside of a form', async () => {
    component.wrapper.isValid = false;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-invalid');
    expect(inputElement.classList).not.toContain('ng-valid');
  });

  it('should add class ng-pristine and remove class ng-dirty when the input is pristine outside of a form', async () => {
    component.wrapper.isDirty = false;
    fixture.detectChanges();

    expect(inputElement.classList).toContain('ng-pristine');
    expect(inputElement.classList).not.toContain('ng-dirty');
  });

  it('should...', async () => {});
});
