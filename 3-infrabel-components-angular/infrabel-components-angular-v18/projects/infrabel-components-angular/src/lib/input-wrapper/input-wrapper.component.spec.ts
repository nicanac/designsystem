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
    [isCustomDirty]="isCustomDirty"
    [isCustomValid]="isCustomValid"
    [tooltipText]="tooltipText"
    [descriptionText]="descriptionText"
    [descriptionRight]="descriptionRight"
    [errorText]="errorText"
    [successText]="successText"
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
  @ViewChild('wrapper') wrapper!: InputWrapperComponent;
  optional = false;
  isCustomDirty?: boolean;
  isCustomValid?: boolean;
  tooltipText?: string;
  descriptionText?: string;
  descriptionRight?: boolean;
  errorText?: string;
  successText?: string;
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
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby()}`);
  const find_pIndiv = (): HTMLElement | null =>
    fqs<HTMLElement>(`div#${component.wrapper.ariaDescribedby()} p`);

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
    const foundInputElement = fqs<HTMLInputElement>(`#${inputId}`);
    expect(foundInputElement).toBeTruthy();
    inputElement = foundInputElement as HTMLInputElement;
  });

  it('when instantiated, should be created with default values and ngContent projected', () => {
    expect(component).toBeTruthy();
    expect(component.wrapper.optional()).toBe(false);
    expect(component.wrapper.labelFor()).toBe(inputId);
    expect(inputElement).toBeTruthy(); // ngContent
    expect(component.isCustomDirty).toBeUndefined();
    expect(component.isCustomValid).toBeUndefined();
    expect(component.descriptionRight).toBeUndefined();
  });

  it('when instantiated, should create aria-describedby attribute on input with value based on labelFor', (done) => {
    // Add description text to trigger setAriaDescribedby
    component.descriptionText = 'test description';
    fixture.detectChanges();

    setTimeout(() => {
      expect(component.wrapper.ariaDescribedby()).toBe(
        `${inputId}-described-by`,
      );
      expect(inputElement.getAttribute('aria-describedby')).toBe(
        'label-input-described-by',
      );
      done();
    }, 200);
  });

  it('when label text specified, should create a label element with label text and for attribute', () => {
    const label = fqs<HTMLLabelElement>('label');

    expect(component.wrapper.labelText()).toBe(labelText);
    expect(label).toBeTruthy();
    expect(label?.innerText).toBe(`${labelText} `);
    expect(label?.getAttribute('for')).toBe(inputId);
  });

  it('when label text specified and not required, should add (optional) text to the label', () => {
    component.optional = true;
    fixture.detectChanges();

    const label = fqs<HTMLLabelElement>('label');
    expect(label).toBeTruthy();
    expect(label?.innerText).toBe(`${labelText} (Optional)`);
  });

  it('should show a button with tooltip text when tooltipText is provided', () => {
    component.tooltipText = 'this is a tooltip text';
    fixture.detectChanges();

    const tooltipButton = fqs<HTMLButtonElement>('button');
    expect(tooltipButton).toBeTruthy();
    expect(tooltipButton?.getAttribute('ng-reflect-content')).toBe(
      component.tooltipText,
    );
  });

  it('should add a div with id value equal to ariaDescribedby value when description, error or success message/content is provided', () => {
    component.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const divElement = find_div();

    expect(divElement).toBeTruthy();
  });

  it('should add a <p> tag in a <small> tag with desctiptionText as text when descriptionText is provided', () => {
    component.descriptionText = 'description of the input here.';
    fixture.detectChanges();

    const pElement = find_pIndiv();

    expect(pElement).toBeTruthy();
    expect(pElement?.innerText).toBe('description of the input here.');
  });

  it('should add a --right class in the small tag when descriptionText and descriptionRight are provided', () => {
    component.descriptionText = 'description of the input here.';
    component.descriptionRight = true;
    fixture.detectChanges();

    const smallElement = find_div();

    expect(smallElement).toBeTruthy();
    expect(smallElement?.classList).toContain('--right');
  });

  it('should not show the errorText when the control is pristine outside of a form', () => {
    component.errorText = 'The field contains errors.';
    component.isCustomDirty = false;
    component.isCustomValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should not show the errorText when the control is dirty and valid outside of a form', () => {
    component.errorText = 'The field contains errors.';
    component.isCustomDirty = true;
    component.isCustomValid = true;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeFalsy();
  });

  it('should show the errorText when the control is dirty and invalid outside of a form', () => {
    component.errorText = 'The field contains errors.';
    component.isCustomDirty = true;
    component.isCustomValid = false;
    fixture.detectChanges();

    const smallErrorElement = find_pIndiv();

    expect(smallErrorElement).toBeTruthy();
    expect(smallErrorElement?.innerText).toBe(component.errorText);
  });

  it('should not show the successText when the control is pristine outside of a form', () => {
    component.successText = 'The field is valid.';
    component.isCustomDirty = false;
    component.isCustomValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should not show the successText when the control is dirty and invalid outside of a form', () => {
    component.successText = 'The field is valid.';
    component.isCustomDirty = true;
    component.isCustomValid = false;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeFalsy();
  });

  it('should show the successText when the control is dirty and valid outside of a form', () => {
    component.successText = 'The field is valid.';
    component.isCustomDirty = true;
    component.isCustomValid = true;
    fixture.detectChanges();

    const smallSuccessElement = find_pIndiv();

    expect(smallSuccessElement).toBeTruthy();
    expect(smallSuccessElement?.innerText).toBe(component.successText);
  });

  it('should add class ng-valid and remove class ng-invalid when the input is valid outside of a form', (done) => {
    // Add description to trigger setAriaDescribedby which initializes inputEls
    component.descriptionText = 'test';
    fixture.detectChanges();

    // Wait for inputEls to be initialized, then set validity and trigger class change
    setTimeout(() => {
      component.isCustomValid = true;
      fixture.detectChanges();

      setTimeout(() => {
        expect(inputElement.classList).toContain('ng-valid');
        expect(inputElement.classList).not.toContain('ng-invalid');
        done();
      }, 50);
    }, 200);
  });

  it('should add class ng-invalid and remove class ng-valid when the input is invalid outside of a form', (done) => {
    // Add description to trigger setAriaDescribedby which initializes inputEls
    component.descriptionText = 'test';
    fixture.detectChanges();

    // Wait for inputEls to be initialized, then set validity and trigger class change
    setTimeout(() => {
      component.isCustomValid = false;
      fixture.detectChanges();

      setTimeout(() => {
        expect(inputElement.classList).toContain('ng-invalid');
        expect(inputElement.classList).not.toContain('ng-valid');
        done();
      }, 50);
    }, 200);
  });

  it('should add class ng-pristine and remove class ng-dirty when the input is pristine outside of a form', (done) => {
    // Add description to trigger setAriaDescribedby which initializes inputEls
    component.descriptionText = 'test';
    fixture.detectChanges();

    // Wait for inputEls to be initialized, then set dirty state and trigger class change
    setTimeout(() => {
      component.isCustomDirty = false;
      fixture.detectChanges();

      setTimeout(() => {
        expect(inputElement.classList).toContain('ng-pristine');
        expect(inputElement.classList).not.toContain('ng-dirty');
        done();
      }, 50);
    }, 200);
  });
});

